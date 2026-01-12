import React, { useRef, useEffect, useState } from 'react';
import { Card, Button, Alert, Badge, Space, Spin } from 'antd';
import { CameraOutlined, EyeOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { io, Socket } from 'socket.io-client';

interface CameraViewerProps {
  sessionId: string;
  onImageCaptured?: (imageData: string) => void;
  autoConnect?: boolean;
}

const CameraViewer: React.FC<CameraViewerProps> = ({ 
  sessionId, 
  onImageCaptured,
  autoConnect = true 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const socketRef = useRef<Socket | null>(null);
  
  const [isConnected, setIsConnected] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [lastFrameTime, setLastFrameTime] = useState<number>(0);
  const [capturedImage, setCapturedImage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [fps, setFps] = useState<number>(0);

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_BASE_WITHOUT_ORIGIN || 'https://localhost:7008';
    
    socketRef.current = io(baseUrl, {
      transports: ['websocket', 'polling'],
      withCredentials: true,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });

    socketRef.current.on('connect', () => {
      console.log('Viewer socket connected:', socketRef.current?.id);
      setIsConnected(true);
      setError('');

      if (autoConnect) {
        joinStream();
      }
    });

    socketRef.current.on('connect_error', (err) => {
      console.error('Viewer socket connection error:', err);
      setError(`Erreur de connexion: ${err.message}`);
    });

    socketRef.current.on('camera:frame', (data: { frame: string; timestamp: number }) => {
      if (canvasRef.current) {
        const img = new Image();
        img.onload = () => {
          const canvas = canvasRef.current;
          if (canvas) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              canvas.width = img.width;
              canvas.height = img.height;
              ctx.drawImage(img, 0, 0);
              
              const now = Date.now();
              if (lastFrameTime > 0) {
                const frameDuration = now - lastFrameTime;
                setFps(Math.round(1000 / frameDuration));
              }
              setLastFrameTime(now);
              setIsStreaming(true);
            }
          }
        };
        img.src = data.frame;
      }
    });

    socketRef.current.on('camera:stream-stopped', () => {
      setIsStreaming(false);
    });

    socketRef.current.on('camera:image-captured', (data: { image: string }) => {
      setCapturedImage(data.image);
    });

    socketRef.current.on('camera:viewer-joined', () => {
      console.log('Successfully joined camera stream');
    });

    socketRef.current.on('disconnect', () => {
      console.log('Viewer socket disconnected');
      setIsConnected(false);
      setIsStreaming(false);
    });

    socketRef.current.on('connect_error', (err) => {
      setError(`Connection error: ${err.message}`);
      setIsConnected(false);
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [sessionId, autoConnect]);

  const joinStream = () => {
    socketRef.current?.emit('camera:join-viewer', { sessionId });
  };

  const requestCapture = () => {
    socketRef.current?.emit('camera:capture', { sessionId });
  };

  const resetCapture = () => {
    setCapturedImage('');
  };

  return (
    <div className="w-full">
      <Card 
        title={
          <div className="flex items-center justify-between">
            <Space>
              <EyeOutlined />
              <span>Visualisation en temps réel</span>
            </Space>
            <Space>
              {isStreaming && (
                <Badge 
                  status="processing" 
                  text={
                    <span className="text-green-600 font-medium">
                      Live • {fps} FPS
                    </span>
                  } 
                />
              )}
              <span className="text-sm text-gray-500">Session: {sessionId}</span>
            </Space>
          </div>
        }
        className="shadow-lg"
      >
        {error && (
          <Alert 
            message="Erreur" 
            description={error} 
            type="error" 
            closable 
            onClose={() => setError('')}
            className="mb-4"
          />
        )}

        <div className="space-y-4">
          <div 
            className="relative bg-gray-900 rounded-lg overflow-hidden border-4 border-gray-700"
            style={{ aspectRatio: '16/9' }}
          >
            {!isConnected && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <Spin size="large" />
                  <p className="mt-4 text-lg">Connexion au serveur...</p>
                </div>
              </div>
            )}

            {isConnected && !isStreaming && !capturedImage && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <CameraOutlined className="text-6xl mb-4 opacity-50" />
                  <p className="text-lg">En attente du flux vidéo...</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Le visiteur doit démarrer la caméra sur la station
                  </p>
                </div>
              </div>
            )}

            {isStreaming && (
              <div className="absolute top-4 right-4 z-10">
                <Badge status="processing" text="" className="animate-pulse" />
                <span className="ml-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  REC
                </span>
              </div>
            )}

            <canvas
              ref={canvasRef}
              className="w-full h-full object-contain"
            />
            
            {capturedImage && (
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4">
                <div className="bg-white rounded-lg p-4 max-w-md w-full">
                  <div className="mb-3 text-center">
                    <Badge 
                      status="success" 
                      text={
                        <span className="text-green-600 font-semibold text-lg">
                          <CheckCircleOutlined className="mr-1" />
                          Photo capturée
                        </span>
                      }
                    />
                  </div>
                  <img 
                    src={capturedImage} 
                    alt="Captured" 
                    className="w-full h-auto rounded-lg border-2 border-green-500"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4 justify-center items-center">
            {!isConnected && (
              <Button
                type="primary"
                size="large"
                onClick={joinStream}
                loading={!isConnected}
              >
                Se connecter au flux
              </Button>
            )}

            {isConnected && isStreaming && !capturedImage && (
              <Button
                type="primary"
                size="large"
                icon={<CameraOutlined />}
                onClick={requestCapture}
                className="bg-green-600 hover:bg-green-700 px-12"
              >
                Capturer la photo
              </Button>
            )}

            {capturedImage && (
              <Space size="large">
                <Button
                  type="default"
                  size="large"
                  onClick={requestCapture}
                  icon={<CameraOutlined />}
                  className="px-8"
                >
                  Recapturer
                </Button>
                <Button
                  type="primary"
                  size="large"
                  icon={<CheckCircleOutlined />}
                  onClick={() => {
                    onImageCaptured?.(capturedImage);
                  }}
                  className="bg-green-600 hover:bg-green-700 px-8"
                >
                  Procéder avec cette photo
                </Button>
              </Space>
            )}
          </div>

          {isStreaming && (
            <div className="text-center text-sm text-gray-500">
              <p>💡 Ajustez le cadrage du visiteur, puis cliquez sur "Capturer" quand vous êtes prêt</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default CameraViewer;
