<?php
require_once __DIR__ . '/../../core/Database.php';
require_once __DIR__ . '/../../core/Auth.php';
require_once __DIR__ . '/../../core/helpers.php';

setCorsHeaders();

try {
    $db = new Database();
    $auth = new Auth($db);
    
    $input = getJsonInput();
    
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        
        // Validar dados obrigatórios
        $errors = validateRequired($input, ['email', 'password']);
        if (!empty($errors)) {
            errorResponse('Dados obrigatórios em falta', 422, $errors);
        }
        
        // Validar formato do email
        if (!filter_var($input['email'], FILTER_VALIDATE_EMAIL)) {
            errorResponse('Formato de email inválido', 422);
        }
        
        // Realizar login
        $result = $auth->login($input['email'], $input['password']);
        
        jsonResponse($result, 200, 'Login realizado com sucesso');
        
    } else {
        errorResponse('Método não permitido', 405);
    }
    
} catch (Exception $e) {
    errorResponse($e->getMessage(), 401);
}
