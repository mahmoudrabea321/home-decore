import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'sticky top-0 w-full z-50 transition-all duration-300',
        isScrolled ? 'bg-sand/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Mobile Menu Button */}
        <div className="flex-1 md:hidden">
          <button onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="w-6 h-6 text-charcoal" />
          </button>
        </div>

        {/* Desktop Links Left */}
        <div className="hidden md:flex flex-1 gap-8">
          <Link to="/shop" className="text-sm font-bold hover:text-olive transition-colors">المتجر</Link>
          <Link to="/about" className="text-sm font-bold hover:text-olive transition-colors">من نحن</Link>
        </div>

        {/* Logo */}
        <div className="flex-1 text-center font-serif text-4xl font-medium tracking-tight text-terracotta">
          <Link to="/">أورا</Link>
        </div>

        {/* Right Icons */}
        <div className="flex-1 flex justify-end gap-4 sm:gap-6 items-center">
          <button className="hover:text-olive transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:text-olive transition-colors hidden sm:block">
            <User className="w-5 h-5" />
          </button>
          <div className="relative cursor-pointer hover:text-olive transition-colors" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -end-2 bg-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/50 z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 end-0 w-4/5 max-w-sm bg-sand z-50 p-6 shadow-xl md:hidden flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-serif text-3xl text-terracotta">أورا</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-charcoal/60">إغلاق</button>
              </div>
              <div className="flex flex-col gap-6 text-lg">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="font-bold border-b border-charcoal/10 pb-4">الرئيسية</Link>
                <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="font-bold border-b border-charcoal/10 pb-4">تسوق المنتجات</Link>
                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="font-bold border-b border-charcoal/10 pb-4">قصتنا</Link>
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className="font-bold border-b border-charcoal/10 pb-4">تواصل معنا</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
