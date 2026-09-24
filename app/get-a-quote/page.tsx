import React from "react";
import Image from "next/image";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import { ArrowRight } from "lucide-react";

export default function GetAQuotePage() {
  const typedData = data as GrowthHiveData;
  const services = typedData.services.list;

  return (
    <>
      <PageBanner
        title={
          <>
            Get a <span className="text-[#0099ff]">Quote</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Get a Quote" }
        ]}
      />

      <section className="py-12 md:py-16 bg-white overflow-hidden">
        <div className="max-w-[85rem] mx-auto px-4 md:px-8">
          
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Information */}
            <div className="flex-1 flex flex-col pt-4">
              <div className="flex items-center gap-4 mb-5">
                <div className="h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-[#0099ff]"></div>
                <span className="text-[#0099ff] font-bold text-sm tracking-[0.15em] uppercase">
                  GET A QUOTE
                </span>
                <div className="h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-[#0099ff]"></div>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold text-[#001730] leading-[1.2] tracking-tight mb-6">
                Let&apos;s Build <br />
                <span className="text-[#0066ff]">Something Great</span>
              </h2>
              
              <p className="text-[#5a6b82] text-base md:text-[17px] mb-10 leading-relaxed max-w-lg font-medium">
                Share your requirements with us and get a customized digital marketing quote tailored to your business goals. No obligations, just real solutions.
              </p>

              <div className="flex flex-col gap-8 mb-12">
                {/* 01 */}
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center shrink-0 font-extrabold text-xl">
                    01
                  </div>
                  <div className="pt-1">
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] mb-1">Tailored Solutions</h3>
                    <p className="text-[#5a6b82] text-[15px] leading-relaxed">
                      Plans designed around your business needs.
                    </p>
                  </div>
                </div>

                {/* 02 */}
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center shrink-0 font-extrabold text-xl">
                    02
                  </div>
                  <div className="pt-1">
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] mb-1">Quick Response</h3>
                    <p className="text-[#5a6b82] text-[15px] leading-relaxed">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                </div>

                {/* 03 */}
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-[#e5f0ff] text-[#0066ff] flex items-center justify-center shrink-0 font-extrabold text-xl">
                    03
                  </div>
                  <div className="pt-1">
                    <h3 className="text-[#001730] font-extrabold text-[1.1rem] mb-1">Transparent Pricing</h3>
                    <p className="text-[#5a6b82] text-[15px] leading-relaxed">
                      Clear and honest quotes with no hidden costs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Image Section */}
              <div className="w-full max-w-[500px] mt-auto relative -ml-4">
                {/* Faded blue background blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#dbeafe] rounded-full blur-3xl opacity-80 -z-10"></div>
                
                <Image 
                  src="/images/get_tauch.png" 
                  alt="Get in Touch" 
                  width={600}
                  height={400}
                  className="w-full h-auto object-contain drop-shadow-xl"
                />
              </div>

            </div>

            {/* Right Column: Quote Form */}
            <div className="flex-[1.1] w-full">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_40px_rgba(0,102,255,0.06)] border border-[#e6f0ff]">
                <h3 className="text-3xl font-extrabold text-[#001730] mb-3">
                  Request a <span className="text-[#0066ff]">Quote</span>
                </h3>
                <p className="text-[#5a6b82] text-[15px] mb-8 font-medium">
                  Fill out the form below and we&apos;ll get back to you with a customized proposal.
                </p>

                <form className="flex flex-col gap-5">
                  
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input 
                      type="tel" 
                      placeholder="Your Phone Number *" 
                      required
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400"
                    />
                    <input 
                      type="text" 
                      placeholder="Company Name" 
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400"
                    />
                  </div>

                  {/* Row 3: Select Service */}
                  <div className="relative">
                    <select 
                      required
                      defaultValue=""
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all appearance-none"
                    >
                      <option value="" disabled className="text-gray-400">Select Service *</option>
                      {services.map((service, index) => (
                        <option key={index} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    {/* Custom Dropdown Arrow */}
                    <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-gray-500">
                      <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>

                  {/* Row 4: Website URL */}
                  <input 
                    type="url" 
                    placeholder="Website URL (Optional)" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400"
                  />
                  
                  {/* Row 5: Textarea */}
                  <textarea 
                    placeholder="Tell us about your project / requirements *" 
                    rows={5}
                    required
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 bg-white text-[#001730] focus:outline-none focus:border-[#0066ff] focus:ring-1 focus:ring-[#0066ff] transition-all placeholder:text-gray-400 resize-none"
                  ></textarea>

                  <button 
                    type="submit" 
                    className="mt-2 w-full bg-[#0066ff] hover:bg-[#0052cc] text-white px-8 py-4 rounded-xl flex items-center justify-center gap-3 font-semibold transition-colors text-[16px] shadow-lg shadow-[#0066ff]/20"
                  >
                    Get a Quote
                    <ArrowRight size={20} />
                  </button>

                  <p className="text-center text-[#5a6b82] text-[14px] mt-2 font-medium">
                    We&apos;ll get back to you within 24 hours.
                  </p>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
