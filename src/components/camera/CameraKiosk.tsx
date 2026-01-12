import React, { useRef, useEffect, useState } from 'react';
import { Card, Button, Alert, Spin } from 'antd';
import { CameraOutlined, StopOutlined } from '@ant-design/icons';
import { io, Socket } from 'socket.io-client';

interface CameraKioskProps {
  sessionId: string;
}

const CameraKiosk: React.FC<CameraKioskProps> = ({ sessionId }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const socketRef = useRef<Socket | null>(null);
  const streamIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_BASE_WITHOUT_ORIGIN || 'https://localhost:7008';
    
    socketRef.current = io(baseUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });

    socketRef.current.on('connect', () => {
      console.log('Kiosk socket connected:', socketRef.current?.id);
    });

    socketRef.current.on('connect_error', (err) => {
      console.error('Socket connection error:', err);
    });

    socketRef.current.on('camera:capture-request', () => {
      handleCapture();
    });

    socketRef.current.on('disconnect', () => {
      console.log('Socket disconnected');
      stopStreaming();
    });

    return () => {
      stopStreaming();
      socketRef.current?.disconnect();
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        },
        audio: false
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setError('');
      return true;
    } catch (err: any) {
      let errorMsg = '';
      
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        errorMsg = 'Accès à la caméra refusé. Veuillez autoriser l\'accès dans les paramètres de votre navigateur.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        errorMsg = 'Aucune caméra détectée sur cet appareil.';
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        errorMsg = 'La caméra est déjà utilisée par une autre application.';
      } else if (err.name === 'OverconstrainedError') {
        errorMsg = 'Impossible de satisfaire les contraintes de la caméra.';
      } else if (err.name === 'TypeError') {
        errorMsg = 'Votre navigateur ne supporte pas l\'accès à la caméra. Utilisez HTTPS ou essayez un autre navigateur.';
      } else {
        errorMsg = `Erreur caméra: ${err.message}`;
      }
      
      setError(errorMsg);
      return false;
    }
  };

  const startStreaming = async () => {
    const cameraStarted = await startCamera();
    if (!cameraStarted) return;

    socketRef.current?.emit('camera:start-stream', { sessionId });
    setIsStreaming(true);

    streamIntervalRef.current = setInterval(() => {
      if (videoRef.current && canvasRef.current) {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          
          const frameData = canvas.toDataURL('image/jpeg', 0.7);
          
          socketRef.current?.emit('camera:frame', {
            sessionId,
            frame: frameData,
            timestamp: Date.now()
          });
        }
      }
    }, 100);
  };

  const stopStreaming = () => {
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
    }

    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }

    socketRef.current?.emit('camera:stop-stream', { sessionId });
    setIsStreaming(false);
  };

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/png');
        
        socketRef.current?.emit('camera:captured-image', {
          sessionId,
          image: imageData
        });
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-2 sm:px-4 md:px-6">
      <Card 
        title={
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span className="text-base sm:text-lg md:text-xl font-semibold truncate">
              Station Photo Visiteur
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm text-gray-600">Code:</span>
              <span className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600 font-mono tracking-wider">
                {sessionId}
              </span>
            </div>
          </div>
        }
        className="shadow-lg"
      >
        {error && (
          <Alert 
            message="Erreur d'accès à la caméra" 
            description={
              <div className="space-y-2">
                <p>{error}</p>
                {error.includes('refusé') && (
                  <div className="text-xs bg-yellow-50 p-2 rounded mt-2">
                    <p className="font-semibold mb-1">💡 Comment débloquer:</p>
                    <ul className="list-disc ml-4 space-y-1">
                      <li><strong>Chrome Android:</strong> Paramètres du site → Caméra → Autoriser</li>
                      <li><strong>Safari iOS:</strong> Réglages → Safari → Caméra → Demander</li>
                      <li><strong>Chrome Desktop:</strong> Cliquez sur le cadenas à gauche de l'URL → Autorisations</li>
                    </ul>
                    <p className="mt-2">Puis rechargez la page</p>
                  </div>
                )}
              </div>
            }
            type="error" 
            closable 
            className="mb-4 text-xs sm:text-sm"
          />
        )}

        <div className="space-y-3 sm:space-y-4">
          <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
            {!isStreaming && (
              <div className="absolute inset-0 flex items-center justify-center p-4">
                <div className="text-center text-white">
                  <CameraOutlined className="text-4xl sm:text-5xl md:text-6xl mb-2 sm:mb-4 opacity-50" />
                  <p className="text-xs sm:text-sm md:text-lg px-2">
                    Cliquez sur "Démarrer la caméra" pour commencer
                  </p>
                </div>
              </div>
            )}

            <video
              ref={videoRef}
              className="w-full h-full object-contain"
              autoPlay
              playsInline
              muted
            />
            
            <canvas ref={canvasRef} className="hidden" />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
            {!isStreaming && (
              <Button
                type="primary"
                size="large"
                icon={<CameraOutlined />}
                onClick={startStreaming}
                className="w-full sm:w-auto px-6 sm:px-8 text-sm sm:text-base"
              >
                Démarrer la caméra
              </Button>
            )}

            {isStreaming && (
              <>
                <Button
                  type="default"
                  size="large"
                  icon={<StopOutlined />}
                  onClick={stopStreaming}
                  danger
                  className="w-full sm:w-auto text-sm sm:text-base"
                >
                  Arrêter
                </Button>
                <div className="flex items-center justify-center gap-2 text-green-600 text-sm sm:text-base">
                  <Spin size="small" />
                  <span>Streaming en cours...</span>
                </div>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CameraKiosk;
