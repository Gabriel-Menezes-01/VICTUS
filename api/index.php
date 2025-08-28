<?php
require_once __DIR__ . '/core/Database.php';
require_once __DIR__ . '/core/Auth.php';
require_once __DIR__ . '/core/helpers.php';

setCorsHeaders();

// Router simples
$requestUri = $_SERVER['REQUEST_URI'];
$basePath = '/api';

// Remove base path e query string
$route = str_replace($basePath, '', parse_url($requestUri, PHP_URL_PATH));

// Remover barras extras
$route = trim($route, '/');

try {
    switch ($route) {
        case 'auth/login':
            require __DIR__ . '/endpoints/auth/login.php';
            break;
            
        case 'auth/register':
            require __DIR__ . '/endpoints/auth/register.php';
            break;
            
        case 'dashboard':
            require __DIR__ . '/endpoints/dashboard/mock.php';
            break;
            
        case 'library':
            require __DIR__ . '/endpoints/library/index.php';
            break;
            
        case 'video/player':
            require __DIR__ . '/endpoints/video/player.php';
            break;
            
        case 'favorites':
            require __DIR__ . '/endpoints/favorites/index.php';
            break;
            
        case '':
        case 'health':
            jsonResponse([
                'app' => 'Victus API',
                'version' => '1.0.0',
                'status' => 'healthy',
                'timestamp' => date('Y-m-d H:i:s')
            ]);
            break;
            
        default:
            errorResponse('Endpoint não encontrado', 404);
    }
    
} catch (Exception $e) {
    errorResponse('Erro interno do servidor: ' . $e->getMessage(), 500);
}
