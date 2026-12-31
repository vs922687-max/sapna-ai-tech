import { createFileRoute } from "@tanstack/react-router";
import { BusinessGuidePage } from "@/components/business-guide-page";

const TITLE = "PM SVANidhi Guide - Street Vendor Loan Scheme | Bharat AI Sathi";
const DESCRIPTION =
  "A simple guide to PM SVANidhi (pmsvanidhi.mohua.gov.in) - collateral-free loans of ₹10,000 to ₹50,000 and digital payment cashback for street vendors.";
const URL = "https://www.bharataisathi.com/business/svanidhi";

export const Route = createFileRoute("/business/svanidhi")({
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
      title="PM SVANidhi - Simple Guide"
      breadcrumb="PM SVANidhi"
      intro={
        <>
          PM SVANidhi (PM Street Vendor's AtmaNirbhar Nidhi) is a special Government of India
          scheme for street vendors. It gives you a <strong>working capital loan of ₹10,000 to
          ₹50,000 without any collateral</strong>, so you can grow your small business.
        </>
      }
      keyPoints={[
        <>When you apply for the first time, you can get a <strong>loan of up to ₹10,000</strong>, with no collateral required.</>,
        <>If you repay on time, you can get up to <strong>₹20,000 next time and then ₹50,000</strong>.</>,
        <>You also earn <strong>monthly cashback</strong> for accepting digital payments (UPI, QR code).</>,
        <>The government provides an interest <strong>subsidy</strong>, which reduces the burden of your EMI.</>,
      ]}
      officialUrl="https://pmsvanidhi.mohua.gov.in/"
      officialLabel="Go to the official PM SVANidhi portal"
    />
  ),
});
