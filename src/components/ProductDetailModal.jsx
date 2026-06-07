import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { X, ShoppingBag } from 'lucide-react';

export default function ProductDetailModal() {
  const { selectedProduct, setSelectedProduct, addToCart } = useContext(CartContext);

  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
        <button 
          onClick={() => setSelectedProduct(null)} 
          className="absolute right-4 top-4 p-2 rounded-full bg-gray-100 hover:bg-red-700 hover:text-white text-gray-700 transition"
        >
          <X size={20} />
        </button>

        {/* Responsive Flex Layout: Stacks on mobile, splits on tablet/laptop */}
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-64 md:h-full object-cover" />
          </div>
          <div className="p-6 md:w-1/2 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">{selectedProduct.category}</span>
              <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mt-1">{selectedProduct.name}</h2>
              <p className="text-2xl font-black text-gray-900 mt-2">₹{selectedProduct.price}</p>
              <p className="text-gray-600 text-sm mt-4 leading-relaxed">{selectedProduct.description}</p>
            </div>
            
            <div className="mt-6 flex flex-col gap-2">
              <button 
                onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                className="w-full bg-indigo-600 hover:bg-green-700  text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg"
              >
                <ShoppingBag size={18} /> Add to Bag
              </button>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="mt-1 w-full bg-gray-300 hover:bg-gray-600 hover:text-white text-gray-700 font-medium py-2.5 rounded-xl text-sm transition"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}