import { createFileRoute } from "@tanstack/react-router";
import { BusinessGuidePage } from "@/components/business-guide-page";

const TITLE = "GST Portal Guide - Registration, Returns & Invoice | Bharat AI Sathi";
const DESCRIPTION =
  "A simple guide to the GST portal (gst.gov.in) - when registration is required, return filing and invoice rules. Information only; do official work on the official site.";
const URL = "https://www.bharataisathi.com/business/gst";

export const Route = createFileRoute("/business/gst")({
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
      title="GST Portal - Simple Guide"
      breadcrumb="GST Portal"
      intro={
        <>
          The GST Portal (gst.gov.in) is the Government of India's official platform where
          business owners complete their GST registration, file monthly or quarterly returns and
          generate GST-compliant invoices. Small shopkeepers and traders need to understand when
          GST applies and what they have to do.
        </>
      }
      keyPoints={[
        <>If your business has an annual turnover of <strong>more than ₹40 lakh</strong> (₹20 lakh for services), GST registration is mandatory.</>,
        <>After registration, you must <strong>file GST returns every month or quarter</strong> - late filing attracts a penalty.</>,
        <>Every invoice must clearly show your <strong>GSTIN and the GST rate</strong>.</>,
        <>To claim Input Tax Credit (ITC), you need proper purchase records and your supplier must also file their GST return.</>,
      ]}
      officialUrl="https://www.gst.gov.in/"
      officialLabel="Go to the official GST portal"
    />
  ),
});
