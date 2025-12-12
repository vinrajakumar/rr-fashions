import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-stone-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center gap-3">
                        <img src="/src/assets/images/logo.jpg" alt="RR Fashions" className="h-12 w-12 rounded-full object-cover border border-accent/30" />
                        <div>
                            <h1 className="font-serif text-2xl font-bold text-primary tracking-wide">RR Fashions</h1>
                            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-accent font-medium">Ethnic Elegance</p>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-900 hover:text-primary font-medium transition-colors">Home</Link>
                        <Link to="/catalog" className="text-gray-900 hover:text-primary font-medium transition-colors">Shop Collection</Link>
                        <Link to="/about" className="text-gray-900 hover:text-primary font-medium transition-colors">Our Story</Link>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-stone-50 rounded-full text-gray-600 hover:text-primary transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <button className="p-2 hover:bg-stone-50 rounded-full text-gray-600 hover:text-primary transition-colors">
                            <User className="w-5 h-5" />
                        </button>
                        <button className="p-2 hover:bg-stone-50 rounded-full text-gray-600 hover:text-primary transition-colors relative">
                            <ShoppingBag className="w-5 h-5" />
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-white bg-accent rounded-full">0</span>
                        </button>
                        <button
                            className="md:hidden p-2 hover:bg-stone-50 rounded-full text-gray-600"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-stone-100 p-4 space-y-4">
                    <Link to="/" className="block text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link to="/catalog" className="block text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>Shop Collection</Link>
                    <Link to="/about" className="block text-gray-900 font-medium" onClick={() => setIsMenuOpen(false)}>Our Story</Link>
                </div>
            )}
        </nav>
    );
}
