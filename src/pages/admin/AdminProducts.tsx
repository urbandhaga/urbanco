import { useState } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { products as initialProducts } from '../../data/products';
import { Product } from '../../types';
import { formatPrice } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function AdminProducts() {
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [adding, setAdding] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '', category: '', gender: 'women' as 'men' | 'women',
    sellingPrice: '', originalPrice: '', stockQuantity: '', description: '',
  });

  const filtered = productList.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this product?')) {
      setProductList((prev) => prev.filter((p) => p.id !== id));
      toast.success('Product deleted');
    }
  };

  const handleUpdatePrice = (id: string, field: 'sellingPrice' | 'originalPrice', value: number) => {
    setProductList((prev) => prev.map((p) =>
      p.id === id ? { ...p, [field]: value, discount: Math.round(((p.originalPrice - p.sellingPrice) / p.originalPrice) * 100) } : p
    ));
  };

  const handleUpdateStock = (id: string, qty: number) => {
    setProductList((prev) => prev.map((p) => p.id === id ? { ...p, stockQuantity: qty } : p));
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.category) {
      toast.error('Name and category required');
      return;
    }
    const sp = Number(newProduct.sellingPrice) || 999;
    const op = Number(newProduct.originalPrice) || 1499;
    const product: Product = {
      id: `ADMIN-${Date.now()}`,
      name: newProduct.name,
      category: newProduct.category,
      gender: newProduct.gender,
      description: newProduct.description || 'Premium quality product',
      sellingPrice: sp,
      originalPrice: op,
      discount: Math.round(((op - sp) / op) * 100),
      images: ['https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80'],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'White'],
      stockQuantity: Number(newProduct.stockQuantity) || 50,
      status: 'active',
      isNewArrival: true,
      isBestSeller: false,
      isFeatured: false,
      tags: [newProduct.category.toLowerCase()],
      sku: `UD-ADMIN-${Date.now()}`,
    };
    setProductList((prev) => [product, ...prev]);
    setAdding(false);
    setNewProduct({ name: '', category: '', gender: 'women', sellingPrice: '', originalPrice: '', stockQuantity: '', description: '' });
    toast.success('Product added successfully!');
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-bold text-brand-brown">Products ({productList.length})</h2>
        <button onClick={() => setAdding(true)} className="flex items-center gap-2 btn-primary py-2 px-4 text-sm">
          <Plus size={14} /> Add Product
        </button>
      </div>

      {/* Add product form */}
      {adding && (
        <div className="admin-card animate-slide-down">
          <h3 className="font-semibold text-brand-brown mb-4">Add New Product</h3>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Product Name *</label>
              <input className="input-field text-sm" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Category *</label>
              <input className="input-field text-sm" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Gender</label>
              <select className="select-field text-sm" value={newProduct.gender} onChange={(e) => setNewProduct({ ...newProduct, gender: e.target.value as 'men' | 'women' })}>
                <option value="women">Women</option>
                <option value="men">Men</option>
                <option value="unisex">Unisex</option>
              </select></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Selling Price (₹)</label>
              <input type="number" className="input-field text-sm" value={newProduct.sellingPrice} onChange={(e) => setNewProduct({ ...newProduct, sellingPrice: e.target.value })} /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Original Price (₹)</label>
              <input type="number" className="input-field text-sm" value={newProduct.originalPrice} onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })} /></div>
            <div><label className="block text-xs font-semibold text-brand-brown mb-1">Stock Quantity</label>
              <input type="number" className="input-field text-sm" value={newProduct.stockQuantity} onChange={(e) => setNewProduct({ ...newProduct, stockQuantity: e.target.value })} /></div>
            <div className="col-span-2"><label className="block text-xs font-semibold text-brand-brown mb-1">Description</label>
              <textarea className="input-field text-sm h-20 resize-none" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} /></div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAddProduct} className="btn-primary py-2 px-6 text-sm">Add Product</button>
            <button onClick={() => setAdding(false)} className="btn-outline py-2 px-6 text-sm">Cancel</button>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-taupe" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="input-field pl-9 text-sm"
        />
      </div>

      {/* Products table */}
      <div className="admin-card overflow-x-auto">
        <table className="admin-table w-full min-w-[700px]">
          <thead>
            <tr>
              <th>Product</th><th>Category</th><th>Gender</th>
              <th>Price (₹)</th><th>MRP (₹)</th><th>Stock</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="flex items-center gap-2">
                    <img src={p.images[0]} alt={p.name} className="w-10 h-12 object-cover flex-shrink-0"
                      onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=100&q=70'; }} />
                    <span className="font-medium text-brand-brown text-xs">{p.name}</span>
                  </div>
                </td>
                <td className="text-brand-taupe text-xs">{p.category}</td>
                <td className="capitalize text-xs">{p.gender}</td>
                <td>
                  <input
                    type="number"
                    defaultValue={p.sellingPrice}
                    onBlur={(e) => handleUpdatePrice(p.id, 'sellingPrice', Number(e.target.value))}
                    className="w-20 border border-brand-beige px-2 py-1 text-xs focus:outline-none focus:border-brand-gold"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    defaultValue={p.originalPrice}
                    onBlur={(e) => handleUpdatePrice(p.id, 'originalPrice', Number(e.target.value))}
                    className="w-20 border border-brand-beige px-2 py-1 text-xs focus:outline-none focus:border-brand-gold"
                  />
                </td>
                <td>
                  <input
                    type="number"
                    defaultValue={p.stockQuantity}
                    onBlur={(e) => handleUpdateStock(p.id, Number(e.target.value))}
                    className={`w-16 border px-2 py-1 text-xs focus:outline-none focus:border-brand-gold ${p.stockQuantity <= 5 ? 'border-orange-300 text-orange-600' : 'border-brand-beige'}`}
                  />
                </td>
                <td>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${p.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(p)} className="text-brand-gold hover:text-brand-champagne">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="text-red-400 hover:text-red-600">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
