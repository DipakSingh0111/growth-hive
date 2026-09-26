"use client";

import React from "react";
import data from "@/data/dataMapper";
import { GrowthHiveData } from "@/types/growthHive";
import LegalPageLayout from "@/components/common/LegalPageLayout";

export default function DisclaimerPage() {
  const typedData = data as GrowthHiveData;
  const pageData = typedData.legalPages?.["disclaimer"];

  if (!pageData) return null;

  return (
    <LegalPageLayout 
      pageId="disclaimer" 
      data={pageData} 
      breadcrumbLabel="Disclaimer" 
    />
  );
}
