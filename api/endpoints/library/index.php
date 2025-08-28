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
        
        // Parâmetros de busca e filtros
        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $perPage = isset($_GET['per_page']) ? (int)$_GET['per_page'] : 12;
        $search = isset($_GET['search']) ? trim($_GET['search']) : '';
        $category = isset($_GET['category']) ? (int)$_GET['category'] : null;
        $sort = isset($_GET['sort']) ? $_GET['sort'] : 'created_at';
        $order = isset($_GET['order']) ? $_GET['order'] : 'DESC';
        
        // Construir query base
        $whereConditions = ["lc.status = 'active'"];
        $params = [$user['id'], $user['id']];
        
        // Filtro de busca
        if (!empty($search)) {
            $whereConditions[] = "(lc.title LIKE ? OR lc.description LIKE ?)";
            $searchParam = "%{$search}%";
            $params[] = $searchParam;
            $params[] = $searchParam;
        }
        
        // Filtro de categoria
        if ($category) {
            $whereConditions[] = "lc.category_id = ?";
            $params[] = $category;
        }
        
        $whereClause = implode(' AND ', $whereConditions);
        
        // Validar campo de ordenação
        $allowedSortFields = ['created_at', 'title', 'views', 'duration'];
        if (!in_array($sort, $allowedSortFields)) {
            $sort = 'created_at';
        }
        
        $allowedOrders = ['ASC', 'DESC'];
        if (!in_array(strtoupper($order), $allowedOrders)) {
            $order = 'DESC';
        }
        
        // Query principal
        $query = "
            SELECT lc.*, c.name as category_name, c.color as category_color, c.icon as category_icon,
                   COALESCE(vp.progress, 0) as user_progress,
                   CASE WHEN vp.completed = 1 THEN 1 ELSE 0 END as is_completed,
                   CASE WHEN f.id IS NOT NULL THEN 1 ELSE 0 END as is_favorite,
                   u.name as creator_name
            FROM library_content lc 
            LEFT JOIN categories c ON lc.category_id = c.id
            LEFT JOIN video_playback vp ON lc.id = vp.content_id AND vp.user_id = ?
            LEFT JOIN favorites f ON lc.id = f.content_id AND f.user_id = ?
            LEFT JOIN users u ON lc.user_id = u.id
            WHERE {$whereClause}
            ORDER BY lc.{$sort} {$order}
        ";
        
        // Executar paginação
        $result = paginate($query, $params, $page, $perPage, $db);
        
        // Buscar categorias para filtros
        $categories = $db->fetchAll("
            SELECT c.*, COUNT(lc.id) as video_count 
            FROM categories c
            LEFT JOIN library_content lc ON c.id = lc.category_id AND lc.status = 'active'
            GROUP BY c.id
            ORDER BY c.name
        ");
        
        $response = [
            'videos' => $result['items'],
            'pagination' => $result['pagination'],
            'categories' => $categories,
            'filters' => [
                'search' => $search,
                'category' => $category,
                'sort' => $sort,
                'order' => $order
            ]
        ];
        
        jsonResponse($response, 200);
        
    } else {
        errorResponse('Método não permitido', 405);
    }
    
} catch (Exception $e) {
    errorResponse($e->getMessage(), 500);
}
