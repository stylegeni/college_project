
import React, { useRef, useEffect, useState } from 'react';
import { X, AlertCircle, Camera, Scan, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface CameraViewProps {
  product: Product;
  onCapture: (imageSrc: string) => void;
  onClose: () => void;
}

const CameraView: React.FC<CameraViewProps> = ({ product, onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);

  useEffect(() => {
    let mediaStream: MediaStream | null = null;
    const startCamera = async () => {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({
            video: { 
              width: { ideal: 1920 }, 
              height: { ideal: 1080 }, 
              facingMode: 'user' 
            },
            audio: false,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play().catch(e => console.error("Play error:", e));
            setIsCameraReady(true);
          };
        }
      } catch (err) {
        console.error("Camera Access Failed:", err);
        setError("Camera Access Required. Please enable permissions and reload.");
      }
    };
    startCamera();
    return () => {
      if (mediaStream) mediaStream.getTracks().forEach(t => t.stop());
    };
  }, []);

  const handleCapture = () => {
    if (countdown !== null || !isCameraReady) return;
    setCountdown(3);
    let count = 3;
    const t = setInterval(() => {
        count--; 
        if (count > 0) setCountdown(count);
        else { clearInterval(t); setCountdown(null); takePhoto(); }
    }, 1000);
  };

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current) {
        const c = canvasRef.current;
        const v = videoRef.current;
        const width = v.videoWidth || 1280;
        const height = v.videoHeight || 720;
        c.width = width;
        c.height = height;
        const ctx = c.getContext('2d');
        if (ctx) {
            ctx.save();
            ctx.translate(width, 0); 
            ctx.scale(-1, 1);
            ctx.drawImage(v, 0, 0, width, height);
            ctx.restore();
            const dataUrl = c.toDataURL('image/jpeg', 0.95);
            
            // Stop camera stream IMMEDIATELY after capturing
            const stream = v.srcObject as MediaStream;
            if (stream) {
              stream.getTracks().forEach(track => track.stop());
              v.srcObject = null;
            }
            
            onCapture(dataUrl);
        }
    }
  };

  return (
    <div className="fixed inset-0 z-[150] bg-black overflow-hidden animate-in fade-in duration-500">
      {/* FULL-SCREEN CAMERA VIDEO — Layer 0 */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="relative w-full h-full transform -scale-x-100 origin-center">
            <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover transition-opacity duration-1000 ${isCameraReady ? 'opacity-100' : 'opacity-0'}`} />
        </div>
        {/* Subtle gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70 pointer-events-none"></div>
      </div>

      {/* SCAN OVERLAY — Layer 10 */}
      {isCameraReady && !error && !countdown && (
        <>
          <div className="absolute inset-0 z-[10] pointer-events-none overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-500 to-transparent shadow-[0_0_20px_rgba(14,165,233,1)] opacity-50 animate-scan-line"></div>
          </div>
          <div className="absolute inset-0 z-[10] flex items-center justify-center pointer-events-none">
              <div className="relative w-[320px] h-[450px] md:w-[450px] md:h-[600px]">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-500 rounded-tl-3xl"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-500 rounded-tr-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-500 rounded-bl-3xl"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-500 rounded-br-3xl"></div>
                  
                  <div className="absolute top-1/3 left-0 w-full h-[1px] bg-brand-500/20"></div>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-500/10"></div>
                  
                  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                      <div className="px-4 py-1.5 rounded-full bg-brand-500/20 backdrop-blur-md border border-brand-500/30">
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400">Alignment: Ready</span>
                      </div>
                      <div className="flex gap-1">
                          {[1,2,3,4].map(i => <div key={i} className="w-1 h-1 bg-brand-500/50 rounded-full animate-pulse"></div>)}
                      </div>
                  </div>
              </div>
          </div>
        </>
      )}

      {/* ERROR OVERLAY — Layer 70 */}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 z-[70] bg-black/95 backdrop-blur-3xl">
          <AlertCircle className="w-16 h-16 text-red-500 mb-6" />
          <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter text-white">Calibration Interrupted</h3>
          <p className="text-white/40 text-sm mb-10 max-w-xs leading-relaxed">Sensors could not initialize. Please check permissions.</p>
          <button onClick={() => window.location.reload()} className="px-10 py-4 bg-brand-500 text-white rounded-2xl font-black hover:bg-brand-600 transition-all uppercase tracking-[0.2em] text-[10px]">Retry Link</button>
        </div>
      )}

      {/* COUNTDOWN OVERLAY — Layer 100 */}
      {countdown && (
        <div className="absolute inset-0 flex items-center justify-center bg-brand-500/20 backdrop-blur-3xl z-[100] animate-in fade-in duration-300">
          <span className="text-[20rem] font-black text-white italic drop-shadow-[0_0_80px_rgba(14,165,233,0.8)] animate-bounce">{countdown}</span>
        </div>
      )}

      {/* TOP BAR OVERLAY — Layer 50 */}
      <div className="absolute top-0 inset-x-0 p-4 sm:p-8 flex justify-between items-start z-50 pointer-events-none">
        <div className="pointer-events-auto">
          <button onClick={onClose} className="p-3 sm:p-4 bg-white/5 backdrop-blur-3xl rounded-full text-white border border-white/10 hover:bg-white/20 transition-all active:scale-90">
            <X className="w-5 sm:w-6 h-5 sm:h-6" />
          </button>
        </div>

        <div className="pointer-events-auto animate-in slide-in-from-right-8 duration-700 delay-200">
            <div className="glass p-3 sm:p-4 rounded-[1.5rem] sm:rounded-[2rem] border-white/10 w-36 sm:w-48 shadow-2xl flex flex-col gap-2 sm:gap-3">
                <div className="aspect-square rounded-xl sm:rounded-2xl bg-white overflow-hidden border border-white/5 relative">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-brand-500/10 animate-pulse"></div>
                </div>
                <div className="px-0.5 sm:px-1">
                    <div className="flex items-center gap-1.5 mb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-ping"></div>
                        <span className="text-[8px] font-black uppercase tracking-widest text-brand-500">Fitting {product.id.split('-')[1]}</span>
                    </div>
                    <h3 className="text-[9px] sm:text-[10px] font-bold text-white leading-tight mb-1 truncate uppercase tracking-tighter">{product.name}</h3>
                </div>
            </div>
        </div>
      </div>

      {/* BOTTOM CONTROLS OVERLAY — Layer 50 (fully transparent, floats over camera) */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 pb-6 sm:pb-8 flex flex-col items-center gap-3 sm:gap-4 z-50 pointer-events-none">
        <div className="flex flex-col items-center gap-1.5 sm:gap-2">
            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.4em] text-white/70 drop-shadow-lg">3D Biometric Analysis</p>
            <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] font-bold text-brand-500 uppercase drop-shadow-lg"><Scan className="w-3 h-3" /> Face Lock</div>
                <div className="w-px h-3 bg-white/20"></div>
                <div className="flex items-center gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] font-bold text-green-500 uppercase drop-shadow-lg"><ShieldCheck className="w-3 h-3" /> Secure Stream</div>
            </div>
        </div>

        <div className="relative flex items-center justify-center pointer-events-auto">
            <div className="absolute inset-0 bg-brand-500/20 blur-3xl rounded-full animate-pulse scale-150"></div>
            <button 
              onClick={handleCapture} 
              disabled={!isCameraReady || !!countdown}
              className={`group relative w-16 sm:w-20 h-16 sm:h-20 rounded-full border-4 border-white/30 p-2 hover:scale-105 active:scale-95 transition-all shadow-2xl ${(!isCameraReady || countdown) ? 'opacity-30 grayscale cursor-not-allowed' : 'opacity-100'}`}
            >
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center relative overflow-hidden">
                 <Camera className="w-6 sm:w-7 h-6 sm:h-7 text-black transition-transform group-hover:scale-110" />
                 <div className="absolute inset-0 bg-brand-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </div>
            </button>
        </div>

        <div className="hidden sm:flex items-center gap-12 text-[8px] font-black uppercase tracking-[0.4em] text-white/30 drop-shadow-lg">
            <span className="flex items-center gap-2">V-SYTH v4.2</span>
            <span className="flex items-center gap-2">Precision Optics v2.0</span>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default CameraView;
