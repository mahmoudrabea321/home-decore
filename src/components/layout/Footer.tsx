import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-charcoal text-sand py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h2 className="font-serif text-4xl mb-4 text-terracotta">أورا</h2>
          <p className="text-sand/70 text-sm leading-relaxed mb-6 font-medium">
            ارتقِ بمساحتك، بكل سهولة. ديكور منزلي فاخر منتقى بعناية ومصمم ليضفي الدفء والأناقة على المنزل في الشرق الأوسط.
          </p>
        </div>
        
        <div>
          <h3 className="font-sans font-bold text-lg mb-6">التسوق</h3>
          <ul className="space-y-4 text-sm text-sand/70 font-medium">
            <li><Link to="/shop?category=أثاث" className="hover:text-terracotta transition-colors">قطع أثاث</Link></li>
            <li><Link to="/shop?category=إضاءة" className="hover:text-terracotta transition-colors">إضاءة</Link></li>
            <li><Link to="/shop?category=ديكور-حائط" className="hover:text-terracotta transition-colors">ديكور حائط</Link></li>
            <li><Link to="/shop?category=إكسسوارات" className="hover:text-terracotta transition-colors">إكسسوارات</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans font-bold text-lg mb-6">الدعم</h3>
          <ul className="space-y-4 text-sm text-sand/70 font-medium">
            <li><Link to="/faq" className="hover:text-terracotta transition-colors">الأسئلة الشائعة</Link></li>
            <li><Link to="/shipping" className="hover:text-terracotta transition-colors">الشحن والاسترجاع</Link></li>
            <li><Link to="/contact" className="hover:text-terracotta transition-colors">تواصل معنا</Link></li>
            <li><Link to="/track" className="hover:text-terracotta transition-colors">تتبع الطلب</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans font-bold text-lg mb-6">انضم لعائلتنا</h3>
          <p className="text-sand/70 text-sm mb-4 font-medium">اشترك للحصول على خصم 10% على طلبك الأول ووصول حصري للإصدارات الجديدة.</p>
          <div className="flex border-b border-sand/30 pb-2 focus-within:border-terracotta transition-colors">
            <input 
              type="email" 
              placeholder="البريد الإلكتروني" 
              className="bg-transparent text-sm font-bold outline-none w-full placeholder:text-sand/40"
            />
            <button className="text-sm font-bold hover:text-terracotta ms-4 whitespace-nowrap">اشترك</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-sand/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-sand/50 font-medium">
        <p>&copy; {new Date().getFullYear()} أورا هوم. جميع الحقوق محفوظة.</p>
        <div className="flex gap-4">
          <Link to="/privacy" className="hover:text-terracotta">سياسة الخصوصية</Link>
          <Link to="/terms" className="hover:text-terracotta">شروط الخدمة</Link>
          <Link to="/admin" className="hover:text-terracotta font-bold text-terracotta">المدير</Link>
        </div>
      </div>
    </footer>
  );
}
