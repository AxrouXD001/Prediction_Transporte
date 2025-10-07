import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface PredictionResult {
  prediccion: number;
  entrada: {
    año: number;
    mes: number;
    mes_nombre: string;
  };
  modelo: {
    tipo: string;
    caracteristicas_utilizadas: string[];
  };
  timestamp: string;
}

interface ModelInfo {
  model_type: string;
  n_features: number;
  feature_names: string[];
  feature_importance: number[];
  description: string;
}

const TransportePrediction: React.FC = () => {
  const [año, setAño] = useState<number>(2024);
  const [mes, setMes] = useState<number>(6);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);

  const meses = [
    { value: 1, label: 'Enero' },
    { value: 2, label: 'Febrero' },
    { value: 3, label: 'Marzo' },
    { value: 4, label: 'Abril' },
    { value: 5, label: 'Mayo' },
    { value: 6, label: 'Junio' },
    { value: 7, label: 'Julio' },
    { value: 8, label: 'Agosto' },
    { value: 9, label: 'Septiembre' },
    { value: 10, label: 'Octubre' },
    { value: 11, label: 'Noviembre' },
    { value: 12, label: 'Diciembre' }
  ];

  const fetchModelInfo = async () => {
    try {
      const response = await fetch('http://localhost:5000/model-info');
      if (response.ok) {
        const data = await response.json();
        setModelInfo(data);
      }
    } catch (err) {
      console.error('Error al obtener información del modelo:', err);
    }
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          año: año,
          mes: mes
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error en la predicción');
      }

      const data = await response.json();
      setPrediction(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchModelInfo();
  }, []);

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('es-PE', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(num);
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Predicción de Indicadores de Transporte
        </h1>
        <p className="text-gray-600">
          Sistema de predicción para indicadores de transporte portuario en Iquitos, Perú
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulario de Predicción */}
        <Card>
          <CardHeader>
            <CardTitle>Realizar Predicción</CardTitle>
            <CardDescription>
              Ingrese el año y mes para obtener la predicción del indicador de transporte
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="año">Año</Label>
              <Input
                id="año"
                type="number"
                min="2020"
                max="2030"
                value={año}
                onChange={(e) => setAño(parseInt(e.target.value) || 2024)}
                placeholder="2024"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mes">Mes</Label>
              <Select value={mes.toString()} onValueChange={(value) => setMes(parseInt(value))}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione un mes" />
                </SelectTrigger>
                <SelectContent>
                  {meses.map((mes) => (
                    <SelectItem key={mes.value} value={mes.value.toString()}>
                      {mes.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={handlePredict} 
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Prediciendo...' : 'Realizar Predicción'}
            </Button>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Resultado de la Predicción */}
        <Card>
          <CardHeader>
            <CardTitle>Resultado de la Predicción</CardTitle>
            <CardDescription>
              {prediction ? 'Predicción realizada exitosamente' : 'Complete el formulario para ver la predicción'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {prediction ? (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {formatNumber(prediction.prediccion)}
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    Indicador de Transporte
                  </Badge>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Parámetros de Entrada:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Año:</span>
                      <span className="ml-2 font-medium">{prediction.entrada.año}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Mes:</span>
                      <span className="ml-2 font-medium">{prediction.entrada.mes_nombre}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900">Información del Modelo:</h4>
                  <div className="text-sm space-y-1">
                    <div>
                      <span className="text-gray-600">Tipo:</span>
                      <span className="ml-2 font-medium">{prediction.modelo.tipo}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Timestamp:</span>
                      <span className="ml-2 font-medium">
                        {new Date(prediction.timestamp).toLocaleString('es-PE')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <p>No hay predicción disponible</p>
                <p className="text-sm">Complete el formulario y haga clic en "Realizar Predicción"</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Información del Modelo */}
      {modelInfo && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Información del Modelo</CardTitle>
            <CardDescription>
              Detalles técnicos del modelo de machine learning utilizado
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">Características del Modelo:</h4>
                <div className="text-sm space-y-1">
                  <div>
                    <span className="text-gray-600">Tipo:</span>
                    <span className="ml-2 font-medium">{modelInfo.model_type}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Número de características:</span>
                    <span className="ml-2 font-medium">{modelInfo.n_features}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">Características Utilizadas:</h4>
                <div className="flex flex-wrap gap-1">
                  {modelInfo.feature_names?.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <h4 className="font-semibold text-gray-900">Importancia de Características:</h4>
              <div className="space-y-2">
                {modelInfo.feature_names?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600 w-32 truncate">{feature}:</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(modelInfo.feature_importance[index] * 100)}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12 text-right">
                      {(modelInfo.feature_importance[index] * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TransportePrediction;
