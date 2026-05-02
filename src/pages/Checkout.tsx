import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ShieldCheck, Lock, ChevronRight } from 'lucide-react';

export function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const shippingCost = cartTotal >= 1500 ? 0 : 100;
  const finalTotal = cartTotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-sand px-4 text-center">
        <div className="w-20 h-20 bg-olive text-white rounded-full flex items-center justify-center mb-8">
          <Check className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-5xl mb-4">تم تأكيد الطلب</h1>
        <p className="text-charcoal/70 text-lg mb-8 max-w-md font-medium">
          شكراً لاختيارك أورا هوم. جاري معالجة طلبك وسيتم شحنه خلال 48 ساعة.
        </p>
        <Link to="/shop" className="bg-charcoal text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-terracotta transition-colors shadow-lg">
          مواصلة التسوق
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <h1 className="font-serif text-3xl mb-4">عربة التسوق الخاصة بك فارغة.</h1>
        <Link to="/shop" className="border-b border-charcoal font-bold text-sm pb-1">تسوق الآن</Link>
      </div>
    );
  }

  return (
    <div className="bg-sand min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm font-bold text-charcoal/60 hover:text-charcoal mb-8">
           <ChevronRight className="w-4 h-4" /> العودة إلى العربة
        </button>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Right (Arabic perspective): Form */}
          <div className="lg:w-3/5">
            <h1 className="font-serif text-4xl mb-8 border-b border-charcoal/10 pb-6">إتمام الطلب</h1>
            
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Contact Info */}
              <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-charcoal/5">
                <h2 className="font-serif text-2xl mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-sand text-sm flex items-center justify-center font-bold">1</span>
                  معلومات الاتصال
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">الاسم الأول</label>
                    <input required type="text" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">اسم العائلة</label>
                    <input required type="text" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">البريد الإلكتروني</label>
                    <input required type="email" dir="ltr" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors text-right" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">رقم الهاتف (للتوصيل)</label>
                    <input required type="tel" dir="ltr" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors text-right" />
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-charcoal/5">
                <h2 className="font-serif text-2xl mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-sand text-sm flex items-center justify-center font-bold">2</span>
                  عنوان الشحن
                </h2>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">المحافظة</label>
                    <select className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors appearance-none">
                      <option>القاهرة</option>
                      <option>الجيزة</option>
                      <option>الإسكندرية</option>
                      <option>أخرى</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">الشارع والمنزل</label>
                    <input required type="text" placeholder="رقم المنزل واسم الشارع" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">الشقة، الطابق، إلخ (اختياري)</label>
                    <input type="text" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
               <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-charcoal/5">
                <h2 className="font-serif text-2xl mb-6 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-sand text-sm flex items-center justify-center font-bold">3</span>
                  الدفع
                </h2>
                <div className="space-y-3">
                   <label className="flex items-center gap-3 p-4 border-2 border-terracotta bg-terracotta/5 rounded-lg cursor-pointer transition-colors w-full">
                      <input type="radio" name="payment" defaultChecked className="accent-terracotta w-5 h-5 flex-shrink-0" />
                      <span className="font-bold text-lg">الدفع عند الاستلام (COD)</span>
                    </label>
                    <label className="flex items-center gap-3 p-4 border border-charcoal/10 rounded-lg cursor-pointer transition-colors w-full opacity-50">
                      <input type="radio" name="payment" disabled className="accent-terracotta w-5 h-5 flex-shrink-0" />
                      <span className="font-bold text-lg text-charcoal/60">البطاقة الائتمانية (قريباً)</span>
                    </label>
                </div>
              </section>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-charcoal text-white py-5 rounded-full font-bold text-lg hover:bg-olive transition-colors shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-8"
              >
                {isSubmitting ? 'جاري المعالجة...' : `تأكيد الطلب — ${finalTotal.toLocaleString()} جنيه`}
              </button>
              
              <div className="flex items-center justify-center gap-2 text-charcoal/50 text-sm mt-4 font-medium">
                <Lock className="w-4 h-4" />
                <span>معالجة آمنة ومشفرة بالكامل</span>
              </div>
            </form>
          </div>

          {/* Left (Arabic perspective): Order Summary */}
          <div className="lg:w-2/5">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-charcoal/5 sticky top-32">
              <h2 className="font-serif text-3xl mb-8 border-b border-charcoal/10 pb-4">ملخص الطلب</h2>
              
              <div className="space-y-6 mb-8 max-h-[50vh] overflow-y-auto pe-2">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative shrink-0">
                      <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg bg-sand/50" />
                      <span className="absolute -top-2 -end-2 bg-terracotta text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-sm border border-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="font-serif text-lg leading-tight mb-1">{item.name}</h4>
                      <p className="text-sm font-bold text-charcoal/60">{(item.price * item.quantity).toLocaleString()} جنيه</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-charcoal/10 text-sm font-medium">
                <div className="flex justify-between">
                  <span className="text-charcoal/70 text-base">المجموع الفرعي</span>
                  <span className="font-bold text-base">{cartTotal.toLocaleString()} جنيه</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal/70 text-base">الشحن</span>
                  <span className="font-bold text-base text-terracotta">{shippingCost === 0 ? 'مجاني' : `${shippingCost} جنيه`}</span>
                </div>
              </div>

              <div className="flex justify-between items-end pt-6 mt-6 border-t border-charcoal/10">
                <span className="font-bold text-lg">الإجمالي</span>
                <span className="font-serif text-3xl">{finalTotal.toLocaleString()} جنيه</span>
              </div>

              <div className="mt-8 bg-sand/50 p-4 rounded-xl flex items-start gap-4 border border-olive/10">
                <ShieldCheck className="w-6 h-6 text-olive shrink-0 mt-0.5" />
                <p className="text-sm text-charcoal/70 leading-relaxed font-medium">
                  أنت محمي بسياسة الاسترجاع لمدة 14 يوماً. إذا لم تكن راضياً تماماً عن مشترياتك، فسنقوم بترتيب عملية استرجاع سهلة وبدون متاعب.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
