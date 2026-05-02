import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { Check, ShieldCheck, Truck, ArrowLeft, Plus, Minus, Star, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { products } = useProducts();
  const product = products.find(p => p.slug === slug);
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center space-y-6">
        <h1 className="font-serif text-4xl text-charcoal">المنتج غير متوفر</h1>
        <Link to="/shop" className="border-b border-charcoal font-bold text-sm pb-1">العودة إلى المتجر</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="bg-sand min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link to="/shop" className="text-sm font-bold text-charcoal/60 hover:text-charcoal inline-flex items-center gap-2">
          العودة إلى المتجر <ArrowLeft className="w-4 h-4" />
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left: Image Gallery */}
          <div className="lg:w-1/2 flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-24 items-start">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24 shrink-0 pb-4 md:pb-0">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={cn(
                    "relative aspect-[3/4] w-20 md:w-full overflow-hidden rounded-md shrink-0 border-2 transition-all",
                    activeImage === idx ? "border-terracotta" : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="flex-1 overflow-hidden rounded-xl bg-charcoal/5 aspect-[4/5] relative">
               {product.originalPrice && (
                  <div className="absolute top-6 start-6 bg-terracotta text-white text-xs font-bold px-4 py-1.5 rounded-full z-10 shadow-md">
                    تخفيض
                  </div>
                )}
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover mix-blend-multiply"
              />
            </div>
          </div>

          {/* Right: Product Details (CRO Optimized) */}
          <div className="lg:w-1/2 flex flex-col pt-4">
            
            {/* Social Proof */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-terracotta">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4", i < Math.floor(product.rating) ? "fill-current" : "")} />
                ))}
              </div>
              <span className="text-sm font-bold text-charcoal/80">{product.rating} ({product.reviews} تقييم)</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-4">{product.name}</h1>
            
            <div className="flex items-end gap-3 mb-6">
              <span className="text-3xl font-bold text-terracotta">{product.price.toLocaleString()} جنيه</span>
              {product.originalPrice && (
                <span className="text-lg line-through text-charcoal/40 font-medium mb-0.5">{product.originalPrice.toLocaleString()} جنيه</span>
              )}
            </div>

            {/* Scarcity Trigger */}
            {product.stock <= 10 && (
              <div className="flex items-center gap-2 text-terracotta text-sm font-bold mb-6 bg-terracotta/10 w-fit px-3 py-1.5 rounded-md border-s-4 border-terracotta">
                <AlertCircle className="w-4 h-4" />
                باقي {product.stock} قطع فقط في المخزون - اطلب الآن!
              </div>
            )}

            <p className="font-sans text-charcoal/80 text-lg leading-relaxed mb-8 font-medium">
              {product.description}
            </p>

            <ul className="space-y-3 mb-10 font-medium pb-8 border-b border-charcoal/10">
              {product.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                  <span className="text-charcoal/80">{feature}</span>
                </li>
              ))}
            </ul>

            {/* Add to Cart Area */}
            <div className="bg-white p-6 rounded-2xl border border-charcoal/10 shadow-sm mb-10">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center justify-between border border-charcoal/20 rounded-full px-6 py-4 sm:w-1/3 bg-sand/30">
                  <button className="text-charcoal/50 hover:text-terracotta font-bold" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                  <button className="text-charcoal/50 hover:text-terracotta font-bold" onClick={() => setQuantity(q => q + 1)}>
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-charcoal text-white rounded-full font-bold text-lg hover:bg-olive hover:shadow-xl transition-all py-4 flex justify-center items-center gap-2 shadow-lg"
                >
                  أضف إلى العربة — {(product.price * quantity).toLocaleString()} جنيه
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-charcoal/10">
                <div className="flex items-center gap-3">
                  <div className="bg-sand p-2 rounded-full"><Truck className="w-5 h-5 text-olive" /></div>
                  <div className="text-sm">
                    <span className="block font-bold">توصيل سريع</span>
                    <span className="text-charcoal/60 font-medium text-xs">2-3 أيام في مصر</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-sand p-2 rounded-full"><ShieldCheck className="w-5 h-5 text-olive" /></div>
                  <div className="text-sm">
                    <span className="block font-bold">دفع آمن</span>
                    <span className="text-charcoal/60 font-medium text-xs">تشفير كامل للبيانات</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordions Context */}
            <div className="space-y-4 pt-4">
              <div>
                <h3 className="font-bold text-lg mb-2">المواد والعناية</h3>
                <p className="text-sm font-medium text-charcoal/70 leading-relaxed">
                  امسح الغبار برفق بقطعة قماش ناعمة وجافة. تجنب التعرض لأشعة الشمس المباشرة أو استخدام مواد التنظيف الكيميائية القاسية للحفاظ على المظهر الخارجي.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
