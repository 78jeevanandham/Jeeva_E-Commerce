import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Eye } from 'lucide-react';
import { ShoppingCart, Store, Info, Home } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart, setSelectedProduct } = useContext(CartContext);

  return (
    <div className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Clicking Image triggers modal view */}
      <div className="relative overflow-hidden cursor-pointer" onClick={() => setSelectedProduct(product)}>
        <img src={product.image} alt={product.name} className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition duration-500" />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
          <span className="bg-white/90 text-gray-900 px-4 py-2 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition duration-300">
            <Eye size={14} /> Details
          </span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs font-bold text-indigo-500 uppercase">{product.category}</span>
        {/* Clicking text triggers modal view */}
        <h3 onClick={() => setSelectedProduct(product)} className="font-bold text-gray-800 text-base mt-1 line-clamp-1 hover:text-indigo-600 cursor-pointer transition">
          {product.name}
        </h3>
        <p className="text-gray-500 text-xs mt-1 line-clamp-2 flex-grow">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-extrabold text-lg text-gray-900">₹{product.price}</span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white text-xs font-bold py-2 px-3 rounded-lg transition duration-200"
          >
           <ShoppingCart size={14} className='ml-1' /> Add
          </button>
        </div>
      </div>
    </div>
  );
}