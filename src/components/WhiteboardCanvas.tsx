import React, { useRef, useState, useEffect, useCallback } from 'react';
import { RotateCcw, Trash2, Volume2, Eye, EyeOff, Sparkles, PenTool, Eraser } from 'lucide-react';
import { playJapaneseSpeech, playSoundEffect } from '../utils/audio';

interface WhiteboardCanvasProps {
  currentKana?: {
    hiragana: string;
    katakana: string;
    romaji: string;
    strokeTip?: string;
  };
  scriptMode?: 'hiragana' | 'katakana';
  showGuidelineDefault?: boolean;
}

interface Stroke {
  points: { x: number; y: number }[];
  color: string;
  width: number;
}

export const WhiteboardCanvas: React.FC<WhiteboardCanvasProps> = ({
  currentKana,
  scriptMode = 'hiragana',
  showGuidelineDefault = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [currentStroke, setCurrentStroke] = useState<Stroke | null>(null);
  const [brushColor, setBrushColor] = useState<string>('#1E293B'); // Sumi Black
  const [brushWidth, setBrushWidth] = useState<number>(6);
  const [isEraser, setIsEraser] = useState(false);
  const [showWatermark, setShowWatermark] = useState(showGuidelineDefault);

  const activeChar = currentKana 
    ? (scriptMode === 'katakana' ? currentKana.katakana : currentKana.hiragana)
    : '';

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Japanese Genkouyoushi calligraphy grid (Ô vuông chữ điền truyền thống)
    ctx.save();
    ctx.strokeStyle = 'rgba(212, 184, 160, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, width - 16, height - 16);

    // Center cross dashed lines
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.moveTo(width / 2, 8);
    ctx.lineTo(width / 2, height - 8);
    ctx.moveTo(8, height / 2);
    ctx.lineTo(width - 8, height / 2);
    ctx.strokeStyle = 'rgba(212, 184, 160, 0.25)';
    ctx.stroke();
    ctx.restore();

    // 2. Draw watermark character guideline if enabled
    if (showWatermark && activeChar) {
      ctx.save();
      ctx.font = `600 ${Math.floor(height * 0.58)}px 'Noto Sans JP', 'Zen Maru Gothic', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(244, 114, 182, 0.22)';
      ctx.fillText(activeChar, width / 2, height / 2 + 5);
      ctx.restore();
    }

    // 3. Draw all user strokes
    const allStrokes = currentStroke ? [...strokes, currentStroke] : strokes;
    allStrokes.forEach(stroke => {
      if (stroke.points.length < 1) return;
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (stroke.points.length === 1) {
        ctx.arc(stroke.points[0].x, stroke.points[0].y, stroke.width / 2, 0, Math.PI * 2);
        ctx.fillStyle = stroke.color;
        ctx.fill();
      } else {
        ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
        }
        ctx.stroke();
      }
      ctx.restore();
    });
  }, [strokes, currentStroke, showWatermark, activeChar]);

  useEffect(() => {
    redrawCanvas();
  }, [redrawCanvas]);

  // Clear drawing when the prompt character changes
  useEffect(() => {
    setStrokes([]);
    setCurrentStroke(null);
  }, [currentKana?.romaji, scriptMode]);

  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const handleStart = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if ('touches' in e && e.cancelable) {
      // prevent scrolling when drawing on touch devices
      e.preventDefault();
    }
    const coords = getCanvasCoords(e);
    setIsDrawing(true);
    setCurrentStroke({
      points: [coords],
      color: isEraser ? '#FAF7F2' : brushColor,
      width: isEraser ? 24 : brushWidth
    });
  };

  const handleMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentStroke) return;
    if ('touches' in e && e.cancelable) {
      e.preventDefault();
    }
    const coords = getCanvasCoords(e);
    setCurrentStroke(prev => (prev ? { ...prev, points: [...prev.points, coords] } : null));
  };

  const handleEnd = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (currentStroke && currentStroke.points.length > 0) {
      setStrokes(prev => [...prev, currentStroke]);
    }
    setCurrentStroke(null);
  };

  const handleUndo = () => {
    playSoundEffect('click');
    setStrokes(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    playSoundEffect('click');
    setStrokes([]);
    setCurrentStroke(null);
  };

  const colors = [
    { label: 'Sumi', value: '#1E293B' },
    { label: 'Sakura', value: '#E11D48' },
    { label: 'Torii', value: '#DC2626' },
    { label: 'Indigo', value: '#2563EB' },
    { label: 'Bamboo', value: '#059669' }
  ];

  return (
    <div className="w-full flex flex-col items-center bg-white/95 rounded-2xl p-4 sm:p-5 border border-[#E5D5C5] shadow-md">
      {/* Top Helper Header */}
      <div className="w-full flex items-center justify-between mb-3 text-xs text-[#786C5E]">
        <div className="flex items-center gap-1.5 font-medium">
          <PenTool className="w-3.5 h-3.5 text-rose-500" />
          <span>Bảng vẽ luyện viết điện tử (Genkouyoushi)</span>
        </div>

        <div className="flex items-center gap-2">
          {activeChar && (
            <button
              onClick={() => {
                setShowWatermark(!showWatermark);
                playSoundEffect('click');
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-medium transition-colors"
              title="Hiện / Ẩn nét mờ chữ mẫu để đồ theo"
            >
              {showWatermark ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showWatermark ? 'Ẩn nét mẫu' : 'Đồ nét mẫu'}</span>
            </button>
          )}

          {activeChar && (
            <button
              onClick={() => playJapaneseSpeech(activeChar)}
              className="p-1 rounded-full text-[#786C5E] hover:text-rose-600 hover:bg-rose-50 transition-colors"
              title="Nghe phát âm chuẩn"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Canvas Area */}
      <div className="relative bg-[#FFFDFB] rounded-xl border border-[#E8DFD8] shadow-inner touch-none overflow-hidden">
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] block cursor-crosshair"
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
          onTouchCancel={handleEnd}
        />

        {strokes.length === 0 && !currentStroke && !isDrawing && (
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center p-4">
            <span className="text-xs text-[#A89F91] font-medium">
              Vẽ trực tiếp bằng chuột hoặc chạm màn hình
            </span>
          </div>
        )}
      </div>

      {/* Controls: Colors, Brush Width, Undo, Clear */}
      <div className="w-full mt-3.5 pt-3 border-t border-[#EFE8E1] flex flex-wrap items-center justify-between gap-2.5">
        {/* Color Palette */}
        <div className="flex items-center gap-1.5">
          {colors.map(c => (
            <button
              key={c.value}
              onClick={() => {
                setBrushColor(c.value);
                setIsEraser(false);
                playSoundEffect('click');
              }}
              style={{ backgroundColor: c.value }}
              className={`w-6 h-6 rounded-full transition-transform ${
                brushColor === c.value && !isEraser
                  ? 'ring-2 ring-offset-2 ring-rose-400 scale-110'
                  : 'hover:scale-105'
              }`}
              title={c.label}
            />
          ))}

          <button
            onClick={() => {
              setIsEraser(!isEraser);
              playSoundEffect('click');
            }}
            className={`p-1.5 rounded-lg border transition-colors ${
              isEraser
                ? 'bg-rose-100 border-rose-300 text-rose-700'
                : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
            }`}
            title="Tẩy nét vẽ"
          >
            <Eraser className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Brush Size Slider */}
        <div className="flex items-center gap-1.5 text-xs text-stone-600">
          <span className="text-[11px] text-stone-400">Nét:</span>
          {[4, 8, 12].map(w => (
            <button
              key={w}
              onClick={() => {
                setBrushWidth(w);
                setIsEraser(false);
                playSoundEffect('click');
              }}
              className={`px-2 py-0.5 rounded text-xs font-semibold ${
                brushWidth === w && !isEraser
                  ? 'bg-rose-600 text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {w === 4 ? 'Nhỏ' : w === 8 ? 'Vừa' : 'Đậm'}
            </button>
          ))}
        </div>

        {/* Undo & Clear Action Buttons */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleUndo}
            disabled={strokes.length === 0}
            className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-50 disabled:opacity-35 transition-colors"
            title="Hoàn tác nét vẽ vừa rồi"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Lùi lại</span>
          </button>

          <button
            onClick={handleClear}
            disabled={strokes.length === 0}
            className="flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-35 transition-colors"
            title="Xóa toàn bộ bảng vẽ"
          >
            <Trash2 className="w-3 h-3" />
            <span>Xóa hết</span>
          </button>
        </div>
      </div>
    </div>
  );
};
