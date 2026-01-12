import React, { useState } from 'react';
import { Card, Row, Col, Divider, Alert, Space, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import CameraKiosk from '../../components/camera/CameraKiosk';
import CameraViewer from '../../components/camera/CameraViewer';
import { useCameraSession } from '../../hooks/useCameraSession';

const CameraDemo: React.FC = () => {
  const { sessionId, resetSession } = useCameraSession();
  const [kioskImage, setKioskImage] = useState<string>('');
  const [viewerImage, setViewerImage] = useState<string>('');

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Card className="mb-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">
              🎥 Démo - Système de Capture Photo en Temps Réel
            </h1>
            <p className="text-gray-600 mb-4">
              Cette page démontre le fonctionnement du système avec les deux interfaces côte à côte
            </p>
            
            <Alert
              message="Session Active"
              description={
                <Space direction="vertical" className="w-full">
                  <div>
                    <strong>ID de Session:</strong>{' '}
                    <code className="bg-gray-200 px-2 py-1 rounded">{sessionId}</code>
                  </div>
                  <Button 
                    icon={<ReloadOutlined />} 
                    onClick={resetSession}
                    size="small"
                  >
                    Nouvelle Session
                  </Button>
                </Space>
              }
              type="info"
              showIcon
              className="max-w-2xl mx-auto"
            />
          </div>
        </Card>

        <Row gutter={[24, 24]}>
          <Col xs={24} lg={12}>
            <Card 
              title={
                <div className="text-center py-2">
                  <div className="text-lg font-bold text-blue-600">
                    👤 CÔTÉ VISITEUR
                  </div>
                  <div className="text-sm text-gray-500">
                    (Station / Kiosk / Tablette)
                  </div>
                </div>
              }
              className="h-full"
              bordered
            >
              <CameraKiosk 
                sessionId={sessionId}
                onImageCaptured={(imageData) => {
                  setKioskImage(imageData);
                }}
              />
              
              {kioskImage && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <p className="text-green-700 font-medium text-center">
                    ✅ Photo reçue côté visiteur
                  </p>
                </div>
              )}
            </Card>
          </Col>

          <Col xs={24} lg={12}>
            <Card 
              title={
                <div className="text-center py-2">
                  <div className="text-lg font-bold text-purple-600">
                    👨‍💼 CÔTÉ RÉCEPTIONNISTE
                  </div>
                  <div className="text-sm text-gray-500">
                    (Dashboard / Bureau)
                  </div>
                </div>
              }
              className="h-full"
              bordered
            >
              <CameraViewer 
                sessionId={sessionId}
                onImageCaptured={(imageData) => {
                  setViewerImage(imageData);
                }}
                autoConnect={true}
              />
              
              {viewerImage && (
                <div className="mt-4 p-4 bg-purple-50 rounded-lg">
                  <p className="text-purple-700 font-medium text-center">
                    ✅ Photo reçue côté réceptionniste
                  </p>
                </div>
              )}
            </Card>
          </Col>
        </Row>

        <Divider />

        <Card title="📝 Instructions">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-lg mb-2">🎯 Comment tester:</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>
                  <strong>Côté Visiteur (gauche):</strong> Cliquez sur "Démarrer la caméra"
                </li>
                <li>
                  <strong>Côté Réceptionniste (droite):</strong> Le flux vidéo apparaît automatiquement
                </li>
                <li>
                  <strong>Réceptionniste:</strong> Ajustez le visiteur si besoin (verbalement)
                </li>
                <li>
                  <strong>Réceptionniste:</strong> Cliquez sur "Capturer la photo" quand prêt
                </li>
                <li>
                  <strong>Les deux côtés:</strong> La photo capturée s'affiche simultanément
                </li>
              </ol>
            </div>

            <Divider />

            <div>
              <h3 className="font-bold text-lg mb-2">🏢 En Production:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>
                  <strong>Station visiteur:</strong> Tablette/PC dédié avec webcam en zone d'accueil
                </li>
                <li>
                  <strong>Réceptionniste:</strong> Dashboard sur son poste de travail
                </li>
                <li>
                  <strong>Connexion:</strong> Via ID de session ou QR Code
                </li>
                <li>
                  <strong>Flux:</strong> Temps réel via Socket.IO (~100-200ms latence)
                </li>
              </ul>
            </div>

            <Divider />

            <div>
              <h3 className="font-bold text-lg mb-2">⚙️ Configuration Technique:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Résolution Vidéo</h4>
                  <p className="text-sm text-gray-700">1280x720 (HD)</p>
                  <p className="text-xs text-gray-500">Modifiable dans CameraKiosk.tsx</p>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Fréquence Streaming</h4>
                  <p className="text-sm text-gray-700">~10 FPS</p>
                  <p className="text-xs text-gray-500">Intervalle de 100ms</p>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">Compression</h4>
                  <p className="text-sm text-gray-700">JPEG 70%</p>
                  <p className="text-xs text-gray-500">PNG pour capture finale</p>
                </div>
                
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">Transport</h4>
                  <p className="text-sm text-gray-700">Socket.IO WebSocket</p>
                  <p className="text-xs text-gray-500">JWT Authentication</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="text-center">
            <h3 className="text-xl font-bold mb-2">🚀 Prêt pour la Production</h3>
            <p className="text-gray-600 mb-4">
              Consultez <code className="bg-white px-2 py-1 rounded">CAMERA_SETUP.md</code> pour les instructions d'intégration complètes
            </p>
            <Space>
              <a href="/kiosk/visitor" target="_blank" rel="noopener noreferrer">
                <Button type="primary">
                  Ouvrir Station Visiteur (Onglet Séparé)
                </Button>
              </a>
              <a href="/receptionist/live-camera" target="_blank" rel="noopener noreferrer">
                <Button type="default">
                  Ouvrir Dashboard Réceptionniste
                </Button>
              </a>
            </Space>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CameraDemo;
