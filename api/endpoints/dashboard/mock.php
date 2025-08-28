<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Dados mock para teste
$mockData = [
    'success' => true,
    'status' => 200,
    'data' => [
        'stats' => [
            'total_videos' => 25,
            'total_views' => 1547,
            'user_favorites' => 8,
            'completed_videos' => 12
        ],
        'recent_videos' => [
            [
                'id' => 1,
                'title' => 'Introdução ao React',
                'thumbnail' => 'https://via.placeholder.com/300x200',
                'duration' => '00:15:30',
                'views' => 125,
                'category_name' => 'React',
                'category_color' => '#61DAFB',
                'user_progress' => 75,
                'is_favorite' => 1
            ],
            [
                'id' => 2,
                'title' => 'CSS Grid Layout',
                'thumbnail' => 'https://via.placeholder.com/300x200',
                'duration' => '00:22:15',
                'views' => 89,
                'category_name' => 'CSS',
                'category_color' => '#1572B6',
                'user_progress' => 45,
                'is_favorite' => 0
            ]
        ],
        'popular_categories' => [
            [
                'id' => 1,
                'name' => 'React',
                'color' => '#61DAFB',
                'video_count' => 8,
                'total_views' => 456
            ],
            [
                'id' => 2,
                'name' => 'CSS',
                'color' => '#1572B6',
                'video_count' => 6,
                'total_views' => 334
            ]
        ]
    ]
];

echo json_encode($mockData);
?>
