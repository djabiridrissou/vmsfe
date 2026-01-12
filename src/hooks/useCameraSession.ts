import { useState, useEffect } from 'react';

const generateSessionId = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const useCameraSession = () => {
  const [sessionId, setSessionId] = useState<string>('');

  useEffect(() => {
    const existingSession = sessionStorage.getItem('camera-session-id');
    if (existingSession) {
      setSessionId(existingSession);
    } else {
      const newSessionId = generateSessionId();
      sessionStorage.setItem('camera-session-id', newSessionId);
      setSessionId(newSessionId);
    }
  }, []);

  const resetSession = () => {
    const newSessionId = generateSessionId();
    sessionStorage.setItem('camera-session-id', newSessionId);
    setSessionId(newSessionId);
  };

  return { sessionId, resetSession };
};
