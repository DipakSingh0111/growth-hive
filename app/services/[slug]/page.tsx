import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/common/PageBanner";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import { Check } from "lucide-react";

export async function generateStaticParams() {
  const typedData = data as GrowthHiveData;
  return typedData.services.list.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const typedData = data as GrowthHiveData;
  const slug = resolvedParams.slug;
  
  const serviceDetail = typedData.services.serviceDetails?.find(s => s.slug === slug);
  const allServices = typedData.services.list;
  
  if (!serviceDetail) {
    return notFound();
  }

  return (
    <>
      <PageBanner
        title={
          <>
            Service <span className="text-[#00bfff]">Details</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: `${serviceDetail.title} ${serviceDetail.highlight || ''}`.trim() }
        ]}
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[85rem] mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Left Sidebar */}
            <div className="w-full lg:w-[300px] shrink-0 flex flex-col gap-8 lg:sticky lg:top-32 h-fit">
              {/* All Services Menu */}
              <div className="bg-[#f8faff] rounded-2xl p-6">
                <h3 className="text-[#001f3f] font-bold text-xl mb-4">All Services</h3>
                <ul className="flex flex-col gap-2">
                  {allServices.map((service, index) => {
                    const isActive = service.slug === slug;
                    return (
                      <li key={index}>
                        <Link 
                          href={`/services/${service.slug}`}
                          className={`block px-5 py-3.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#0055ff] text-white shadow-md' : 'text-gray-600 hover:bg-[#e6f0ff] hover:text-[#0055ff]'}`}
                        >
                          {service.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Opening Hours */}
              <div className="bg-[#f8faff] rounded-2xl p-6">
                <h3 className="text-[#001f3f] font-bold text-xl mb-6">Opening Hours</h3>
                
                <div className="flex flex-col gap-4">
                  <div>
                    <h4 className="text-[#001f3f] font-bold text-sm mb-1">Monday - Friday</h4>
                    <p className="text-[#0055ff] text-sm">09:00 AM - 06:00 PM</p>
                  </div>
                  <div>
                    <h4 className="text-[#001f3f] font-bold text-sm mb-1">Saturday</h4>
                    <p className="text-[#0055ff] text-sm">09:00 AM - 02:00 PM</p>
                  </div>
                  <div>
                    <h4 className="text-[#001f3f] font-bold text-sm mb-1">Sunday</h4>
                    <p className="text-[#0055ff] text-sm">Closed</p>
                  </div>
                </div>

                <Link 
                  href="/contact" 
                  className="mt-8 block w-full bg-[#0055ff] hover:bg-[#0044cc] text-white text-center py-3.5 rounded-lg font-bold text-sm transition-colors shadow-md"
                >
                  Book a Consultation
                </Link>
              </div>
            </div>

            {/* Right Main Content */}
            <div className="flex-1 overflow-hidden">
              {/* Main Image */}
              <div className="w-full aspect-[21/9] relative rounded-2xl overflow-hidden mb-10 shadow-lg">
                <Image
                  src={serviceDetail.mainImage}
                  alt={serviceDetail.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Title & Description */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-0.5 bg-[#00bfff]" />
                  <span className="text-[#00bfff] font-bold text-sm tracking-widest uppercase">OUR SERVICE</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold text-[#001f3f] mb-6">
                  {serviceDetail.title} <span className="text-[#0055ff]">{serviceDetail.highlight}</span>
                </h2>
                <p className="text-gray-600 text-[15px] md:text-base leading-relaxed">
                  {serviceDetail.description}
                </p>
              </div>

              {/* What We Do Section */}
              <div className="bg-[#f8faff] rounded-2xl p-6 md:p-10 mb-12">
                <h3 className="text-3xl font-extrabold text-[#001f3f] mb-3">
                  What We <span className="text-[#0055ff]">Do</span>
                </h3>
                <p className="text-[#0055ff] text-[15px] mb-8">
                  {serviceDetail.whatWeDo.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {serviceDetail.whatWeDo.cards.map((card, index) => (
                    <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group">
                      <div className="w-full h-48 relative overflow-hidden">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-6">
                        <h4 className="text-[#001f3f] font-bold text-xl mb-3">{card.title}</h4>
                        <p className="text-gray-500 text-sm leading-relaxed">{card.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Challenge Section */}
              <div>
                <h3 className="text-3xl font-extrabold text-[#001f3f] mb-4">
                  The <span className="text-[#0055ff]">Challenge</span>
                </h3>
                <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
                  {serviceDetail.challenge.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 bg-[#f8faff] rounded-2xl p-6 md:p-8">
                  {serviceDetail.challenge.list.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="mt-1 flex items-center justify-center">
                         <span className="text-blue-500 text-sm">✓</span>
                      </div>
                      <p className="text-gray-600 text-[15px]">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
