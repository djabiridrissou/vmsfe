# 📸 Système de Capture Photo en Temps Réel

## 🎯 Vue d'ensemble

Ce système permet au réceptionniste de voir en temps réel le flux vidéo de la caméra du visiteur et de capturer sa photo à distance, offrant ainsi un meilleur contrôle sur la qualité de la photo.

## 🏗️ Architecture

```
┌─────────────────┐          ┌──────────────┐          ┌─────────────────────┐
│  Kiosk/Station  │  Video   │    Backend   │  Video   │   Receptionist      │
│  (Visiteur)     │─────────>│   Socket.IO  │─────────>│   Dashboard         │
│                 │  Frames  │    Server    │  Frames  │                     │
└─────────────────┘          └──────────────┘          └─────────────────────┘
```

## 📦 Composants

### 1. **CameraKiosk** - Station Visiteur
Composant pour la station où le visiteur se présente.

**Fonctionnalités:**
- Démarre la webcam
- Stream les frames vidéo via Socket.IO
- Reçoit les demandes de capture du réceptionniste
- Affiche la photo capturée

**Usage:**
```tsx
import CameraKiosk from '@/components/camera/CameraKiosk';

<CameraKiosk 
  sessionId="unique-session-id"
  onImageCaptured={(imageData) => {
    console.log('Photo capturée:', imageData);
  }}
/>
```

### 2. **CameraViewer** - Dashboard Réceptionniste
Composant pour que le réceptionniste visualise et capture.

**Fonctionnalités:**
- Se connecte au stream de la station
- Affiche le flux vidéo en temps réel
- Bouton pour déclencher la capture
- Confirme et sauvegarde la photo

**Usage:**
```tsx
import CameraViewer from '@/components/camera/CameraViewer';

<CameraViewer 
  sessionId="unique-session-id"
  onImageCaptured={(imageData) => {
    // Sauvegarder dans la base de données
    saveVisitorPhoto(imageData);
  }}
  autoConnect={true}
/>
```

### 3. **useCameraSession** - Hook
Hook pour gérer les sessions de caméra.

**Usage:**
```tsx
import { useCameraSession } from '@/hooks/useCameraSession';

const { sessionId, resetSession } = useCameraSession();
```

## 🔌 Événements Socket.IO

### Côté Station (Kiosk)

**Émis:**
- `camera:start-stream` - Démarre le streaming
- `camera:frame` - Envoie chaque frame
- `camera:captured-image` - Envoie la photo capturée
- `camera:stop-stream` - Arrête le streaming

**Écoutés:**
- `camera:capture-request` - Demande de capture du réceptionniste

### Côté Réceptionniste (Viewer)

**Émis:**
- `camera:join-viewer` - Rejoint la session de visualisation
- `camera:capture` - Demande la capture d'une photo

**Écoutés:**
- `camera:frame` - Reçoit les frames vidéo
- `camera:image-captured` - Reçoit la photo finale
- `camera:stream-stopped` - Notification d'arrêt du stream

## 🚀 Workflow Complet

### Scénario d'utilisation

1. **Setup Initial:**
   ```tsx
   // Page kiosk (station visiteur)
   const VisitorKiosk = () => {
     const { sessionId } = useCameraSession();
     return <CameraKiosk sessionId={sessionId} />;
   };
   
   // Dashboard réceptionniste
   const ReceptionistDashboard = () => {
     const [sessionId, setSessionId] = useState('');
     return <CameraViewer sessionId={sessionId} />;
   };
   ```

2. **Le visiteur arrive:**
   - Ouvre la page kiosk `/kiosk/visitor`
   - Un `sessionId` unique est généré et affiché

3. **Le réceptionniste:**
   - Entre le `sessionId` affiché sur la station visiteur
   - Clique sur "Connecter"

4. **Le visiteur:**
   - Clique sur "Démarrer la caméra"
   - Le flux vidéo commence

5. **Le réceptionniste:**
   - Voit le flux en temps réel
   - Peut demander au visiteur de s'ajuster
   - Clique sur "Capturer" quand le cadrage est bon

6. **Finalisation:**
   - La photo est capturée des deux côtés
   - Le réceptionniste confirme et sauvegarde
   - La photo est associée au profil du visiteur

## 🛠️ Configuration Backend

Le backend Socket.IO est déjà configuré dans `vmsbe/src/config/socket.config.ts`.

**Événements gérés:**
- Streaming de frames (10 FPS par défaut)
- Gestion des sessions multiples
- Sécurité via JWT
- Isolation par companyId

## 📝 Routes Suggérées

Ajoutez ces routes à votre application:

```tsx
// Routes frontend
{
  path: '/kiosk/visitor',
  element: <VisitorKiosk />
},
{
  path: '/receptionist/live-camera',
  element: <LiveCamera />
}
```

## ⚙️ Variables d'environnement

```env
# Frontend (.env)
VITE_BASE_URL=http://localhost:7008

# Backend (.env)
FRONTEND_URL=http://localhost:7009
JWT_SECRET=your-secret-key
```

## 🎨 Personnalisation

### Qualité vidéo
Modifiez dans `CameraKiosk.tsx`:
```tsx
const stream = await navigator.mediaDevices.getUserMedia({
  video: {
    width: { ideal: 1920 },  // ← Augmenter la résolution
    height: { ideal: 1080 },
    facingMode: 'user'
  }
});
```

### Fréquence de streaming
Modifiez l'intervalle (actuellement 100ms = 10 FPS):
```tsx
streamIntervalRef.current = setInterval(() => {
  // ...
}, 100);  // ← Réduire pour plus de FPS
```

### Compression des images
Modifiez la qualité JPEG:
```tsx
const frameData = canvas.toDataURL('image/jpeg', 0.8);  // ← 0.7 = 70% qualité
```

## 🔒 Sécurité

- Authentification JWT requise pour les connexions Socket.IO
- Isolation des sessions par `companyId`
- Pas de stockage des frames côté serveur
- Stream peer-to-peer via serveur

## 🐛 Debugging

Activez les logs dans la console:
```tsx
socketRef.current?.on('camera:frame', (data) => {
  console.log('Frame reçue:', data.timestamp);
});
```

## 📊 Performance

- **Latence:** ~100-300ms
- **Bande passante:** ~500KB/s par session
- **FPS:** 8-10 frames/seconde
- **Résolution:** 1280x720 par défaut

## 🚧 Améliorations futures

- [ ] Support multi-caméras
- [ ] Enregistrement vidéo
- [ ] Détection de visage automatique
- [ ] Ajustements de luminosité/contraste en temps réel
- [ ] QR Code pour connexion automatique
- [ ] Support WebRTC pour latence encore plus faible
