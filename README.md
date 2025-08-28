# Victus - Sistema de Biblioteca de Vídeos

Um sistema completo de gestão e reprodução de vídeos desenvolvido com PHP (API) e React (Frontend).

## 🚀 Funcionalidades

### ✅ Sistema de Autenticação
- Login e registo de utilizadores
- Autenticação JWT
- Proteção de rotas
- Gestão de sessões

### ✅ Dashboard
- Estatísticas do utilizador
- Vídeos recentes
- Categorias populares
- Atividade recente
- Design responsivo seguindo o figma

### ✅ Biblioteca de Vídeos
- Listagem de vídeos com paginação
- Filtros por categoria
- Pesquisa por título
- Ordenação personalizada
- Visualização em grid/lista

### ✅ Reprodutor de Vídeo
- Player customizado com controles
- Progresso de visualização
- Vídeos relacionados
- Sistema de comentários
- Favoritos

### ✅ Base de Dados
- Estrutura completa MySQL
- Relacionamentos otimizados
- Dados de exemplo incluídos

## 🛠️ Tecnologias Utilizadas

### Backend (API)
- **PHP 7.4+** - Linguagem principal
- **MySQL/MariaDB** - Base de dados
- **JWT** - Autenticação
- **PDO** - Abstração de base de dados

### Frontend
- **React 18** - Framework principal
- **React Router** - Roteamento
- **Axios** - Cliente HTTP
- **Lucide React** - Ícones
- **CSS Modules** - Estilização

## 📦 Instalação

### 1. Configurar Base de Dados
```sql
-- Importar o ficheiro database/victus_db.sql no MySQL
mysql -u root -p < database/victus_db.sql
```

### 2. Configurar API (Backend)
```bash
cd api
composer install  # Instalar dependências PHP
```

Configurar `api/config/config.php` com as suas credenciais de base de dados.

### 3. Configurar Frontend
```bash
cd frontend
npm install     # Instalar dependências
npm start      # Iniciar servidor de desenvolvimento
```

## 🌐 URLs de Acesso

- **Frontend**: http://localhost:3000
- **API**: http://localhost/Victus/api
- **Base de dados**: Configurar no WAMP/XAMPP

## 👤 Contas de Demonstração

### Administrador
- **Email**: admin@victus.com
- **Password**: password

### Utilizador Normal
- **Email**: joao@example.com
- **Password**: password

## 📱 Design Responsivo

O sistema foi desenvolvido seguindo os designs do Figma fornecidos:
- ✅ Login page
- ✅ Dashboard
- ✅ Biblioteca
- ✅ Reprodutor de vídeo

## 🔧 Configuração do Servidor

### Requisitos
- PHP 7.4+
- MySQL 5.7+
- Apache com mod_rewrite ativado
- Node.js 16+ (para desenvolvimento frontend)

### Estrutura de Diretorias
```
Victus/
├── api/                    # Backend PHP
│   ├── config/            # Configurações
│   ├── core/              # Classes principais
│   ├── endpoints/         # Endpoints da API
│   └── vendor/            # Dependências Composer
├── frontend/              # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── contexts/      # Context API
│   │   ├── pages/         # Páginas
│   │   └── services/      # Serviços API
│   └── public/
├── database/              # Scripts SQL
└── uploads/               # Uploads de ficheiros
```

## 🔒 Segurança

- Passwords hasheadas com bcrypt
- Tokens JWT com expiração
- Validação de dados server-side
- Proteção contra SQL injection
- Headers CORS configurados

## 📊 Base de Dados

### Tabelas Principais
- `users` - Utilizadores do sistema
- `library_content` - Vídeos e conteúdos
- `categories` - Categorias de vídeos
- `video_playback` - Progresso de visualização
- `favorites` - Vídeos favoritos
- `comments` - Sistema de comentários

## 🎯 Próximas Funcionalidades

- [ ] Upload de vídeos
- [ ] Sistema de playlists
- [ ] Notificações
- [ ] Análise de métricas
- [ ] Sistema de avaliações
- [ ] Chat em tempo real

## 📞 Suporte

Para questões técnicas ou suporte, contacte o desenvolvedor.

---

**Desenvolvido com ❤️ para o projeto Victus**
