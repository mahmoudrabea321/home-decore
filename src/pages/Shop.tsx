import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { Slider } from 'lucide-react'; // filter icon concept

export function Shop() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory || null);

  const categories = Array.from(new Set(products.map(p => p.category)));

  const filteredProducts = activeCategory 
    ? products.filter(p => p.category === activeCategory)
    : products;

  return (
    <div className="bg-sand min-h-screen">
      {/* Header */}
      <div className="py-16 md:py-24 text-center px-4">
        <h1 className="font-serif text-5xl md:text-6xl mb-6">التشكيلة الكاملة</h1>
        <p className="font-sans text-charcoal/70 max-w-xl mx-auto font-medium leading-relaxed">
          ديكور منتقى بعناية للارتقاء بحياتك اليومية. يتم اختيار كل قطعة لموادها وحرفيتها وتصميمها الخالد.
        </p>
      </div>

      {/* Filters & Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 border-y border-charcoal/10 py-6">
          <button 
            onClick={() => setActiveCategory(null)}
            className={`text-sm font-bold px-6 py-2 rounded-full transition-colors ${!activeCategory ? 'bg-charcoal text-white' : 'bg-white text-charcoal hover:bg-charcoal/5 border border-charcoal/10'}`}
          >
            كل المنتجات
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm font-bold px-6 py-2 rounded-full transition-colors ${activeCategory === cat ? 'bg-charcoal text-white' : 'bg-white text-charcoal hover:bg-charcoal/5 border border-charcoal/10'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product, i) => (
            <div key={product.id} className="group flex flex-col relative animate-in fade-in slide-in-from-bottom-8" style={{ animationDelay: `${i * 100}ms` }}>
              {product.originalPrice && (
                <div className="absolute top-4 border bg-terracotta text-white text-xs font-bold px-3 py-1 rounded-full z-10 start-4 shadow-sm">
                  تخفيض
                </div>
              )}
              
              <Link to={`/product/${product.slug}`} className="relative aspect-[3/4] overflow-hidden rounded-lg mb-6 bg-charcoal/5 shadow-sm">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                {product.images[1] && (
                   <img src={product.images[1]} alt={product.name} className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                )}
                
                {/* Quick Add Overlay */}
                <div className="absolute bottom-4 start-4 end-4 translate-y-14 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 flex gap-2 z-20">
                   <button 
                     onClick={(e) => { e.preventDefault(); addToCart(product); }}
                     className="w-full bg-white text-charcoal py-3 text-sm font-bold shadow-xl hover:bg-olive hover:text-white transition-colors rounded-md"
                   >
                     إضافة سريعة
                   </button>
                </div>
              </Link>
              
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="font-serif text-xl line-clamp-2"><Link to={`/product/${product.slug}`}>{product.name}</Link></h3>
                </div>
                <div className="flex gap-2 items-center mt-auto pt-2">
                  <span className="font-bold text-terracotta text-lg">{product.price.toLocaleString()} جنيه</span>
                  {product.originalPrice && (
                    <span className="text-charcoal/40 line-through text-sm font-medium">{product.originalPrice.toLocaleString()} جنيه</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-24 text-charcoal/60 font-medium text-lg">
            لم يتم العثور على منتجات في هذه الفئة.
          </div>
        )}
      </div>
    </div>
  );
}
