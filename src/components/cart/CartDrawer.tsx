import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const progressToFreeShipping = Math.min((cartTotal / 1500) * 100, 100);
  const remainingForFreeShipping = Math.max(1500 - cartTotal, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/50 z-50"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-y-0 start-0 w-full md:w-[450px] bg-sand z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 flex justify-between items-center border-b border-charcoal/10">
              <h2 className="font-serif text-3xl">عربة التسوق ({items.length})</h2>
              <button onClick={() => setIsCartOpen(false)} className="hover:rotate-90 transition-transform">
                <X className="w-6 h-6 text-charcoal/70" />
              </button>
            </div>

            {/* Free Shipping Motivator (CRO) */}
            <div className="p-6 bg-charcoal/5 border-b border-charcoal/10">
              <p className="text-sm font-bold mb-3 text-center">
                {remainingForFreeShipping > 0 
                  ? `أنت على بُعد ${remainingForFreeShipping.toLocaleString()} جنيه من الشحن المجاني!`
                  : "🎉 لقد حصلت على شحن مجاني!"}
              </p>
              <div className="w-full bg-charcoal/10 h-2 rounded-full overflow-hidden" dir="ltr">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressToFreeShipping}%` }}
                  className="bg-terracotta h-full transition-all duration-500 float-right"
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="font-serif text-2xl text-charcoal/60">عربة التسوق فارغة.</p>
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                    className="border-b border-charcoal font-bold text-sm pb-1"
                  >
                    مواصلة التسوق
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-24 h-32 object-cover rounded-md" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-serif text-lg leading-tight w-2/3">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)}>
                            <X className="w-4 h-4 text-charcoal/50 hover:text-terracotta" />
                          </button>
                        </div>
                        <p className="text-sm font-bold mt-1">{item.price.toLocaleString()} جنيه</p>
                      </div>
                      
                      <div className="flex justify-between items-end">
                        <div className="flex items-center border border-charcoal/20 rounded-full px-3 py-1 bg-white">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-bold mx-4 w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-charcoal/10 space-y-4">
                <div className="flex justify-between text-xl font-bold">
                  <span>المجموع الفرعي</span>
                  <span className="text-terracotta">{cartTotal.toLocaleString()} جنيه</span>
                </div>
                <p className="text-xs text-charcoal/60 text-center font-bold">يتم احتساب الضرائب والشحن عند الدفع.</p>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-charcoal text-white py-4 font-bold hover:bg-black transition-colors rounded-full flex justify-center items-center gap-2 group"
                >
                  إتمام الطلب
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
