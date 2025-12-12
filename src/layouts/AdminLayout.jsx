import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, LogOut } from 'lucide-react';

export default function AdminLayout() {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <div className="flex min-h-screen bg-stone-100 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-stone-200">
                <div className="h-16 flex items-center px-6 border-b border-stone-100">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-serif font-bold">RR</div>
                        <span className="font-serif font-bold text-gray-900">Admin Panel</span>
                    </Link>
                </div>

                <nav className="p-4 space-y-1">
                    <Link
                        to="/admin"
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
              ${isActive('/admin') ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-stone-50'}
            `}
                    >
                        <LayoutDashboard className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link
                        to="/admin/inventory"
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
              ${isActive('/admin/inventory') ? 'bg-primary/10 text-primary' : 'text-gray-600 hover:bg-stone-50'}
            `}
                    >
                        <Package className="w-5 h-5" /> Inventory
                    </Link>
                    <Link
                        to="/admin/orders"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-stone-50 transition-colors"
                    >
                        <ShoppingCart className="w-5 h-5" /> Orders
                    </Link>
                    <Link
                        to="/admin/customers"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-stone-50 transition-colors"
                    >
                        <Users className="w-5 h-5" /> Customers
                    </Link>
                </nav>

                <div className="absolute bottom-0 w-64 p-4 border-t border-stone-100">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 w-full transition-colors">
                        <LogOut className="w-5 h-5" /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-8">
                    <h1 className="font-bold text-xl text-gray-800 capitalize">
                        {location.pathname.split('/').pop() || 'Dashboard'}
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">Admin User</span>
                        <div className="w-8 h-8 rounded-full bg-stone-200"></div>
                    </div>
                </header>
                <div className="p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
