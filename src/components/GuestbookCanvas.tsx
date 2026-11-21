import React, { useRef, useState, useEffect } from 'react';
import { sound } from '../utils/soundEngine';
import { triggerBurstConfetti } from '../utils/confetti';
import { Eraser, Download, Palette, Sparkles, Check } from 'lucide-react';

export const GuestbookCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string>('#4285F4'); // Google Blue
  const [lineWidth, setLineWidth] = useState<number>(3);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const colors = [
    { name: 'Google Blue', hex: '#4285F4' },
    { name: 'Google Red', hex: '#EA4335' },
    { name: 'Google Yellow', hex: '#FBBC05' },
    { name: 'Google Green', hex: '#34A853' },
    { name: 'Charcoal', hex: '#202124' },
  ];

  // Initialize canvas with clear background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = selectedColor;
    ctx.lineWidth = lineWidth;
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      sound.playPop(520, 0.03);
    }
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    sound.playPop(350, 0.08);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    setSavedSuccess(false);
  };

  const downloadDoodle = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    sound.playFanfare();
    triggerBurstConfetti(0.5, 0.85);

    // Create a temporary canvas with white background for download
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) return;

    // Fill white background
    tempCtx.fillStyle = '#FFFFFF';
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

    // Draw the user doodle
    tempCtx.drawImage(canvas, 0, 0);

    // Watermark
    tempCtx.font = '16px "Plus Jakarta Sans", sans-serif';
    tempCtx.fillStyle = '#70757A';
    tempCtx.fillText('Priyansh Nihalani Portfolio Doodle Guestbook', 20, tempCanvas.height - 20);

    const dataUrl = tempCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `priyansh-doodle-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="bg-white dark:bg-[#303134] rounded-2xl p-6 border border-gray-200 dark:border-gray-700/80 shadow-sm max-w-xl mx-auto my-8">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-[#EA4335]" />
          <h3 className="text-sm font-bold text-[#202124] dark:text-white">
            Recruiter & Visitor Mini-Doodle Pad
          </h3>
        </div>

        <span className="font-doodle text-xs text-gray-500 dark:text-gray-400">
          Leave your mark! ✍️
        </span>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
        Sketch a quick note, greeting, or stamp before you reach out to Priyansh.
      </p>

      {/* Canvas Area */}
      <div className="relative rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 bg-white dark:bg-[#202124] overflow-hidden touch-none h-44 sm:h-52">
        {!hasDrawn && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-gray-300 dark:text-gray-600 select-none">
            <span className="font-doodle text-lg">Click & draw your doodle here...</span>
          </div>
        )}

        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-full cursor-crosshair"
        />
      </div>

      {/* Toolbar Controls */}
      <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
        {/* Color Palette */}
        <div className="flex items-center gap-1.5">
          {colors.map(c => (
            <button
              key={c.name}
              onClick={() => {
                sound.playPop(600, 0.03);
                setSelectedColor(c.hex);
              }}
              style={{ backgroundColor: c.hex }}
              className={`w-6 h-6 rounded-full transition-transform border-2 ${
                selectedColor === c.hex ? 'scale-125 border-gray-900 dark:border-white shadow-sm' : 'border-transparent'
              }`}
              title={c.name}
              aria-label={c.name}
            />
          ))}

          {/* Stroke Width Picker */}
          <div className="flex items-center gap-1 ml-2 border-l border-gray-200 dark:border-gray-700 pl-2">
            {[2, 4, 7].map(size => (
              <button
                key={size}
                onClick={() => {
                  sound.playPop(520, 0.03);
                  setLineWidth(size);
                }}
                className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold ${
                  lineWidth === size
                    ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {size === 2 ? '•' : size === 4 ? '●' : '⬤'}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons: Clear & Save */}
        <div className="flex items-center gap-2">
          <button
            onClick={clearCanvas}
            className="p-1.5 text-xs text-gray-500 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg flex items-center gap-1 transition-colors"
            title="Clear canvas"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          <button
            onClick={downloadDoodle}
            disabled={!hasDrawn}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
              hasDrawn
                ? 'bg-[#4285F4] hover:bg-[#1A73E8] text-white shadow-xs'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
          >
            {savedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-300" />
                <span>Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Save Doodle</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
