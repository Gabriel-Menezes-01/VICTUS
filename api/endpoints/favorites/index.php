<?php
require_once __DIR__ . '/../core/Database.php';
require_once __DIR__ . '/../core/Auth.php';
require_once __DIR__ . '/../core/helpers.php';

setCorsHeaders();

try {
    $db = new Database();
    $auth = new Auth($db);
    
    // Verificar autenticação
    $user = $auth->middleware();
    
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $input = getJsonInput();
        $contentId = isset($input['content_id']) ? (int)$input['content_id'] : 0;
        
        if (!$contentId) {
            errorResponse('ID do conteúdo é obrigatório', 400);
        }
        
        // Verificar se o vídeo existe
        $video = $db->fetch("SELECT id FROM library_content WHERE id = ? AND status = 'active'", [$contentId]);
        if (!$video) {
            errorResponse('Vídeo não encontrado', 404);
        }
        
        // Verificar se já está nos favoritos
        $existing = $db->fetch("SELECT id FROM favorites WHERE user_id = ? AND content_id = ?", [$user['id'], $contentId]);
        
        if ($existing) {
            // Remover dos favoritos
            $db->delete('favorites', 'user_id = ? AND content_id = ?', [$user['id'], $contentId]);
            jsonResponse(['is_favorite' => false], 200, 'Removido dos favoritos');
        } else {
            // Adicionar aos favoritos
            $db->insert('favorites', [
                'user_id' => $user['id'],
                'content_id' => $contentId
            ]);
            jsonResponse(['is_favorite' => true], 200, 'Adicionado aos favoritos');
        }
        
    } elseif ($_SERVER['REQUEST_METHOD'] === 'GET') {
        // Listar favoritos do usuário
        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $perPage = isset($_GET['per_page']) ? (int)$_GET['per_page'] : 12;
        
        $query = "
            SELECT lc.*, c.name as category_name, c.color as category_color,
                   1 as is_favorite,
                   COALESCE(vp.progress, 0) as user_progress,
                   CASE WHEN vp.completed = 1 THEN 1 ELSE 0 END as is_completed
            FROM favorites f
            JOIN library_content lc ON f.content_id = lc.id
            LEFT JOIN categories c ON lc.category_id = c.id
            LEFT JOIN video_playback vp ON lc.id = vp.content_id AND vp.user_id = ?
            WHERE f.user_id = ? AND lc.status = 'active'
            ORDER BY f.created_at DESC
        ";
        
        $params = [$user['id'], $user['id']];
        $result = paginate($query, $params, $page, $perPage, $db);
        
        jsonResponse($result, 200);
        
    } else {
        errorResponse('Método não permitido', 405);
    }
    
} catch (Exception $e) {
    errorResponse($e->getMessage(), 500);
}
