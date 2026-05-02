import { Link } from 'react-router-dom';
import { ArrowLeft, Star, Truck, ShieldCheck, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';

export function Home() {
  const { products } = useProducts();
  const { addToCart } = useCart();
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="bg-sand relative">
      {/* 1. HERO SECTION - Editorial / Magazine Style */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80" 
            alt="صالة حديثة فاخرة" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/40 mix-blend-multiply" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-white font-serif text-5xl md:text-7xl lg:text-8xl leading-tight mb-6"
          >
            ارتقِ بمساحتك، <br className="hidden md:block"/>
            <span className="text-terracotta">بكل سهولة.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-white/90 font-sans text-lg md:text-2xl font-light mb-10 max-w-2xl leading-relaxed"
          >
            حوّل منزلك من مساحة عادية إلى تحفة فنية مع تشكيلتنا الفاخرة، والمستوحاة من الأناقة العصرية.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <Link 
              to="/shop" 
              className="bg-white text-charcoal px-10 py-4 rounded-full font-bold text-sm md:text-base hover:bg-terracotta hover:text-white transition-all inline-flex items-center gap-2 group shadow-xl"
            >
              تسوق التشكيلة الجديدة
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. TRUST / SOCIAL PROOF (CRO) */}
      <section className="bg-white border-b border-charcoal/5 py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-start lg:divide-x-reverse divide-y lg:divide-y-0 lg:divide-x divide-charcoal/10">
          <div className="flex flex-col md:flex-row items-center gap-4 pt-8 md:pt-0 md:px-8">
            <Truck className="w-8 h-8 text-terracotta" />
            <div>
              <h4 className="font-bold text-charcoal text-lg mb-1">شحن سريع</h4>
              <p className="text-charcoal/60 text-sm font-medium">توصيل خلال يومين أو ثلاثة في جميع أنحاء مصر</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 pt-8 md:pt-0 md:px-8">
            <ShieldCheck className="w-8 h-8 text-terracotta" />
            <div>
              <h4 className="font-bold text-charcoal text-lg mb-1">جودة فاخرة</h4>
              <p className="text-charcoal/60 text-sm font-medium">مواد مختارة بعناية ومصنوعة بإتقان</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 pt-8 md:pt-0 md:px-8">
            <Star className="w-8 h-8 text-terracotta fill-terracotta" />
            <div>
              <h4 className="font-bold text-charcoal text-lg mb-1">أكثر من 10,000 منزل سعيد</h4>
              <p className="text-charcoal/60 text-sm font-medium">تقييم 4.9/5 من قبل عملائنا</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM -> SOLUTION SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <div className="w-full relative oval-mask overflow-hidden aspect-[4/5] shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80" 
              alt="ركن أنيق" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-charcoal">
            توقف عن الرضا بـ <span className="text-terracotta">مساحات مملة.</span>
          </h2>
          <p className="font-sans text-charcoal/70 text-lg leading-relaxed font-medium">
            يجب أن يكون منزلك هو ملاذك، انعكاساً لذوقك الرفيع ومكاناً لتجديد طاقتك. لكن العثور على قطع تجمع بين الفخامة المعقولة والتصميم الراقي في السوق المحلي مرهق جداً.
          </p>
          <p className="font-sans text-charcoal/70 text-lg leading-relaxed font-bold">
            نحن نستورد ونصمم ديكورات منزلية فاخرة وجميلة لكي لا تضطر إلى تقديم تنازلات أبداً.
          </p>
          <div className="pt-4">
            <Link to="/about" className="border-b-2 border-charcoal font-bold text-lg pb-1 hover:text-terracotta hover:border-terracotta transition-colors inline-block">
              تعرف على قصتنا
            </Link>
          </div>
        </div>
      </section>

      {/* 4. BEST SELLERS (CRO: Quick Add) */}
      <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 border-b border-charcoal/10 pb-6">
            <div>
              <h2 className="font-serif text-4xl mb-3">الأكثر مبيعاً</h2>
              <p className="text-charcoal/60 font-medium">القطع التي أحبها مجتمعنا مؤخراً.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm font-bold hover:text-terracotta transition-colors bg-sand px-6 py-3 rounded-full">
              عرض الكل <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {bestSellers.map(product => (
              <div key={product.id} className="group flex flex-col relative">
                {product.originalPrice && (
                  <div className="absolute top-4 border bg-terracotta text-white text-xs font-bold px-3 py-1 rounded-full z-10 start-4 shadow-sm">
                    تخفيض
                  </div>
                )}
                <Link to={`/product/${product.slug}`} className="relative aspect-[3/4] overflow-hidden rounded-lg mb-4 bg-sand">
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
                
                <h3 className="font-serif text-xl mb-1 line-clamp-1"><Link to={`/product/${product.slug}`}>{product.name}</Link></h3>
                <div className="flex gap-2 items-center">
                  <span className="font-bold text-terracotta text-lg">{product.price.toLocaleString()} جنيه</span>
                  {product.originalPrice && (
                    <span className="text-charcoal/40 line-through text-sm font-medium">{product.originalPrice.toLocaleString()} جنيه</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center md:hidden">
             <Link to="/shop" className="bg-charcoal text-white font-bold px-8 py-3 rounded-full inline-block">
              تسوق كل المنتجات
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CATEGORIES - Visual Navigation */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="font-serif text-5xl text-center mb-16">نسق مساحتك الخاصة</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[800px] md:h-[600px]">
          <Link to="/shop?category=إضاءة" className="relative group overflow-hidden arch-mask shadow-lg">
            <img src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=80" alt="إضاءة" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-8 right-8 text-right">
              <h3 className="text-white font-serif text-4xl mb-2">إضاءة</h3>
              <span className="text-terracotta font-bold text-sm flex items-center justify-end gap-2">استكشف <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /></span>
            </div>
          </Link>
          
          <div className="grid grid-rows-2 gap-6 h-[400px] md:h-full">
             <Link to="/shop?category=أثاث" className="relative group overflow-hidden rounded-t-3xl shadow-lg">
              <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80" alt="قطع أثاث" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-8 right-8 text-right">
                <h3 className="text-white font-serif text-3xl mb-1 text-shadow-sm">قطع أثاث</h3>
              </div>
            </Link>
            <div className="grid grid-cols-2 gap-6">
               <Link to="/shop?category=إكسسوارات" className="relative group overflow-hidden rounded-br-3xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80" alt="ديكور" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 right-6 text-right">
                  <h3 className="text-white font-serif text-2xl border-b border-white/50 pb-1 inline-block">إكسسوارات</h3>
                </div>
              </Link>
               <Link to="/shop?category=ديكور-حائط" className="relative group overflow-hidden shadow-lg rounded-bl-3xl">
                <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" alt="جداريات" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 right-6 text-right">
                  <h3 className="text-white font-serif text-2xl border-b border-white/50 pb-1 inline-block">جداريات</h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. URGENCY / FINAL CTA */}
      <section className="bg-olive text-sand py-24 px-4 text-center border-t-8 border-terracotta">
        <div className="max-w-2xl mx-auto">
          <Clock className="w-12 h-12 mx-auto mb-6 text-terracotta" />
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white leading-tight">تشكيلة شهر رمضان تنفد سريعاً.</h2>
          <p className="text-sand/80 mb-10 font-bold text-lg leading-relaxed">
            اِخلق الأجواء المثالية لتجمعات عائلتك. كميات محدودة فقط متوفرة من قطع غرفة الطعام المصنوعة يدوياً.
          </p>
          <Link 
              to="/shop" 
              className="bg-terracotta text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-olive transition-colors inline-block"
            >
              تسوق التشكيلة الآن
            </Link>
        </div>
      </section>

    </div>
  );
}
