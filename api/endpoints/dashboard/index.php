<?php
require_once __DIR__ . '/../../core/Database.php';
require_once __DIR__ . '/../../core/Auth.php';
require_once __DIR__ . '/../../core/helpers.php';

setCorsHeaders();

try {
    $db = new Database();
    $auth = new Auth($db);
    
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        
        // Verificar autenticação
        $user = $auth->middleware();
        
        // Buscar estatísticas do dashboard
        $stats = [
            'total_videos' => $db->fetch("SELECT COUNT(*) as count FROM library_content WHERE status = 'active'")['count'],
            'total_views' => $db->fetch("SELECT COALESCE(SUM(views), 0) as total FROM library_content")['total'],
            'user_favorites' => $db->fetch("SELECT COUNT(*) as count FROM favorites WHERE user_id = ?", [$user['id']])['count'],
            'completed_videos' => $db->fetch("SELECT COUNT(*) as count FROM video_playback WHERE user_id = ? AND completed = 1", [$user['id']])['count']
        ];
        
        // Vídeos recentes
        $recent_videos = $db->fetchAll("
            SELECT lc.*, c.name as category_name, c.color as category_color,
                   COALESCE(vp.progress, 0) as user_progress,
                   CASE WHEN f.id IS NOT NULL THEN 1 ELSE 0 END as is_favorite
            FROM library_content lc 
            LEFT JOIN categories c ON lc.category_id = c.id
            LEFT JOIN video_playback vp ON lc.id = vp.content_id AND vp.user_id = ?
            LEFT JOIN favorites f ON lc.id = f.content_id AND f.user_id = ?
            WHERE lc.status = 'active'
            ORDER BY lc.created_at DESC 
            LIMIT 6
        ", [$user['id'], $user['id']]);
        
        // Categorias mais populares
        $popular_categories = $db->fetchAll("
            SELECT c.*, COUNT(lc.id) as video_count, COALESCE(SUM(lc.views), 0) as total_views
            FROM categories c
            LEFT JOIN library_content lc ON c.id = lc.category_id AND lc.status = 'active'
            GROUP BY c.id
            ORDER BY video_count DESC, total_views DESC
            LIMIT 5
        ");
        
        // Atividade recente do usuário
        $recent_activity = $db->fetchAll("
            SELECT lc.title, lc.thumbnail, vp.last_watched, vp.progress, lc.duration
            FROM video_playback vp
            JOIN library_content lc ON vp.content_id = lc.id
            WHERE vp.user_id = ?
            ORDER BY vp.last_watched DESC
            LIMIT 5
        ", [$user['id']]);
        
        $dashboard_data = [
            'stats' => $stats,
            'recent_videos' => $recent_videos,
            'popular_categories' => $popular_categories,
            'recent_activity' => $recent_activity,
            'user' => $user
        ];
        
        jsonResponse($dashboard_data, 200);
        
    } else {
        errorResponse('Método não permitido', 405);
    }
    
} catch (Exception $e) {
    errorResponse($e->getMessage(), 500);
}
