'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus, ArrowRight, MapPin, CreditCard, ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { placeOrder } from '@/lib/api';
import { toast } from 'sonner';

export function CartPage() {
  const { items, shop, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [address, setAddress] = useState(user?.address || '123 Main St, Apt 4B, New York, NY');

  const deliveryFee = 3.99;
  const taxes = totalPrice * 0.08;
  const finalTotal = totalPrice + deliveryFee + taxes;

  const handleCheckout = async () => {
    if (!shop || !user) return;
    setIsSubmitting(true);
    try {
      const order = await placeOrder({
        shopId: shop.id,
        items,
        totalAmount: finalTotal,
        customerLocation: { lat: 40.715, lng: -74.01, address },
      });
      clearCart();
      toast.success('Order placed successfully!');
      router.push(`/order/${order.id}`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4" style={{ backgroundColor: '#f8fafc' }}>
        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6"><ShoppingBag size={48} /></div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>Your cart is empty</h2>
        <p className="text-slate-500 mb-8 text-center max-w-md">Browse our restaurants to find something delicious.</p>
        <button onClick={() => router.push('/')} className="text-white px-8 py-3 rounded-xl font-semibold transition-colors" style={{ backgroundColor: '#ff4d0a' }}>Browse Restaurants</button>
      </div>
    );
  }

  return (
    <div className="flex-1 py-8" style={{ backgroundColor: '#f8fafc' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8" style={{ fontFamily: 'Outfit, sans-serif' }}>Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Items */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Order from {shop?.shopName}</h2>
                  <p className="text-sm text-slate-500">{items.length} items</p>
                </div>
                <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center"><Trash2 size={16} className="mr-1" />Clear</button>
              </div>
              <div className="divide-y divide-slate-100">
                {items.map((item) => (
                  <div key={item.id} className="p-6 flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-slate-100" />
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900">{item.name}</h3>
                      <p className="font-medium" style={{ color: '#ff4d0a' }}>${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center bg-slate-50 rounded-lg p-1 border border-slate-200">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-[#ff4d0a]"><Minus size={16} /></button>
                      <span className="w-8 text-center font-bold text-slate-900">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-[#ff4d0a]"><Plus size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center"><MapPin className="mr-2" size={20} style={{ color: '#ff4d0a' }} />Delivery Address</h2>
              <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-3 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2" style={{ '--tw-ring-color': '#ff4d0a' } as any} rows={3} placeholder="Enter your full delivery address..." />
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center"><CreditCard className="mr-2" size={20} style={{ color: '#ff4d0a' }} />Payment Method</h2>
              <div className="border-2 rounded-xl p-4 flex items-center justify-between cursor-pointer" style={{ borderColor: '#ff4d0a', backgroundColor: '#fff4ed' }}>
                <div className="flex items-center">
                  <div className="w-10 h-6 bg-slate-800 rounded flex items-center justify-center text-white text-[10px] font-bold mr-3">VISA</div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">•••• •••• •••• 4242</p>
                    <p className="text-xs text-slate-500">Expires 12/25</p>
                  </div>
                </div>
                <div className="w-5 h-5 rounded-full border-4 bg-white" style={{ borderColor: '#ff4d0a' }}></div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 mb-6">Order Summary</h2>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
                <div className="flex justify-between text-slate-600"><span>Delivery Fee</span><span>${deliveryFee.toFixed(2)}</span></div>
                <div className="flex justify-between text-slate-600"><span>Taxes</span><span>${taxes.toFixed(2)}</span></div>
                <div className="pt-3 border-t border-slate-100 flex justify-between font-bold text-lg text-slate-900"><span>Total</span><span>${finalTotal.toFixed(2)}</span></div>
              </div>
              <button onClick={handleCheckout} disabled={isSubmitting || !address} className="w-full text-white py-4 rounded-xl font-bold flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed transition-colors" style={{ backgroundColor: '#ff4d0a' }}>
                {isSubmitting ? (
                  <span className="flex items-center"><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>Processing...</span>
                ) : (
                  <span className="flex items-center">Place Order <ArrowRight size={18} className="ml-2" /></span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
