import { ArrowRight, PhoneCall, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 md:py-16">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">About Our Store</h1>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm md:text-base">
          We bring high-quality products straight to your doorstep with seamless automated ordering directly through WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
        <div className="p-5 border rounded-2xl text-center bg-white shadow-sm">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3"><Truck size={20} /></div>
          <h3 className="font-bold text-gray-800">Fast Handover</h3>
          <p className="text-xs text-gray-500 mt-1">Orders dispatched quickly following immediate text confirmations.</p>
        </div>
        <div className="p-5 border rounded-2xl text-center bg-white shadow-sm">
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-3"><PhoneCall size={20} /></div>
          <h3 className="font-bold text-gray-800">Direct Chat Support</h3>
          <p className="text-xs text-gray-500 mt-1">Talk to the seller instantly with no automated bot friction loops.</p>
        </div>
        <div className="p-5 border rounded-2xl text-center bg-white shadow-sm">
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mx-auto mb-3"><ShieldCheck size={20} /></div>
          <h3 className="font-bold text-gray-800">Secure Dealing</h3>
          <p className="text-xs text-gray-500 mt-1">Pay safely using your preferred local dynamic UPI methods.</p>
        </div>
      </div>

      <div className="mt-12 p-6 bg-indigo-600 rounded-2xl text-white text-center md:flex md:items-center md:justify-between md:text-left">
        <div>
          <h2 className="text-lg font-bold">Ready to check out our collection?</h2>
          <p className="text-indigo-100 text-xs mt-1">Find amazing options matched precisely to your design requirements.</p>
        </div>
        <Link to="/" className="mt-4 md:mt-0 inline-flex items-center gap-1.5 bg-white text-indigo-600 font-bold px-5 py-2.5 rounded-xl text-sm shadow-md hover:bg-green-800 hover:text-white transition">
          Go Shopping <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}