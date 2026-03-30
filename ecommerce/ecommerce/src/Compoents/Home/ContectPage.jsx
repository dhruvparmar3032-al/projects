import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const ContactPage = () => {
  return (
    <section className="bg-white text-[#1a202c] py-24 px-6 md:py-32">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
        
        {/* Left: Deep & Long Contact Context */}
        <div className="space-y-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#1a202c] leading-tight mb-4">Let’s Start a <span className="text-[#543610]">Conversation.</span></h1>
            <p className="text-slate-600 text-xl font-light leading-relaxed max-w-2xl">Your journey is important to us. Whether you seek guidance on a collection, support for an order, or partnerships that align with our vision, our dedicated, human-led team is prepared to listen. We aim to respond within 4 hours.</p>
          </div>
          
          <div className="bg-[#EAE3E0] p-10 md:p-12 rounded-3xl border border-[#D4C7C2]/40 shadow-sm space-y-10">
            <h3 className="text-2xl font-semibold text-[#543610]">Direct Channels</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-white p-4 rounded-xl border border-white text-[#543610] shadow-md flex items-center justify-center"><Mail size={24}/></div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">General & Support Email</p>
                  <p className="font-bold text-lg text-[#1a202c]">support@nexuscurations.com</p>
                  <p className="text-sm text-slate-500 font-light mt-1">Our team is available 24/7. Expect quick responses.</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-white p-4 rounded-xl border border-white text-[#543610] shadow-md flex items-center justify-center"><Phone size={24}/></div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Global Support Line</p>
                  <p className="font-bold text-lg text-[#1a202c]">+1 (800) 999-Nexus</p>
                  <p className="text-sm text-slate-500 font-light mt-1">Toll-free. Available Mon-Fri: 8am - 8pm EST.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="bg-white p-4 rounded-xl border border-white text-[#543610] shadow-md flex items-center justify-center"><MapPin size={24}/></div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Flagship Studio Location</p>
                  <p className="font-bold text-lg text-[#1a202c]">123 Innovation Way, Suite 400</p>
                  <p className="text-sm text-slate-500 font-light mt-1">San Francisco, CA 94107, USA</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: The Conversational Form */}
        <div className="bg-[#EAE3E0] p-12 rounded-3xl shadow-xl border border-[#D4C7C2]/40">
          <form className="space-y-8">
            <h2 className="text-2xl font-semibold text-[#543610] mb-6 flex items-center gap-3"><MessageSquare/> Send Us a Direct Message</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2 col-span-2 md:col-span-1">
                <label className="text-xs font-bold text-slate-500 uppercase">First Name</label>
                <input className="w-full bg-white border border-slate-100 focus:border-[#543610] outline-none py-4 px-5 rounded-xl transition text-[#1a202c]" placeholder="John" />
              </div>
              <div className="space-y-2 col-span-2 md:col-span-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Last Name</label>
                <input className="w-full bg-white border border-slate-100 focus:border-[#543610] outline-none py-4 px-5 rounded-xl transition text-[#1a202c]" placeholder="Doe" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Your Email Address</label>
              <input type="email" className="w-full bg-white border border-slate-100 focus:border-[#543610] outline-none py-4 px-5 rounded-xl transition text-[#1a202c]" placeholder="john.doe@email.com" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">Primary Interest</label>
              <select className="w-full bg-white border border-slate-100 focus:border-[#543610] outline-none py-4 px-5 rounded-xl transition text-slate-600 appearance-none">
                <option>Select an option...</option>
                <option>General Support / My Order</option>
                <option>Collection Inquiry / Sizing</option>
                <option>Returns & Exchanges</option>
                <option>Corporate Partnership</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase">How can we support you?</label>
              <textarea rows="6" className="w-full bg-white border border-slate-100 focus:border-[#543610] outline-none py-4 px-5 rounded-xl transition resize-none text-[#1a202c]" placeholder="Share your inquiry or feedback..."></textarea>
            </div>

            <button className="w-full bg-[#543610] hover:bg-[#1a202c] text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 group">
              Start a Dialogue <Send size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;