<?php
// Headers CORS
function setCorsHeaders() {
    $config = require __DIR__ . '/../config/config.php';
    
    header("Access-Control-Allow-Origin: " . implode(', ', $config['cors']['allowed_origins']));
    header("Access-Control-Allow-Methods: " . implode(', ', $config['cors']['allowed_methods']));
    header("Access-Control-Allow-Headers: " . implode(', ', $config['cors']['allowed_headers']));
    header("Content-Type: application/json");
    
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit;
    }
}

// Função para resposta padronizada
function jsonResponse($data = null, $status = 200, $message = null) {
    http_response_code($status);
    
    $response = [
        'success' => $status >= 200 && $status < 300,
        'status' => $status
    ];
    
    if ($message) {
        $response['message'] = $message;
    }
    
    if ($data !== null) {
        $response['data'] = $data;
    }
    
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

// Função para erro padronizado
function errorResponse($message, $status = 400, $errors = null) {
    $response = [
        'success' => false,
        'status' => $status,
        'message' => $message
    ];
    
    if ($errors) {
        $response['errors'] = $errors;
    }
    
    http_response_code($status);
    echo json_encode($response, JSON_UNESCAPED_UNICODE);
    exit;
}

// Função para obter dados JSON do request
function getJsonInput() {
    $input = file_get_contents('php://input');
    return json_decode($input, true);
}

// Função para validação de dados
function validateRequired($data, $required) {
    $errors = [];
    
    foreach ($required as $field) {
        if (!isset($data[$field]) || empty(trim($data[$field]))) {
            $errors[$field] = "O campo {$field} é obrigatório";
        }
    }
    
    return $errors;
}

// Função para upload de arquivos
function handleFileUpload($file, $uploadPath, $allowedTypes = ['jpg', 'jpeg', 'png', 'mp4']) {
    if (!isset($file['error']) || is_array($file['error'])) {
        throw new Exception('Parâmetros de arquivo inválidos');
    }

    switch ($file['error']) {
        case UPLOAD_ERR_OK:
            break;
        case UPLOAD_ERR_NO_FILE:
            throw new Exception('Nenhum arquivo foi enviado');
        case UPLOAD_ERR_INI_SIZE:
        case UPLOAD_ERR_FORM_SIZE:
            throw new Exception('Arquivo muito grande');
        default:
            throw new Exception('Erro desconhecido no upload');
    }

    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    
    if (!in_array($extension, $allowedTypes)) {
        throw new Exception('Tipo de arquivo não permitido');
    }

    $filename = uniqid() . '.' . $extension;
    $destination = $uploadPath . $filename;

    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        throw new Exception('Falha ao salvar o arquivo');
    }

    return $filename;
}

// Função para paginação
function paginate($query, $params, $page = 1, $perPage = 10, $db) {
    $offset = ($page - 1) * $perPage;
    
    // Query para contar total
    $countQuery = preg_replace('/SELECT .* FROM/i', 'SELECT COUNT(*) as total FROM', $query);
    $countQuery = preg_replace('/ORDER BY .*/i', '', $countQuery);
    
    $totalResult = $db->fetch($countQuery, $params);
    $total = $totalResult['total'];
    
    // Query paginada
    $paginatedQuery = $query . " LIMIT {$offset}, {$perPage}";
    $items = $db->fetchAll($paginatedQuery, $params);
    
    return [
        'items' => $items,
        'pagination' => [
            'current_page' => (int) $page,
            'per_page' => (int) $perPage,
            'total' => (int) $total,
            'total_pages' => ceil($total / $perPage),
            'has_next' => $page < ceil($total / $perPage),
            'has_prev' => $page > 1
        ]
    ];
}
