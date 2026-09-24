import React from "react";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import { MapPin, Mail, Phone, Clock, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const typedData = data as GrowthHiveData;
  const { contact } = typedData.global;
  const { hours } = typedData.topbar;

  return (
    <>
      <PageBanner
        title={
          <>
            Contact <span className="text-[#0099ff]">Us</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact Us" }
        ]}
      />

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 md:px-8">
          
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
            {/* Left Column: Contact Info */}
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-5">
                <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-[#0099ff]"></div>
                <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">
                  CONTACT US
                </span>
                <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold text-[#001730] leading-[1.2] tracking-tight mb-6">
                Get in Touch <span className="text-[#0099ff]">With Us</span>
              </h2>
              
              <p className="text-[#5a6b82] text-base md:text-lg mb-10 leading-relaxed max-w-lg">
                Have a question, a project in mind, or just want to say hello? 
                Our team is here to help you grow your brand. Reach out to us 
                and we&apos;ll get back to you as soon as possible.
              </p>

              <div className="flex flex-col gap-8">
                {/* Office */}
                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0099ff] group-hover:text-white transition-colors duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] mb-1">Our Office</h3>
                    <p className="text-[#5a6b82] text-[15px] leading-relaxed max-w-xs">
                      {contact.address}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-5 group border-t border-gray-100 pt-8">
                  <div className="w-14 h-14 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0099ff] group-hover:text-white transition-colors duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] mb-1">Email Us</h3>
                    <a href={`mailto:${contact.email}`} className="text-[#5a6b82] hover:text-[#0066ff] transition-colors text-[15px]">
                      {contact.email}
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-5 group border-t border-gray-100 pt-8">
                  <div className="w-14 h-14 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0099ff] group-hover:text-white transition-colors duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] mb-1">Call Us</h3>
                    <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`} className="text-[#5a6b82] hover:text-[#0066ff] transition-colors text-[15px]">
                      {contact.phone}
                    </a>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-5 group border-t border-gray-100 pt-8">
                  <div className="w-14 h-14 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center shrink-0 group-hover:bg-[#0099ff] group-hover:text-white transition-colors duration-300">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] mb-1">Working Hours</h3>
                    <p className="text-[#5a6b82] text-[15px]">
                      {hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="flex-[1.2]">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff] h-full">
                <h3 className="text-3xl font-extrabold text-[#001730] mb-3">
                  Send Us a <span className="text-[#0099ff]">Message</span>
                </h3>
                <p className="text-[#5a6b82] text-[15px] mb-8">
                  Fill out the form below and we&apos;ll get back to you as soon as possible.
                </p>

                <form className="flex flex-col gap-5">
                  <input 
                    type="text" 
                    placeholder="Your Name *" 
                    required
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400"
                  />
                  
                  <input 
                    type="email" 
                    placeholder="Your Email *" 
                    required
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400"
                  />
                  
                  <input 
                    type="tel" 
                    placeholder="Your Phone Number *" 
                    required
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400"
                  />
                  
                  <input 
                    type="text" 
                    placeholder="Subject *" 
                    required
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400"
                  />
                  
                  <textarea 
                    placeholder="Enter your Message *" 
                    rows={4}
                    required
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400 resize-none"
                  ></textarea>

                  <button 
                    type="submit" 
                    className="mt-2 w-full bg-[#0066ff] hover:bg-[#0052cc] text-white px-8 py-4 rounded-full flex items-center justify-center gap-3 font-semibold transition-colors text-base shadow-lg shadow-[#0066ff]/20"
                  >
                    Send Message
                    <ArrowRight size={20} />
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-12 md:mt-16 w-full h-[400px] rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112061.09262729584!2d77.1587379!3d28.6331308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
          </div>

        </div>
      </section>
    </>
  );
}
