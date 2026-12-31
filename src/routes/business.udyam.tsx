import { createFileRoute } from "@tanstack/react-router";
import { BusinessGuidePage } from "@/components/business-guide-page";

const TITLE = "Udyam Registration Guide - Free MSME Registration | Bharat AI Sathi";
const DESCRIPTION =
  "A simple guide to Udyam Registration (udyamregistration.gov.in) - free registration for MSMEs, with an instant certificate using Aadhaar. Information only.";
const URL = "https://www.bharataisathi.com/business/udyam";

export const Route = createFileRoute("/business/udyam")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: () => (
    <BusinessGuidePage
      title="Udyam Registration - Simple Guide"
      breadcrumb="Udyam Registration"
      intro={
        <>
          Udyam Registration (udyamregistration.gov.in) is the Government of India's official
          portal where Micro, Small and Medium Enterprises (MSMEs) can register their business.
          It is <strong>completely free</strong> and needs only an Aadhaar number. After
          registration, you can benefit from government schemes, loans and subsidies.
        </>
      }
      keyPoints={[
        <>An <strong>Udyam certificate is essential</strong> for bank loans, government subsidies and participating in tenders.</>,
        <>Registration needs <strong>only your Aadhaar number</strong> and basic business details - no document upload.</>,
        <>The certificate is <strong>generated instantly online</strong> and is valid for life.</>,
        <>Registration is <strong>completely free</strong> - if anyone asks for money, it is a scam.</>,
      ]}
      officialUrl="https://udyamregistration.gov.in/"
      officialLabel="Go to the official Udyam portal"
    />
  ),
});
