# 🚢 Predicción de Indicadores de Transporte en Perú

[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://python.org)
[![Laravel](https://img.shields.io/badge/Laravel-10.x-red.svg)](https://laravel.com)
[![React](https://img.shields.io/badge/React-19.x-blue.svg)](https://reactjs.org)
[![Flask](https://img.shields.io/badge/Flask-3.1+-green.svg)](https://flask.palletsprojects.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Este proyecto implementa un sistema completo de Machine Learning para la predicción de indicadores de transporte portuario en Iquitos, Perú, utilizando un modelo RandomForestRegressor entrenado con datos históricos.

> 📖 **Guía de GitHub**: Ver [GITHUB_SETUP.md](GITHUB_SETUP.md) para subir el proyecto a GitHub

## 🚀 Características

- **Backend Flask**: API REST para servir el modelo de ML
- **Frontend React**: Interfaz de usuario moderna y responsiva
- **Modelo ML**: RandomForestRegressor para predicciones de transporte
- **Integración completa**: Frontend y backend completamente integrados
- **Documentación API**: Endpoints documentados con información del modelo

## 📋 Requisitos

- Python 3.8+
- Node.js 16+
- PHP 8.1+
- Composer
- NPM/Yarn

## 🛠️ Instalación

### 🚀 Inicio Rápido

#### En Arch Linux:
```bash
git clone https://github.com/TU_USUARIO/prediccion-transporte-peru.git
cd prediccion-transporte-peru
chmod +x start.sh
./start.sh
```

#### En Windows:
```cmd
git clone https://github.com/TU_USUARIO/prediccion-transporte-peru.git
cd prediccion-transporte-peru
start.bat
```

> 🔗 **Reemplaza `TU_USUARIO`** con tu nombre de usuario de GitHub

**¡Eso es todo!** Los scripts se encargan de instalar todas las dependencias y iniciar los servidores automáticamente.

### 📋 Requisitos Previos

#### Arch Linux:
```bash
sudo pacman -S python python-pip nodejs npm php composer git
```

#### Windows:
- **Python 3.8+**: [python.org](https://python.org) (marcar "Add to PATH")
- **Node.js 16+**: [nodejs.org](https://nodejs.org)
- **PHP 8.1+**: [php.net](https://php.net) (agregar al PATH)
- **Composer**: [getcomposer.org](https://getcomposer.org)
- **Git**: [git-scm.com](https://git-scm.com)

> 📖 **Guía detallada**: Ver [INSTALACION.md](INSTALACION.md) para instrucciones paso a paso

### 🔧 Instalación Manual (Opcional)

#### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd Prediction_Transporte
```

#### 2. Configurar el Backend (Flask)
```bash
# Crear entorno virtual
python3 -m venv venv

# Activar entorno virtual
source venv/bin/activate  # En Linux/Mac
# o
venv\Scripts\activate     # En Windows

# Instalar dependencias
pip install -r requirements.txt
```

#### 3. Configurar el Frontend (Laravel + React)
```bash
# Instalar dependencias de PHP
composer install

# Instalar dependencias de Node.js
npm install

# Configurar variables de entorno
cp .env.example .env
php artisan key:generate

# Compilar assets
npm run build
```

## 🚀 Uso

### 🎯 Inicio Automático (Recomendado)

#### Arch Linux:
```bash
./start.sh
```

#### Windows:
```cmd
start.bat
```

Los scripts iniciarán automáticamente:
- ✅ Backend Flask en `http://localhost:5000`
- ✅ Frontend Laravel en `http://localhost:8000`
- ✅ Predicción de Transporte en `http://localhost:8000/transporte-prediction`

### 🔧 Inicio Manual

#### Iniciar el Backend Flask

```bash
# Activar entorno virtual
source venv/bin/activate  # Linux/Mac
# o
venv\Scripts\activate     # Windows

# Iniciar servidor Flask
python app.py
```

El servidor Flask estará disponible en `http://localhost:5000`

#### Iniciar el Frontend Laravel

```bash
# Iniciar servidor Laravel
php artisan serve
```

El servidor Laravel estará disponible en `http://localhost:8000`

## 📊 API Endpoints

### GET `/`
Información general de la API

### GET `/health`
Estado de salud del servicio y modelo

### GET `/model-info`
Información detallada del modelo de ML

**Respuesta:**
```json
{
  "model_type": "RandomForestRegressor",
  "n_features": 5,
  "feature_names": [
    "ANIO",
    "MES", 
    "CONCESION_TERMINAL PORTUARIO DE IQUITOS",
    "ENTIDAD PRESTADORA_EMPRESA NACIONAL DE PUERTOS S.A. - ENAPU S.A.",
    "PUERTO_IQUITOS"
  ],
  "feature_importance": [0.465, 0.535, 0.0, 0.0, 0.0],
  "description": "Modelo de predicción para indicadores de transporte portuario en Iquitos, Perú"
}
```

### POST `/predict`
Realizar predicción

**Request:**
```json
{
  "año": 2024,
  "mes": 6
}
```

**Response:**
```json
{
  "prediccion": 14113.46,
  "entrada": {
    "año": 2024,
    "mes": 6,
    "mes_nombre": "June"
  },
  "modelo": {
    "tipo": "RandomForestRegressor",
    "caracteristicas_utilizadas": ["ANIO", "MES", "..."]
  },
  "timestamp": "2025-10-06T22:02:31.509015"
}
```

## 🧠 Modelo de Machine Learning

### Características del Modelo

- **Tipo**: RandomForestRegressor
- **Características**: 5 features
- **Características principales**: Año (46.5%) y Mes (53.5%)
- **Objetivo**: Predicción de indicadores de transporte portuario

### Características Utilizadas

1. **ANIO**: Año de la predicción
2. **MES**: Mes de la predicción  
3. **CONCESION_TERMINAL PORTUARIO DE IQUITOS**: Terminal portuario
4. **ENTIDAD PRESTADORA_EMPRESA NACIONAL DE PUERTOS S.A. - ENAPU S.A.**: Entidad prestadora
5. **PUERTO_IQUITOS**: Puerto específico

## 🎨 Frontend

### Componentes Principales

- **TransportePrediction**: Componente principal con formulario y resultados
- **Formulario de Predicción**: Campos para año y mes
- **Visualización de Resultados**: Muestra predicción y metadatos
- **Información del Modelo**: Detalles técnicos del modelo ML

### Características de la UI

- Diseño responsivo con Tailwind CSS
- Formulario con validación
- Visualización de importancia de características
- Manejo de errores y estados de carga
- Integración con el sistema de navegación de Laravel

## 📁 Estructura del Proyecto

```
prediccion-transporte-peru/
├── 📄 README.md                    # Documentación principal
├── 📄 INSTALACION.md               # Guía detallada de instalación
├── 📄 GITHUB_SETUP.md              # Guía para subir a GitHub
├── 📄 .gitignore                   # Archivos a ignorar
├── 🐍 app.py                       # Backend Flask
├── 📦 requirements.txt             # Dependencias Python
├── 🚀 start.sh                     # Script de inicio Linux/Mac
├── 🚀 start.bat                    # Script de inicio Windows
├── 📁 database/
│   └── 🤖 modelo_transporte.joblib # Modelo ML entrenado
├── 📁 resources/js/                # Frontend React
│   ├── components/
│   │   └── transporte-prediction.tsx
│   ├── pages/
│   │   └── transporte-prediction.tsx
│   └── routes/
│       └── index.ts
├── 📁 routes/
│   └── web.php                    # Rutas Laravel
└── 📁 [otros archivos del proyecto]
```

## 🚀 Scripts de Inicio

### Arch Linux (`start.sh`)
- ✅ Verifica e instala dependencias automáticamente
- ✅ Crea entorno virtual de Python
- ✅ Instala dependencias del backend y frontend
- ✅ Compila assets de React
- ✅ Inicia ambos servidores en paralelo
- ✅ Maneja señales de interrupción (Ctrl+C)

### Windows (`start.bat`)
- ✅ Verifica que todas las dependencias estén instaladas
- ✅ Crea entorno virtual de Python
- ✅ Instala dependencias del backend y frontend
- ✅ Compila assets de React
- ✅ Inicia servidores en ventanas separadas
- ✅ Proporciona URLs y endpoints disponibles

## 🔧 Desarrollo

### Agregar Nuevas Características

1. **Modificar el modelo**: Actualizar `modelo_transporte.joblib`
2. **Actualizar API**: Modificar `app.py` para nuevas características
3. **Actualizar Frontend**: Modificar componentes React
4. **Actualizar rutas**: Agregar nuevas rutas en Laravel

### Testing

```bash
# Probar API con curl
curl -X POST http://localhost:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"año": 2024, "mes": 6}'

# Verificar estado
curl http://localhost:5000/health
```

## 📈 Métricas del Modelo

- **Error Cuadrático Medio (MSE)**: Disponible en el modelo original
- **Coeficiente de Determinación (R²)**: Disponible en el modelo original
- **Importancia de Características**: Año (46.5%), Mes (53.5%)

## 🚀 Despliegue

### Backend (Flask)

```bash
# Usando Gunicorn para producción
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (Laravel)

```bash
# Compilar para producción
npm run build

# Configurar servidor web (Nginx/Apache)
# Configurar variables de entorno de producción
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

Para preguntas o soporte, contactar al equipo de desarrollo.

---

**Nota**: Este proyecto fue desarrollado como parte de un taller de Machine Learning aplicado a datos de transporte en Perú, siguiendo las mejores prácticas de desarrollo web y ML.
