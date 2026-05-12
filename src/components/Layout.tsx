import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, Phone, Home, Laptop, Smartphone, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CONTACT_NUMBER, WHATSAPP_LINK } from '../constants';
import { cn } from '../lib/utils';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Mobile', path: '/category/mobile', icon: Smartphone },
    { label: 'Computer', path: '/category/computer', icon: Laptop },
    { label: 'Contact', path: '/contact', icon: Phone },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#050505]">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between px-8 pt-8 pb-8 border-b border-white/10">
        <Link to="/" className="flex flex-col group">
          <h1 className="large-title">
            Techgo<br />
            <span className="text-brand-primary group-hover:text-white transition-colors duration-300">Contec</span>
          </h1>
          <p className="mono-label mt-2">Premium Electronics & Accessories</p>
        </Link>

        <div className="flex flex-col items-end gap-6 mt-8 md:mt-0">
          <div className="text-right">
            <p className="mono-label">Order Hotline</p>
            <p className="text-2xl md:text-3xl font-black text-brand-primary">{CONTACT_NUMBER}</p>
          </div>
          
          <nav className="flex items-center gap-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "px-3 py-1 border border-white/20 text-[10px] font-bold tracking-tighter uppercase transition-all hover:bg-brand-primary hover:text-black",
                  location.pathname === item.path ? "bg-white text-black" : "text-white/60"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/cart" className="relative px-3 py-1 border border-brand-primary/50 text-[10px] font-black uppercase text-brand-primary hover:bg-brand-primary hover:text-black transition-all">
              Cart (0)
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-primary text-black py-10 px-8">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex gap-8 text-[11px] font-black uppercase tracking-wider overflow-x-auto whitespace-nowrap w-full md:w-auto">
            <span>Free Delivery Over Rs.5000</span>
            <span>Premium Warranty</span>
            <span>24/7 Support</span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 w-full md:w-auto">
             <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-tighter">Quick Order WhatsApp:</span>
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-lg md:text-xl font-black hover:underline">
                  {CONTACT_NUMBER}
                </a>
             </div>
             <div className="text-[10px] font-bold uppercase opacity-60">
               &copy; {new Date().getFullYear()} TECHGO CONTEC
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
