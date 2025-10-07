"""
Configuración para el proyecto de Predicción de Transporte
"""

import os

class Config:
    """Configuración base"""
    
    # Configuración del servidor Flask
    HOST = os.getenv('FLASK_HOST', '0.0.0.0')
    PORT = int(os.getenv('FLASK_PORT', 5000))
    DEBUG = os.getenv('FLASK_DEBUG', 'true').lower() == 'true'
    
    # Configuración del modelo
    MODEL_PATH = os.getenv('MODEL_PATH', 'database/modelo_transporte.joblib')
    
    # Configuración de CORS
    CORS_ORIGINS = os.getenv('CORS_ORIGINS', 'http://localhost:8000,http://127.0.0.1:8000').split(',')
    
    # Configuración de la aplicación
    APP_NAME = "Predicción de Transporte en Perú"
    APP_VERSION = "1.0.0"
    
    # Configuración de validación
    MIN_YEAR = 2020
    MAX_YEAR = 2030
    MIN_MONTH = 1
    MAX_MONTH = 12

class DevelopmentConfig(Config):
    """Configuración para desarrollo"""
    DEBUG = True

class ProductionConfig(Config):
    """Configuración para producción"""
    DEBUG = False

# Configuración por defecto
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}
