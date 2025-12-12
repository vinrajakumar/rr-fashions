import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="space-y-16 pb-16">
            {/* Hero Section */}
            <section className="relative h-[80vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-stone-900/30 z-10"></div>
                <img
                    src="/src/assets/images/ethnic_wear_hero_banner.png"
                    alt="Elegant Ethnic Wear"
                    className="absolute inset-0 w-full h-full object-cover leading-none"
                />
                <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 max-w-4xl mx-auto">
                    <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-md">
                        Redefining <span className="text-accent italic">Elegance</span>
                    </h1>
                    <p className="text-stone-100 text-lg md:text-xl mb-10 max-w-2xl font-light">
                        Discover our exclusive collection of handpicked Sarees and Kurthis, crafted for the modern woman who cherishes tradition.
                    </p>
                    <div className="flex gap-4">
                        <Link
                            to="/catalog"
                            className="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
                        >
                            Shop Collection <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="font-serif text-3xl md:text-4xl text-center font-bold text-primary mb-12">
                    Curated Collections
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Card 1 */}
                    <div className="group relative h-96 overflow-hidden rounded-2xl shadow-md cursor-pointer">
                        <div className="absolute inset-0 bg-stone-900/40 group-hover:bg-stone-900/30 transition-all z-10"></div>
                        <img
                            src="https://images.unsplash.com/photo-1610030469983-98e55041d04f?q=80&w=1000&auto=format&fit=crop"
                            alt="Sarees"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                            <h3 className="text-white font-serif text-3xl font-bold mb-2">Exquisite Sarees</h3>
                            <p className="text-stone-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                Silk, Cotton, and Designer drapes for every occasion.
                            </p>
                            <span className="text-accent font-medium flex items-center gap-2 group-hover:gap-4 transition-all">
                                Explore <ArrowRight className="w-4 h-4" />
                            </span>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group relative h-96 overflow-hidden rounded-2xl shadow-md cursor-pointer">
                        <div className="absolute inset-0 bg-stone-900/40 group-hover:bg-stone-900/30 transition-all z-10"></div>
                        <img
                            src="https://images.unsplash.com/photo-1583391733958-d02441c2c366?q=80&w=1000&auto=format&fit=crop"
                            alt="Kurthis"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                            <h3 className="text-white font-serif text-3xl font-bold mb-2">Trendy Kurthis</h3>
                            <p className="text-stone-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                Comfort meets style in our latest ethnic collection.
                            </p>
                            <span className="text-accent font-medium flex items-center gap-2 group-hover:gap-4 transition-all">
                                Explore <ArrowRight className="w-4 h-4" />
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Props */}
            <section className="bg-primary/5 py-16">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-6">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <h4 className="font-bold text-lg mb-2">Authentic Quality</h4>
                        <p className="text-gray-600 text-sm">Handpicked fabrics ensuring the finest quality.</p>
                    </div>
                    <div className="p-6">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <h4 className="font-bold text-lg mb-2">Fast Delivery</h4>
                        <p className="text-gray-600 text-sm">Priority shipping across the country.</p>
                    </div>
                    <div className="p-6">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                        </div>
                        <h4 className="font-bold text-lg mb-2">Secure Payment</h4>
                        <p className="text-gray-600 text-sm">100% secure payment gateway.</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
