"use client";

import React, { useState } from "react";
import { Check, Link as LinkIcon } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const buttonClass =
  "w-8 h-8 rounded-full bg-[#3BA9F4] text-white flex items-center justify-center hover:bg-[#000b1e] transition-colors";

export default function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const openShare = (buildUrl: (url: string, text: string) => string) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);
    window.open(buildUrl(url, text), "_blank", "noopener,noreferrer,width=600,height=560");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", window.location.href);
    }
  };

  return (
    <div className="flex items-center gap-3 shrink-0">
      <span className="font-bold text-[#000b1e] mr-2">Share:</span>
      <button
        type="button"
        aria-label="Share on Facebook"
        className={buttonClass}
        onClick={() =>
          openShare((url) => `https://www.facebook.com/sharer/sharer.php?u=${url}`)
        }
      >
        <FaFacebookF size={14} />
      </button>
      <button
        type="button"
        aria-label="Share on LinkedIn"
        className={buttonClass}
        onClick={() =>
          openShare((url) => `https://www.linkedin.com/sharing/share-offsite/?url=${url}`)
        }
      >
        <FaLinkedinIn size={14} />
      </button>
      <button
        type="button"
        aria-label="Share on X"
        className={buttonClass}
        onClick={() =>
          openShare((url, text) => `https://x.com/intent/tweet?url=${url}&text=${text}`)
        }
      >
        <FaXTwitter size={14} />
      </button>
      <button
        type="button"
        aria-label={copied ? "Link copied" : "Copy link"}
        title={copied ? "Link copied!" : "Copy link"}
        className={buttonClass}
        onClick={copyLink}
      >
        {copied ? <Check size={14} /> : <LinkIcon size={14} />}
      </button>
    </div>
  );
}
