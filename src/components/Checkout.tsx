import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Truck, CreditCard, ChevronRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { MOCK_PRODUCTS } from '../mockData';
import { CONTACT_NUMBER } from '../constants';

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    address: '',
    quantity: 1,
  });

  if (!product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-xl mx-auto p-12 border-4 border-brand-primary"
        >
          <div className="w-20 h-20 bg-brand-primary flex items-center justify-center mx-auto mb-8 text-black">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-6xl font-black mb-4 uppercase italic tracking-tighter">ORDER PLACED</h2>
          <p className="font-bold opacity-60 mb-12">
            THANK YOU, {formData.name}. YOUR GEAR FOR {product.name} IS BEING PREPARED.
          </p>
          <div className="p-8 bg-white/5 border border-white/10 mb-12">
            <div className="mono-label mb-2 opacity-100 text-brand-primary text-xs">Confirmation Line</div>
            <div className="text-3xl font-black">{CONTACT_NUMBER}</div>
            <p className="mono-label mt-4 opacity-50 not-italic">Expected delivery: 2-4 business days</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="button-primary text-xl"
          >
            RETURN TO SHOP
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
       <div className="p-8 border-b border-white/10">
          <button 
            onClick={() => navigate(-1)}
            className="mono-label hover:text-white transition-colors"
          >
            ← Back
          </button>
       </div>

      <div className="brutalist-grid grid-cols-1 lg:grid-cols-2">
        <div className="bg-[#050505] p-8 md:p-12 border-r border-white/10">
          <h2 className="text-5xl font-black mb-12 uppercase italic tracking-tighter">Shipping <span className="text-brand-primary">Info</span></h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="mono-label opacity-100 font-bold uppercase tracking-widest text-white">Full Identity</label>
              <input 
                required
                type="text" 
                placeholder="YOUR NAME"
                className="w-full bg-white/5 border-b-4 border-white/10 p-6 font-black focus:outline-none focus:border-brand-primary transition-all uppercase"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="mono-label opacity-100 font-bold uppercase tracking-widest text-white">Contact Signal</label>
              <input 
                required
                type="tel" 
                placeholder="PHONE NUMBER"
                className="w-full bg-white/5 border-b-4 border-white/10 p-6 font-black focus:outline-none focus:border-brand-primary transition-all uppercase"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="mono-label opacity-100 font-bold uppercase tracking-widest text-white">Dropzone Address</label>
              <textarea 
                required
                rows={3}
                placeholder="STREET, CITY"
                className="w-full bg-white/5 border-b-4 border-white/10 p-6 font-black focus:outline-none focus:border-brand-primary transition-all uppercase"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div className="p-8 bg-brand-primary text-black">
              <div className="flex items-center gap-3 mb-2">
                <CreditCard className="w-6 h-6" />
                <h4 className="text-xl font-black uppercase">Standard Payment</h4>
              </div>
              <div className="text-sm font-bold uppercase tracking-tight">
                Cash on Delivery (COD) Verified
              </div>
            </div>

            <button
              type="submit"
              className="button-primary text-2xl py-6"
            >
              CONFIRM ORDER
            </button>
          </form>
        </div>

        {/* Summary side */}
        <div className="bg-[#050505] p-8 md:p-12">
          <div className="sticky top-24">
            <h3 className="text-3xl font-black mb-12 uppercase italic tracking-tighter">Bag <span className="text-brand-primary">Summary</span></h3>
            
            <div className="flex gap-8 mb-12 pb-12 border-b border-white/10">
              <div className="w-32 h-32 bg-white/5 border border-white/10 overflow-hidden flex-shrink-0 grayscale">
                <img src={product.images[0]} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 flex flex-col justify-between py-2">
                <div>
                   <h4 className="text-2xl font-black uppercase leading-none mb-2">{product.name}</h4>
                   <div className="mono-label opacity-100">{product.subCategory}</div>
                </div>
                <div className="flex items-center justify-between">
                   <div className="flex items-center border-2 border-white/20">
                      <button 
                        onClick={() => setFormData(d => ({ ...d, quantity: Math.max(1, d.quantity - 1) }))}
                        className="px-4 py-2 font-black hover:bg-white hover:text-black transition-colors"
                      >-</button>
                      <span className="px-4 py-2 font-black border-x-2 border-white/20">{formData.quantity}</span>
                      <button 
                        onClick={() => setFormData(d => ({ ...d, quantity: d.quantity + 1 }))}
                        className="px-4 py-2 font-black hover:bg-white hover:text-black transition-colors"
                      >+</button>
                   </div>
                   <div className="text-3xl font-black text-brand-primary italic">Rs.{(product.price * formData.quantity).toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between font-black uppercase opacity-60">
                <span>Subtotal</span>
                <span>Rs.{(product.price * formData.quantity).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-black uppercase">
                <span>Logistics</span>
                <span className="text-brand-primary">FREE</span>
              </div>
              <div className="pt-8 mt-8 border-t-4 border-white flex justify-between items-end">
                <span className="text-4xl font-black uppercase italic tracking-tighter">Total</span>
                <span className="text-5xl font-black text-brand-primary tracking-tighter italic">Rs.{(product.price * formData.quantity).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
