# 🚀 Guía de Instalación - Predicción de Transporte

Esta guía te ayudará a instalar y ejecutar el sistema de predicción de transporte tanto en **Arch Linux** como en **Windows**.

## 📋 Requisitos del Sistema

### Requisitos Comunes
- **Python 3.8+** (para el backend Flask)
- **Node.js 16+** (para el frontend React)
- **PHP 8.1+** (para Laravel)
- **Composer** (gestor de dependencias de PHP)
- **Git** (para clonar el repositorio)

---

## 🐧 Instalación en Arch Linux

### 1. Instalar Dependencias del Sistema

```bash
# Actualizar el sistema
sudo pacman -Syu

# Instalar Python, Node.js, PHP y Composer
sudo pacman -S python python-pip nodejs npm php composer git

# Verificar instalaciones
python --version    # Debe mostrar Python 3.8+
node --version      # Debe mostrar Node.js 16+
php --version       # Debe mostrar PHP 8.1+
composer --version  # Debe mostrar Composer
```

### 2. Clonar el Repositorio

```bash
git clone <repository-url>
cd Prediction_Transporte
```

### 3. Configurar el Proyecto

```bash
# Hacer el script ejecutable
chmod +x start.sh

# Ejecutar el script de inicio (esto instalará todo automáticamente)
./start.sh
```

**¡Eso es todo!** El script `start.sh` se encarga de:
- Crear el entorno virtual de Python
- Instalar dependencias del backend
- Instalar dependencias del frontend
- Compilar los assets
- Iniciar ambos servidores

---

## 🪟 Instalación en Windows

### 1. Instalar Dependencias del Sistema

#### Python
1. Ve a [python.org](https://python.org)
2. Descarga Python 3.8+ para Windows
3. **IMPORTANTE**: Durante la instalación, marca "Add Python to PATH"
4. Verifica la instalación:
   ```cmd
   python --version
   pip --version
   ```

#### Node.js
1. Ve a [nodejs.org](https://nodejs.org)
2. Descarga la versión LTS (16+)
3. Ejecuta el instalador con configuración por defecto
4. Verifica la instalación:
   ```cmd
   node --version
   npm --version
   ```

#### PHP
1. Ve a [php.net](https://php.net/downloads.php)
2. Descarga PHP 8.1+ para Windows
3. Extrae en `C:\php`
4. Agrega `C:\php` al PATH del sistema
5. Verifica la instalación:
   ```cmd
   php --version
   ```

#### Composer
1. Ve a [getcomposer.org](https://getcomposer.org/download/)
2. Descarga e instala Composer para Windows
3. Verifica la instalación:
   ```cmd
   composer --version
   ```

#### Git
1. Ve a [git-scm.com](https://git-scm.com/download/win)
2. Descarga e instala Git para Windows
3. Verifica la instalación:
   ```cmd
   git --version
   ```

### 2. Clonar el Repositorio

```cmd
git clone <repository-url>
cd Prediction_Transporte
```

### 3. Configurar el Proyecto

```cmd
# Ejecutar el script de inicio
start.bat
```

**¡Eso es todo!** El script `start.bat` se encarga de:
- Crear el entorno virtual de Python
- Instalar dependencias del backend
- Instalar dependencias del frontend
- Compilar los assets
- Iniciar ambos servidores en ventanas separadas

---

## 🎯 Ejecución Manual (Opcional)

Si prefieres ejecutar los servidores manualmente:

### Backend (Flask)
```bash
# Linux/Mac
source venv/bin/activate
python app.py

# Windows
venv\Scripts\activate.bat
python app.py
```

### Frontend (Laravel)
```bash
# Ambos sistemas
php artisan serve
```

---

## 🌐 URLs del Sistema

Una vez iniciado, el sistema estará disponible en:

- **Frontend (Laravel + React)**: http://localhost:8000
- **Backend API (Flask)**: http://localhost:5000
- **Predicción de Transporte**: http://localhost:8000/transporte-prediction

### Endpoints de la API

- `GET /health` - Estado del servicio
- `GET /model-info` - Información del modelo
- `POST /predict` - Realizar predicción

---

## 🔧 Solución de Problemas

### Problemas Comunes en Arch Linux

#### Error: "python3: command not found"
```bash
# Instalar Python
sudo pacman -S python

# Crear enlace simbólico si es necesario
sudo ln -s /usr/bin/python3 /usr/bin/python
```

#### Error: "npm: command not found"
```bash
# Instalar Node.js y npm
sudo pacman -S nodejs npm
```

#### Error de permisos en el script
```bash
# Hacer el script ejecutable
chmod +x start.sh
```

### Problemas Comunes en Windows

#### Error: "python is not recognized"
- Asegúrate de que Python esté en el PATH
- Reinicia la terminal después de instalar Python
- Verifica que hayas marcado "Add Python to PATH" durante la instalación

#### Error: "php is not recognized"
- Agrega la carpeta de PHP al PATH del sistema
- Reinicia la terminal después de modificar el PATH

#### Error: "composer is not recognized"
- Reinstala Composer y asegúrate de que esté en el PATH
- Reinicia la terminal

#### Error de permisos de ejecución
- Ejecuta la terminal como administrador si es necesario
- Verifica que el antivirus no esté bloqueando los scripts

---

## 📞 Soporte

Si encuentras problemas:

1. **Verifica que todas las dependencias estén instaladas correctamente**
2. **Revisa que los puertos 5000 y 8000 estén libres**
3. **Asegúrate de que el archivo `database/modelo_transporte.joblib` exista**
4. **Revisa los logs de error en la terminal**

---

## 🎉 ¡Listo!

Una vez completada la instalación, podrás:

- ✅ Acceder al sistema desde tu navegador
- ✅ Realizar predicciones de transporte
- ✅ Ver información del modelo de ML
- ✅ Usar la API REST para integraciones

**¡Disfruta usando el sistema de predicción de transporte!** 🚀
