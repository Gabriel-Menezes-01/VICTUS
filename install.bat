@echo off
echo =====================================
echo    VICTUS - INSTALACAO AUTOMATICA
echo =====================================
echo.

echo [1/5] Verificando PHP...
php --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: PHP nao encontrado. Instale o PHP primeiro.
    pause
    exit /b 1
)
echo PHP encontrado!

echo.
echo [2/5] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js nao encontrado. Instale o Node.js primeiro.
    pause
    exit /b 1
)
echo Node.js encontrado!

echo.
echo [3/5] Instalando dependencias PHP...
cd api
if exist composer.phar (
    php composer.phar install
) else (
    composer install
)
cd ..

echo.
echo [4/5] Instalando dependencias React...
cd frontend
npm install
cd ..

echo.
echo [5/5] Configuracao da base de dados...
echo.
echo IMPORTANTE: Certifique-se de:
echo 1. Ter o WAMP/XAMPP a correr
echo 2. Importar o ficheiro database/victus_db.sql no MySQL
echo 3. Configurar as credenciais em api/config/config.php
echo.

echo =====================================
echo         INSTALACAO COMPLETA!
echo =====================================
echo.
echo Para iniciar o sistema:
echo 1. Frontend: cd frontend ^&^& npm start
echo 2. API: Certifique-se que o WAMP/XAMPP esta a correr
echo 3. Acesse: http://localhost:3000
echo.
echo Contas de demonstracao:
echo - admin@victus.com / password
echo - joao@example.com / password
echo.
pause
