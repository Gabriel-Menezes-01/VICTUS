<?php
require_once __DIR__ . '/../core/Database.php';
require_once __DIR__ . '/../core/Auth.php';
require_once __DIR__ . '/../core/helpers.php';

setCorsHeaders();

try {
    $db = new Database();
    $auth = new Auth($db);
    
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        
        // Verificar autenticação
        $user = $auth->middleware();
        
        // Obter ID do vídeo
        $videoId = isset($_GET['id']) ? (int)$_GET['id'] : 0;
        
        if (!$videoId) {
            errorResponse('ID do vídeo é obrigatório', 400);
        }
        
        // Buscar detalhes do vídeo
        $video = $db->fetch("
            SELECT lc.*, c.name as category_name, c.color as category_color, c.icon as category_icon,
                   COALESCE(vp.progress, 0) as user_progress,
                   CASE WHEN vp.completed = 1 THEN 1 ELSE 0 END as is_completed,
                   CASE WHEN f.id IS NOT NULL THEN 1 ELSE 0 END as is_favorite,
                   u.name as creator_name, u.avatar as creator_avatar
            FROM library_content lc 
            LEFT JOIN categories c ON lc.category_id = c.id
            LEFT JOIN video_playback vp ON lc.id = vp.content_id AND vp.user_id = ?
            LEFT JOIN favorites f ON lc.id = f.content_id AND f.user_id = ?
            LEFT JOIN users u ON lc.user_id = u.id
            WHERE lc.id = ? AND lc.status = 'active'
        ", [$user['id'], $user['id'], $videoId]);
        
        if (!$video) {
            errorResponse('Vídeo não encontrado', 404);
        }
        
        // Incrementar views
        $db->query("UPDATE library_content SET views = views + 1 WHERE id = ?", [$videoId]);
        $video['views'] = $video['views'] + 1;
        
        // Buscar vídeos relacionados (mesma categoria)
        $related_videos = $db->fetchAll("
            SELECT lc.*, c.name as category_name, c.color as category_color,
                   COALESCE(vp.progress, 0) as user_progress,
                   CASE WHEN f.id IS NOT NULL THEN 1 ELSE 0 END as is_favorite
            FROM library_content lc 
            LEFT JOIN categories c ON lc.category_id = c.id
            LEFT JOIN video_playback vp ON lc.id = vp.content_id AND vp.user_id = ?
            LEFT JOIN favorites f ON lc.id = f.content_id AND f.user_id = ?
            WHERE lc.category_id = ? AND lc.id != ? AND lc.status = 'active'
            ORDER BY lc.views DESC, lc.created_at DESC
            LIMIT 6
        ", [$user['id'], $user['id'], $video['category_id'], $videoId]);
        
        // Buscar comentários
        $comments = $db->fetchAll("
            SELECT c.*, u.name as user_name, u.avatar as user_avatar,
                   (SELECT COUNT(*) FROM comments c2 WHERE c2.parent_id = c.id) as replies_count
            FROM comments c
            JOIN users u ON c.user_id = u.id
            WHERE c.content_id = ? AND c.parent_id IS NULL
            ORDER BY c.created_at DESC
        ", [$videoId]);
        
        $response = [
            'video' => $video,
            'related_videos' => $related_videos,
            'comments' => $comments
        ];
        
        jsonResponse($response, 200);
        
    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        
        // Atualizar progresso de visualização
        $user = $auth->middleware();
        $input = getJsonInput();
        
        $videoId = isset($input['video_id']) ? (int)$input['video_id'] : 0;
        $progress = isset($input['progress']) ? (int)$input['progress'] : 0;
        $completed = isset($input['completed']) ? (bool)$input['completed'] : false;
        
        if (!$videoId) {
            errorResponse('ID do vídeo é obrigatório', 400);
        }
        
        // Verificar se vídeo existe
        $video = $db->fetch("SELECT id, duration FROM library_content WHERE id = ? AND status = 'active'", [$videoId]);
        if (!$video) {
            errorResponse('Vídeo não encontrado', 404);
        }
        
        // Inserir ou atualizar progresso
        $existingProgress = $db->fetch("SELECT id FROM video_playback WHERE user_id = ? AND content_id = ?", [$user['id'], $videoId]);
        
        if ($existingProgress) {
            $db->update('video_playback', [
                'progress' => $progress,
                'completed' => $completed ? 1 : 0,
                'last_watched' => date('Y-m-d H:i:s')
            ], 'user_id = ? AND content_id = ?', [$user['id'], $videoId]);
        } else {
            $db->insert('video_playback', [
                'user_id' => $user['id'],
                'content_id' => $videoId,
                'progress' => $progress,
                'completed' => $completed ? 1 : 0,
                'last_watched' => date('Y-m-d H:i:s')
            ]);
        }
        
        jsonResponse(['progress_updated' => true], 200);
        
    } else {
        errorResponse('Método não permitido', 405);
    }
    
} catch (Exception $e) {
    errorResponse($e->getMessage(), 500);
}
