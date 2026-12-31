import { createFileRoute } from "@tanstack/react-router";
import { BusinessGuidePage } from "@/components/business-guide-page";

const TITLE = "FSSAI License Guide - Food Business Registration | Bharat AI Sathi";
const DESCRIPTION =
  "A simple guide to the FSSAI licence (fssai.gov.in) - the essential food safety licence for food and beverage businesses, with Basic, State and Central types.";
const URL = "https://www.bharataisathi.com/business/fssai";

export const Route = createFileRoute("/business/fssai")({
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
      title="FSSAI License - Simple Guide"
      breadcrumb="FSSAI License"
      intro={
        <>
          An FSSAI (Food Safety and Standards Authority of India) licence is essential for every
          business that sells food or beverages - whether it is a small shop, a restaurant or a
          food manufacturer. Running a food business without an FSSAI licence is
          <strong> illegal</strong> and can attract a heavy penalty.
        </>
      }
      keyPoints={[
        <>Running a food business without an FSSAI licence is <strong>illegal</strong> - the penalty can be up to ₹5 lakh.</>,
        <>There are 3 types of licence based on business size: <strong>Basic</strong> (turnover below ₹12 lakh), <strong>State</strong> (₹12 lakh - ₹20 crore) and <strong>Central</strong> (above ₹20 crore).</>,
        <>You can apply <strong>online at fssai.gov.in</strong> - there is no need for any middleman.</>,
        <>You must clearly display your licence number on your <strong>packaging, menu and invoices</strong>.</>,
      ]}
      officialUrl="https://www.fssai.gov.in/"
      officialLabel="Go to the official FSSAI portal"
    />
  ),
});
