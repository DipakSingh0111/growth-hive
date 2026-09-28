"use client";

import React from "react";
import { site } from "@/data";
import LegalPageLayout from "@/components/common/LegalPageLayout";

export default function DisclaimerPage() {
  const pageData = site.legalPages["disclaimer"];

  return (
    <LegalPageLayout
      pageId="disclaimer"
      data={pageData}
      breadcrumbLabel="Disclaimer"
    />
  );
}
