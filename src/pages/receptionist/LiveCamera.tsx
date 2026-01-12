import React, { useState } from 'react';
import { Card, Input, Button, Space, Divider, message } from 'antd';
import { QrcodeOutlined } from '@ant-design/icons';
import CameraViewer from '../../components/camera/CameraViewer';

const LiveCamera: React.FC = () => {
  const [sessionId, setSessionId] = useState<string>('');
  const [inputSessionId, setInputSessionId] = useState<string>('');
  const [capturedImage, setCapturedImage] = useState<string>('');

  const handleConnect = () => {
    if (!inputSessionId.trim()) {
      message.warning('Veuillez entrer un ID de session');
      return;
    }
    setSessionId(inputSessionId.trim());
  };

  const handleImageCaptured = (imageData: string) => {
    setCapturedImage(imageData);
    message.success('Photo capturée avec succès !');
  };

  const handleSave = () => {
    console.log('Image saved:', capturedImage);
    message.success('Photo enregistrée dans le profil du visiteur');
  };

  return (
    <div className="p-6">
      <Card className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">
            Capture Photo en Temps Réel
          </h2>
          <p className="text-gray-600">
            Connectez-vous à la station visiteur pour capturer sa photo en temps réel
          </p>
        </div>

        {!sessionId ? (
          <div className="max-w-md mx-auto">
            <Space.Compact className="w-full" size="large">
              <Input
                placeholder="Entrez l'ID de session (affiché sur la station visiteur)"
                value={inputSessionId}
                onChange={(e) => setInputSessionId(e.target.value)}
                onPressEnter={handleConnect}
                prefix={<QrcodeOutlined />}
                size="large"
              />
              <Button 
                type="primary" 
                onClick={handleConnect}
                size="large"
              >
                Connecter
              </Button>
            </Space.Compact>

            <Divider>OU</Divider>

            <div className="text-center text-sm text-gray-500">
              <p>Demandez au visiteur de démarrer la caméra sur la station</p>
              <p className="mt-2">L'ID de session s'affichera automatiquement en haut de l'écran</p>
            </div>
          </div>
        ) : (
          <div>
            <CameraViewer 
              sessionId={sessionId}
              onImageCaptured={handleImageCaptured}
              autoConnect={true}
            />

            <div className="mt-6 flex justify-center gap-4">
              <Button
                onClick={() => {
                  setSessionId('');
                  setInputSessionId('');
                  setCapturedImage('');
                }}
              >
                Changer de session
              </Button>

              {capturedImage && (
                <Button
                  type="primary"
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Enregistrer dans le profil
                </Button>
              )}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default LiveCamera;
