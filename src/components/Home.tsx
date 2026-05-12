import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Smartphone, Laptop, Zap, Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../mockData';
import ProductCard from './ProductCard';

export default function Home() {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Hero / Announcement */}
      <section className="bg-brand-primary text-black py-4 px-8 overflow-hidden whitespace-nowrap border-b border-black">
        <div className="flex gap-12 font-black uppercase text-sm animate-marquee">
          <span>New Arrivals Weekly</span>
          <span>Fast Shipping Across Pakistan</span>
          <span>Official Accessories Partner</span>
          <span>24/7 Order Support</span>
          <span>New Arrivals Weekly</span>
          <span>Fast Shipping Across Pakistan</span>
          <span>Official Accessories Partner</span>
          <span>24/7 Order Support</span>
        </div>
      </section>

      {/* Product Grid */}
      <div className="brutalist-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProducts.map((product, idx) => (
          <div key={product.id} className="relative">
             <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Newsletter / CTA */}
      <section className="bg-white text-black py-20 px-8 flex flex-col md:flex-row justify-between items-center gap-12 border-t border-black">
        <div className="max-w-xl">
          <h2 className="text-6xl font-black uppercase tracking-tighter leading-none mb-6">
            Join the<br /><span className="text-brand-primary bg-black px-2">Inner Circle</span>
          </h2>
          <p className="font-bold uppercase tracking-tight opacity-70">
            Get early access to drops and exclusive discounts on premium tech gear.
          </p>
        </div>
        <div className="w-full max-w-sm flex flex-col gap-4">
          <input 
            type="email" 
            placeholder="YOUR@EMAIL.COM" 
            className="bg-transparent border-b-4 border-black p-4 font-black focus:outline-none uppercase"
          />
          <button className="bg-[#050505] text-white py-6 font-black uppercase tracking-widest hover:bg-brand-primary hover:text-black transition-colors">
            Subscribe Now
          </button>
        </div>
      </section>
    </div>
  );
}
