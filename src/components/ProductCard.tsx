import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // In a real app, we might add to cart then navigate to checkout
    navigate(`/buy/${product.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="brutalist-card flex flex-col h-full border border-white/5 hover:border-brand-primary transition-all group"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-[4/3] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
           <span className="mono-label bg-black/80 px-2 py-1 not-italic opacity-100">
             {product.id} / {product.category}
           </span>
        </div>
      </Link>

      <div className="pt-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <Link to={`/product/${product.id}`} className="hover:text-brand-primary transition-colors">
            <h3 className="text-xl font-bold uppercase leading-[1.1] tracking-tighter">
              {product.name}
            </h3>
          </Link>
          <span className="text-xl font-black text-brand-primary">
            Rs.{product.price.toLocaleString()}
          </span>
        </div>
        
        <p className="text-[10px] opacity-50 mb-6 line-clamp-2 uppercase font-medium tracking-tight">
          {product.description}
        </p>
        
        <div className="mt-auto">
          <button
            onClick={handleBuyNow}
            className="button-primary"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
