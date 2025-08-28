<?php
// Configurações da aplicação
return [
    'app' => [
        'name' => 'Victus API',
        'version' => '1.0.0',
        'timezone' => 'UTC',
        'debug' => true
    ],
    
    'database' => [
        'host' => 'localhost',
        'database' => 'victus_db',
        'username' => 'root',
        'password' => '',
        'charset' => 'utf8mb4',
        'options' => [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    ],
    
    'jwt' => [
        'secret' => 'your-secret-key-change-this-in-production',
        'algorithm' => 'HS256',
        'expiration' => 3600 * 24 * 7, // 7 dias
    ],
    
    'cors' => [
        'allowed_origins' => ['http://localhost:3000', 'http://localhost:3001'],
        'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        'allowed_headers' => ['Content-Type', 'Authorization', 'X-Requested-With'],
    ],
    
    'upload' => [
        'max_size' => 1073741824, // 1GB
        'allowed_types' => ['mp4', 'avi', 'mov', 'wmv'],
        'upload_path' => __DIR__ . '/../uploads/',
        'thumbnails_path' => __DIR__ . '/../uploads/thumbnails/',
    ]
];
