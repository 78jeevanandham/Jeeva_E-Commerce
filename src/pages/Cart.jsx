import { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { Plus, Minus, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, updateQuantity, clearCart } = useContext(CartContext);
  const [customer, setCustomer] = useState({ name: '', address: '', phone: '' });

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleInputChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const sendWhatsAppOrder = (e) => {
    e.preventDefault();
    const businessNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
    
    let msg = `🛒 *NEW E-COMMERCE ORDER*\n`;
    msg += `=========================\n`;
    msg += `👤 *CUSTOMER INFO*\n`;
    msg += `Name: ${customer.name}\n`;
    msg += `Delivery Address: ${customer.address}\n`;
    msg += `Contact: ${customer.phone}\n\n`;
    
    msg += `📦 *ITEMS ORDERED*\n`;
    cart.forEach(item => {
      msg += `- ${item.quantity}x ${item.name} (₹${item.price * item.quantity})\n`;
    });
    
    msg += `=========================\n`;
    msg += `💰 *TOTAL PAYABLE:* ₹${subtotal}\n`;
    msg += `=========================\n`;
    msg += `Please confirm my order and send payment instructions!`;

    window.open(`https://wa.me/${businessNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    clearCart();
  };

  // Requirement Fulfilled: Show navigation home view link if cart collection is empty
  if (cart.length === 0) {
    return (
      <div className="text-center py-20 px-4">
        <h2 className="text-xl md:text-2xl font-black text-gray-800">Your cart selection is empty!</h2>
        <p className="text-gray-400 text-sm mt-1 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="inline-flex items-center mt-2 gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3 rounded-xl text-sm transition shadow-md">
          <ArrowLeft size={16} /> Back to Catalog Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
      {/* Left Column (Items layout list) -> Takes full width on mobile/tablet, 7 cols on laptop */}
      <div className="bg-white border p-4 md:p-6 rounded-2xl shadow-sm lg:col-span-7">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">Your Items ({cart.length})</h2>
          <Link to="/" className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline">
            Add More Items
          </Link>
        </div>
        <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
          {cart.map(item => (
            <div key={item.id} className="flex gap-3 md:gap-4 items-center border-b pb-4 last:border-0 last:pb-0">
              <img src={item.image} alt={item.name} className="w-14 h-14 md:w-16 md:h-16 object-cover rounded-xl border" />
              <div className="flex-grow min-w-0">
                <h4 className="font-bold text-gray-800 text-sm truncate">{item.name}</h4>
                <p className="text-gray-500 text-xs mt-0.5">₹{item.price}</p>
              </div>
              <div className="flex items-center gap-2 border rounded-xl p-1 bg-gray-50">
                <button type="button" onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded text-gray-600"><Minus size={12} /></button>
                <span className="text-xs font-bold px-1">{item.quantity}</span>
                <button type="button" onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded text-gray-600"><Plus size={12} /></button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-500">Order Subtotal:</span>
          <span className="text-xl md:text-2xl font-black text-gray-900">₹{subtotal}</span>
        </div>
      </div>

      {/* Right Column (Form Panel) -> Full width on mobile/tablet, 5 cols on laptop */}
      <div className="bg-white border p-4 md:p-6 rounded-2xl shadow-sm h-fit lg:col-span-5">
        <h2 className="text-lg font-bold mb-4 text-gray-900">Delivery Information</h2>
        <form onSubmit={sendWhatsAppOrder} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Full Name</label>
            <input type="text" name="name" required value={customer.name} onChange={handleInputChange} className="w-full border p-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="your name" />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Delivery Address</label>
            <textarea name="address" required rows="3" value={customer.address} onChange={handleInputChange} className="w-full border p-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none transition" placeholder="Enter your Address"></textarea>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">WhatsApp Number</label>
            <input type="tel" name="phone" required value={customer.phone} onChange={handleInputChange} className="w-full border p-2.5 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition" placeholder="9876543210" />
          </div>
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl mt-2 transition shadow-md text-sm tracking-wide">
            Order on via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}   