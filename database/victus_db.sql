-- Base de Dados para o Sistema Victus
-- Data: 28 de agosto de 2025

DROP DATABASE IF EXISTS victus_db;
CREATE DATABASE victus_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE victus_db;

-- Tabela de usuários
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    avatar VARCHAR(255) DEFAULT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL DEFAULT NULL
);

-- Tabela de categorias
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    color VARCHAR(7) DEFAULT '#007bff',
    icon VARCHAR(50) DEFAULT 'folder',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de vídeos/conteúdos da biblioteca
CREATE TABLE library_content (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    thumbnail VARCHAR(255),
    video_url VARCHAR(500),
    duration INT DEFAULT 0, -- em segundos
    category_id INT,
    user_id INT, -- quem criou/upload
    views INT DEFAULT 0,
    likes INT DEFAULT 0,
    tags JSON, -- array de tags
    status ENUM('active', 'inactive', 'processing') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela de reproduções/histórico
CREATE TABLE video_playback (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_id INT NOT NULL,
    progress INT DEFAULT 0, -- progresso em segundos
    completed BOOLEAN DEFAULT FALSE,
    last_watched TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (content_id) REFERENCES library_content(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_content (user_id, content_id)
);

-- Tabela de playlists
CREATE TABLE playlists (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    user_id INT NOT NULL,
    is_public BOOLEAN DEFAULT FALSE,
    thumbnail VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Tabela de itens das playlists
CREATE TABLE playlist_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    playlist_id INT NOT NULL,
    content_id INT NOT NULL,
    order_position INT DEFAULT 0,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (playlist_id) REFERENCES playlists(id) ON DELETE CASCADE,
    FOREIGN KEY (content_id) REFERENCES library_content(id) ON DELETE CASCADE
);

-- Tabela de favoritos
CREATE TABLE favorites (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    content_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (content_id) REFERENCES library_content(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_favorite (user_id, content_id)
);

-- Tabela de comentários
CREATE TABLE comments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    content_id INT NOT NULL,
    user_id INT NOT NULL,
    comment TEXT NOT NULL,
    parent_id INT DEFAULT NULL, -- para replies
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (content_id) REFERENCES library_content(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (parent_id) REFERENCES comments(id) ON DELETE CASCADE
);

-- Tabela de configurações do sistema
CREATE TABLE system_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Inserir dados iniciais
INSERT INTO users (name, email, password, role) VALUES 
('Administrador', 'admin@victus.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'), -- password: password
('João Silva', 'joao@example.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

INSERT INTO categories (name, description, color, icon) VALUES 
('Documentários', 'Conteúdo educativo e documentários', '#28a745', 'play-circle'),
('Séries', 'Séries e episódios', '#dc3545', 'tv'),
('Filmes', 'Filmes e longas-metragens', '#ffc107', 'film'),
('Educação', 'Conteúdo educacional', '#17a2b8', 'graduation-cap'),
('Esportes', 'Conteúdo esportivo', '#fd7e14', 'futbol');

INSERT INTO library_content (title, description, thumbnail, video_url, duration, category_id, user_id, views, tags) VALUES 
('Introdução ao Sistema', 'Vídeo explicativo sobre como usar o sistema', 'https://via.placeholder.com/400x225/007bff/ffffff?text=Intro', 'https://sample-videos.com/zip/10/mp4/480/mp4-sample.mp4', 300, 4, 1, 15, JSON_ARRAY('tutorial', 'introdução')),
('Documentário sobre Tecnologia', 'Um fascinante documentário sobre a evolução da tecnologia', 'https://via.placeholder.com/400x225/28a745/ffffff?text=Tech+Doc', 'https://sample-videos.com/zip/10/mp4/720/mp4-sample-2.mp4', 1800, 1, 1, 45, JSON_ARRAY('tecnologia', 'documentário')),
('Aula de Programação', 'Conceitos básicos de programação', 'https://via.placeholder.com/400x225/17a2b8/ffffff?text=Programming', 'https://sample-videos.com/zip/10/mp4/480/mp4-sample-3.mp4', 900, 4, 1, 32, JSON_ARRAY('programação', 'educação'));

INSERT INTO system_settings (setting_key, setting_value, description) VALUES 
('site_name', 'Victus', 'Nome do site'),
('max_video_size', '1073741824', 'Tamanho máximo de vídeo em bytes (1GB)'),
('allowed_video_formats', 'mp4,avi,mov,wmv', 'Formatos de vídeo permitidos'),
('videos_per_page', '12', 'Número de vídeos por página');
