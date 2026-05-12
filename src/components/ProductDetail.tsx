import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Phone, ShieldCheck, Truck, RefreshCw, ShoppingBag, ArrowLeft, MessageCircle } from 'lucide-react';
import { MOCK_PRODUCTS } from '../mockData';
import { CONTACT_NUMBER, WHATSAPP_LINK } from '../constants';
import { cn } from '../lib/utils';
import ProductCard from './ProductCard';
import ReviewSection from './ReviewSection';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-brand-primary hover:underline">Return Home</Link>
      </div>
    );
  }

  const relatedProducts = MOCK_PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="flex flex-col">
      <div className="brutalist-grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Images */}
        <div className="bg-[#050505] p-8 md:p-12 border-r border-white/10">
          <button 
            onClick={() => navigate(-1)}
            className="mono-label mb-8 hover:text-white transition-colors flex items-center gap-2 not-italic"
          >
            ← Back to products
          </button>
          
          <div className="aspect-square bg-white/[0.02] border border-white/5 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 mb-8 max-w-2xl mx-auto">
            <img 
              src={product.images[0]} 
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto">
            {product.images.map((img, i) => (
              <div key={i} className="aspect-square border border-white/10 grayscale hover:grayscale-0 cursor-pointer">
                <img src={img} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="bg-[#050505] p-8 md:p-12 flex flex-col">
          <div className="flex items-center gap-4 mb-4">
            <span className="mono-label px-2 py-1 bg-white/5 not-italic opacity-100">{product.category}</span>
            <span className="mono-label px-2 py-1 bg-white/5 not-italic opacity-100">{product.subCategory}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.9] tracking-tighter mb-8 max-w-xl">
            {product.name}
          </h1>

          <div className="text-5xl font-black text-brand-primary mb-12 italic">
            Rs.{product.price.toLocaleString()}
          </div>

          <div className="space-y-8 mb-12">
            <div>
              <h3 className="mono-label mb-4 opacity-100 text-white font-bold not-italic">Description</h3>
              <p className="text-lg font-bold opacity-60 normal-case leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              {Object.entries(product.specs).map(([label, value]) => (
                <div key={label}>
                  <div className="mono-label mb-1">{label}</div>
                  <div className="font-bold uppercase text-sm">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            <Link
              to={`/buy/${product.id}`}
              className="button-primary text-2xl py-6"
            >
              Buy Now
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="w-full border-4 border-emerald-500 text-emerald-500 py-6 font-black uppercase tracking-widest text-center hover:bg-emerald-500 hover:text-black transition-all"
            >
              Order on WhatsApp
            </a>
          </div>

          <div className="mt-12 p-6 border border-white/10 bg-white/[0.02]">
            <div className="mono-label mb-2">Technical Support</div>
            <div className="text-2xl font-black text-brand-primary">{CONTACT_NUMBER}</div>
            <p className="text-[10px] opacity-40 uppercase font-bold mt-2">Available 24/7 for order confirmation</p>
          </div>
        </div>
      </div>

      {/* Recommended Grid */}
      <div className="border-t border-white/10">
        <div className="p-8 border-b border-white/10 bg-brand-secondary">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter">Recommended <span className="text-brand-primary">Gear</span></h2>
        </div>
        <div className="brutalist-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
      
      <div className="p-8 md:p-12">
        <ReviewSection productId={product.id} />
      </div>
    </div>
  );
}
