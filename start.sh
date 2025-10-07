#!/bin/bash

# Script de inicio para el proyecto de Predicción de Transporte
# Este script inicia tanto el backend Flask como el frontend Laravel

echo "🚀 Iniciando proyecto de Predicción de Transporte en Perú"
echo "=================================================="

# Verificar si el entorno virtual existe
if [ ! -d "venv" ]; then
    echo "❌ Entorno virtual no encontrado. Creando..."
    python3 -m venv venv
    echo "✅ Entorno virtual creado"
fi

# Activar entorno virtual e instalar dependencias
echo "📦 Instalando dependencias del backend..."
source venv/bin/activate
pip install -r requirements.txt

# Verificar si el modelo existe
if [ ! -f "database/modelo_transporte.joblib" ]; then
    echo "❌ Modelo no encontrado en database/modelo_transporte.joblib"
    echo "   Asegúrate de que el archivo del modelo esté en la ubicación correcta"
    exit 1
fi

# Instalar dependencias del frontend
echo "📦 Instalando dependencias del frontend..."
npm install

# Compilar assets
echo "🔨 Compilando assets del frontend..."
npm run build

echo ""
echo "🎯 Iniciando servidores..."
echo ""

# Función para limpiar procesos al salir
cleanup() {
    echo ""
    echo "🛑 Deteniendo servidores..."
    kill $FLASK_PID $LARAVEL_PID 2>/dev/null
    exit 0
}

# Capturar señales de interrupción
trap cleanup SIGINT SIGTERM

# Iniciar Flask en background
echo "🐍 Iniciando servidor Flask (Backend) en puerto 5000..."
source venv/bin/activate
python app.py &
FLASK_PID=$!

# Esperar un momento para que Flask se inicie
sleep 3

# Verificar que Flask esté funcionando
if curl -s http://localhost:5000/health > /dev/null; then
    echo "✅ Backend Flask iniciado correctamente"
else
    echo "❌ Error al iniciar el backend Flask"
    exit 1
fi

# Iniciar Laravel en background
echo "🐘 Iniciando servidor Laravel (Frontend) en puerto 8000..."
php artisan serve &
LARAVEL_PID=$!

# Esperar un momento para que Laravel se inicie
sleep 3

echo ""
echo "🎉 ¡Servidores iniciados correctamente!"
echo ""
echo "📍 URLs disponibles:"
echo "   Frontend (Laravel + React): http://localhost:8000"
echo "   Backend API (Flask):        http://localhost:5000"
echo "   Predicción de Transporte:   http://localhost:8000/transporte-prediction"
echo ""
echo "🔧 Endpoints de la API:"
echo "   GET  /health       - Estado del servicio"
echo "   GET  /model-info   - Información del modelo"
echo "   POST /predict      - Realizar predicción"
echo ""
echo "💡 Para detener los servidores, presiona Ctrl+C"
echo ""

# Mantener el script ejecutándose
wait
