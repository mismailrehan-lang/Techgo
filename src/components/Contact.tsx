import React from 'react';
import { CONTACT_NUMBER, WHATSAPP_LINK } from '../constants';

export default function Contact() {
  return (
    <div className="flex flex-col">
      <div className="p-8 md:p-12 border-b border-white/10 bg-white/[0.02]">
        <h1 className="text-6xl md:text-9xl font-black uppercase italic tracking-[calc(-0.05em)] leading-[0.8] mb-12">
          GET IN <span className="text-brand-primary">TOUCH</span>
        </h1>
        <p className="font-bold uppercase tracking-tight opacity-60 max-w-lg text-lg">
          We operate 24/7 for order confirmations and technical support across Pakistan.
        </p>
      </div>

      <div className="brutalist-grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-12 bg-[#050505] border-r border-white/10">
          <h2 className="text-3xl font-black mb-8 uppercase italic tracking-tighter">Direct Signal</h2>
          <div className="space-y-12">
            <div>
              <div className="mono-label mb-2">Voice Hotline</div>
              <div className="text-4xl md:text-5xl font-black text-brand-primary">{CONTACT_NUMBER}</div>
            </div>
            <div>
              <div className="mono-label mb-2">WhatsApp Channel</div>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="text-3xl md:text-4xl font-black hover:text-brand-primary transition-colors underline decoration-4 underline-offset-8"
              >
                OPEN CHAT →
              </a>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 bg-white text-black">
          <h2 className="text-3xl font-black mb-8 uppercase italic tracking-tighter">HQ Location</h2>
          <p className="text-xl font-bold uppercase mb-12 italic">
            Techgo Contec Electronics<br />
            Main Tech Hub, Gujranwala<br />
            Punjab, Pakistan
          </p>
          <div className="p-8 bg-black text-white">
            <h3 className="mono-label mb-4 opacity-100 text-brand-primary">Operational Hours</h3>
            <div className="flex justify-between font-black uppercase text-sm border-b border-white/20 pb-2 mb-2">
              <span>Mon - Sun</span>
              <span>24 Hours</span>
            </div>
            <p className="text-[10px] opacity-40 uppercase font-bold">Standard response time: &lt; 5 minutes</p>
          </div>
        </div>
      </div>
    </div>
  );
}
