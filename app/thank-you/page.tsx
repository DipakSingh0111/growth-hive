import React from "react";
import Link from "next/link";
import PageBanner from "@/components/common/PageBanner";

export default function ThankYouPage() {
  return (
    <>
      <PageBanner
        title={
          <>
            Thank <span className="text-[#0099ff]">You</span>
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Thank You" }
        ]}
      />

      <section className="py-8 sm:py-10 md:py-12 sm: md: sm: md: sm: md: bg-white flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-[#e5f0ff] flex items-center justify-center">
              <svg className="w-10 h-10 text-[#0066ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#001730] mb-6">
            Thanks for <span className="text-[#0066ff]">reaching out!</span>
          </h2>
          <p className="text-[#5a6b82] text-lg mb-10 leading-relaxed">
            We have received your message and will get back to you as soon as possible. In the meantime, feel free to explore more of what we have to offer.
          </p>
          <Link
            href="/"
            className="inline-block bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
