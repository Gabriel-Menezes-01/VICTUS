<?php
// Biblioteca JWT simples para o projeto Victus
// Esta é uma implementação básica do JWT sem dependências externas

class SimpleJWT {
    private static function base64UrlEncode($data) {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }
    
    private static function base64UrlDecode($data) {
        return base64_decode(str_pad(strtr($data, '-_', '+/'), strlen($data) % 4, '=', STR_PAD_RIGHT));
    }
    
    public static function encode($payload, $secret, $algorithm = 'HS256') {
        $header = json_encode(['typ' => 'JWT', 'alg' => $algorithm]);
        $payload = json_encode($payload);
        
        $base64Header = self::base64UrlEncode($header);
        $base64Payload = self::base64UrlEncode($payload);
        
        $signature = hash_hmac('sha256', $base64Header . "." . $base64Payload, $secret, true);
        $base64Signature = self::base64UrlEncode($signature);
        
        return $base64Header . "." . $base64Payload . "." . $base64Signature;
    }
    
    public static function decode($jwt, $secret, $algorithm = 'HS256') {
        $parts = explode('.', $jwt);
        
        if (count($parts) !== 3) {
            throw new Exception('Token JWT inválido');
        }
        
        list($base64Header, $base64Payload, $base64Signature) = $parts;
        
        $header = json_decode(self::base64UrlDecode($base64Header), true);
        $payload = json_decode(self::base64UrlDecode($base64Payload), true);
        
        if (!$header || !$payload) {
            throw new Exception('Token JWT malformado');
        }
        
        // Verificar algoritmo
        if ($header['alg'] !== $algorithm) {
            throw new Exception('Algoritmo JWT não suportado');
        }
        
        // Verificar assinatura
        $expectedSignature = hash_hmac('sha256', $base64Header . "." . $base64Payload, $secret, true);
        $expectedBase64Signature = self::base64UrlEncode($expectedSignature);
        
        if (!hash_equals($base64Signature, $expectedBase64Signature)) {
            throw new Exception('Assinatura JWT inválida');
        }
        
        // Verificar expiração
        if (isset($payload['exp']) && $payload['exp'] < time()) {
            throw new Exception('Token JWT expirado');
        }
        
        return $payload;
    }
}
