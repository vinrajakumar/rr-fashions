import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react';

export default function Dashboard() {
    const stats = [
        { label: "Total Revenue", value: "₹1,25,000", icon: DollarSign, change: "+12.5%", color: "text-green-600", bg: "bg-green-100" },
        { label: "Total Orders", value: "156", icon: ShoppingBag, change: "+8.2%", color: "text-blue-600", bg: "bg-blue-100" },
        { label: "New Customers", value: "45", icon: Users, change: "+5.1%", color: "text-purple-600", bg: "bg-purple-100" },
        { label: "Growth", value: "24%", icon: TrendingUp, change: "+2.4%", color: "text-orange-600", bg: "bg-orange-100" },
    ];

    return (
        <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-stone-100">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-lg ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{stat.change}</span>
                        </div>
                        <h3 className="text-stone-500 text-sm font-medium">{stat.label}</h3>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Recent Orders Table Mockup */}
            <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden">
                <div className="p-6 border-b border-stone-100">
                    <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-stone-50 text-stone-500 text-xs uppercase">
                            <tr>
                                <th className="px-6 py-4 font-medium">Order ID</th>
                                <th className="px-6 py-4 font-medium">Customer</th>
                                <th className="px-6 py-4 font-medium">Date</th>
                                <th className="px-6 py-4 font-medium">Total</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                            {[1001, 1002, 1003, 1004].map((id, i) => (
                                <tr key={id} className="hover:bg-stone-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-primary">#{id}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">John Doe</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">Dec 12, 2025</td>
                                    <td className="px-6 py-4 text-sm font-medium">₹{(i + 1) * 2000}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">Completed</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
