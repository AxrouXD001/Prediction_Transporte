@echo off
REM Script de inicio para el proyecto de Predicción de Transporte en Windows
REM Este script inicia tanto el backend Flask como el frontend Laravel

echo 🚀 Iniciando proyecto de Predicción de Transporte en Perú
echo ==================================================

REM Verificar si Python está instalado
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python no está instalado o no está en el PATH
    echo    Por favor instala Python 3.8+ desde https://python.org
    pause
    exit /b 1
)

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js no está instalado o no está en el PATH
    echo    Por favor instala Node.js 16+ desde https://nodejs.org
    pause
    exit /b 1
)

REM Verificar si PHP está instalado
php --version >nul 2>&1
if errorlevel 1 (
    echo ❌ PHP no está instalado o no está en el PATH
    echo    Por favor instala PHP 8.1+ desde https://php.net
    pause
    exit /b 1
)

REM Verificar si Composer está instalado
composer --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Composer no está instalado o no está en el PATH
    echo    Por favor instala Composer desde https://getcomposer.org
    pause
    exit /b 1
)

REM Verificar si el entorno virtual existe
if not exist "venv" (
    echo ❌ Entorno virtual no encontrado. Creando...
    python -m venv venv
    echo ✅ Entorno virtual creado
)

REM Activar entorno virtual e instalar dependencias
echo 📦 Instalando dependencias del backend...
call venv\Scripts\activate.bat
pip install -r requirements.txt

REM Verificar si el modelo existe
if not exist "database\modelo_transporte.joblib" (
    echo ❌ Modelo no encontrado en database\modelo_transporte.joblib
    echo    Asegúrate de que el archivo del modelo esté en la ubicación correcta
    pause
    exit /b 1
)

REM Instalar dependencias del frontend
echo 📦 Instalando dependencias del frontend...
npm install

REM Compilar assets
echo 🔨 Compilando assets del frontend...
npm run build

echo.
echo 🎯 Iniciando servidores...
echo.

REM Iniciar Flask en una nueva ventana
echo 🐍 Iniciando servidor Flask (Backend) en puerto 5000...
start "Flask Backend" cmd /k "venv\Scripts\activate.bat && python app.py"

REM Esperar un momento para que Flask se inicie
timeout /t 5 /nobreak >nul

REM Iniciar Laravel en una nueva ventana
echo 🐘 Iniciando servidor Laravel (Frontend) en puerto 8000...
start "Laravel Frontend" cmd /k "php artisan serve"

REM Esperar un momento para que Laravel se inicie
timeout /t 5 /nobreak >nul

echo.
echo 🎉 ¡Servidores iniciados correctamente!
echo.
echo 📍 URLs disponibles:
echo    Frontend (Laravel + React): http://localhost:8000
echo    Backend API (Flask):        http://localhost:5000
echo    Predicción de Transporte:   http://localhost:8000/transporte-prediction
echo.
echo 🔧 Endpoints de la API:
echo    GET  /health       - Estado del servicio
echo    GET  /model-info   - Información del modelo
echo    POST /predict      - Realizar predicción
echo.
echo 💡 Los servidores se ejecutan en ventanas separadas
echo    Para detener los servidores, cierra las ventanas de comandos
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
