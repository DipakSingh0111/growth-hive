"use client";

import React from "react";
import data from "@/data/growthHive.json";
import { GrowthHiveData } from "@/types/growthHive";
import LegalPageLayout from "@/components/common/LegalPageLayout";

export default function PrivacyPolicyPage() {
  const typedData = data as GrowthHiveData;
  const pageData = typedData.legalPages?.["privacy-policy"];

  if (!pageData) return null;

  return (
    <LegalPageLayout 
      pageId="privacy-policy" 
      data={pageData} 
      breadcrumbLabel="Privacy Policy" 
    />
  );
}
