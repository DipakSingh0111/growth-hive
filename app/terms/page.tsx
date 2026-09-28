"use client";

import React from "react";
import { site } from "@/data";
import LegalPageLayout from "@/components/common/LegalPageLayout";

export default function TermsConditionsPage() {
  const pageData = site.legalPages["terms"];

  return (
    <LegalPageLayout
      pageId="terms"
      data={pageData}
      breadcrumbLabel="Terms & Conditions"
    />
  );
}
