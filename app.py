from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
from datetime import datetime
import warnings
import os
from config import config

# Suprimir warnings de versiones de scikit-learn
warnings.filterwarnings('ignore')

# Configuración
config_name = os.getenv('FLASK_ENV', 'default')
app_config = config[config_name]

app = Flask(__name__)
app.config.from_object(app_config)

# Configurar CORS
CORS(app, origins=app_config.CORS_ORIGINS)

# Cargar el modelo
try:
    model = joblib.load(app_config.MODEL_PATH)
    print(f"Modelo cargado exitosamente desde: {app_config.MODEL_PATH}")
except Exception as e:
    print(f"Error al cargar el modelo: {e}")
    model = None

@app.route('/')
def home():
    return jsonify({
        "message": "API de Predicción de Transporte en Perú",
        "version": "1.0.0",
        "endpoints": {
            "/predict": "POST - Realizar predicción",
            "/model-info": "GET - Información del modelo"
        }
    })

@app.route('/model-info', methods=['GET'])
def model_info():
    if model is None:
        return jsonify({"error": "Modelo no disponible"}), 500
    
    return jsonify({
        "model_type": str(type(model).__name__),
        "n_features": model.n_features_in_,
        "feature_names": model.feature_names_in_.tolist() if hasattr(model, 'feature_names_in_') and model.feature_names_in_ is not None else None,
        "feature_importance": model.feature_importances_.tolist(),
        "description": "Modelo de predicción para indicadores de transporte portuario en Iquitos, Perú"
    })

@app.route('/predict', methods=['POST'])
def predict():
    if model is None:
        return jsonify({"error": "Modelo no disponible"}), 500
    
    try:
        # Obtener datos del request
        data = request.get_json()
        
        # Validar que se proporcionen los datos necesarios
        if not data:
            return jsonify({"error": "No se proporcionaron datos"}), 400
        
        # Extraer año y mes
        año = data.get('año')
        mes = data.get('mes')
        
        if año is None or mes is None:
            return jsonify({"error": "Se requieren los campos 'año' y 'mes'"}), 400
        
        # Validar rangos usando configuración
        if not (app_config.MIN_YEAR <= año <= app_config.MAX_YEAR):
            return jsonify({"error": f"El año debe estar entre {app_config.MIN_YEAR} y {app_config.MAX_YEAR}"}), 400
        
        if not (app_config.MIN_MONTH <= mes <= app_config.MAX_MONTH):
            return jsonify({"error": f"El mes debe estar entre {app_config.MIN_MONTH} y {app_config.MAX_MONTH}"}), 400
        
        # Crear el array de características según el modelo
        # El modelo espera: ['ANIO', 'MES', 'CONCESION_TERMINAL PORTUARIO DE IQUITOS', 
        # 'ENTIDAD PRESTADORA_EMPRESA NACIONAL DE PUERTOS S.A. - ENAPU S.A.', 'PUERTO_IQUITOS']
        features = np.array([
            año,  # ANIO
            mes,  # MES
            1,    # CONCESION_TERMINAL PORTUARIO DE IQUITOS (asumimos 1 para Iquitos)
            1,    # ENTIDAD PRESTADORA_EMPRESA NACIONAL DE PUERTOS S.A. - ENAPU S.A. (asumimos 1 para ENAPU)
            1     # PUERTO_IQUITOS (asumimos 1 para Iquitos)
        ]).reshape(1, -1)
        
        # Realizar predicción
        prediction = model.predict(features)[0]
        
        # Obtener información adicional
        mes_nombre = datetime(año, mes, 1).strftime('%B')
        
        return jsonify({
            "prediccion": float(prediction),
            "entrada": {
                "año": año,
                "mes": mes,
                "mes_nombre": mes_nombre
            },
            "modelo": {
                "tipo": str(type(model).__name__),
                "caracteristicas_utilizadas": model.feature_names_in_.tolist() if hasattr(model, 'feature_names_in_') and model.feature_names_in_ is not None else None
            },
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({"error": f"Error en la predicción: {str(e)}"}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status": "healthy",
        "model_loaded": model is not None,
        "timestamp": datetime.now().isoformat()
    })

if __name__ == '__main__':
    print(f"Iniciando servidor Flask...")
    print(f"Configuración: {config_name}")
    print(f"Modelo cargado: {model is not None}")
    print(f"Servidor: http://{app_config.HOST}:{app_config.PORT}")
    app.run(debug=app_config.DEBUG, host=app_config.HOST, port=app_config.PORT)
