import { useState, useMemo } from 'react';
import { products } from '../data/products';
import { Filter, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Catalog() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [maxPrice, setMaxPrice] = useState(20000);
    const [selectedColor, setSelectedColor] = useState("All");
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchCategory = selectedCategory === "All" || product.type === selectedCategory;
            const matchPrice = product.price <= maxPrice;
            const matchColor = selectedColor === "All" || product.color === selectedColor;
            return matchCategory && matchPrice && matchColor;
        });
    }, [selectedCategory, maxPrice, selectedColor]);

    const uniqueColors = ["All", ...new Set(products.map(p => p.color))];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-serif font-bold text-gray-900">Shop Collection</h1>
                <button
                    className="md:hidden flex items-center gap-2 p-2 border border-stone-200 rounded-lg text-sm font-medium"
                    onClick={() => setShowMobileFilters(!showMobileFilters)}
                >
                    <Filter className="w-4 h-4" /> Filters
                </button>
            </div>

            <div className="flex gap-8">
                {/* Sidebar Filters */}
                <aside className={`
          fixed inset-0 z-40 bg-white p-6 transition-transform duration-300 transform 
          md:relative md:translate-x-0 md:w-64 md:block md:p-0 md:bg-transparent md:z-0
          ${showMobileFilters ? 'translate-x-0' : '-translate-x-full'}
        `}>
                    <div className="flex justify-between items-center md:hidden mb-6">
                        <h2 className="text-xl font-bold font-serif">Filters</h2>
                        <button onClick={() => setShowMobileFilters(false)}><X className="w-6 h-6" /></button>
                    </div>

                    <div className="space-y-8">
                        {/* Category */}
                        <div>
                            <h3 className="font-bold text-gray-900 mb-3">Category</h3>
                            <div className="space-y-2">
                                {["All", "Saree", "Kurthi"].map(cat => (
                                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="category"
                                            className="text-primary focus:ring-primary"
                                            checked={selectedCategory === cat}
                                            onChange={() => setSelectedCategory(cat)}
                                        />
                                        <span className="text-gray-600">{cat}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div>
                            <h3 className="font-bold text-gray-900 mb-3">Max Price</h3>
                            <input
                                type="range"
                                min="0"
                                max="20000"
                                step="500"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="w-full accent-primary"
                            />
                            <div className="flex justify-between text-sm text-gray-500 mt-2">
                                <span>₹0</span>
                                <span>₹{maxPrice}</span>
                            </div>
                        </div>

                        {/* Color */}
                        <div>
                            <h3 className="font-bold text-gray-900 mb-3">Color</h3>
                            <div className="flex flex-wrap gap-2">
                                {uniqueColors.map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors
                      ${selectedColor === color
                                                ? 'bg-primary text-white border-primary'
                                                : 'bg-white text-gray-600 border-stone-200 hover:border-primary'
                                            }
                    `}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <Link to={`/product/${product.id}`} key={product.id} className="group block">
                                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-stone-100 mb-4">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-cover object-center group-hover:opacity-90 transition-opacity duration-300 group-hover:scale-105 transform"
                                    />
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="bg-white/90 p-2 rounded-full shadow-sm hover:bg-white text-primary">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                                        </button>
                                    </div>
                                </div>
                                <h3 className="font-serif text-lg font-medium text-gray-900 group-hover:text-primary transition-colors">{product.name}</h3>
                                <p className="mt-1 text-sm text-gray-500">{product.type}</p>
                                <p className="mt-2 text-md font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
                            </Link>
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-gray-500 text-lg">No products match your filters.</p>
                            <button
                                onClick={() => { setSelectedCategory("All"); setMaxPrice(20000); setSelectedColor("All"); }}
                                className="mt-4 text-primary font-medium hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
