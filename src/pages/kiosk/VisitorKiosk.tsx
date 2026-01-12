import React from 'react';
import CameraKiosk from '../../components/camera/CameraKiosk';
import { useCameraSession } from '../../hooks/useCameraSession';

const VisitorKiosk: React.FC = () => {
  const { sessionId } = useCameraSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-2 sm:p-4 md:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-4 sm:mb-6 md:mb-8 px-2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-1 sm:mb-2">
            Bienvenue au VMS
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-600">
            Station d'enregistrement visiteur
          </p>
        </div>

        {sessionId && (
          <CameraKiosk sessionId={sessionId} />
        )}
      </div>
    </div>
  );
};

export default VisitorKiosk;
