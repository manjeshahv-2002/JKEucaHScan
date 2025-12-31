import React, { useRef, useState, useCallback, useEffect } from 'react';

interface CameraScannerProps {
  onCapture: (base64Image: string) => void;
  onCancel: () => void;
}

export const CameraScanner: React.FC<CameraScannerProps> = ({ onCapture, onCancel }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setError("Unable to access camera. Please check permissions.");
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black flex flex-col">
      <div className="relative flex-1 flex items-center justify-center">
        {error ? (
          <div className="text-white p-6 text-center">
            <i className="fas fa-exclamation-triangle text-4xl mb-4 text-yellow-400"></i>
            <p>{error}</p>
            <button 
              onClick={onCancel}
              className="mt-6 px-6 py-2 bg-white text-black rounded-full font-bold"
            >
              Go Back
            </button>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 camera-overlay pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-white/50 rounded-lg"></div>
              <p className="absolute top-[calc(50%+140px)] left-1/2 -translate-x-1/2 text-white/80 text-sm font-medium">
                Align specimen within the frame
              </p>
            </div>
          </>
        )}
      </div>

      <div className="bg-black/90 px-6 py-8 flex items-center justify-around">
        <button 
          onClick={onCancel}
          className="w-12 h-12 flex items-center justify-center text-white"
        >
          <i className="fas fa-times text-2xl"></i>
        </button>

        <button 
          onClick={captureFrame}
          disabled={!!error}
          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-95 transition-transform"
        >
          <div className="w-16 h-16 rounded-full bg-white"></div>
        </button>

        <div className="w-12"></div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};