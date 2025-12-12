import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';

export default function CustomerLayout() {
    return (
        <div className="min-h-screen bg-stone-50 flex flex-col">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="bg-primary-dark text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="font-serif text-xl font-bold mb-4">RR Fashions</h3>
                        <p className="text-stone-300 text-sm leading-relaxed">
                            Timeless elegance for the modern woman. Discover our exclusive collection of Sarees, Kurthis, and ethnic wear.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 uppercase text-xs tracking-wider text-accent">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-stone-300">
                            <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4 uppercase text-xs tracking-wider text-accent">Contact Us</h4>
                        <p className="text-stone-300 text-sm mb-2">123 Fashion Street, Silk City</p>
                        <p className="text-stone-300 text-sm">support@rrfashions.com</p>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-white/10 text-center text-xs text-stone-400">
                    © 2024 RR Fashions. All rights reserved.
                </div>
            </footer>
        </div>
    );
}
