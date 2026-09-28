"use client";

import React from "react";
import { site } from "@/data";
import LegalPageLayout from "@/components/common/LegalPageLayout";

export default function PrivacyPolicyPage() {
  const pageData = site.legalPages["privacy-policy"];

  return (
    <LegalPageLayout
      pageId="privacy-policy"
      data={pageData}
      breadcrumbLabel="Privacy Policy"
    />
  );
}
