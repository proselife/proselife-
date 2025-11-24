import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Section } from './components/Section';
import { Logo } from './components/Logo';
import { PHILOSOPHY, SERVICES, PRINCIPLES, COMPANY_INFO } from './constants';
import { ArrowRight, Phone, MessageCircle, Copy, Check } from 'lucide-react';

function App() {
  const [copiedState, setCopiedState] = useState<{ phone: boolean; wechat: boolean }>({
    phone: false,
    wechat: false,
  });

  const handleCopy = (text: string, type: 'phone' | 'wechat', e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedState((prev) => ({ ...prev, [type]: true }));
    setTimeout(() => {
      setCopiedState((prev) => ({ ...prev, [type]: false }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] overflow-x-hidden selection:bg-gray-200 selection:text-black">
      <Navigation />

      {/* Hero Section */}
      <header className="relative h-screen flex flex-col justify-center items-center px-6 text-center">
        <Section className="flex flex-col items-center gap-10 max-w-4xl mx-auto">
           {/* Added animate-spin-slow for rotation */}
           <div className="w-24 h-24 md:w-32 md:h-32 mb-2 animate-spin-slow hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <Logo className="w-full h-full text-black" />
           </div>
           <h1 className="text-5xl md:text-7xl font-light tracking-tight text-black leading-[1.1] drop-shadow-sm">
             安吉月下白
           </h1>
           <p className="text-xl md:text-2xl font-extralight text-gray-400 tracking-[0.25em] uppercase">
             Moon White Studio
           </p>
           <div className="w-px h-16 bg-gradient-to-b from-gray-300 to-transparent mt-8 opacity-50"></div>
           <p className="text-gray-400/80 font-light text-xs tracking-[0.4em] uppercase">
             Designed for better days
           </p>
        </Section>
      </header>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-40 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Section>
            {/* Reduced gap from gap-24 to gap-16/gap-12 to give text more space to prevent wrapping */}
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="order-2 md:order-1 flex flex-col justify-center">
                <span className="text-xs font-semibold text-gray-400 tracking-[0.2em] uppercase mb-6 block">
                  {PHILOSOPHY.subtitle}
                </span>
                <h2 className="text-4xl md:text-5xl font-light leading-tight mb-10 text-black">
                  {PHILOSOPHY.title}
                </h2>
                {/* Added tracking-tight to help keeping long sentences on one line */}
                <div className="space-y-8 text-gray-500 font-light leading-loose text-lg text-justify tracking-wide">
                  {PHILOSOPHY.content.map((paragraph, index) => (
                    <p key={index} className={`opacity-90 hover:opacity-100 transition-opacity duration-500 ${index === 0 ? 'tracking-tighter md:tracking-normal lg:tracking-tighter xl:whitespace-nowrap' : ''}`}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
              
              {/* Image Container with "Moon White" Aesthetic */}
              <div className="order-1 md:order-2 relative group cursor-none">
                 <div className="aspect-[3/4] overflow-hidden relative shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] bg-gray-50">
                    {/* Updated to a silver/grey camera as requested. Using grayscale to ensure "grey/white tone". */}
                    <img 
                      src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop" 
                      alt="Minimalist Silver Camera" 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 grayscale contrast-[1.05]"
                    />
                    {/* Subtle overlay */}
                    <div className="absolute inset-0 bg-white/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                 </div>
                 
                 {/* Floating Quote */}
                 <div className="absolute -bottom-8 -left-8 md:-left-12 bg-white/90 backdrop-blur-sm p-8 shadow-sm border border-gray-100 max-w-xs transition-transform duration-700 group-hover:-translate-y-2">
                   <blockquote className="text-gray-800 font-serif italic text-lg leading-relaxed">
                     "{PHILOSOPHY.quote}"
                   </blockquote>
                 </div>
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-40 bg-[#FBFBFD]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Section className="mb-24 flex flex-col items-start border-l-2 border-black pl-6">
             <h2 className="text-4xl font-light mb-2 text-black">服务范畴</h2>
             <p className="text-gray-400 font-light tracking-wider uppercase text-sm">Our Services</p>
          </Section>

          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <Section key={service.id} className="h-full">
                <div 
                  className="group bg-white p-10 h-full flex flex-col justify-between hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border border-transparent hover:border-gray-100"
                  style={{ transitionDelay: `${idx * 100}ms` }}
                >
                  <div>
                    <div className="mb-10 w-12 h-12 flex items-center justify-center rounded-full bg-gray-50 text-gray-900 group-hover:bg-black group-hover:text-white transition-all duration-500">
                      <service.icon size={20} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl font-normal mb-3 text-black">{service.title}</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-8">{service.enTitle}</p>
                    
                    <p className="text-gray-500 font-light mb-8 leading-relaxed text-sm">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-4 mb-8">
                      {service.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600 font-light group/item">
                          <span className="w-1 h-1 bg-gray-300 rounded-full mt-2.5 flex-shrink-0 group-hover/item:bg-black transition-colors"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 border-t border-gray-50">
                    <p className="text-[11px] text-gray-400 italic font-light leading-relaxed">
                      {service.note}
                    </p>
                  </div>
                </div>
              </Section>
            ))}
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section id="principles" className="py-40 bg-white text-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
           <Section className="text-center mb-32">
              <div className="inline-block p-6 border border-gray-100 rounded-full mb-8 hover:scale-105 transition-transform duration-500">
                <Logo className="w-12 h-12 text-black/80" />
              </div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">美学原则</h2>
              <p className="text-gray-400 text-xs tracking-[0.3em] uppercase">Aesthetic Principles</p>
           </Section>

           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
             {PRINCIPLES.map((principle, index) => (
               <Section key={index} className="flex flex-col items-center text-center group">
                 <div className="mb-10 p-6 bg-gray-50 rounded-full text-gray-300 group-hover:text-black group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                   <principle.icon size={32} strokeWidth={1} />
                 </div>
                 <h3 className="text-lg font-medium mb-3">{principle.title}</h3>
                 <p className="text-[10px] text-gray-400 uppercase tracking-[0.25em] mb-6">{principle.enTitle}</p>
                 <div className="w-px h-8 bg-gray-200 mb-6 group-hover:h-12 transition-all duration-500"></div>
                 <p className="text-sm text-gray-500 font-light leading-loose max-w-[200px]">
                   {principle.desc}
                 </p>
               </Section>
             ))}
           </div>
        </div>
      </section>

      {/* Minimalist Break - "Gentle Organization" - Kenya Hara Style */}
      <section className="py-64 bg-white flex flex-col items-center justify-center text-center overflow-hidden relative">
         <Section>
            {/* Extremely simple visual anchor */}
            <div className="w-px h-20 bg-gray-100 mx-auto mb-16 transform origin-top transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] scale-y-100"></div>
            
            <div className="relative z-10">
               <span className="block text-2xl md:text-3xl text-[#2a2a2a] font-serif font-light tracking-[0.15em] leading-relaxed mb-6 opacity-90">
                 设计，是对世界的温柔整理。
               </span>
               <p className="text-gray-300 text-[10px] tracking-[0.5em] uppercase font-light translate-y-2">
                  Design is a gentle organization
               </p>
            </div>

            <div className="w-px h-20 bg-gray-100 mx-auto mt-16 transform origin-bottom transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] scale-y-100"></div>
         </Section>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 bg-[#FBFBFD]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Section>
            <div className="mb-16">
               <Logo className="w-20 h-20 mx-auto text-black mb-8 hover:rotate-180 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" />
               <h2 className="text-4xl font-light mb-6 text-black">开始您的品牌叙事</h2>
               <p className="text-gray-500 font-light text-lg">在安吉的山风与月色中，我们以更纯粹的方式，做属于这个时代的美学生产。</p>
            </div>

            <div className="bg-white p-10 md:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-gray-50 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="text-left space-y-2">
                  <p className="text-xs text-gray-400 uppercase tracking-widest">Contact Us</p>
                  <p className="text-3xl font-light text-black tracking-tight">{COMPANY_INFO.name}</p>
                  <p className="text-sm text-gray-400 font-light">{COMPANY_INFO.location}</p>
               </div>
               
               <div className="flex flex-col gap-4 w-full md:w-auto">
                 {/* Mobile Phone Card */}
                 <div className="relative group w-full md:w-80">
                   <a href={`tel:${COMPANY_INFO.phone}`} className="flex items-center gap-6 p-5 bg-gray-50 group-hover:bg-black group-hover:text-white transition-all duration-500 rounded-sm cursor-pointer border border-transparent hover:border-black/5 relative z-10 pr-16">
                      <Phone size={20} className="text-gray-400 group-hover:text-white transition-colors" />
                      <div className="text-left">
                        <span className="block text-[10px] uppercase opacity-50 tracking-widest mb-0.5">Mobile</span>
                        <span className="font-mono text-base tracking-wider">{COMPANY_INFO.phone}</span>
                      </div>
                   </a>
                   {/* Copy Button */}
                   <button 
                      onClick={(e) => handleCopy(COMPANY_INFO.phone, 'phone', e)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full hover:bg-gray-200 group-hover:hover:bg-white/20 text-gray-400 group-hover:text-white transition-colors"
                      title="复制号码"
                   >
                      {copiedState.phone ? <Check size={16} /> : <Copy size={16} />}
                   </button>
                 </div>
                 
                 {/* WeChat Card */}
                 <div className="relative group w-full md:w-80">
                   <div className="flex items-center gap-6 p-5 bg-gray-50 group-hover:bg-[#07C160] group-hover:text-white transition-all duration-500 rounded-sm cursor-pointer border border-transparent hover:border-green-600/5 relative z-10 pr-16">
                      <MessageCircle size={20} className="text-gray-400 group-hover:text-white transition-colors" />
                      <div className="text-left">
                        <span className="block text-[10px] uppercase opacity-50 tracking-widest mb-0.5">WeChat</span>
                        <span className="font-mono text-base tracking-wider">{COMPANY_INFO.wechat}</span>
                      </div>
                   </div>
                   {/* Copy Button */}
                   <button 
                      onClick={(e) => handleCopy(COMPANY_INFO.wechat, 'wechat', e)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full hover:bg-gray-200 group-hover:hover:bg-white/20 text-gray-400 group-hover:text-white transition-colors"
                      title="复制微信号"
                   >
                      {copiedState.wechat ? <Check size={16} /> : <Copy size={16} />}
                   </button>
                 </div>
               </div>
            </div>
          </Section>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
            <Logo className="w-5 h-5 text-black" />
            <span className="text-xs font-medium tracking-[0.2em] text-black">PROSELIFE</span>
          </div>
          <div className="flex gap-10">
            <span className="text-[11px] text-gray-400 tracking-wider">© {new Date().getFullYear()} MOON WHITE STUDIO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;