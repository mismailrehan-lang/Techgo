import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { MOCK_PRODUCTS } from '../mockData';
import ProductCard from './ProductCard';
import { CATEGORIES } from '../constants';

export default function CategoryManager() {
  const { categoryId } = useParams();
  
  const filteredProducts = categoryId === 'all' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === categoryId);

  const categoryLabel = CATEGORIES.find(c => c.id === categoryId)?.label || 'Products';

  return (
    <div className="flex flex-col">
      <div className="p-8 md:p-12 border-b border-white/10 bg-white/[0.02]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-[calc(-0.05em)] leading-[0.8] mb-6">
              {categoryLabel}
            </h1>
            <p className="font-bold uppercase tracking-tight opacity-60 max-w-lg text-sm">
              Explore our curation of high-performance tech essentials. 
              Built for precision. Designed for the bold.
            </p>
          </div>
          <div className="mono-label opacity-100 flex items-center gap-2 not-italic">
            [ {filteredProducts.length} LOADED ]
          </div>
        </div>
      </div>

      <div className="brutalist-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="p-20 text-center">
          <h2 className="text-4xl font-black uppercase italic opacity-20">NO GEAR FOUND</h2>
          <p className="mono-label mt-4">Restocking in progress</p>
        </div>
      )}
    </div>
  );
}
