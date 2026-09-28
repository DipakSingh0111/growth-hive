"use client";

import React from "react";
import { site } from "@/data";
import LegalPageLayout from "@/components/common/LegalPageLayout";

export default function CookiePolicyPage() {
  const pageData = site.legalPages["cookie-policy"];

  return (
    <LegalPageLayout
      pageId="cookie-policy"
      data={pageData}
      breadcrumbLabel="Cookie Policy"
    />
  );
}
