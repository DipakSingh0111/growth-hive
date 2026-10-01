import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/common/PageBanner";
import { site } from "@/data";

export async function generateStaticParams() {
  return site.services.list.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const serviceDetail = site.services.serviceDetails.find(
    (s) => s.slug === slug,
  );
  const allServices = site.services.list;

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
          {
            label:
              `${serviceDetail.title} ${serviceDetail.highlight || ""}`.trim(),
          },
        ]}
      />

      <section className="py-8 sm:py-10 md:py-12 sm: md: sm: md: sm: md: lg: bg-white">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12">
            {/* Left Sidebar — after content on mobile */}
            <aside className="w-full lg:w-[280px] xl:w-[300px] shrink-0 flex flex-col gap-5 sm:gap-6 lg:gap-8 lg:sticky lg:top-28 h-fit order-2 lg:order-1">
              {/* All Services Menu */}
              <div className="bg-[#f8faff] rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <h3 className="text-[#001f3f] font-bold text-lg sm:text-xl mb-3 sm:mb-4">
                  All Services
                </h3>
                <ul className="flex flex-col gap-1.5 sm:gap-2">
                  {allServices.map((service, index) => {
                    const isActive = service.slug === slug;
                    return (
                      <li key={index}>
                        <Link
                          href={`/services/${service.slug}`}
                          className={`block px-4 sm:px-5 py-2.5 sm:py-3.5 rounded-lg text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-[#0055ff] text-white shadow-md"
                              : "text-gray-600 hover:bg-[#e6f0ff] hover:text-[#0055ff]"
                          }`}
                        >
                          {service.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Opening Hours */}
              <div className="bg-[#f8faff] rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <h3 className="text-[#001f3f] font-bold text-lg sm:text-xl mb-4 sm:mb-6">
                  Opening Hours
                </h3>

                <div className="flex flex-col gap-3 sm:gap-4">
                  <div>
                    <h4 className="text-[#001f3f] font-bold text-sm mb-1">
                      Monday - Friday
                    </h4>
                    <p className="text-[#0055ff] text-sm">
                      09:00 AM - 06:00 PM
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[#001f3f] font-bold text-sm mb-1">
                      Saturday
                    </h4>
                    <p className="text-[#0055ff] text-sm">
                      09:00 AM - 02:00 PM
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[#001f3f] font-bold text-sm mb-1">
                      Sunday
                    </h4>
                    <p className="text-[#0055ff] text-sm">Closed</p>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-6 sm:mt-8 block w-full bg-[#0055ff] hover:bg-[#0044cc] text-white text-center py-3 sm:py-3.5 rounded-lg font-bold text-sm transition-colors shadow-md"
                >
                  Book a Consultation
                </Link>
              </div>
            </aside>

            {/* Right Main Content — first on mobile */}
            <div className="flex-1 min-w-0 order-1 lg:order-2">
              {/* Main Image */}
              <div className="w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] relative rounded-xl sm:rounded-2xl overflow-hidden mb-6 sm:mb-8 md:mb-10 shadow-md sm:shadow-lg">
                <Image
                  src={serviceDetail.mainImage}
                  alt={serviceDetail.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-cover"
                  priority
                />
              </div>

              {/* Title & Description */}
              <div className="mb-8 sm:mb-10 md:mb-12">
                <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
                  <span className="w-8 sm:w-10 h-0.5 bg-[#00bfff] shrink-0" />
                  <span className="text-[#00bfff] font-bold text-xs sm:text-sm tracking-widest uppercase">
                    OUR SERVICE
                  </span>
                </div>
                <h2 className="text-[1.65rem] sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001f3f] mb-4 sm:mb-6 leading-tight">
                  {serviceDetail.title}{" "}
                  <span className="text-[#0055ff]">
                    {serviceDetail.highlight}
                  </span>
                </h2>
                <p className="text-gray-600 text-sm sm:text-[15px] md:text-base leading-relaxed">
                  {serviceDetail.description}
                </p>
              </div>

              {/* What We Do */}
              <div className="bg-[#f8faff] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-10 mb-8 sm:mb-10 md:mb-12">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#001f3f] mb-2 sm:mb-3">
                  What We <span className="text-[#0055ff]">Do</span>
                </h3>
                <p className="text-[#0055ff] text-sm sm:text-[15px] mb-5 sm:mb-8 leading-relaxed">
                  {serviceDetail.whatWeDo.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {serviceDetail.whatWeDo.cards.map((card, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col group"
                    >
                      <div className="w-full h-40 sm:h-44 md:h-48 relative overflow-hidden">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 sm:p-5 md:p-6">
                        <h4 className="text-[#001f3f] font-bold text-base sm:text-lg md:text-xl mb-2 sm:mb-3 leading-snug">
                          {card.title}
                        </h4>
                        <p className="text-gray-500 text-sm leading-relaxed">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Challenge */}
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#001f3f] mb-3 sm:mb-4">
                  The <span className="text-[#0055ff]">Challenge</span>
                </h3>
                <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed mb-5 sm:mb-8">
                  {serviceDetail.challenge.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-3 sm:gap-y-4 bg-[#f8faff] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
                  {serviceDetail.challenge.list.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 sm:gap-3"
                    >
                      <span className="mt-0.5 text-[#0055ff] text-sm shrink-0">
                        ✓
                      </span>
                      <p className="text-gray-600 text-sm sm:text-[15px] leading-snug">
                        {item}
                      </p>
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
