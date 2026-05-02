import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { Product } from '../data/products';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

export function Admin() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    slug: '',
    price: 0,
    originalPrice: 0,
    description: '',
    category: '',
    image: '',
    stock: 0,
    isBestSeller: false,
  });

  const openModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        ...product,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        slug: '',
        price: 0,
        originalPrice: 0,
        description: '',
        category: '',
        image: '',
        stock: 0,
        isBestSeller: false,
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...editingProduct,
        ...formData,
      } as Product);
    } else {
      addProduct({
        id: `p${Date.now()}`,
        name: formData.name || '',
        slug: formData.slug || '',
        price: formData.price || 0,
        originalPrice: formData.originalPrice,
        description: formData.description || '',
        shortDescription: formData.description?.slice(0, 50) || '',
        category: formData.category || '',
        image: formData.image || '',
        images: [formData.image || ''],
        features: [],
        stock: formData.stock || 0,
        rating: 5,
        reviews: 0,
        isBestSeller: formData.isBestSeller,
      } as Product);
    }
    closeModal();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="bg-sand min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-serif text-4xl text-charcoal">لوحة تحكم المنتجات</h1>
          <button 
            onClick={() => openModal()}
            className="bg-charcoal text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-olive transition-colors flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" /> إضافة منتج جديد
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-charcoal/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-start">
              <thead className="bg-charcoal/5 border-b border-charcoal/10">
                <tr>
                  <th className="px-6 py-4 text-start font-bold text-charcoal/70">المنتج</th>
                  <th className="px-6 py-4 text-start font-bold text-charcoal/70">السعر</th>
                  <th className="px-6 py-4 text-start font-bold text-charcoal/70">المخزون</th>
                  <th className="px-6 py-4 text-start font-bold text-charcoal/70">الفئة</th>
                  <th className="px-6 py-4 text-end font-bold text-charcoal/70">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-charcoal/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <img src={product.image} alt={product.name} className="w-12 h-12 rounded object-cover bg-sand" />
                        <div>
                          <div className="font-bold text-charcoal">{product.name}</div>
                          <div className="text-xs text-charcoal/60 mt-1">{product.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-terracotta">{product.price.toLocaleString()} جنيه</td>
                    <td className="px-6 py-4 font-medium">{product.stock}</td>
                    <td className="px-6 py-4">
                      <span className="bg-sand px-3 py-1 rounded-full text-xs font-bold text-charcoal">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-end">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openModal(product)} className="p-2 text-olive hover:bg-olive/10 rounded-full transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => { if(confirm('هل أنت متأكد من الحذف؟')) deleteProduct(product.id) }} className="p-2 text-terracotta hover:bg-terracotta/10 rounded-full transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button onClick={closeModal} className="absolute top-6 end-6 p-2 rounded-full hover:bg-charcoal/5 text-charcoal/60 hover:text-charcoal transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="p-8">
              <h2 className="font-serif text-3xl mb-6 border-b border-charcoal/10 pb-4">
                {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">اسم المنتج</label>
                    <input required name="name" value={formData.name || ''} onChange={handleChange} type="text" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">الرابط التعريفي (Slug)</label>
                    <input required name="slug" value={formData.slug || ''} onChange={handleChange} dir="ltr" type="text" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors text-right" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">السعر (جنيه)</label>
                    <input required name="price" value={formData.price || ''} onChange={handleChange} type="number" min="0" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">السعر الأصلي (اختياري)</label>
                    <input name="originalPrice" value={formData.originalPrice || ''} onChange={handleChange} type="number" min="0" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">الفئة</label>
                    <input required name="category" value={formData.category || ''} onChange={handleChange} type="text" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">المخزون</label>
                    <input required name="stock" value={formData.stock || ''} onChange={handleChange} type="number" min="0" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">رابط الصورة الرئيسية</label>
                    <input required name="image" value={formData.image || ''} onChange={handleChange} dir="ltr" type="url" className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors text-right" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="text-sm font-bold text-charcoal/70 block mb-1">الوصف</label>
                    <textarea required name="description" value={formData.description || ''} onChange={handleChange} rows={3} className="w-full bg-sand/30 border border-charcoal/10 rounded-lg px-4 py-3 outline-none focus:border-terracotta transition-colors"></textarea>
                  </div>
                  <div className="space-y-1 md:col-span-2 py-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input name="isBestSeller" checked={formData.isBestSeller || false} onChange={handleChange} type="checkbox" className="accent-terracotta w-5 h-5 rounded" />
                      <span className="font-bold text-charcoal">إضافة لقائمة الأكثر مبيعاً</span>
                    </label>
                  </div>
                </div>
                <div className="pt-6 flex gap-4">
                  <button type="submit" className="flex-1 bg-charcoal text-white font-bold py-3 rounded-xl hover:bg-olive transition-colors shadow-lg">حفظ المنتج</button>
                  <button type="button" onClick={closeModal} className="flex-1 bg-charcoal/5 text-charcoal font-bold py-3 rounded-xl hover:bg-charcoal/10 border border-charcoal/10 transition-colors">إلغاء</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
