import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Camera, X, ZoomIn, ZoomOut, Move, Circle, Square, RectangleHorizontal, RotateCcw } from 'lucide-react';

const SHAPES = [
  { id: 'circle', label: 'Circle', icon: Circle },
  { id: 'rounded', label: 'Rounded', icon: RectangleHorizontal },
  { id: 'square', label: 'Square', icon: Square },
];

const SIZES = [
  { id: 'sm', label: 'S', px: 72 },
  { id: 'md', label: 'M', px: 96 },
  { id: 'lg', label: 'L', px: 120 },
  { id: 'xl', label: 'XL', px: 148 },
];

const ProfileImageUploader = ({ data, onChange }) => {
  const imageUrl = data?.image || '';
  const imageShape = data?.image_shape || 'circle';
  const imageSize = data?.image_size || 'md';
  const imageCrop = data?.image_crop || { x: 0, y: 0, scale: 1 };

  const [showEditor, setShowEditor] = useState(false);
  const [tempImage, setTempImage] = useState(imageUrl);
  const [crop, setCrop] = useState(imageCrop);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const updateData = useCallback((updates) => {
    onChange('personal_info', { ...data, ...updates });
  }, [data, onChange]);

  // Handle file upload
  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be under 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      setTempImage(ev.target.result);
      setCrop({ x: 0, y: 0, scale: 1 });
      setShowEditor(true);
    };
    reader.readAsDataURL(file);
  };

  // Zoom
  const handleZoom = (delta) => {
    setCrop(prev => ({
      ...prev,
      scale: Math.max(0.5, Math.min(3, prev.scale + delta))
    }));
  };

  // Pan (drag to reposition)
  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - crop.x, y: e.clientY - crop.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setCrop(prev => ({
      ...prev,
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    }));
  };

  const handleMouseUp = () => setIsDragging(false);

  // Touch support
  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    setIsDragging(true);
    setDragStart({ x: touch.clientX - crop.x, y: touch.clientY - crop.y });
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    setCrop(prev => ({
      ...prev,
      x: touch.clientX - dragStart.x,
      y: touch.clientY - dragStart.y
    }));
  };

  // Apply crop — render to canvas and save as data URL
  const applyCrop = useCallback(() => {
    if (!tempImage) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const outputSize = 300; // Output 300x300 for quality
      const canvas = document.createElement('canvas');
      canvas.width = outputSize;
      canvas.height = outputSize;
      const ctx = canvas.getContext('2d');

      // White background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, outputSize, outputSize);

      // Calculate source rect from crop
      const scale = crop.scale;
      const displaySize = 200; // Size of preview area
      const imgAspect = img.width / img.height;

      let drawW, drawH;
      if (imgAspect > 1) {
        drawH = displaySize * scale;
        drawW = drawH * imgAspect;
      } else {
        drawW = displaySize * scale;
        drawH = drawW / imgAspect;
      }

      const ratio = outputSize / displaySize;
      const dx = (outputSize - drawW * ratio) / 2 + crop.x * ratio;
      const dy = (outputSize - drawH * ratio) / 2 + crop.y * ratio;

      ctx.drawImage(img, dx, dy, drawW * ratio, drawH * ratio);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      updateData({
        image: dataUrl,
        image_shape: imageShape,
        image_size: imageSize,
        image_crop: crop
      });
      setShowEditor(false);
    };
    img.src = tempImage;
  }, [tempImage, crop, imageShape, imageSize, updateData]);

  // Remove image
  const removeImage = () => {
    updateData({ image: '', image_shape: 'circle', image_size: 'md', image_crop: { x: 0, y: 0, scale: 1 } });
    setTempImage('');
    setShowEditor(false);
  };

  const currentSize = SIZES.find(s => s.id === imageSize) || SIZES[1];
  const borderRadius = imageShape === 'circle' ? '50%' : imageShape === 'rounded' ? '16px' : '4px';

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        Profile Photo
      </label>

      {/* Preview + Actions */}
      <div className="flex items-center gap-4">
        {/* Photo preview */}
        <div
          className="relative group cursor-pointer shrink-0 flex items-center justify-center bg-slate-100 dark:bg-slate-700 overflow-hidden transition-all border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-indigo-400"
          style={{
            width: `${Math.min(currentSize.px, 96)}px`,
            height: `${Math.min(currentSize.px, 96)}px`,
            borderRadius,
            borderStyle: imageUrl ? 'solid' : 'dashed',
            borderColor: imageUrl ? 'transparent' : undefined,
          }}
          onClick={() => imageUrl ? setShowEditor(true) : fileInputRef.current?.click()}
        >
          {imageUrl ? (
            <img src={imageUrl} alt="Profile" className="w-full h-full object-cover" style={{ borderRadius }} />
          ) : (
            <Camera className="w-6 h-6 text-slate-400" />
          )}
          {imageUrl && (
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-xs font-medium">Edit</span>
            </div>
          )}
        </div>

        {/* Upload button + controls */}
        <div className="flex flex-col gap-2 flex-1">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              {imageUrl ? 'Change Photo' : 'Upload Photo'}
            </button>
            {imageUrl && (
              <button
                type="button"
                onClick={removeImage}
                className="text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1.5 rounded-lg hover:bg-red-200 transition-colors font-medium"
              >
                Remove
              </button>
            )}
          </div>

          {imageUrl && (
            <>
              {/* Shape selector */}
              <div className="flex gap-1">
                <span className="text-xs text-slate-500 dark:text-slate-400 mr-1 self-center">Shape:</span>
                {SHAPES.map(shape => (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => updateData({ image_shape: shape.id })}
                    className={`p-1.5 rounded-md text-xs transition-colors ${imageShape === shape.id
                      ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-300'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-500 hover:bg-slate-200'
                    }`}
                    title={shape.label}
                  >
                    <shape.icon className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>

              {/* Size selector */}
              <div className="flex gap-1">
                <span className="text-xs text-slate-500 dark:text-slate-400 mr-1 self-center">Size:</span>
                {SIZES.map(size => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => updateData({ image_size: size.id })}
                    className={`px-2 py-1 rounded-md text-xs font-bold transition-colors ${imageSize === size.id
                      ? 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-300'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={handleFileSelect}
        />
      </div>

      {/* ── Crop/Edit Modal ── */}
      {showEditor && tempImage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowEditor(false)}>
          <div
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Adjust Photo</h3>
              <button onClick={() => setShowEditor(false)} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Crop preview */}
            <div
              className="relative mx-auto mb-4 overflow-hidden bg-slate-100 dark:bg-slate-700 select-none"
              style={{
                width: 200,
                height: 200,
                borderRadius,
                cursor: isDragging ? 'grabbing' : 'grab',
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={() => setIsDragging(false)}
            >
              <img
                src={tempImage}
                alt="Crop preview"
                draggable={false}
                className="absolute pointer-events-none"
                style={{
                  transform: `translate(${crop.x}px, ${crop.y}px) scale(${crop.scale})`,
                  transformOrigin: 'center center',
                  maxWidth: 'none',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              {/* Overlay guide */}
              <div className="absolute inset-0 pointer-events-none" style={{
                border: '2px solid rgba(99, 102, 241, 0.5)',
                borderRadius
              }} />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 text-center mb-3 flex items-center justify-center gap-1">
              <Move className="w-3 h-3" /> Drag to reposition
            </p>

            {/* Zoom controls */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <button type="button" onClick={() => handleZoom(-0.1)}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition-colors">
                <ZoomOut className="w-4 h-4" />
              </button>
              <div className="w-32 h-2 bg-slate-200 dark:bg-slate-600 rounded-full relative">
                <div className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full transition-all"
                  style={{ width: `${((crop.scale - 0.5) / 2.5) * 100}%` }} />
              </div>
              <button type="button" onClick={() => handleZoom(0.1)}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition-colors">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => setCrop({ x: 0, y: 0, scale: 1 })}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-600 dark:text-slate-300 transition-colors"
                title="Reset">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Shape + size in modal too */}
            <div className="flex gap-4 justify-center mb-5">
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-500 mr-1">Shape:</span>
                {SHAPES.map(shape => (
                  <button key={shape.id} type="button"
                    onClick={() => updateData({ image_shape: shape.id })}
                    className={`p-1.5 rounded-md transition-colors ${imageShape === shape.id
                      ? 'bg-indigo-100 text-indigo-600 ring-1 ring-indigo-300'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                  >
                    <shape.icon className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs text-slate-500 mr-1">Size:</span>
                {SIZES.map(size => (
                  <button key={size.id} type="button"
                    onClick={() => updateData({ image_size: size.id })}
                    className={`px-2 py-1 rounded-md text-xs font-bold transition-colors ${imageSize === size.id
                      ? 'bg-indigo-100 text-indigo-600 ring-1 ring-indigo-300'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button type="button" onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium text-sm hover:bg-slate-200 transition-colors">
                Change Photo
              </button>
              <button type="button" onClick={applyCrop}
                className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors">
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileImageUploader;
