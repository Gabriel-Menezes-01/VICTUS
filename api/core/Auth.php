<?php
require_once __DIR__ . '/SimpleJWT.php';

class Auth {
    private $config;
    private $db;

    public function __construct($database) {
        $this->config = require __DIR__ . '/../config/config.php';
        $this->db = $database;
    }

    public function login($email, $password) {
        $user = $this->db->fetch(
            "SELECT * FROM users WHERE email = ? AND deleted_at IS NULL",
            [$email]
        );

        if (!$user || !password_verify($password, $user['password'])) {
            throw new Exception("Credenciais inválidas");
        }

        $token = $this->generateToken($user);
        
        // Remove password from response
        unset($user['password']);
        
        return [
            'user' => $user,
            'token' => $token
        ];
    }

    public function register($data) {
        // Verificar se email já existe
        $existingUser = $this->db->fetch(
            "SELECT id FROM users WHERE email = ?",
            [$data['email']]
        );

        if ($existingUser) {
            throw new Exception("Email já está em uso");
        }

        // Hash da password
        $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);

        // Inserir usuário
        $userId = $this->db->insert('users', $data);

        // Buscar usuário criado
        $user = $this->db->fetch(
            "SELECT * FROM users WHERE id = ?",
            [$userId]
        );

        unset($user['password']);
        
        $token = $this->generateToken($user);

        return [
            'user' => $user,
            'token' => $token
        ];
    }

    public function generateToken($user) {
        $payload = [
            'user_id' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role'],
            'iat' => time(),
            'exp' => time() + $this->config['jwt']['expiration']
        ];

        return SimpleJWT::encode($payload, $this->config['jwt']['secret'], $this->config['jwt']['algorithm']);
    }

    public function validateToken($token) {
        try {
            $decoded = SimpleJWT::decode($token, $this->config['jwt']['secret'], $this->config['jwt']['algorithm']);
            return $decoded;
        } catch (Exception $e) {
            throw new Exception("Token inválido: " . $e->getMessage());
        }
    }

    public function getCurrentUser($token) {
        $payload = $this->validateToken($token);
        
        $user = $this->db->fetch(
            "SELECT * FROM users WHERE id = ? AND deleted_at IS NULL",
            [$payload['user_id']]
        );

        if (!$user) {
            throw new Exception("Usuário não encontrado");
        }

        unset($user['password']);
        return $user;
    }

    public function middleware() {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? null;

        if (!$authHeader || !preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            http_response_code(401);
            echo json_encode(['error' => 'Token de autorização requerido']);
            exit;
        }

        try {
            $token = $matches[1];
            $user = $this->getCurrentUser($token);
            return $user;
        } catch (Exception $e) {
            http_response_code(401);
            echo json_encode(['error' => $e->getMessage()]);
            exit;
        }
    }
}
