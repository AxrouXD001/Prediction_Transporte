# 🚀 Guía para Subir el Proyecto a GitHub

Esta guía te ayudará a subir tu proyecto de predicción de transporte a GitHub paso a paso.

## 📋 Prerrequisitos

- ✅ Cuenta de GitHub creada
- ✅ Git instalado en tu sistema
- ✅ Proyecto funcionando localmente

## 🔧 Configuración Inicial

### 1. Configurar Git (si es la primera vez)

```bash
# Configurar tu nombre y email
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"

# Verificar configuración
git config --list
```

### 2. Crear Repositorio en GitHub

1. Ve a [github.com](https://github.com) y inicia sesión
2. Haz clic en el botón **"New"** o **"+"** → **"New repository"**
3. Completa la información:
   - **Repository name**: `prediccion-transporte-peru` (o el nombre que prefieras)
   - **Description**: `Sistema de predicción de indicadores de transporte portuario en Iquitos, Perú usando Machine Learning`
   - **Visibility**: Público o Privado (según prefieras)
   - **NO marques** "Add a README file" (ya tienes uno)
   - **NO marques** "Add .gitignore" (ya tienes uno)
   - **NO marques** "Choose a license" (opcional)

4. Haz clic en **"Create repository"**

## 📤 Subir el Proyecto

### Opción 1: Desde la Terminal (Recomendado)

```bash
# Navegar al directorio del proyecto
cd /home/axrou/Prediction_Transporte

# Inicializar repositorio Git (si no está inicializado)
git init

# Agregar todos los archivos al staging
git add .

# Hacer el primer commit
git commit -m "🎉 Initial commit: Sistema de predicción de transporte portuario

- Backend Flask con modelo RandomForestRegressor
- Frontend Laravel + React con interfaz moderna
- Scripts de inicio para Linux y Windows
- Documentación completa y guías de instalación
- API REST para predicciones de transporte"

# Agregar el repositorio remoto (reemplaza TU_USUARIO con tu usuario de GitHub)
git remote add origin https://github.com/TU_USUARIO/prediccion-transporte-peru.git

# Cambiar a la rama principal
git branch -M main

# Subir el proyecto a GitHub
git push -u origin main
```

### Opción 2: Usando GitHub CLI (si lo tienes instalado)

```bash
# Instalar GitHub CLI en Arch Linux
sudo pacman -S github-cli

# Autenticarse
gh auth login

# Crear repositorio y subir
gh repo create prediccion-transporte-peru --public --source=. --remote=origin --push
```

## 🔄 Comandos Git Básicos para el Futuro

### Verificar Estado
```bash
git status
```

### Agregar Cambios
```bash
# Agregar archivos específicos
git add archivo.py

# Agregar todos los cambios
git add .
```

### Hacer Commit
```bash
git commit -m "Descripción de los cambios realizados"
```

### Subir Cambios
```bash
git push origin main
```

### Actualizar desde GitHub
```bash
git pull origin main
```

## 📝 Estructura del Repositorio

Tu repositorio en GitHub tendrá esta estructura:

```
prediccion-transporte-peru/
├── 📄 README.md                    # Documentación principal
├── 📄 INSTALACION.md               # Guía de instalación
├── 📄 GITHUB_SETUP.md              # Esta guía
├── 📄 .gitignore                   # Archivos a ignorar
├── 🐍 app.py                       # Backend Flask
├── 📦 requirements.txt             # Dependencias Python
├── 🚀 start.sh                     # Script Linux/Mac
├── 🚀 start.bat                    # Script Windows
├── 📁 database/
│   └── 🤖 modelo_transporte.joblib # Modelo ML
├── 📁 resources/js/                # Frontend React
├── 📁 routes/                      # Rutas Laravel
└── 📁 [otros archivos del proyecto]
```

## 🏷️ Crear Releases (Opcional)

Para versiones importantes:

```bash
# Crear un tag
git tag -a v1.0.0 -m "Versión 1.0.0 - Sistema completo de predicción"

# Subir el tag
git push origin v1.0.0
```

Luego en GitHub:
1. Ve a **Releases** en tu repositorio
2. Haz clic en **"Create a new release"**
3. Selecciona el tag `v1.0.0`
4. Agrega descripción de la versión
5. Publica el release

## 🔧 Configuraciones Adicionales

### 1. Agregar Badges al README

Puedes agregar badges al inicio de tu README.md:

```markdown
![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Laravel](https://img.shields.io/badge/Laravel-10.x-red.svg)
![React](https://img.shields.io/badge/React-19.x-blue.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)
```

### 2. Configurar GitHub Pages (Opcional)

Para crear una página web del proyecto:

1. Ve a **Settings** → **Pages**
2. Selecciona **"Deploy from a branch"**
3. Elige la rama `main` y carpeta `/docs`
4. Tu sitio estará en: `https://TU_USUARIO.github.io/prediccion-transporte-peru`

### 3. Configurar Issues y Projects

- **Issues**: Para reportar bugs o solicitar features
- **Projects**: Para organizar tareas y seguimiento
- **Wiki**: Para documentación adicional

## 🎯 URLs Importantes

Una vez subido, tendrás:

- **Repositorio**: `https://github.com/TU_USUARIO/prediccion-transporte-peru`
- **Clone URL**: `https://github.com/TU_USUARIO/prediccion-transporte-peru.git`
- **Issues**: `https://github.com/TU_USUARIO/prediccion-transporte-peru/issues`
- **Releases**: `https://github.com/TU_USUARIO/prediccion-transporte-peru/releases`

## 🚨 Solución de Problemas

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/TU_USUARIO/prediccion-transporte-peru.git
```

### Error: "Authentication failed"
```bash
# Usar token de acceso personal
git remote set-url origin https://TU_TOKEN@github.com/TU_USUARIO/prediccion-transporte-peru.git
```

### Error: "Permission denied"
```bash
# Verificar permisos del repositorio
# Asegúrate de que el repositorio sea tuyo o tengas permisos de escritura
```

## 🎉 ¡Listo!

Una vez completado, tu proyecto estará disponible en GitHub con:

- ✅ Código fuente completo
- ✅ Documentación detallada
- ✅ Scripts de instalación
- ✅ Guías para diferentes sistemas operativos
- ✅ Historial de commits
- ✅ Posibilidad de colaboración

**¡Tu proyecto de predicción de transporte ya está en GitHub!** 🚀

---

## 📞 Soporte

Si tienes problemas:

1. **Verifica que Git esté configurado correctamente**
2. **Asegúrate de tener permisos en el repositorio**
3. **Revisa que el .gitignore esté funcionando**
4. **Consulta la documentación de GitHub**

¡Éxito con tu proyecto! 🎯
