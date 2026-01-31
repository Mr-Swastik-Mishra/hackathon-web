"use client";

import { useRef, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Globe, Headphones, Smartphone } from 'lucide-react';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const galleryRef = useRef(null);

  // 1. Hero Load Animation
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // 2. Scroll Reveal Animation Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% of element is visible
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      galleryRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const galleryItems = [
    { name: "Taj Mahal", loc: "Agra, India", img: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800&auto=format&fit=crop" },
    { name: "Hawa Mahal", loc: "Jaipur, India", img: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800&auto=format&fit=crop" },
    { name: "Sun Temple", loc: "Konark, India", img: "https://images.unsplash.com/photo-1626505844866-93112b32252a?q=80&w=800&auto=format&fit=crop" },
    { name: "Varanasi Ghats", loc: "Varanasi, India", img: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=800&auto=format&fit=crop" },
    { name: "Qutub Minar", loc: "Delhi, India", img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <div className="bg-[#FAFAFA] text-[#111] min-h-screen font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
      
      {/* --- STYLES & ANIMATIONS --- */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        
        body { font-family: 'Outfit', sans-serif; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

        /* HERO ANIMATIONS (On Load) */
        .fade-in-up {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .fade-in-up.loaded {
          opacity: 1;
          transform: translateY(0);
        }

        /* SCROLL ANIMATIONS (On Scroll) */
        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s ease-out;
        }
        .reveal-on-scroll.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Delays */
        .delay-100 { transition-delay: 0.1s; }
        .delay-200 { transition-delay: 0.2s; }
        .delay-300 { transition-delay: 0.3s; }
      `}</style>

      {/* --- HERO SECTION --- */}
      <section className="min-h-[90vh] flex items-center px-6 lg:px-16 pt-10 pb-20 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT: Content */}
          <div className="space-y-8">
             <div className={`inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-200 rounded-full shadow-sm fade-in-up ${isLoaded ? 'loaded' : ''}`}>
                <span className="w-2 h-2 bg-orange-600 rounded-full animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Live Archive</span>
             </div>
             
             <h1 className={`text-6xl lg:text-8xl font-serif text-[#111] leading-[1] tracking-tight fade-in-up delay-100 ${isLoaded ? 'loaded' : ''}`}>
               India's <br/>
               <span className="text-gray-400 italic font-light">Living Heritage.</span>
             </h1>
             
             <p className={`text-xl text-gray-600 max-w-md leading-relaxed fade-in-up delay-200 ${isLoaded ? 'loaded' : ''}`}>
               Explore the timeless beauty of India through immersive 3D tours and cinematic storytelling.
             </p>

             <div className={`flex gap-4 fade-in-up delay-300 ${isLoaded ? 'loaded' : ''}`}>
               <button className="px-8 py-4 bg-[#111] text-white rounded-full font-medium hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg">
                 Start Exploring
               </button>
               <button className="px-8 py-4 border border-gray-300 rounded-full font-medium hover:bg-white hover:border-orange-600 hover:text-orange-600 transition-all duration-300">
                 Watch Reel
               </button>
             </div>
          </div>

          {/* RIGHT: Image */}
          <div className={`relative h-[600px] w-full fade-in-up delay-300 ${isLoaded ? 'loaded' : ''}`}>
             <div className="absolute right-0 top-0 w-full h-full overflow-hidden rounded-[2rem] shadow-2xl shadow-gray-200 group">
                <img 
                   src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop" 
                   alt="Taj Mahal" 
                   className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1.5s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                
                <div className="absolute bottom-8 left-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <div className="flex items-center gap-2 mb-2 text-orange-300 font-medium text-sm uppercase tracking-wider">
                      <MapPin className="w-4 h-4" /> Agra, India
                   </div>
                   <h2 className="text-4xl font-serif">The Taj Mahal</h2>
                </div>
             </div>
          </div>

        </div>
      </section>

      {/* --- FEATURES (Scroll Reveal) --- */}
      <section className="py-24 px-6 lg:px-16 bg-white">
         <div className="container mx-auto">
            <div className="mb-16 max-w-2xl reveal-on-scroll">
               <h2 className="text-4xl font-serif mb-4">Technology meets Tradition</h2>
               <p className="text-gray-500">We use advanced technology to preserve and present history.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { icon: Globe, title: "Virtual Tours", desc: "Walk through monuments from your home in high-definition 3D." },
                 { icon: Smartphone, title: "AR Guide", desc: "Point your camera to see history come alive with overlays." },
                 { icon: Headphones, title: "Audio Stories", desc: "Cinematic audio narration in multiple local languages." }
               ].map((feature, i) => (
                 <div 
                   key={i} 
                   className="p-8 bg-[#F8F8F8] rounded-3xl hover:bg-[#111] hover:text-white hover:-translate-y-2 transition-all duration-300 group reveal-on-scroll"
                   style={{ transitionDelay: `${i * 100}ms` }} // Stagger Effect
                 >
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-[#111] shadow-sm group-hover:scale-110 transition-transform duration-300">
                       <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-serif mb-3">{feature.title}</h3>
                    <p className="text-gray-500 group-hover:text-gray-400">{feature.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- GALLERY STRIP (Scroll Reveal) --- */}
      <section className="py-20 bg-[#111] text-white overflow-hidden">
         <div className="container mx-auto px-6 mb-8 flex items-end justify-between reveal-on-scroll">
            <div>
               <h2 className="text-3xl font-serif">Curated Collections</h2>
               <p className="text-gray-400 text-sm mt-1">Explore trending destinations.</p>
            </div>
            <div className="flex gap-2">
               <button onClick={() => scrollGallery('left')} className="p-3 rounded-full border border-gray-700 hover:bg-white hover:text-black transition-colors active:scale-90">
                  <ArrowRight className="w-5 h-5 rotate-180" />
               </button>
               <button onClick={() => scrollGallery('right')} className="p-3 rounded-full bg-white text-black hover:bg-orange-500 hover:text-white transition-colors active:scale-90">
                  <ArrowRight className="w-5 h-5" />
               </button>
            </div>
         </div>

         <div 
           ref={galleryRef}
           className="flex gap-6 overflow-x-auto px-6 lg:px-16 pb-8 scrollbar-hide snap-x reveal-on-scroll delay-200"
         >
           {galleryItems.map((item, idx) => (
             <div key={idx} className="min-w-[300px] h-[400px] relative rounded-2xl overflow-hidden group flex-shrink-0 snap-center cursor-pointer">
                <img 
                  src={item.img} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80" />
                
                <div className="absolute bottom-6 left-6 right-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                   <div className="flex justify-between items-end">
                      <div>
                        <span className="text-orange-400 text-xs font-bold uppercase tracking-widest">{item.loc}</span>
                        <h4 className="font-serif text-2xl mt-1 text-white">{item.name}</h4>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                         <ArrowUpRight className="w-4 h-4" />
                      </div>
                   </div>
                </div>
             </div>
           ))}
         </div>
      </section>

    </div>
  );
}