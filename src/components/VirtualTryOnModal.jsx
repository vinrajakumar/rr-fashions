import { useState, useRef } from 'react';
import { Upload, X, Move, Maximize, RotateCcw } from 'lucide-react';

export default function VirtualTryOnModal({ isOpen, onClose, productImage }) {
    const [userImage, setUserImage] = useState(null);
    const [scale, setScale] = useState(1);
    const [offsetX, setOffsetX] = useState(0);
    const [offsetY, setOffsetY] = useState(0);
    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => setUserImage(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleReset = () => {
        setScale(1);
        setOffsetX(0);
        setOffsetY(0);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">

                {/* Header */}
                <div className="p-4 border-b border-stone-100 flex justify-between items-center bg-stone-50">
                    <div>
                        <h2 className="text-xl font-serif font-bold text-gray-900">Virtual Try-On Studio</h2>
                        <p className="text-xs text-gray-500">Upload your photo to see how it looks</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
                        <X className="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-stone-100">

                    {/* Canvas Area */}
                    <div className="flex-1 relative overflow-hidden flex items-center justify-center bg-checkered p-4">

                        {/* Base Layer: User Image or Placeholder */}
                        {userImage ? (
                            <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-lg shadow-inner bg-white">
                                <img
                                    src={userImage}
                                    alt="User"
                                    className="max-h-full max-w-full object-contain pointer-events-none"
                                />

                                {/* Overlay Layer: Dress */}
                                <div
                                    className="absolute cursor-move"
                                    style={{
                                        transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
                                        transition: 'transform 0.1s ease-out'
                                    }}
                                >
                                    <img
                                        src={productImage}
                                        alt="Dress"
                                        className="max-h-[60vh] object-contain drop-shadow-2xl opacity-90"
                                    />
                                    {/* Guide Box for clarity */}
                                    <div className="absolute inset-0 border-2 border-dashed border-accent/50 rounded-lg pointer-events-none"></div>
                                </div>

                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                                <div className="w-24 h-24 bg-stone-200 rounded-full flex items-center justify-center text-stone-400">
                                    <Upload className="w-10 h-10" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-700">Upload your Photo</h3>
                                    <p className="text-sm text-gray-500 max-w-xs mx-auto mt-2">
                                        For best results, upload a full-body photo facing forward with good lighting.
                                    </p>
                                </div>
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-6 py-3 bg-primary text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
                                >
                                    Select Photo
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Controls Sidebar */}
                    <div className="w-full md:w-80 bg-white border-l border-stone-200 p-6 flex flex-col gap-6 overflow-y-auto">

                        {/* Image Preview & Change */}
                        <div className="text-center pb-6 border-b border-stone-100">
                            {userImage && (
                                <div className="mb-4">
                                    <img src={userImage} className="w-20 h-20 object-cover rounded-lg mx-auto border border-stone-200" />
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-xs text-primary font-medium mt-2 hover:underline"
                                    >
                                        Change Photo
                                    </button>
                                </div>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                            {!userImage && (
                                <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg text-xs text-orange-800 text-left">
                                    <strong>Tip:</strong> You can resize and move the dress to fit your photo perfectly.
                                </div>
                            )}
                        </div>

                        {/* Adjustments */}
                        {userImage && (
                            <div className="space-y-6 animate-in slide-in-from-right duration-500">
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                            <Maximize className="w-4 h-4" /> Size
                                        </label>
                                        <span className="text-xs text-gray-500">{Math.round(scale * 100)}%</span>
                                    </div>
                                    <input
                                        type="range" min="0.5" max="2" step="0.05"
                                        value={scale}
                                        onChange={(e) => setScale(Number(e.target.value))}
                                        className="w-full accent-primary"
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                            <Move className="w-4 h-4 text-xs rotate-45" /> Horizontal Position
                                        </label>
                                        <span className="text-xs text-gray-500">{offsetX}px</span>
                                    </div>
                                    <input
                                        type="range" min="-300" max="300" step="10"
                                        value={offsetX}
                                        onChange={(e) => setOffsetX(Number(e.target.value))}
                                        className="w-full accent-primary"
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                                            <Move className="w-4 h-4 -rotate-45" /> Vertical Position
                                        </label>
                                        <span className="text-xs text-gray-500">{offsetY}px</span>
                                    </div>
                                    <input
                                        type="range" min="-300" max="300" step="10"
                                        value={offsetY}
                                        onChange={(e) => setOffsetY(Number(e.target.value))}
                                        className="w-full accent-primary"
                                    />
                                </div>

                                <button
                                    onClick={handleReset}
                                    className="w-full py-2 border border-stone-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-stone-50 flex items-center justify-center gap-2"
                                >
                                    <RotateCcw className="w-4 h-4" /> Reset Adjustments
                                </button>

                                <button className="w-full py-3 bg-accent text-white rounded-lg font-bold shadow-md hover:bg-yellow-600 transition-colors mt-4">
                                    Save Look
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
