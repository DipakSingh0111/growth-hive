"use client";

import React from "react";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import LegalPageLayout from "@/components/common/LegalPageLayout";

export default function CookiePolicyPage() {
  const typedData = data as GrowthHiveData;
  const pageData = typedData.legalPages?.["cookie-policy"];

  if (!pageData) return null;

  return (
    <LegalPageLayout 
      pageId="cookie-policy" 
      data={pageData} 
      breadcrumbLabel="Cookie Policy" 
    />
  );
}
