import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useState } from 'react';
import { ShoppingBag, Heart, Star, Camera } from 'lucide-react';
import VirtualTryOnModal from '../components/VirtualTryOnModal';

export default function ProductDetail() {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const [selectedSize, setSelectedSize] = useState("");
    const [isTryOnOpen, setIsTryOnOpen] = useState(false);

    if (!product) {
        return <div className="p-20 text-center text-2xl">Product not found</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image Gallery */}
                <div className="space-y-4">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-stone-100 relative group">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                        {/* Try On Button Overlay */}
                        <button
                            onClick={() => setIsTryOnOpen(true)}
                            className="absolute bottom-6 right-6 bg-white/90 backdrop-blur text-primary px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform"
                        >
                            <Camera className="w-5 h-5" /> Virtual Try-On
                        </button>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {/* Creating placeholder thumbnails just to show UI structure */}
                        {[1, 2, 3, 4].map(idx => (
                            <div key={idx} className="aspect-square rounded-lg overflow-hidden bg-stone-100 cursor-pointer border-2 border-transparent hover:border-primary">
                                <img src={product.image} className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div>
                    <div className="mb-2 flex items-center gap-2">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">{product.type}</span>
                        <span className="text-yellow-500 flex items-center text-sm font-medium gap-1"><Star className="w-4 h-4 fill-current" /> 4.8 (120 reviews)</span>
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">{product.name}</h1>
                    <p className="text-2xl font-bold text-accent mb-6">₹{product.price.toLocaleString()}</p>

                    <p className="text-gray-600 leading-relaxed mb-8">
                        {product.description} Crafted with the finest materials to ensure comfort and elegance. Perfect for weddings, festivals, and special occasions.
                    </p>

                    {/* Size Selector */}
                    <div className="mb-8">
                        <h3 className="font-bold text-gray-900 mb-4">Select Size</h3>
                        <div className="flex flex-wrap gap-3">
                            {product.sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-12 rounded-full border flex items-center justify-center text-sm font-medium transition-all
                    ${selectedSize === size
                                            ? 'bg-gray-900 text-white border-gray-900'
                                            : 'bg-white text-gray-600 border-stone-200 hover:border-gray-900'
                                        }
                  `}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4">
                        <button className="flex-1 bg-primary hover:bg-primary-dark text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                            <ShoppingBag className="w-5 h-5" /> Add to Cart
                        </button>
                        <button className="px-6 py-4 border border-stone-200 rounded-xl hover:bg-stone-50 transition-colors">
                            <Heart className="w-6 h-6 text-gray-400 hover:text-red-500" />
                        </button>
                    </div>

                    {/* Delivery Info */}
                    <div className="mt-8 pt-8 border-t border-stone-100 grid grid-cols-2 gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                            Free Shipping
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Authenticity Guaranteed
                        </div>
                    </div>
                </div>
            </div>

            {/* Try-On Modal */}
            <VirtualTryOnModal
                isOpen={isTryOnOpen}
                onClose={() => setIsTryOnOpen(false)}
                productImage={product.image}
            />
        </div>
    );
}
