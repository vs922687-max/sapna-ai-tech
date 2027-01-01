// Bharat AI Sathi editorial blog — fixed editorial catalog; retain published slugs.
// Each post's `body` is rendered as paragraphs (double-newline separated) with
// simple `## heading` support inside the post route.

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category:
    | "Artificial Intelligence"
    | "Government Services"
    | "Technology"
    | "Education"
    | "Online Forms"
    | "Digital India"
    | "Productivity"
    | "Cyber Security"
    | "Finance"
    | "Jobs";
  author: string;
  date: string; // ISO
  readMinutes: number;
  updated?: string;
  sources?: { title: string; url: string }[];
  body: string;
}

// `slug` override: published slugs must not change when a title is
// translated (a Devanagari title would otherwise slugify to almost nothing).
const T = (title: string, description: string, category: BlogPost["category"], date: string, body: string, slug?: string): BlogPost => ({
  slug: slug ?? title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
  title,
  description,
  category,
  author: "Bharat AI Sathi Editorial",
  date,
  readMinutes: 6,
  body: body.trim(),
});

const CORE_POSTS: BlogPost[] = [
  // DUPLICATE of long guide "small-business-ke-liye-ai-kirana-boutique-aur-local-services-ka-practical-playbook" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "भारतीय छोटे व्यवसाय रोज़ के कामों में AI कैसे परखें",
    "ग्राहक जवाब, उत्पाद विवरण और कोटेशन जैसे रोज़ के कामों में AI को परखने का व्यावहारिक तरीका, समय की असली बचत खुद मापकर।",
    "Artificial Intelligence",
    "2026-07-15",
    `## Start with one repeatable task

AI can draft customer replies, product descriptions and quotations, but a ten-hour saving is a goal to measure, not a result we have demonstrated. Choose one task you repeat daily and record its current time, including checking and sending. Do not automate payments, tax decisions or refunds from an unreviewed response.

## Worked example: a repair-shop enquiry

Illustrative scenario: a customer asks whether a phone battery can be replaced today. Supply your actual opening hours, model compatibility and inspection policy. Ask: “Draft a polite Hindi reply under 60 words. Say the price and completion time are confirmed only after inspection. Ask for the model, not passwords or identity documents.” Read the draft for invented prices before sending it yourself.

## Build a small operating checklist

Save approved wording for opening hours, delivery areas and return conditions. Keep customer identifiers out of the reusable prompt. For a quotation, provide each line item and calculate the total separately; fluent text is not a reliable calculator. Compare a drafted invoice against your records and obtain tax advice where needed.

## Decide whether it really helps

Run the same task for a week. Record drafting time, correction time and errors. If a reply takes two minutes manually and three minutes to repair after AI, stop using AI for that task. Expand only when your own records show a benefit. These are suggested experiments, not customer testimonials or measured business outcomes.`,
    "how-indian-small-businesses-can-use-ai-to-save-10-hours-a-week",
  ),
  T(
    "Aadhaar update online: the complete 2026 walkthrough",
    "Understand the myAadhaar address-update flow, how centre-based updates differ, current sourced fees, document preparation and common rejection reasons.",
    "Government Services",
    "2026-07-12",
    `Aadhaar remains the single most-used identity document in India. This guide walks through the online update flow end-to-end.

## Before you start
Keep a soft copy of a valid proof of identity and proof of address in PDF or JPEG (under 2 MB). The mobile number linked to your Aadhaar must be active — the OTP goes there.

## Online update flow
1. Visit the official myAadhaar portal at uidai.gov.in.
2. Log in with your Aadhaar number and OTP.
3. Choose the address update service. Do not assume name, date of birth, mobile number or biometrics can be changed through this web flow; check UIDAI's current options or visit an authorised centre.
4. Upload the supporting document. File name should be simple — no special characters.
5. A separate demographic update costs ₹75 under UIDAI's current fee sheet. Note the acknowledgement/reference number provided by the portal. Do not confuse an address change with the document-update service, which is free online until 14 June 2027.

## Common rejection reasons
Illegible scans, mismatched name spellings across ID and address proof, and expired documents. Fix these before re-submitting to avoid another fee.

## Offline fallback
If the online flow rejects your document twice, book a slot at your nearest Aadhaar Seva Kendra. Take original documents.

## Choose the correct service before paying
An address change edits your enrolled address. Document update submits proofs supporting the information already in your Aadhaar. These are different requests with different fees. If your address has changed, do not assume that simply uploading identity and address documents in the document-update service will change the address field.

For a name, date-of-birth, mobile or biometric change, consult UIDAI's current service options and the authorised centre process. Do not follow an unofficial website that promises every update through one online form. For a standard biometric update, the current fee is ₹125; demographic changes made together with it do not carry a separate demographic charge under the fee sheet.

## Prepare a readable document
Use the current UIDAI acceptable-document list for your request, not a generic list from a third-party site. Check whether the document must prove identity, address, date of birth or relationship. Read the current portal's file-size and format instructions before uploading. Keep all relevant text, seals and document edges visible; a cropped screenshot can omit information needed for verification.

Compare your name and requested address with the document before you submit. For a Head of Family address request, follow the separate relationship and consent instructions shown by UIDAI. Do not alter a proof to make it match your requested details.

## Keep the acknowledgement and check status
Save the receipt and the reference number the portal or operator gives you. Use UIDAI's official status service and enter the reference type it requests. Processing time is not guaranteed by Bharat AI Sathi. If a request is rejected, read the stated reason before paying for a new request; uploading the same unreadable document again will not resolve the issue.

## Protect your OTP and payment
Type the official portal address yourself or use the source links below. Do not send an Aadhaar OTP, downloaded identity file or payment screenshot to someone who promises instant approval. At a centre, ask for the official receipt and compare the charge with UIDAI's fee sheet. For a fee or service complaint, use UIDAI's published contact options, including helpline 1947.

Bharat AI Sathi is not affiliated with UIDAI. Always cross-check the latest fee and document list on uidai.gov.in. Correction checked on 20 December 2026 against UIDAI's Aadhaar Enrolment and Update fee sheet. Standard biometric updates cost ₹125; age-based mandatory update exemptions apply.

## आवेदन से पहले अंतिम जांच

आधार अद्यतन शुरू करने से पहले यह तय करें कि आप वास्तव में क्या बदलना चाहते हैं। पता बदलना, दस्तावेज़ अद्यतन करना और मोबाइल नंबर बदलना तीन अलग-अलग काम हैं और इनकी प्रक्रिया भी अलग हो सकती है। गलत सेवा चुनने पर शुल्क भी जा सकता है और काम भी नहीं होगा। इसलिए पोर्टल पर सेवा का नाम ध्यान से पढ़ें और यह भी देखें कि वह सेवा ऑनलाइन उपलब्ध है या केंद्र पर जाना होगा।

दस्तावेज़ अपलोड करते समय पूरा पृष्ठ दिखना चाहिए। नाम, पता, तारीख और मुहर कटी हुई न हो। मोबाइल से फोटो लेते समय रोशनी पर्याप्त रखें, परछाई न पड़ने दें और फाइल का आकार पोर्टल की सीमा के भीतर रखें। यदि दस्तावेज़ में नाम की वर्तनी आधार से अलग है, तो पहले यह समझें कि सुधार किस दस्तावेज़ के आधार पर होगा। दस्तावेज़ को संपादित करके मिलाना गलत है और आवेदन रद्द हो सकता है।

## रसीद और स्थिति संभालकर रखें

आवेदन के बाद मिली पावती और संदर्भ संख्या को सुरक्षित रखें। स्थिति जांचते समय वही संख्या उपयोग करें जो रसीद पर दी गई है। यदि आवेदन अस्वीकार हो जाए, तो कारण पढ़े बिना वही दस्तावेज़ दोबारा न भेजें। कारण अक्सर अस्पष्ट स्कैन, गलत दस्तावेज़ या जानकारी का मेल न खाना होता है। पहले कारण ठीक करें, फिर नया आवेदन करें।

किसी व्यक्ति को OTP, आधार की प्रति या भुगतान का स्क्रीनशॉट भेजकर तुरंत काम करवाने का वादा स्वीकार न करें। आधिकारिक पोर्टल का पता स्वयं लिखकर खोलें। शुल्क और दस्तावेज़ सूची समय के साथ बदल सकती है, इसलिए अंतिम निर्णय से पहले UIDAI की आधिकारिक जानकारी अवश्य देखें। भारत AI साथी UIDAI से संबद्ध नहीं है।`,
  ),
  T(
    "Hindi prompts vs English prompts: which gets better AI answers?",
    "A practical way to choose Hindi, English or Hinglish prompts, with illustrative examples and a comparison checklist — not a claimed research study.",
    "Artificial Intelligence",
    "2026-07-08",
    `The right prompt language depends on the task, the model and the person who will read the answer. There is no universal winner. This guide contains illustrative prompts you can try; it does not report a controlled benchmark or a 500-question study.

## Start with the language your reader uses
If you are drafting a message for a Hindi-speaking customer, ask for Hindi output explicitly. If your colleague works in English, request English. You can describe the problem in Hinglish and still ask for a formal Hindi answer. Input language and output language do not have to match.

For example: "Kal ki appointment cancel karni hai. Customer ko simple Hindi mein 40 words ka polite message likho. Nayi date ka placeholder rakho. Koi refund promise mat karo." This is an invented practice scenario, not a real customer case. It gives the task, audience, length and an important boundary.

## Keep the information equal when comparing
To compare languages fairly, keep the facts and instructions the same. Ask both versions to write the same number of sentences, use the same tone and avoid the same unsupported promises. Comparing a detailed English request with a vague Hindi sentence tests the amount of context, not just the language.

An English version of the example is: "Write a polite 40-word message in Hindi cancelling tomorrow's appointment. Leave a placeholder for the new date. Do not promise a refund." Run one version at a time and compare the results yourself.

## Technical tasks need exact identifiers
For code, paste the exact error message and relevant function. Do not translate a variable name, package name or command that the program expects literally. You can ask for the explanation in Hindi while leaving those identifiers in English. Remove passwords, API keys and private customer information before pasting an example.

## Use a small review checklist
1. Are all dates, amounts and names copied correctly?
2. Does the response answer the question instead of adding unrelated advice?
3. Would the intended reader naturally use these words?
4. Has the model added a promise, qualification or fact you never supplied?
5. Does the output meet the requested length and format?

For translation, read numbers and deadlines separately from the rest of the sentence. A fluent answer can still contain a factual error. For government, medical, legal or financial decisions, check the relevant primary source rather than treating either language's AI answer as authority.

## Improve one thing at a time
If a Hindi reply feels too formal, ask for everyday words without changing the facts. If a Hinglish answer has too much English, specify which terms should remain untranslated. If an English answer is lengthy, ask for three bullets. Keep a prompt only after you have reviewed its output on your actual task.

Correction on 20 December 2026: the unsupported claim of an in-house 500-prompt study and comparative model results has been removed. These examples are guidance, not measured research.

## हिंदी प्रॉम्प्ट लिखने का व्यावहारिक ढांचा

अच्छा हिंदी प्रॉम्प्ट केवल भाषा बदलने से नहीं बनता, उसमें काम, पाठक, सीमा और जांच का तरीका भी साफ होना चाहिए। पहले एक वाक्य में बताएं कि उत्तर किसके लिए है, जैसे छात्र, दुकानदार, शिक्षक या नौकरी खोजने वाला व्यक्ति। फिर बताएं कि उत्तर कितना लंबा हो, किस स्वर में हो और उसमें कौन-सी जानकारी अवश्य आए। यदि कोई तथ्य आपके पास नहीं है, तो स्पष्ट लिखें कि AI उसे न गढ़े और उसकी जगह खाली स्थान छोड़ दे। यह एक छोटी-सी शर्त कई गलतियों को शुरू में ही रोक देती है।

उदाहरण के लिए, केवल यह न लिखें कि आवेदन पत्र लिख दो। बेहतर प्रॉम्प्ट होगा कि विद्यालय के प्रधानाचार्य के लिए दो दिन की छुट्टी का विनम्र आवेदन हिंदी में लिखो, तारीख और कारण के लिए खाली स्थान रखो, कोई झूठा कारण मत जोड़ो और अंत में नाम तथा कक्षा लिखने की जगह दो। ऐसा प्रॉम्प्ट अंग्रेज़ी में भी उतना ही अच्छा काम करेगा, क्योंकि उसकी ताकत भाषा से अधिक स्पष्ट निर्देशों में है।

## अंग्रेज़ी कब अधिक उपयोगी होती है

कोड, गणित के चिन्ह, सॉफ़्टवेयर के मेनू और तकनीकी शब्दों में अंग्रेज़ी अक्सर आसान रहती है, क्योंकि मूल शब्द वही होते हैं जो स्क्रीन पर दिखते हैं। ऐसे काम में प्रश्न हिंदी में पूछकर भी कह सकते हैं कि तकनीकी शब्द अंग्रेज़ी में ही रखे जाएं और व्याख्या सरल हिंदी में दी जाए। इससे समझ भी आती है और शब्द बदलने से होने वाली गलती भी घटती है।

इसके विपरीत, ग्राहक संदेश, पारिवारिक पत्र, स्थानीय घोषणा और हिंदी पाठ के सार में हिंदी प्रॉम्प्ट स्वाभाविक स्वर देने में मदद करता है। मिश्रित भाषा भी ठीक है, बशर्ते अंतिम उत्तर की भाषा, लिपि और स्वर पहले से तय कर दिए जाएं।

## अपनी तुलना खुद कैसे करें

एक ही काम को हिंदी और अंग्रेज़ी दोनों प्रॉम्प्ट से करवाएं, लेकिन तथ्य, लंबाई और शर्तें बिल्कुल समान रखें। फिर पांच बातें जांचें: तथ्य सही हैं या नहीं, निर्देश पूरे हुए या नहीं, भाषा पाठक के लिए सरल है या नहीं, अनावश्यक वादा तो नहीं जुड़ा, और सुधार में कितना समय लगा। जो संस्करण कम सुधार मांगे, वही आपके उस काम के लिए बेहतर है।

अंत में याद रखें कि भाषा बदलने से गलत जानकारी सही नहीं हो जाती। सरकारी नियम, दवा, कानून और पैसे से जुड़े उत्तर हमेशा आधिकारिक स्रोत से मिलाएं। प्रॉम्प्ट को सहायक समझें, प्रमाण नहीं।`,
  ),
  // DUPLICATE of long guide "pan-card-guide-apply-correction-aadhaar-linking-aur-e-pan-download" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "PAN कार्ड ऑनलाइन आवेदन: नया PAN, सुधार और पुनर्मुद्रण में अंतर",
    "Instant e-PAN, अधिकृत प्रदाता से नया आवेदन, विवरण सुधार और पुनर्मुद्रण — सही रास्ता कैसे चुनें और आम गलतियों से कैसे बचें।",
    "Government Services",
    "2026-07-05",
    `## Choose a new application or a correction

First establish whether you already have PAN. Do not request another number to fix your name or replace a lost card. The Income Tax Department's Instant e-PAN FAQ describes a free service for eligible individuals without an existing PAN; minors and representative assessees are excluded. Its current prerequisites include Aadhaar-linked mobile access and DigiLocker access.

## Compare the correct routes

Use the Income Tax portal for Instant e-PAN or the authorised provider's current new-application, correction or reprint route. Protean and UTIITSL are not interchangeable shopping carts: delivery, authentication and document choices can differ. Check the fee displayed for your selected service and delivery address. This guide does not promise a universal ₹107 charge or a ten-minute issue time.

## Illustrative decision

An adult applying for a first PAN with the required Aadhaar and DigiLocker access can first check Instant e-PAN eligibility. Someone who already has PAN but moved home should instead inspect the correction/update route. Someone needing only a replacement card should inspect reprint instructions. The exact documents are determined by that route.

## After submitting

Compare name, date of birth and address with supporting records before paying. Save the acknowledgement and check status on the same official service. A submitted request is not an issued PAN. If authentication fails, follow the provider's alternative process rather than paying a social-media agent for “instant approval”. Never disclose an OTP to that agent.`,
    "pan-card-apply-online-in-2026-nsdl-vs-utiitsl-fees-and-timelines",
  ),
  T(
    "AI सहायक कैसे चुनें: हिंदी, पढ़ाई और कोडिंग के लिए सही तुलना का तरीका",
    "किसी AI टूल को रैंकिंग देखकर नहीं, अपने असली काम पर परखकर चुनें — हिंदी जवाब, पढ़ाई, सारांश और कोडिंग के लिए निष्पक्ष तुलना की व्यावहारिक विधि।",
    "Artificial Intelligence",
    "2026-06-28",
    `हर महीने कोई नया AI टूल आता है और हर सूची में अलग विजेता बताया जाता है। समस्या यह है कि रैंकिंग बनाने वाले का काम आपके काम से अलग हो सकता है। किसी को हिंदी में ग्राहक को जवाब लिखना है, किसी को परीक्षा के नोट्स बनाने हैं, किसी को कोड की गलती ठीक करनी है। इसलिए सही सवाल यह नहीं है कि सबसे अच्छा AI कौन-सा है, सही सवाल यह है कि आपके काम के लिए कौन-सा टूल सबसे भरोसेमंद जवाब देता है। इस गाइड में कोई बनाई हुई रैंकिंग नहीं है; इसमें वह तरीका है जिससे आप खुद दो-तीन टूलों की निष्पक्ष तुलना कर सकते हैं।

## पहले अपना असली काम तय करें

तुलना शुरू करने से पहले एक पंक्ति में लिखें कि आप टूल से क्या करवाना चाहते हैं। उदाहरण के लिए: हिंदी में ग्राहक संदेश लिखना, लंबे दस्तावेज़ का सारांश बनाना, किसी विषय को आसान भाषा में समझना या छोटे कोड की गलती ढूंढना। काम तय हुए बिना तुलना बेकार है, क्योंकि जो टूल कहानी लिखने में अच्छा है वह हिसाब या तथ्य में कमजोर हो सकता है। साथ में यह भी तय करें कि जवाब किस भाषा में चाहिए और उसे पढ़ने वाला कौन है।

## हर टूल को एक ही काम दें

निष्पक्ष तुलना का पहला नियम है कि हर टूल को बिल्कुल एक जैसा काम और एक जैसी जानकारी दें। हिंदी जवाब परखना है तो हर टूल को एक ही छोटा-सा विवरण दें, शब्दों की सीमा बताएं और साफ कहें कि कीमत या तारीख खुद से न बनाए। सारांश परखना है तो एक ही सार्वजनिक अनुच्छेद दें और कहें कि तीन मुख्य तथ्य और एक अनुत्तरित सवाल अलग से लिखे। कोड परखना है तो छोटा-सा उदाहरण दें और सुझाया गया हल खुद चलाकर देखें। यदि एक टूल को विस्तार से जानकारी दी और दूसरे को आधा सवाल, तो आप भाषा या टूल नहीं, जानकारी की मात्रा परख रहे हैं।

## जवाब को चार बातों पर जांचें

पहली बात है तथ्य की सटीकता: तारीख, रकम और नाम सही लिखे गए हैं या नहीं। दूसरी बात है भाषा की सहजता: हिंदी पढ़ने में स्वाभाविक लगती है या अनुवाद जैसी लगती है। तीसरी बात है छूटी हुई जानकारी: जो बात आपने मांगी थी वह आई या नहीं। चौथी बात है सुधार का समय: जवाब को उपयोग योग्य बनाने में कितनी मेहनत लगी। जो जवाब कोई काल्पनिक अंतिम तिथि या वादा गढ़ दे, उसे भाषा कितनी भी सुंदर क्यों न हो, सटीकता में असफल मानें। यही चार बातें एक साधारण तालिका में लिख लें, ताकि फैसला भावना से नहीं, नोट्स से हो।

## एक छोटा उदाहरण

मान लीजिए एक छात्र को कल की कक्षा रद्द होने का संदेश लिखना है। वह हर टूल से कहता है: सरल हिंदी में चालीस शब्दों का विनम्र संदेश लिखो, नई तारीख की जगह खाली रखो, शुल्क वापसी का कोई वादा मत करो। यह काल्पनिक अभ्यास है, किसी असली ग्राहक का मामला नहीं। अब तुलना आसान है: किसने शब्द-सीमा का ध्यान रखा, किसने बिना कहे वादा जोड़ दिया, किसकी हिंदी सबसे सहज है। इसी तरह दुकानदार अपने उत्पाद का विवरण, और नौकरी खोजने वाला अपना परिचय-पत्र परख सकता है। काम छोटा रखें, लेकिन असली रखें।

## मुफ्त सीमा और कीमत जांचें

किसी टूल की मुफ्त सीमा, योजना की कीमत और शर्तें समय के साथ बदल सकती हैं, इसलिए भुगतान से पहले उसी सेवा के आधिकारिक पृष्ठ पर वर्तमान जानकारी पढ़ें। यह भी देखें कि आपका लिखा हुआ काम आप बाहर निकाल सकते हैं या नहीं, योजना रद्द करना कितना आसान है, और मुफ्त संस्करण में रोज़ कितना उपयोग मिलता है। केवल कीमत देखकर फैसला न करें; सस्ता टूल यदि हर जवाब में सुधार मांगता है तो वह आपका समय खाता है, और समय भी कीमत है।

## अपना डेटा सुरक्षित रखें

परखने के लिए पहचान दस्तावेज़, गोपनीय पढ़ाई की सामग्री या ग्राहकों का रिकॉर्ड किसी टूल में न डालें। अभ्यास के लिए सार्वजनिक या काल्पनिक जानकारी ही उपयोग करें। पासवर्ड, OTP और बैंक विवरण किसी भी AI चैट में लिखने की चीज़ नहीं हैं। यदि जवाब कानून, चिकित्सा, कर या सरकारी योजना से जुड़ा है, तो उसे अंतिम सत्य न मानें; संबंधित आधिकारिक स्रोत से जांचें। AI का जवाब मसौदा हो सकता है, प्रमाण नहीं।

## चुना हुआ तरीका संभालकर रखें

जो प्रॉम्प्ट और नमूना जवाब आपके काम आया, उसे तारीख के साथ संभालकर रखें। कुछ समय बाद वही काम फिर देकर देखें कि गुणवत्ता वैसी ही है या बदल गई। टूल बदलते रहते हैं, इसलिए आज का फैसला हमेशा के लिए नहीं होता। अंत में वही टूल चुनें जो आपके काम में सबसे कम सुधार मांगे, तथ्य न गढ़े और आपकी भाषा में सहज लिखे। यही तुलना किसी भी तैयार रैंकिंग से अधिक भरोसेमंद है, क्योंकि यह आपके अपने काम पर आधारित है।
## सात दिन की वास्तविक परीक्षा कैसे रखें

एक दिन की चमकदार प्रतिक्रिया से निर्णय न लें। चुने हुए दो या तीन सहायकों को पूरे सप्ताह अपने सामान्य कामों में बारी-बारी से उपयोग करें और हर बार काम, लगा समय, सुधार की मात्रा तथा गलती का प्रकार लिखें। हिंदी संदेश, अध्ययन-नोट, दस्तावेज़ सारांश और कोड जैसी अलग श्रेणियों का परिणाम अलग रखें, क्योंकि एक क्षेत्र की सफलता दूसरे क्षेत्र की विश्वसनीयता सिद्ध नहीं करती। निजी दस्तावेज़, पासवर्ड, OTP, बैंक विवरण या ग्राहक की पहचान परीक्षा में कभी न डालें; सार्वजनिक या काल्पनिक उदाहरण पर्याप्त हैं।

मूल्य की तुलना करते समय केवल मासिक शुल्क न देखें। मुफ़्त सीमा, हिंदी की गुणवत्ता, फ़ाइल पढ़ने की सुविधा, उत्तर की गति, निर्यात विकल्प और सहायता की उपलब्धता भी नोट करें। यदि कोई टूल स्रोत का दावा करे तो लिंक खोलकर देखें कि वह वास्तव में उसी कथन का समर्थन करता है या नहीं। कृत्रिम बुद्धिमत्ता के जोखिम और विश्वसनीयता पर NIST का AI Risk Management Framework https://www.nist.gov/itl/ai-risk-management-framework तथा भारत सरकार के MeitY पृष्ठ https://www.meity.gov.in/ उपयोगी पृष्ठभूमि देते हैं। अंत में वही सहायक चुनें जिसकी गलतियाँ आप आसानी से पकड़ सकें और जिसका सुधार-समय सबसे कम हो; सबसे लंबा या सबसे आत्मविश्वासी उत्तर हमेशा सबसे सही नहीं होता।
`,
    "10-chatgpt-alternatives-built-or-priced-for-india-2026-edition",
  ),
  T(
    "वेतनभोगी कर्मचारी ITR-1 ऑनलाइन कैसे भरें: Form 16 से सत्यापन तक",
    "आयकर पोर्टल पर ITR-1 भरने की चरण-दर-चरण जानकारी — पात्रता जांच, Form 16, AIS और 26AS का मिलान, जमा करने के बाद सत्यापन और आम गलतियां।",
    "Finance",
    "2026-06-24",
    `वेतन पाने वाले बहुत से लोग अपना आयकर रिटर्न खुद भर सकते हैं, लेकिन ITR-1 हर वेतनभोगी के लिए सही नहीं होता। सही फॉर्म चुनना, अपने रिकॉर्ड का मिलान करना और जमा करने के बाद सत्यापन पूरा करना — यही तीन बातें सबसे महत्वपूर्ण हैं। यह गाइड आयकर विभाग के आधिकारिक पोर्टल incometax.gov.in पर उपलब्ध जानकारी के आधार पर सामान्य प्रक्रिया समझाती है; यह व्यक्तिगत कर सलाह नहीं है। आपकी आय की स्थिति अलग है तो योग्य कर विशेषज्ञ से सलाह लें।

## पहले निर्धारण वर्ष और पात्रता जांचें

फॉर्म चुनने से पहले यह देखें कि आप किस निर्धारण वर्ष का रिटर्न भर रहे हैं, क्योंकि नियम वर्ष के अनुसार बदलते हैं। आयकर विभाग के AY 2026–27 के ITR-1 FAQ के अनुसार कुछ बदलाव लागू हैं, जिनमें दो मकान संपत्तियों तक की आय शामिल है, और कुछ स्थितियां बाहर रखी गई हैं — जैसे व्यवसाय से आय, कुछ प्रकार के पूंजीगत लाभ, विदेशी संपत्ति और कुल आय ₹50 लाख से अधिक होना। पुरानी पुस्तिका या पुराना वीडियो किसी और वर्ष का नियम बता सकता है, इसलिए हमेशा उसी वर्ष का आधिकारिक FAQ पढ़ें जिस वर्ष का रिटर्न भर रहे हैं। यदि आपकी स्थिति अपवादों में आती है, तो गलत फॉर्म जबरदस्ती न भरें।

## जरूरी दस्तावेज़ इकट्ठा करें

शुरू करने से पहले Form 16, बैंक ब्याज का विवरण, AIS और Form 26AS एक जगह रख लें। Form 16 में नियोक्ता द्वारा दी गई वेतन और कटौती की जानकारी होती है। AIS में आपके नाम से जुड़े विभिन्न लेन-देन और आय की जानकारी दिखती है, और Form 26AS में कर कटौती का रिकॉर्ड मिलता है। इन सबको साथ रखने से आप हर रकम का स्रोत बता सकते हैं और कोई आय छूटने की संभावना घटती है।

## पहले से भरी जानकारी को आंख बंद करके न मानें

पोर्टल पर बहुत-सी जानकारी पहले से भरी मिल सकती है, लेकिन पहले से भरी रकम इस बात का प्रमाण नहीं है कि आपकी सारी आय शामिल हो गई है। वेतन, कटा हुआ कर और ब्याज अपने रिकॉर्ड से मिलाएं। यदि AIS में कोई रकम आपके रिकॉर्ड से अलग दिखे, तो उसे अनदेखा न करें; कारण समझें और जरूरत हो तो पोर्टल की प्रतिक्रिया प्रक्रिया का उपयोग करें। गलती सुधारने का सही समय जमा करने से पहले है, बाद में नहीं।

## एक छोटा मिलान उदाहरण

मान लीजिए किसी कर्मचारी के बैंक विवरण में बचत खाते का ब्याज ₹4,000 दिखता है, लेकिन रिटर्न के मसौदे में वह रकम नहीं है। सही कदम यह है कि आय की संबंधित अनुसूची और चुनी हुई कर व्यवस्था के नियम जांचकर वह ब्याज सही जगह दर्ज किया जाए। ब्याज को छिपाना या यह मान लेना कि कटौती अपने आप मिल जाएगी, दोनों गलत हैं। यह केवल रिकॉर्ड मिलान का उदाहरण है; आपकी स्थिति में कौन-सी कटौती लागू होगी, यह आपके तथ्यों और उस वर्ष के नियमों पर निर्भर करता है।

## जमा करने से पहले अंतिम जांच

सही निर्धारण वर्ष और लागू कर व्यवस्था चुनी है या नहीं, यह दोबारा देखें। कर की गणना ध्यान से पढ़ें — कुल आय, कटौतियां और देय या वापसी योग्य कर। वापसी के लिए बैंक खाता पहले से सत्यापित करना आवश्यक हो सकता है, इसलिए खाता विवरण सही रखें। नाम, PAN और पता जैसे विवरण अपने दस्तावेज़ों से मिलाएं। हर पृष्ठ पर आगे बढ़ने से पहले रकम पढ़ना धीमा लग सकता है, लेकिन यही आदत बाद की नोटिस और सुधार की परेशानी से बचाती है।

## जमा करना ही अंतिम कदम नहीं है: सत्यापन करें

रिटर्न जमा करने के बाद सत्यापन पूरा करना जरूरी है। आयकर विभाग के ITR-V FAQ के अनुसार सत्यापन की समय-सीमा 30 दिन बताई गई है; देर से सत्यापन होने पर दाखिल करने की तारीख बदल सकती है और उसके परिणाम हो सकते हैं। इसलिए पावती संभालकर रखें, समय के भीतर सत्यापन करें और अंत में पोर्टल पर स्थिति जांचकर सुनिश्चित करें कि रिटर्न सत्यापित दिख रहा है। केवल जमा करने की स्क्रीन देखकर काम पूरा न समझें।

## आम गलतियां और सावधानी

सबसे आम गलतियां हैं: गलत निर्धारण वर्ष चुनना, ब्याज जैसी छोटी आय छोड़ देना, AIS से मिलान न करना, गलत बैंक विवरण देना और सत्यापन भूल जाना। किसी अनजान व्यक्ति को अपना पासवर्ड या OTP देकर रिटर्न न भरवाएं, और वापसी जल्दी दिलाने के वादे पर भरोसा न करें। यदि आपकी आय में व्यवसाय, पूंजीगत लाभ या विदेशी संपत्ति जैसी बातें हैं, या कोई रकम समझ नहीं आ रही, तो योग्य कर विशेषज्ञ की मदद लेना ही समझदारी है। सही फॉर्म, सही मिलान और समय पर सत्यापन — इन तीनों के साथ अधिकतर वेतनभोगी अपना रिटर्न शांति से और सही ढंग से भर सकते हैं।
## जमा करने से पहले अंतिम मिलान

रिटर्न जमा करने से पहले Form 16, Annual Information Statement, Taxpayer Information Summary और Form 26AS में दर्ज वेतन, ब्याज, कटौती तथा TDS का आपस में मिलान करें। यदि किसी राशि में अंतर दिखे तो केवल अधिक अनुकूल आँकड़ा चुनकर आगे न बढ़ें; पहले नियोक्ता या बैंक से सुधार की स्थिति समझें और अपने पास supporting दस्तावेज़ रखें। पुरानी और नई कर-व्यवस्था की तुलना करते समय केवल देय कर न देखें, यह भी देखें कि आप जिन कटौतियों का दावा कर रहे हैं उनके प्रमाण उपलब्ध हैं या नहीं।

बैंक खाता pre-validate है या नहीं, IFSC सही है या नहीं और नाम PAN से मेल खाता है या नहीं, यह refund से पहले जाँच लें। जमा करने के बाद acknowledgement सुरक्षित रखें और निर्धारित समय-सीमा के भीतर सत्यापन पूरा करें, अन्यथा रिटर्न की प्रक्रिया अधूरी रह सकती है। आयकर विभाग की ITR-1 सहायता https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ITR1-FAQ तथा सत्यापन मार्गदर्शन https://www.incometax.gov.in/iec/foportal/itr-v-faqs पर वर्ष-विशेष नियम अवश्य देखें। पूँजीगत लाभ, विदेशी आय, व्यवसायिक आय या जटिल कटौती हो तो ITR-1 जबरदस्ती न चुनें; सही प्रपत्र और आवश्यकता पड़ने पर योग्य कर सलाहकार की मदद लें।
`,
    "how-to-file-itr-1-online-without-a-ca-salaried-employees",
  ),
  // DUPLICATE of long guide "digital-india-12-sarkari-apps-aur-portals-jo-aapka-samay-bachaate-hain" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "Digital India और आम नागरिक: ऑनलाइन सेवा का सही उपयोग कैसे जांचें",
    "DigiLocker जैसे दस्तावेज़ साधनों और ऑनलाइन सरकारी सेवाओं को सही ढंग से जांचने और उपयोग करने का व्यावहारिक तरीका।",
    "Digital India",
    "2026-06-20",
    `## Look at the service, not a national success claim

Digital India covers digital infrastructure, services and citizen participation. For an individual, the useful question is whether a specific service can be completed accurately and safely. This article does not claim measured reductions in leakage or universal access to broadband.

## A practical document workflow

DigiLocker provides access to documents from participating issuers. Search for the actual issuing board or department, enter the identifiers it requests and compare the returned document with your records. A document you upload yourself is not the same as one fetched from an issuer. Confirm which version the receiving institution accepts.

## Illustrative student example

A student preparing an admission application fetches a mark sheet from their board in DigiLocker, checks name and roll number, and asks the college whether that issued document is accepted. If the board is absent or the record cannot be found, the student contacts the board instead of editing a scan to make it look issued.

## Plan for incomplete online services

An online application may still require verification, an appointment or an original document. Save receipts, reference numbers and official contact details. Use assisted access when needed, but ask for the service charge in advance and do not surrender control of an OTP. Evaluate the actual outcome: was the correct document received, did the institution accept it, and was the payment recorded? An attractive portal alone does not answer those questions.`,
    "digital-india-at-10-what-actually-changed-for-the-ordinary-citizen",
  ),
  T(
    "शुरुआती लोगों के लिए पहला React ऐप: कंपोनेंट, प्रॉप्स और स्टेट आसान भाषा में",
    "बिना किसी महंगे कोर्स के React की शुरुआत — कंपोनेंट, प्रॉप्स और स्टेट को छोटे अभ्यासों से समझें और पहला छोटा ऐप खुद बनाकर जांचें।",
    "Education",
    "2026-06-16",
    `React सीखने की शुरुआत में सबसे बड़ी गलती यह होती है कि विद्यार्थी तैयार टेम्पलेट उठा लेता है, जिसमें इतनी चीज़ें पहले से जुड़ी होती हैं कि कुछ समझ नहीं आता। सही शुरुआत छोटी होती है: एक पृष्ठ, एक बटन, एक बदलती हुई संख्या। React की अपनी सीखने की गाइड भी कंपोनेंट, प्रॉप्स और स्टेट से ही शुरू होती है। इस लेख में वही क्रम आसान भाषा में है, ताकि आप पहला ऐप केवल बनाएं नहीं, उसे समझकर बता भी सकें।

## पहले औज़ार नहीं, इंटरफ़ेस समझें

शुरू करने से पहले यह तय करें कि स्क्रीन पर क्या दिखेगा और उपयोगकर्ता क्या करेगा। अपने चुने हुए विकास औज़ार के वर्तमान स्थापना निर्देश उसी के आधिकारिक पृष्ठ से पढ़ें, क्योंकि आदेश और समर्थित संस्करण समय के साथ बदलते हैं। पुराने वीडियो का आदेश आज काम न करे तो घबराएं नहीं; गलती का संदेश पढ़ें और वर्तमान निर्देश से मिलाएं। अतिरिक्त लाइब्रेरी बाद में आती हैं, पहले मूल बातें।

## काउंटर बनाएं: स्टेट की पहली पहचान

पहला अभ्यास एक काउंटर है। पहले केवल शीर्षक और बटन दिखाएं। फिर गिनती के लिए स्टेट जोड़ें और बटन दबने पर स्टेट बदलें। स्क्रीन पर दिखने वाली संख्या स्टेट से आनी चाहिए, हाथ से बदले गए तत्व से नहीं। यही React की मूल सोच है: डेटा बदलता है, स्क्रीन अपने आप उसी के अनुसार बदलती है। जब यह बात साफ हो जाए, तो काउंटर को अलग छोटे कंपोनेंट में रखें और उसका शीर्षक प्रॉप के रूप में भेजें। प्रॉप का अर्थ है बाहर से दी गई जानकारी, जिसे कंपोनेंट केवल पढ़ता है।

## दूसरा अभ्यास: छोटी खरीद सूची

अब तीन निश्चित उत्पादों की सूची बनाएं। हर उत्पाद को स्थिर पहचान के साथ दिखाएं, ताकि React हर पंक्ति को अलग पहचान सके। फिर एक खोज खाना जोड़ें, जिसमें लिखने पर सूची छंट जाए। React की Thinking in React पद्धति के अनुसार सूची दिखाने वाला भाग और खोज का भाग अलग रखें, और तय करें कि कौन-सी जानकारी स्टेट है और कौन-सी उसी से गिनी जा सकती है। छंटी हुई सूची अलग से संभालने की जरूरत नहीं; वह खोज शब्द और मूल सूची से हर बार बन सकती है। यह अंतर समझना आगे चलकर बहुत-सी गलतियों से बचाता है।

## अपनी समझ की जांच करें

पृष्ठ फिर से लोड करके देखें: यदि जानकारी केवल मेमोरी में है तो सूची अपने आप शुरुआती स्थिति में लौट आएगी, जब तक आप उसे जानबूझकर कहीं संभालकर न रखें। खाली खोज, कोई परिणाम न मिलना और बार-बार बटन दबाना — ये तीनों स्थितियां परखें। कुछ टूटे तो ब्राउज़र कंसोल में गलती का संदेश पढ़ें और एक बार में एक ही गलती ठीक करें। संदेश को पूरा पढ़ने की आदत ही शुरुआती और अनुभवी विकासकर्ता में अंतर करती है।

## सुरक्षा और सीमा का ध्यान रखें

निजी कुंजियां या पासवर्ड ग्राहक-पक्ष के कोड में कभी न लिखें, क्योंकि ब्राउज़र में जाने वाला कोड कोई भी देख सकता है। यह भी याद रखें कि पहला छोटा ऐप सीखने का अभ्यास है, तैयार व्यावसायिक उत्पाद नहीं। उसे सार्वजनिक करने से पहले सुरक्षा, पहुंच-योग्यता और डेटा संभालने की अलग जांच जरूरी होती है। अपनी सीमा जानना कमजोरी नहीं है; यह आपको गलत वादे करने से बचाता है।

## आगे क्या सीखें

काउंटर और सूची समझ आ जाए तो अगला कदम फॉर्म संभालना, फिर सर्वर से जानकारी लाना और फिर पृष्ठों के बीच आवागमन सीखना है। हर कदम पर एक छोटा अभ्यास बनाएं और उसे अपने शब्दों में समझाने की कोशिश करें। यदि आप बता सकते हैं कि स्टेट कहां है, प्रॉप कहां से आया और स्क्रीन क्यों बदली, तो आप सही दिशा में हैं। पहले सप्ताह का अच्छा परिणाम बड़ा ऐप नहीं, बल्कि छोटा इंटरफ़ेस है जिसे आप समझते हैं, परखते हैं और जिसकी गलती खुद ढूंढ सकते हैं। यही नींव आगे के हर बड़े काम को आसान बनाती है।

## अभ्यास के लिए छोटा प्रोजेक्ट कैसे चुनें

पहला प्रोजेक्ट बहुत बड़ा न बनाएं। उदाहरण के लिए, एक खर्च सूची बनाएं जिसमें नाम और राशि जोड़ सकें, कुल योग दिखे और गलत प्रविष्टि हटाई जा सके। इस एक प्रोजेक्ट में आपको कंपोनेंट बनाना, सूची दिखाना, बटन पर क्लिक संभालना और स्टेट बदलना, चारों बुनियादी बातें सीखने को मिलेंगी। React की आधिकारिक मार्गदर्शिका https://react.dev/learn/thinking-in-react में यही तरीका समझाया गया है: पहले स्क्रीन को छोटे हिस्सों में बांटें, फिर तय करें कि कौन सी जानकारी स्टेट में रहेगी।

हर हिस्से को अलग नाम दें, जैसे खर्च जोड़ने वाला फॉर्म, खर्च की सूची और कुल योग दिखाने वाला भाग। यदि कोई भाग बहुत लंबा हो जाए तो उसे फिर छोटे कंपोनेंट में बांट दें। कोड लिखते समय एक बार में एक ही बदलाव करें और ब्राउज़र में परिणाम देख लें, ताकि गलती होने पर तुरंत पता चले कि वह किस बदलाव से आई।

## आम शुरुआती गलतियां

सबसे आम गलती स्टेट को सीधे बदलना है। सूची में नया खर्च जोड़ते समय पुरानी सूची को बदलने के बजाय नई सूची बनाकर स्टेट में रखें। दूसरी गलती सूची के हर आइटम को स्थिर पहचान न देना है, जिससे हटाने या बदलने पर गलत पंक्ति बदल सकती है। तीसरी गलती हर जानकारी को स्टेट में रखना है; जो मूल्य दूसरी जानकारी से निकल सकता है, जैसे कुल योग, उसे अलग से रखने की जरूरत नहीं होती।

त्रुटि संदेश को ध्यान से पढ़ें, वह अक्सर फ़ाइल का नाम और पंक्ति संख्या बताता है। समझ न आए तो आधिकारिक दस्तावेज़ https://react.dev/learn में उसी विषय को खोजें। रोज़ थोड़ा अभ्यास, छोटे प्रोजेक्ट पूरे करना और अपना कोड दोबारा पढ़ना, यही तरीका शुरुआती स्तर से आगे बढ़ने का सबसे भरोसेमंद रास्ता है।`,
    "your-first-react-app-in-2026-a-plain-english-guide-for-absolute-beginners",
  ),
  // DUPLICATE of long guide "online-fraud-se-kaise-bachein-upi-kyc-aur-digital-arrest-scams-ki-poori-guide" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "UPI सुरक्षित कैसे रखें: हर उपयोगकर्ता की 8 आदतें",
    "UPI PIN, कलेक्ट अनुरोध, QR कोड और फर्जी रिफंड से बचने की आठ रोज़मर्रा की आदतें, और धोखा हो जाए तो पहला कदम।",
    "Cyber Security",
    "2026-06-12",
    `## Eight habits for everyday UPI use

1. Enter a UPI PIN only for a payment you intend to authorise, not to receive money.
2. Read the recipient and amount on the confirmation screen.
3. Reject unexpected payment or collect requests.
4. Check your own bank or payment-app history; a stranger's screenshot is not proof of receipt.
5. Do not scan a stranger's QR code to obtain a refund.
6. Use bank contact details from its official website or app.
7. Do not install remote-control apps at a caller's request.
8. Report suspected fraud promptly to your bank and the national reporting service.

## Illustrative refund scam

A buyer says they will refund ₹500 after you scan a code and enter your PIN. NPCI's fraud guidance explains that scanning a QR and entering a PIN is for making payments, not receiving them. Stop and check whether your own app is asking you to send money. Do not approve it because the caller uses a bank logo.

## If money has already left

Contact the bank immediately, call 1930 for financial cyberfraud, and use cybercrime.gov.in. Keep the transaction reference, date, amount, recipient details and messages for the official complaint. Follow the acknowledgement's instructions. Reporting does not guarantee a refund; do not wait for an unofficial recovery agent.

## Make the habit easy

Teach family members to pause at the confirmation screen and verify the payment independently. Review app permissions and keep the phone updated. UPI Lite is not a substitute for checking whom you are paying.`,
    "how-to-secure-your-upi-8-habits-every-user-should-have",
  ),
  T(
    "सरकारी नौकरी की असली सूचना कैसे खोजें: स्पैम और फर्जी अलर्ट से बचने का तरीका",
    "आयोग और भर्ती संस्था की आधिकारिक सूचना से असली रिक्ति पहचानें — पात्रता, अंतिम तिथि और शुद्धिपत्र जांचने की विधि, फर्जी अलर्ट से बचाव के साथ।",
    "Jobs",
    "2026-06-08",
    `सरकारी नौकरी की तैयारी करने वाले के फोन पर रोज़ दर्जनों संदेश आते हैं — किसी में अंतिम तिथि आज बताई जाती है, किसी में बिना परीक्षा नौकरी का वादा होता है। इन संदेशों पर भरोसा करके आवेदन करना समय और पैसा दोनों बर्बाद कर सकता है। असली सूचना हमेशा भर्ती करने वाली संस्था या आयोग की आधिकारिक वेबसाइट पर होती है। यह गाइड बताती है कि सूचना खोजने, जांचने और आवेदन का रिकॉर्ड रखने का सही तरीका क्या है। यह वर्तमान रिक्तियों की सूची नहीं है; यह हर सूचना को परखने की विधि है।

## शुरुआत भर्ती संस्था की सूचना से करें

किसी अग्रेषित तस्वीर या संदेश से नहीं, संबंधित आयोग या भर्ती संगठन की आधिकारिक वेबसाइट से शुरुआत करें। पूरी सूचना, उसके शुद्धिपत्र और आवेदन निर्देश एक साथ पढ़ें। खोज परिणाम और नौकरी जुटाने वाली वेबसाइटें सूचना तक पहुंचने में मदद कर सकती हैं, लेकिन पात्रता या अंतिम तिथि वे तय नहीं करतीं। यदि संदेश में दी गई तारीख और आधिकारिक सूचना की तारीख अलग है, तो आधिकारिक सूचना ही सही मानी जाएगी।

## अपना आवेदन रिकॉर्ड बनाएं

हर भर्ती के लिए एक साफ रिकॉर्ड रखें: भर्ती संख्या, पद का नाम, योग्यता की अंतिम तिथि, आयु गिनने की तारीख, शुल्क, आवेदन शुरू और बंद होने का समय, और आधिकारिक आवेदन पता। श्रेणी के अनुसार शर्तें और प्रमाणपत्रों की तारीखें भी नोट करें। शीर्षक में लिखा स्नातक आवेदन कर सकते हैं जैसी पंक्ति के पीछे विषय, अनुभव या नागरिकता की शर्त छिपी हो सकती है। रिकॉर्ड रखने से आप हर भर्ती की स्थिति बिना भ्रम के देख सकते हैं।

## एक जांच का उदाहरण

मान लीजिए संदेश में आया कि सहायक पद का आवेदन अगले सप्ताह बंद हो रहा है। शुल्क देने से पहले अभ्यर्थी भर्ती संस्था की वेबसाइट पर सूचना खोजता है और पता चलता है कि शुद्धिपत्र से तारीख बढ़ गई है, लेकिन एक दस्तावेज़ की शर्त बदल गई है। वह दोनों फाइलें संभालकर रखता है और केवल संस्था द्वारा दिए गए पते से आवेदन करता है। यह काल्पनिक उदाहरण है, लेकिन यही आदत असली स्थिति में आपको गलत दस्तावेज़ या गलत वेबसाइट से बचाती है।

## आम जाल से बचें

सार्वजनिक सूचना देखने के लिए पैसे न दें और बिना परीक्षा या बताई गई प्रक्रिया के चयन के वादे पर भरोसा न करें। किसी समूह प्रशासक को अपना OTP कभी न दें; OTP केवल आपके लिए है। आवेदन भरते समय यह जांचें कि आवेदन केवल संभाला गया है या अंतिम रूप से जमा भी हुआ है — दोनों में अंतर है। शुल्क की रसीद और अंतिम पावती संभालकर रखें, क्योंकि आगे की हर जांच में वही काम आएगी।

## दस्तावेज़ पहले से तैयार रखें

अंतिम दिन दस्तावेज़ खोजने में समय बर्बाद होता है। फोटो, हस्ताक्षर और प्रमाणपत्र पहले से सही आकार में तैयार रखें और हर दस्तावेज़ की जानकारी सूचना की शर्त से मिलाएं। नाम की वर्तनी, जन्म तिथि और श्रेणी जैसी जानकारी हर दस्तावेज़ में एक जैसी होनी चाहिए; अंतर हो तो आवेदन से पहले उसका समाधान समझें। दस्तावेज़ तैयार रखने वाला अभ्यर्थी अंतिम तिथि के दबाव में गलती कम करता है।

## टिकाऊ दिनचर्या बनाएं

कुछ चुने हुए आधिकारिक स्रोत सप्ताह में दो बार देखें और अपनी अंतिम तिथियों की सूची खुद संभालें। हर बड़े कदम से पहले सूचना फिर पढ़ें: शुल्क भरने से पहले, परीक्षा से पहले और दस्तावेज़ जांच से पहले। यह न मानें कि कोई तीसरा अलर्ट रद्द होने या बदलाव की खबर जरूर देगा। नौकरी की सूचना खोजना भी तैयारी का भाग है; जो अभ्यर्थी आधिकारिक स्रोत से जांचने की आदत बना लेता है, वह फर्जी संदेशों से भी बचता है और असली अवसर भी नहीं चूकता। धैर्य, रिकॉर्ड और आधिकारिक सूचना — यही तीन चीज़ें इस काम की नींव हैं।

## आवेदन से पहले अंतिम जांच सूची

फॉर्म भरने से पहले विज्ञापन संख्या, विभाग का पूरा नाम, पदों की संख्या, शैक्षणिक योग्यता, आयु सीमा की गणना तिथि और आवेदन की अंतिम तिथि को एक जगह लिख लें। कई बार सोशल मीडिया पर पुरानी भर्ती की तस्वीर नई तारीख के साथ घूमती रहती है, इसलिए केवल विभाग की आधिकारिक वेबसाइट पर खुला हुआ विज्ञापन ही अंतिम सत्य मानें। राष्ट्रीय सरकारी सेवा पोर्टल https://services.india.gov.in/ से विभाग की सही वेबसाइट तक पहुंचना आसान होता है।

शुल्क भुगतान करते समय वेबसाइट का पता ध्यान से देखें। सरकारी पोर्टल का पता सामान्यतः gov.in या nic.in पर समाप्त होता है। भुगतान के बाद रसीद, पंजीकरण संख्या और भरे हुए फॉर्म की प्रति अपने पास सुरक्षित रखें। यदि भुगतान कट जाए लेकिन स्थिति सफल न दिखे, तो तुरंत दोबारा भुगतान न करें; पहले लॉगिन करके भुगतान स्थिति देखें और बैंक विवरण से मिलान करें।

## परीक्षा और परिणाम के समय सावधानी

प्रवेश पत्र, परीक्षा तिथि और परिणाम की सूचना भी केवल आधिकारिक वेबसाइट से लें। कोई व्यक्ति फोन पर नौकरी पक्की कराने, प्रश्नपत्र दिलाने या सूची में नाम जुड़वाने के बदले पैसे मांगे तो वह धोखाधड़ी का स्पष्ट संकेत है। ऐसे संदेश का स्क्रीनशॉट रखें और राष्ट्रीय साइबर अपराध पोर्टल https://www.cybercrime.gov.in/ पर शिकायत दर्ज करें।

अपने दस्तावेज़ों की एक साफ़ प्रति पहले से तैयार रखें: पहचान पत्र, शैक्षणिक प्रमाणपत्र, जाति या निवास प्रमाणपत्र यदि मांगा गया हो, और हाल की फोटो। हर भर्ती में दस्तावेज़ों की सूची अलग हो सकती है, इसलिए पुरानी सूची पर निर्भर न रहें। समय से पहले आवेदन करने से अंतिम दिन की वेबसाइट धीमी होने या भुगतान अटकने जैसी परेशानी से बचा जा सकता है।`,
    "government-job-alerts-without-the-spam-how-to-actually-find-real-openings",
  ),
  // DUPLICATE of long guide "pdf-ko-ai-se-kaise-samjhein-contracts-reports-aur-sarkari-documents" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "PDF सारांश का सही वर्कफ़्लो: शोध में समय बचाएं, सटीकता नहीं",
    "AI सारांश से दस्तावेज़ में रास्ता खोजें, लेकिन हर उद्धरण मूल से जांचें — शोध और अध्ययन के लिए चार चरणों का सुरक्षित तरीका।",
    "Productivity",
    "2026-06-04",
    `## Summarise to navigate, not replace the paper

A PDF summary can help locate sections, but this article does not claim a measured 60–70% time saving or unchanged accuracy. Start with a public, readable document and keep the original open. Scanned pages, tables and footnotes can be extracted incorrectly.

## A four-stage workflow

Ask for a short overview with page or section references. Next, request the study question, method, sample and limitations separately. Verify every item you plan to quote against the original. Finally, write your own takeaway and record what the summary left uncertain.

## Illustrative research prompt

“Using only this supplied public paper, list the research question, sample size and three limitations. Include the page reference for each. If an item is missing, say not found. Do not invent a DOI.” If the response gives a sample of 120 but the methods section says 102, correct the note and inspect other numerical claims.

## Citation and privacy checks

Copy author names, title, year and DOI from the source or publisher record. An AI-generated reference can look genuine while pointing nowhere. Do not upload confidential legal, medical or customer documents without checking permission and the tool's data terms.

## When to stop using the summary

Read the full relevant passage when the decision depends on a caveat, equation or table. If the extracted text is incomplete, improve the scan or use another accessible copy. A shorter answer is useful only when it preserves the distinctions needed for your work.`,
    "pdf-summariser-workflows-how-researchers-save-hours-every-week",
  ),
  T(
    "PM-KISAN स्थिति कैसे जांचें और किस्त रुकने के कारण कैसे समझें",
    "आधिकारिक PM-KISAN पोर्टल पर स्थिति जांचने का तरीका, e-KYC, भूमि रिकॉर्ड और बैंक विवरण जैसी रुकावटों को अलग-अलग पहचानना और सही जगह सुधार कराना।",
    "Government Services",
    "2026-05-30",
    `किस्त खाते में न आए तो सबसे पहले यह जानना जरूरी है कि रुकावट कहां है। बिना कारण जाने बार-बार OTP डालना या नया आवेदन करना समस्या हल नहीं करता, बल्कि उलझन बढ़ा सकता है। PM-KISAN की स्थिति आधिकारिक पोर्टल pmkisan.gov.in पर Know Your Status सेवा से जांची जा सकती है। यह गाइड बताती है कि स्थिति कैसे पढ़ें, अलग-अलग कारणों को कैसे अलग करें और सुधार के लिए सही जगह कैसे पहुंचें। Bharat AI Sathi भुगतान जारी नहीं करता और लाभार्थी रिकॉर्ड नहीं बदल सकता; यह केवल जानकारी देने वाली गाइड है।

## Know Your Status से शुरुआत करें

आधिकारिक PM-KISAN पोर्टल की Know Your Status सेवा और पंजीकरण संख्या खोजने की सहायता का उपयोग करें। स्क्रीन पर वर्तमान में जो पहचान और सत्यापन के कदम दिख रहे हैं, उन्हीं का पालन करें; पुरानी गाइडों में बताए गए बैंक खाते या आधार से खोजने के तरीके आज की स्क्रीन से मेल नहीं खा सकते। अपना पंजीकरण संख्या निजी रखें और केवल अधिकृत सेवा के सामने ही उपयोग करें। किसी अनजान व्यक्ति को OTP या बैंक विवरण देकर स्थिति जांचने को न कहें।

## कारणों को अलग-अलग देखें

किस्त न आना अपने आप में कारण नहीं बताता। स्थिति में दिख रहे e-KYC, लाभार्थी सत्यापन, भूमि रिकॉर्ड और भुगतान से जुड़े संकेत ध्यान से पढ़ें। बैंक विवरण अपने रिकॉर्ड से मिलाएं। केवल पंजीकरण हो जाने से या पड़ोसी को पैसा मिलने से अपनी पात्रता का अनुमान न लगाएं; हर किसान का रिकॉर्ड अलग जांचा जाता है। कारण सही पहचानना ही आधा समाधान है, क्योंकि हर रुकावट का सुधार अलग जगह होता है।

## एक समस्या-समाधान उदाहरण

मान लीजिए किसी किसान की स्थिति में e-KYC पूरा दिखता है, लेकिन भूमि रिकॉर्ड की जांच लंबित है। ऐसी स्थिति में बार-बार OTP सत्यापन करने से भूमि रिकॉर्ड की समस्या हल होने की संभावना कम है। सही कदम है कि पंजीकरण संख्या और स्थिति का स्पष्ट विवरण लेकर संबंधित स्थानीय कृषि या राजस्व कार्यालय से संपर्क किया जाए और पावती संभालकर रखी जाए। यह काल्पनिक उदाहरण है, लेकिन सिद्धांत असली है: जिस रिकॉर्ड में रुकावट है, सुधार भी वहीं होगा।

## सही रिकॉर्ड में सुधार कराएं

नाम या बैंक विवरण में अंतर हो तो विभाग की अधिकृत प्रक्रिया से ही सुधार कराएं। यदि लेन-देन भुगतान हुआ दिख रहा है लेकिन बैंक में रकम नहीं दिख रही, तो संदर्भ संख्या लेकर बैंक और विभाग दोनों से जांच कराएं; नया दोहरा आवेदन बनाना समाधान नहीं है। हर संपर्क की शिकायत संख्या और तारीख नोट करके रखें, ताकि आगे पूछने पर आपको पूरी जानकारी देनी न पड़े और आपका मामला आसानी से आगे बढ़े।

## योजना की सीमा समझें

PM-KISAN के अंतर्गत पात्र किसान परिवारों को योजना की शर्तों के अनुसार ₹6,000 वार्षिक सहायता दी जाती है। पंजीकरण हो जाना पात्रता की गारंटी नहीं है और अगली किस्त की तारीख का वादा भी नहीं है। किस्त की घोषणा, अपवाद और शिकायत संपर्क के लिए वर्तमान आधिकारिक सूचनाएं ही देखें। सोशल मीडिया पर घूमती तारीखों पर भरोसा करके किसी को पैसे न दें; स्थिति जांचना और सुधार कराना आधिकारिक माध्यम से ही होता है।

## जांच की सूची

स्थिति जांचते समय यह क्रम अपनाएं: पहले आधिकारिक पोर्टल पर स्थिति देखें, फिर रुकावट का ठीक कारण नोट करें, फिर अपने दस्तावेज़ों से नाम और बैंक विवरण मिलाएं, और अंत में उसी कार्यालय या प्रक्रिया से संपर्क करें जहां वह रिकॉर्ड सुधरता है। हर कदम का प्रमाण संभालकर रखें। शांत मन से कारण पहचानने वाला किसान अनावश्यक चक्कर और फर्जी एजेंट दोनों से बचता है, और उसका मामला सही दिशा में आगे बढ़ता है।

एक और सावधानी यह है कि स्थिति जांचने के लिए किसी अपरिचित वेबसाइट पर अपना पंजीकरण संख्या, आधार विवरण या बैंक जानकारी न डालें। आधिकारिक पोर्टल का पता खुद लिखकर खोलें और किसी संदेश में आए लिंक पर आंख बंद करके न जाएं। यदि कोई व्यक्ति किस्त जल्दी दिलाने के बदले शुल्क मांगे, तो वह चेतावनी का संकेत है, क्योंकि सुधार और भुगतान का काम केवल विभाग की प्रक्रिया से होता है। अपने दस्तावेज़ों की प्रति किसी को भेजने से पहले यह जरूर पूछें कि वह व्यक्ति कौन है और उसे दस्तावेज़ क्यों चाहिए।

## स्थिति जांचते समय क्या नोट करें

पोर्टल पर स्थिति देखते समय केवल यह न देखें कि किस्त आई या नहीं, बल्कि यह भी नोट करें कि कौन-सी जांच पूरी हुई है और कहां रुकावट दिखाई दे रही है। भूमि अभिलेख, बैंक खाता, आधार से जुड़ी जानकारी और e-KYC से संबंधित स्थिति अलग-अलग हो सकती है। स्क्रीन पर दिखा संदेश शब्दशः लिख लें, ताकि सहायता मांगते समय आप सही समस्या बता सकें।

यदि जानकारी गलत दिखे, तो पहले यह तय करें कि सुधार किस स्तर पर होगा। कुछ सुधार पोर्टल से शुरू होते हैं, कुछ के लिए स्थानीय कृषि विभाग या संबंधित कार्यालय जाना पड़ सकता है। बिना कारण समझे बार-बार आवेदन करने से भ्रम बढ़ता है। अपने दस्तावेज़ों की प्रति और पुरानी रसीदें संभालकर रखें, लेकिन उन्हें अनजान व्यक्ति को न भेजें।

किस्त की तारीख और पात्रता के नियम आधिकारिक घोषणा से ही जानें। सोशल मीडिया पर घूमती तारीख को अंतिम सत्य न मानें। PM-KISAN पोर्टल का पता स्वयं लिखकर खोलें और किसी शुल्क के बदले किस्त दिलाने वाले वादे से सावधान रहें।`,
    "pm-kisan-status-check-and-rejection-reasons-explained",
  ),
  // DUPLICATE of long guide "ai-chatbot-se-behtar-jawab-kaise-nikalein-prompting-ka-poora-guide" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "प्रॉम्प्ट इंजीनियरिंग: बेहतर AI जवाब के 6 व्यावहारिक पैटर्न",
    "कार्य, सीमा, प्रारूप और स्रोत साफ बताकर AI से भरोसेमंद जवाब लेने के छह आज़माए जा सकने वाले पैटर्न।",
    "Artificial Intelligence",
    "2026-05-26",
    `## Six patterns to try, not a production benchmark

This guide offers practical prompt designs, not results from thousands of measured deployments. Different models and tasks respond differently. Judge the answer against the source and your requirements.

## State the task and constraints

Specify the audience, format and prohibited inventions. For example: “Rewrite this public notice in plain Hindi, under 100 words. Keep every amount and date unchanged.” A role such as editor can set tone but does not confer legal expertise.

## Show the format and ground the facts

Provide a small example of the output structure. Paste the relevant non-private source and say to use only that source. Ask the model to distinguish facts from assumptions and to say when the supplied text does not contain an answer.

## Ask for missing inputs and checkable output

If a quotation lacks a quantity, ask the assistant to request it rather than guess. For structured output, define the fields and validate them before another program uses them. Request a short explanation or calculation you can check, not hidden reasoning or a guarantee of correctness.

## Illustrative combined prompt

“Using the supplied delivery policy, return three fields: delivery area, stated timeline and missing information. Do not add a refund promise. If the timeline is absent, write not stated.” Test with a policy that deliberately omits the timeline; an answer that invents two days fails the test.

## Iterate safely

Change one instruction at a time and retain the examples that expose mistakes. Remove private data before testing. A well-written prompt reduces ambiguity but cannot replace independent verification.`,
    "prompt-engineering-the-6-patterns-that-actually-work-in-production",
  ),
  // DUPLICATE of long guide "voter-id-card-kaise-banayein-form-6-se-naya-naam-form-8-se-correction-aur-e-epic-download" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "Voter ID ऑनलाइन: नाम सुधार, पता परिवर्तन और डुप्लिकेट EPIC",
    "Form 6 और Form 8 में अंतर, पता बदलने और सुधार की प्रक्रिया, और आवेदन की स्थिति व मतदाता सूची जांचने का तरीका।",
    "Government Services",
    "2026-05-22",
    `## Choose the correct voter form

The current Election Commission Form 8 covers shifting of residence, correction of entries, replacement EPIC without correction and marking as a person with disability. Form 6 is for new registration. Do not rely on an old guide that sends replacement-card applicants to Form 001.

## Prepare the requested proof

Open voters.eci.gov.in and select the service. Compare the proposed spelling, address and date information with your supporting document. The actual form specifies acceptable proof and the fields required for your selected reason. Do not submit another new-voter request merely to change an existing entry.

## Illustrative address change

An enrolled voter moves to a different address. They select shifting under Form 8, provide their existing EPIC details and the new ordinary-residence information, then attach the proof requested by the form. They save the acknowledgement instead of assuming the electoral roll changed immediately.

## Track the application and the roll

Use the portal's tracking service with the reference number. Cooperate with any verification and respond to requests through official channels. A downloaded card and an approved change are not substitutes for checking the current electoral roll before an election.

## Timing and assistance

This guide does not promise a 15–30-day correction or card-delivery window. Use the Election Commission's current contact and complaint options; the portal lists helpline 1950. If another site asks for payment or an OTP, confirm its role before proceeding. Bharat AI Sathi is not the Election Commission and cannot approve entries.`,
    "voter-id-online-name-correction-address-change-and-duplicate-epic",
  ),
  T(
    "छात्रों के लिए ₹60,000 तक का लैपटॉप कैसे चुनें: खरीद से पहले की पूरी जांच",
    "बजट के भीतर सही लैपटॉप चुनने की विधि — कोर्स की जरूरत, ठीक मॉडल की विशिष्टता, उन्नयन की संभावना, वारंटी और खरीद से पहले की जांच।",
    "Technology",
    "2026-05-18",
    `₹60,000 का बजट खर्च की सीमा है, किसी मॉडल की गारंटीशुदा बाजार कीमत नहीं। कीमतें बदलती रहती हैं, इसलिए इस गाइड में कोई तैयार रैंकिंग या जीवंत कीमत नहीं है। इसमें वह तरीका है जिससे छात्र अपने कोर्स की जरूरत के अनुसार सही लैपटॉप चुन सके और खरीद के बाद पछताए नहीं। सही लैपटॉप वही है जो आपके रोज़ के काम को बिना अटके चलाए, न कि वह जिसके विज्ञापन में सबसे बड़ी संख्या लिखी हो।

## पहले कोर्स की जरूरत तय करें

अपने कॉलेज या कोर्स में उपयोग होने वाला सॉफ़्टवेयर पहले सुनिश्चित करें। स्प्रेडशीट और दस्तावेज़ पर आधारित कोर्स, वीडियो संपादन का कोर्स और इंजीनियरिंग का कोर्स — तीनों की प्रोसेसर, ग्राफ़िक्स और मेमोरी की जरूरत बहुत अलग हो सकती है। शिक्षक या संस्थान की बताई न्यूनतम आवश्यकता लिख लें। यदि काम केवल पढ़ाई, ऑनलाइन कक्षा और दस्तावेज़ का है, तो भारी विशिष्टता पर पैसा खर्च करने के बजाय अच्छी स्क्रीन, आरामदायक कीबोर्ड और भरोसेमंद वारंटी अधिक काम आएगी।

## ठीक मॉडल की तुलना करें

केवल श्रृंखला का नाम न देखें, ठीक मॉडल संख्या की विशिष्टता पढ़ें। प्रोसेसर का मॉडल, लगी हुई और अधिकतम मेमोरी, भंडारण बढ़ाने की संभावना, स्क्रीन का रिज़ॉल्यूशन, पोर्ट, बैटरी वारंटी और सेवा उपलब्धता नोट करें। मिलते-जुलते नामों के पीछे अलग स्क्रीन या न बढ़ने वाली मेमोरी छिपी हो सकती है। निर्माता की आधिकारिक विशिष्टता और वारंटी शर्त उसी मॉडल संख्या के लिए पढ़ें, दुकानदार के कहने भर पर भरोसा न करें।

## एक तुलना उदाहरण

मान लीजिए लैपटॉप A में 16 GB मेमोरी है लेकिन बढ़ाने का रास्ता नहीं है, और लैपटॉप B में 8 GB मेमोरी है लेकिन खाली स्थान से बढ़ाना संभव है। आगे भारी सॉफ़्टवेयर चलाने की सोच रखने वाले छात्र को B की उन्नयन लागत और वारंटी पर उसका असर गिनकर फैसला करना चाहिए। केवल स्टिकर पर लिखी मेमोरी संख्या से कोई विजेता नहीं बनता। यह काल्पनिक उदाहरण है; असली फैसला आपके काम, कुल लागत और सेवा सुविधा को साथ रखकर होगा।

## जो उपयोग करेंगे, वह परखें

कीबोर्ड और ट्रैकपैड चलाकर देखें, स्क्रीन की पठनीयता जांचें और यह सुनिश्चित करें कि चार्जर और जरूरी एडाप्टर साथ मिल रहे हैं या नहीं। डिज़ाइन के काम के लिए स्क्रीन के दस्तावेज़ी रंग-आवरण की तुलना करें। रोज़ साथ ले जाना है तो चार्जर समेत कुल वजन देखें, केवल लैपटॉप का वजन नहीं। बैटरी के दावे आपके असली उपयोग का माप नहीं हैं; भारी काम में बैटरी जल्दी घटती है, यह मानकर चलें।

## भुगतान से पहले की जांच

विक्रेता की पहचान, वापसी नीति, बिल, क्रम संख्या पर वारंटी और स्थानीय मरम्मत की प्रक्रिया जांचें। यह न मानें कि हर अधिकृत मॉडल में अगले कार्यदिवस सेवा मिलती है। प्रस्ताव का चित्र और मदवार बिल संभालकर रखें। ऑनलाइन खरीद रहे हैं तो डिब्बा खोलने और क्रम संख्या मिलाने का प्रमाण रखना समझदारी है। सस्ता प्रस्ताव यदि वारंटी या वापसी में कमजोर है, तो वह अंत में महंगा पड़ सकता है।

## बजट को समझदारी से बांटें

पूरी रकम केवल लैपटॉप पर खर्च करने के बजाय जरूरी सहायक वस्तुओं के लिए भी जगह रखें, जैसे बैग या माउस, यदि सच में जरूरत हो। लेकिन सहायक वस्तुओं के चक्कर में मूल जरूरत — पर्याप्त मेमोरी, भंडारण और वारंटी — से समझौता न करें। अंत में वही मॉडल चुनें जो आपके कोर्स का काम आज भी चलाए और दो-तीन साल बाद भी उपयोग योग्य रहे। जरूरत, ठीक मॉडल, उन्नयन और वारंटी — इन चारों की जांच ही ₹60,000 के बजट का सबसे अच्छा उपयोग है।

खरीद के बाद के पहले सप्ताह में लैपटॉप को अपने असली काम पर चलाकर देखें: ऑनलाइन कक्षा, दस्तावेज़, ब्राउज़र के कई टैब और कोर्स का सॉफ़्टवेयर एक साथ खोलें। स्क्रीन, कीबोर्ड, चार्जिंग और आवाज़ की जांच करें और कोई कमी दिखे तो वापसी या सेवा की शर्तों के भीतर तुरंत विक्रेता से संपर्क करें। बिल, वारंटी कार्ड और क्रम संख्या की प्रति अलग जगह संभालकर रखें। यह छोटी-सी जांच बाद में बड़ी परेशानी से बचाती है और यह भी सुनिश्चित करती है कि आपने जो खरीदा है वही आपको मिला है।

## खरीद के बाद पहले सप्ताह की जांच

लैपटॉप घर लाने के बाद पहले सप्ताह में उसे अपने असली काम पर परखें। ऑनलाइन कक्षा, दस्तावेज़, ब्राउज़र के कई टैब और आवश्यक सॉफ़्टवेयर एक साथ चलाकर देखें कि गति, गर्मी और बैटरी का व्यवहार कैसा है। चार्जर लगाने और हटाने पर कोई चेतावनी तो नहीं आती, वाई-फ़ाई बार-बार तो नहीं टूटता और कैमरा तथा माइक्रोफ़ोन कक्षा के लिए पर्याप्त हैं या नहीं, यह सब शुरुआती दिनों में ही जांच लें।

वारंटी की शर्तें बिल के साथ संभालकर रखें और यह समझें कि बैटरी, चार्जर और स्क्रीन पर वारंटी अलग-अलग हो सकती है। यदि दुकानदार ने अतिरिक्त सेवा का वादा किया था, तो उसका लिखित विवरण मांगें। केवल मुंहज़बानी वादे पर निर्भर रहना बाद में विवाद पैदा करता है।

अंत में, सबसे महंगा मॉडल हमेशा सबसे सही नहीं होता। छात्र के लिए विश्वसनीय सेवा, पर्याप्त मेमोरी, तेज़ भंडारण और आरामदायक कीबोर्ड अक्सर दिखावटी विशेषताओं से अधिक मूल्यवान होते हैं। अपनी आवश्यकता की सूची से मिलान करके लिया गया निर्णय बजट और पढ़ाई दोनों की रक्षा करता है।`,
    "the-2026-laptop-buying-guide-for-indian-students-under-60-000",
  ),
  T(
    "डीपफेक और चुनाव: मतदाता किसी वायरल वीडियो की जांच कैसे करें",
    "चुनाव के समय वायरल वीडियो, आवाज़ और तस्वीर की जांच का शांत तरीका — मूल स्रोत खोजना, आधिकारिक सूचना से मिलान और सही जगह रिपोर्ट करना।",
    "Cyber Security",
    "2026-05-14",
    `चुनाव के समय फोन पर आने वाला हर राजनीतिक वीडियो सच नहीं होता। कोई वीडियो असली हो सकता है, कोई कटा हुआ, किसी में आवाज़ बदली हुई, कोई संदर्भ से बाहर लिया गया और कोई AI से बनाया गया। जल्दबाजी में आगे भेजना गलत जानकारी फैलाता है और कभी-कभी आपको भी परेशानी में डाल सकता है। यह गाइड किसी दल का समर्थन नहीं करती और डीपफेक अपने आप पकड़ने का दावा भी नहीं करती। इसमें वह शांत तरीका है जिससे मतदाता किसी वायरल दावे की जांच खुद कर सकता है।

## दिखावट को संकेत मानें, प्रमाण नहीं

अजीब हाथ, होंठों की असंगत हरकत या आवाज़ में रुकावट जांच का कारण हो सकती है, लेकिन इनका न होना वीडियो के असली होने का प्रमाण नहीं है। साधारण संपादन और संपीड़न से भी तस्वीर में विकृति आ सकती है। इसलिए केवल देखकर फैसला न करें। असली जांच यह है कि वीडियो कहां से आया, कब का है और उसमें किया गया दावा आधिकारिक जानकारी से मेल खाता है या नहीं।

## दावे का मूल खोजें

सबसे पहले उपलब्ध सबसे पुराना अपलोड खोजने की कोशिश करें और पूरी रिकॉर्डिंग देखें। वीडियो में बोला गया कोई विशिष्ट वाक्य खोजें और वक्ता के आधिकारिक खाते या कार्यक्रम आयोजक की जारी जानकारी से मिलाएं। बताए गए दिन और स्थान की तुलना मूल रिकॉर्डिंग से करें। किसी क्लिप पर लगा समाचार चैनल का चिह्न उसके स्रोत का प्रमाण नहीं होता; चिह्न आसानी से जोड़ा जा सकता है। छोटा कटा हुआ हिस्सा अक्सर पूरी बात का अर्थ बदल देता है।

## एक चुनावी क्लिप का उदाहरण

मान लीजिए बारह सेकंड का संदेश दावा करता है कि किसी उम्मीदवार ने मतदान का नया नियम घोषित किया है। आगे भेजने से पहले मतदाता कार्यक्रम की लंबी रिकॉर्डिंग खोजता है और चुनाव आयोग की वास्तविक सूचना जांचता है, क्योंकि मतदान के नियम आधिकारिक सूचना से तय होते हैं, वायरल क्लिप से नहीं। यदि दावा मूल में नहीं है या सूचना से टकराता है, तो वह वायरल क्लिप नहीं, आधिकारिक सुधार साझा करता है। यह काल्पनिक उदाहरण है, लेकिन हर चुनावी दावे पर यही क्रम लागू होता है।

## औज़ारों का उपयोग सावधानी से करें

रिवर्स-इमेज खोज पुराने फ्रेम खोजने में मदद कर सकती है, लेकिन वह प्रामाणिकता का प्रमाणपत्र नहीं है। अपने आप डीपफेक पकड़ने वाले औज़ार अलग-अलग परिणाम दे सकते हैं, इसलिए उनके एक उत्तर पर अंतिम फैसला न लें। रिपोर्ट करते समय स्रोत का पता, तारीख और दावे का विवरण संभालकर रखें। किसी सार्वजनिक आरोप में निजी संपर्क विवरण न डालें, और जांच पूरी हुए बिना किसी व्यक्ति को दोषी न ठहराएं।

## सही जगह रिपोर्ट करें

मंच के रिपोर्ट विकल्प का उपयोग करें और चुनाव प्रक्रिया से जुड़ी गलत जानकारी के लिए संबंधित चुनाव प्राधिकरण के आधिकारिक माध्यम देखें, जैसे चुनाव आयोग की वेबसाइट voters.eci.gov.in पर दी गई जानकारी। यह न मानें कि हर राजनीतिक दावा PIB Fact Check के दायरे में आता है; उसका दायरा मुख्यतः सरकारी जानकारी से जुड़ा है। यदि जांच के बाद भी बात स्पष्ट न हो, तो उसे अनिश्चित कहें और आगे न भेजें। न भेजना भी एक जिम्मेदार फैसला है।

## परिवार और समूह में कैसे बात करें

गलत वीडियो भेजने वाले को अपमानित करने के बजाय आधिकारिक सूचना का लिंक भेजें और अंतर शांत ढंग से समझाएं। बहुत से लोग अनजाने में आगे भेज देते हैं। आप यह भी बता सकते हैं कि आपने जांच कैसे की, ताकि अगली बार वह व्यक्ति खुद जांच सके। चुनाव में मतदाता की सबसे बड़ी ताकत उसका विवेक है: रुकना, मूल खोजना, आधिकारिक सूचना से मिलाना और तभी साझा करना। यही आदत डीपफेक और अधूरी क्लिप दोनों से बचाती है।

अंत में एक सरल नियम याद रखें: जो संदेश आपको तुरंत गुस्सा, डर या उत्साह में आगे भेजने पर मजबूर करे, उसी की जांच सबसे पहले करें। भावना जगाना गलत जानकारी फैलाने का सबसे आसान तरीका है। दो मिनट रुककर मूल स्रोत खोजना कठिन नहीं है, और यही दो मिनट किसी झूठे दावे को सैकड़ों लोगों तक पहुंचने से रोक सकते हैं। मतदान का दिन हो या प्रचार का समय, सही जानकारी ही मतदाता का सबसे मजबूत अधिकार है।

## जांच का सरल क्रम

किसी वायरल वीडियो को देखकर तुरंत राय बनाने के बजाय पहले यह पूछें कि यह सबसे पहले कहां प्रकाशित हुआ था। मूल खाता, तारीख और पूरा संदर्भ खोजें। यदि वीडियो किसी पुराने भाषण का कटा हुआ हिस्सा है, तो आसपास की बातें अर्थ बदल सकती हैं। चुनाव आयोग या संबंधित उम्मीदवार के आधिकारिक खाते पर वही बयान खोजें। यदि वहां कोई पुष्टि न मिले, तो वीडियो को असत्यापित मानकर आगे न भेजें।

चेहरे की हरकत, आवाज़ का मेल और पृष्ठभूमि की असंगति संकेत हो सकते हैं, लेकिन केवल इन्हीं से अंतिम निर्णय न लें। अच्छी गुणवत्ता वाला नकली वीडियो आंख से पकड़ना कठिन हो सकता है, और खराब गुणवत्ता वाला असली वीडियो भी संदिग्ध लग सकता है। इसलिए तकनीकी संकेतों के साथ स्रोत की जांच अधिक महत्वपूर्ण है।

परिवार के समूह में सुधार करते समय भेजने वाले का अपमान न करें। शांत भाषा में बताएं कि आधिकारिक स्रोत पर यह जानकारी नहीं मिली या मूल वीडियो पुराना है, और सही जानकारी का लिंक साझा करें। इससे गलत सूचना रुकती है और संबंध भी बना रहता है।`,
    "deepfakes-and-elections-what-indian-voters-should-watch-for",
  ),
  T(
    "ATS फ़िल्टर में अटके बिना रिज़्यूमे कैसे लिखें: भारतीय नौकरी खोजने वालों के लिए व्यावहारिक गाइड",
    "साफ़ headings, सही क्रम और सच पर आधारित अनुभव के साथ ऐसा रिज़्यूमे बनाएँ जिसे सॉफ़्टवेयर भी पढ़ सके और भर्ती करने वाला व्यक्ति भी आसानी से समझ सके।",
    "Jobs",
    "2026-05-10",
    `नौकरी के लिए आवेदन करते समय बहुत से लोगों को यह चिंता रहती है कि उनका रिज़्यूमे किसी व्यक्ति तक पहुँचने से पहले ही सॉफ़्टवेयर में अटक जाएगा। ATS यानी Applicant Tracking System वह सॉफ़्टवेयर है जिसका उपयोग कई कंपनियाँ आवेदन जमा करने, छाँटने और खोजने के लिए करती हैं। सबसे पहले यह समझना ज़रूरी है कि हर कंपनी का ATS एक जैसा नहीं होता। कोई एक template ऐसा नहीं है जो हर जगह पास होने या इंटरव्यू मिलने की गारंटी दे। इसलिए लक्ष्य यह होना चाहिए कि रिज़्यूमे दो पाठकों के लिए सही हो: पहला, वह सॉफ़्टवेयर जो पाठ को निकालकर अलग-अलग खानों में रखता है; दूसरा, वह व्यक्ति जो अंत में आपका रिज़्यूमे पढ़कर निर्णय लेता है।

## साफ़ ढाँचा रखें

रिज़्यूमे में स्पष्ट headings रखें, जैसे कार्य अनुभव, शिक्षा, कौशल और परियोजनाएँ। पाठ ऐसा होना चाहिए जिसे चुना और कॉपी किया जा सके; केवल तस्वीर के रूप में रखा गया पाठ सॉफ़्टवेयर के लिए पढ़ना कठिन हो सकता है। पढ़ने का क्रम सीधा रखें, ताकि ऊपर से नीचे पढ़ते हुए जानकारी उसी क्रम में मिले जिस क्रम में आपने लिखी है। बहुत अधिक सजावटी तालिकाएँ, अजीब कॉलम या हर पंक्ति में अलग डिज़ाइन पाठ निकालने की प्रक्रिया को बिगाड़ सकते हैं। इसका अर्थ यह नहीं है कि रिज़्यूमे बदसूरत होना चाहिए; सरल और साफ़ डिज़ाइन भी पेशेवर दिख सकता है।

फ़ाइल के प्रारूप के बारे में भी अनुमान न लगाएँ। कुछ नियोक्ता PDF माँगते हैं, कुछ पोर्टल पर सीधे जानकारी भरवाते हैं, और कुछ किसी अन्य प्रारूप को प्राथमिकता देते हैं। जिस नौकरी के लिए आवेदन कर रहे हैं, उसके निर्देश में जो प्रारूप माँगा गया है, वही भेजें। यदि पोर्टल आपकी फ़ाइल से जानकारी निकालकर अपने खानों में भरता है, तो जमा करने से पहले हर खाना स्वयं जाँचें। नाम, फ़ोन नंबर, तारीखें और नौकरी के शीर्षक गलत खाने में चले गए हों तो उन्हें सुधारकर ही आगे बढ़ें।

## नौकरी के विवरण से सच को मिलाएँ

रिज़्यूमे तैयार करने से पहले नौकरी का विवरण ध्यान से पढ़ें। उसमें माँगे गए कौशलों में से वे चुनें जो आपके पास सच में हैं और जिनका प्रमाण आप इंटरव्यू में दे सकते हैं। यदि कंपनी उन्हीं शब्दों का उपयोग करती है जिनसे आपका काम सही ढंग से बयान होता है, तो वे शब्द स्वाभाविक रूप से अपने अनुभव के साथ लिखें। लेकिन केवल खोज में ऊपर आने के लिए शब्दों का एक बड़ा ढेर न चिपकाएँ, और ऐसे प्रमाणपत्र या अनुभव कभी न लिखें जो आपके पास नहीं हैं। झूठी जानकारी ATS को पार कर भी ले, तो इंटरव्यू या दस्तावेज़ जाँच में समस्या बनेगी।

तारीखें, नियोक्ता के नाम और पद के शीर्षक हर जगह एक ही ढंग से लिखें। यदि एक जगह नौकरी की अवधि कुछ और है और दूसरी जगह कुछ और, तो पढ़ने वाले को संदेह होगा। संपर्क जानकारी ऐसी जगह रखें जहाँ वह आसानी से मिले और तस्वीर के अंदर बंद न हो।

## कमज़ोर पंक्ति को मज़बूत कैसे बनाएँ

एक काल्पनिक उदाहरण से समझें। कमज़ोर पंक्ति है: "ग्राहक सेवा के लिए ज़िम्मेदार था।" इससे यह पता नहीं चलता कि आपने वास्तव में क्या किया। यदि सच हो, तो बेहतर पंक्ति होगी: "फ़ोन पर ग्राहकों के प्रश्नों का उत्तर दिया और प्रतिदिन की समस्याओं का रिकॉर्ड रखा।" यदि आपके पास अपने काम का कोई मापा हुआ परिणाम है, जैसे संभाले गए मामलों की संख्या या सुधरी हुई प्रक्रिया, और उसका रिकॉर्ड आपके पास है, तभी वह संख्या जोड़ें। बिना रिकॉर्ड के बड़ी संख्या लिखना जोखिम भरा है, क्योंकि इंटरव्यू में उस पर प्रश्न पूछा जा सकता है।

जो व्यक्ति पहली नौकरी खोज रहा है, उसके पास कार्य अनुभव कम हो सकता है। ऐसे में कॉलेज की वास्तविक परियोजना, उसमें उपयोग किए गए साधन और परियोजना में आपका अपना योगदान स्पष्ट लिखें। यह झूठा रोज़गार गढ़ने से कहीं बेहतर है। प्रशिक्षण, इंटर्नशिप या स्वयं किया गया अभ्यास भी तभी लिखें जब वह सच में किया गया हो और आप उसके बारे में बात कर सकें।

## भेजने से पहले अपना परीक्षण करें

रिज़्यूमे तैयार होने के बाद एक सरल परीक्षण करें। तैयार फ़ाइल से पाठ कॉपी करके किसी साधारण text editor में चिपकाएँ और देखें कि जानकारी का क्रम ठीक रहता है या नहीं। यदि headings गायब हो जाती हैं, तारीखें अलग जगह चली जाती हैं या संपर्क जानकारी नहीं मिलती, तो ढाँचा सरल करें। यह परीक्षण हर ATS की नकल नहीं है, लेकिन यह आपको स्पष्ट गड़बड़ियाँ पहले ही दिखा देता है।

इसके बाद रिज़्यूमे को एक व्यक्ति की आँख से पढ़ें। क्या पहले कुछ क्षणों में यह समझ आता है कि आप किस काम के लिए आवेदन कर रहे हैं और आपके पास कौन-सा संबंधित अनुभव है? क्या हर पंक्ति किसी ठोस काम की बात करती है, या केवल सामान्य विशेषण भरे हैं? वर्तनी और व्याकरण की जाँच भी करें, विशेषकर कंपनी के नाम, पद और तकनीकी शब्दों की।

## AI को सहायक रखें, लेखक नहीं

AI से प्रारूप सुधारने में मदद ली जा सकती है, लेकिन अपने करियर के तथ्य आपको स्वयं देने और जाँचने होंगे। AI को गैर-संवेदनशील जानकारी और लक्षित पद बताकर पंक्तियाँ सुधारने को कहें, फिर हर पंक्ति को अपने रिकॉर्ड से मिलाएँ। यदि AI कोई ऐसा कौशल, संख्या या उपलब्धि जोड़ दे जो आपकी नहीं है, तो उसे हटा दें। Bharat AI Sathi के Resume Builder में AI निर्माण के लिए sign-in आवश्यक है; उपयोग करते समय वहाँ दिखाई देने वाली सीमाएँ देख लें। रिज़्यूमे में आधार नंबर, बैंक विवरण या अन्य अनावश्यक निजी जानकारी न डालें।

अंत में, एक मुख्य रिज़्यूमे अपने पास रखें जिसमें आपका पूरा सच दर्ज हो, और हर आवेदन के लिए उसकी एक प्रति को उस नौकरी के अनुसार ढालें। ढालने का अर्थ तथ्य बदलना नहीं है; अर्थ है संबंधित अनुभव को आगे रखना और अप्रासंगिक विवरण को छोटा करना। यही तरीका सॉफ़्टवेयर और मनुष्य दोनों के लिए काम करता है, और यही आपके आवेदन को ईमानदार भी रखता है।`,
    "how-to-write-a-resume-that-survives-indian-ats-filters",
  ),
  // DUPLICATE of long guide "ayushman-card-kaise-banayein-pm-jay-eligibility-check-e-kyc-aur-card-download-ka-poora-tareeka" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "आयुष्मान भारत PM-JAY: पात्रता कैसे जांचें और सूचीबद्ध अस्पताल कैसे खोजें",
    "आयुष्मान भारत स्वास्थ्य कवर की स्पष्ट जानकारी — कौन पात्र है, पात्रता कैसे जांचें, आयुष्मान कार्ड कैसे प्राप्त करें और निकट के सूचीबद्ध अस्पताल कैसे खोजें।",
    "Government Services",
    "2026-05-06",
    `## Confirm eligibility through the official service

PM-JAY covers specified secondary and tertiary hospital care under scheme rules, not every health expense. The National Health Authority describes family cover and a separate expansion for people aged 70 or above regardless of economic status. The senior-citizen FAQ requires Aadhaar-based e-KYC for that enrolment route.

## Use the appropriate route

Check the official beneficiary service or authorised assistance point for your category and state. A website listing your name or accepting an application does not establish that a particular procedure is covered. Save the issued card and enrolment details after verification.

## Illustrative hospital check

A family finds a nearby hospital advertising Ayushman treatment. Before a planned admission, they verify current empanelment and ask the hospital's Ayushman helpdesk whether the relevant specialty and package are available and require authorisation. A hospital's logo or an old social-media post is insufficient.

## Understand the senior-citizen distinction

NHA's FAQ explains the 70-plus route and rules for adding eligible family members. People already covered by another public health scheme may need to make a scheme choice; read the current FAQ rather than assuming all benefits combine. This article does not promise individual eligibility or approval.

## If there is a problem

Keep admission, authorisation and payment records. Use official grievance channels; NHA lists 14555. Do not delay emergency care while checking a website. Ask medical professionals about treatment and the scheme helpdesk about coverage. Bharat AI Sathi cannot issue a card or authorise a hospital package.`,
    "ayushman-bharat-pmjay-how-to-check-eligibility-and-find-empanelled-hospitals",
  ),
  T(
    "Core Web Vitals क्यों खराब आते हैं और उन्हें सच में कैसे सुधारें",
    "LCP, CLS और INP को अलग-अलग समझकर असली उपयोगकर्ता अनुभव के आधार पर वेबसाइट की गति और स्थिरता सुधारने की व्यावहारिक विधि।",
    "Technology",
    "2026-05-02",
    `वेबसाइट धीमी लगने पर अक्सर पहला प्रश्न यही होता है कि रिपोर्ट में अंक क्यों कम आया। Core Web Vitals तीन मापों का समूह है जो यह बताने का प्रयास करता है कि पृष्ठ उपयोगकर्ता को कैसा अनुभव देता है: सबसे बड़ा मुख्य तत्व कितनी देर में दिखा, पृष्ठ की सामग्री कितनी हिली, और किसी क्रिया पर पृष्ठ ने कितनी देर में प्रतिक्रिया दी। इन तीनों को क्रमशः LCP, CLS और INP कहा जाता है। Google के प्रकाशित अच्छे स्तर के अनुसार, 75वें प्रतिशतक पर LCP अधिकतम 2.5 सेकंड, INP अधिकतम 200 मिलीसेकंड और CLS अधिकतम 0.1 होना चाहिए। ये संख्याएँ लक्ष्य समझने के लिए हैं; किसी एक परीक्षण का परिणाम यह सिद्ध नहीं करता कि सभी आगंतुकों को वही अनुभव मिल रहा है।

## प्रयोगशाला परीक्षण और असली अनुभव अलग हैं

Lighthouse जैसा परीक्षण एक नियंत्रित वातावरण में चलता है। वह समस्याएँ खोजने के लिए उपयोगी है, क्योंकि वह बताता है कि कौन-सा संसाधन भारी है या कौन-सा कार्य देर ले रहा है। लेकिन असली आगंतुकों के फ़ोन, नेटवर्क और स्थान अलग-अलग होते हैं। इसलिए field data, यानी वास्तविक उपयोग से आया माप, और lab data, यानी नियंत्रित परीक्षण का माप, दोनों को अलग-अलग समझना चाहिए। यदि lab परीक्षण अच्छा है लेकिन field माप खराब है, तो समस्या असली उपकरणों या नेटवर्क परिस्थितियों में हो सकती है। यदि field माप अच्छा है लेकिन एक lab परीक्षण खराब आया, तो पहले यह देखें कि परीक्षण की परिस्थितियाँ कितनी कठोर थीं।

एक ही बार के अंक पर घबराकर पूरी वेबसाइट बदल देना भी सही नहीं है। पहले यह पहचानें कि तीनों मापों में से कौन-सा खराब है, किस प्रकार के पृष्ठों पर खराब है, और क्या वह समस्या सभी पृष्ठों में है या केवल कुछ में।

## LCP: सबसे बड़ा तत्व पहचानें

LCP सुधारने की शुरुआत यह जानने से होती है कि पृष्ठ का सबसे बड़ा दृश्य तत्व कौन-सा है। वह कोई मुख्य तस्वीर हो सकती है, बड़ा शीर्षक हो सकता है, या कोई अन्य खंड। हर तस्वीर को पहले लोड करने का प्रयास न करें; इससे ब्राउज़र पर अनावश्यक बोझ पड़ता है और असली मुख्य तत्व और देर से आ सकता है।

यदि मुख्य तत्व तस्वीर है, तो उसका आकार प्रदर्शन के आकार के अनुरूप रखें, उपयुक्त प्रारूप का उपयोग करें और यह सुनिश्चित करें कि ब्राउज़र को वह तस्वीर जल्दी मिल जाए। पृष्ठ की पहली महत्वपूर्ण तस्वीर को lazy load करना आमतौर पर उल्टा पड़ता है, क्योंकि ब्राउज़र उसे देर से माँगता है। यदि मुख्य तत्व पाठ है, तो font के पहुँचने में देरी और rendering में रुकावट की जाँच करें। कई बार समस्या तस्वीर की नहीं, बल्कि उससे पहले चलने वाले भारी script की होती है जो पृष्ठ को आगे बढ़ने से रोकता है।

## CLS: सामग्री हिलना बंद करें

CLS यह मापता है कि पृष्ठ की सामग्री बिना उपयोगकर्ता की क्रिया के कितनी जगह बदलती है। एक काल्पनिक उदाहरण लें: आगंतुक लेख पढ़ना शुरू करता है, तभी ऊपर एक विज्ञापन या सूचना-पट्टी आकर पूरे अनुच्छेद को नीचे धकेल देती है। पढ़ने वाला अपनी जगह खो देता है। ऐसी स्थिति में उस स्थान के लिए पहले से उचित जगह आरक्षित करना मदद कर सकता है, लेकिन वह जगह छोटे पर्दों पर भी सही काम करे और सहमति से जुड़े नियमों का पालन करे, यह भी देखना होगा।

तस्वीरों और वीडियो के लिए चौड़ाई-ऊँचाई का अनुपात पहले से बताना भी सामग्री को हिलने से रोकता है, क्योंकि ब्राउज़र उनके लिए जगह छोड़ देता है। माप को छिपाना या सामग्री को पर्दे से बाहर धकेल देना सुधार नहीं है; उद्देश्य उपयोगकर्ता का अनुभव बेहतर करना है, केवल अंक अच्छा दिखाना नहीं।

## INP: धीमी प्रतिक्रिया की जाँच करें

INP उस देरी से जुड़ा है जो उपयोगकर्ता के click या tap के बाद पृष्ठ की प्रतिक्रिया में होती है। यदि बटन दबाने के बाद कुछ क्षण तक कुछ नहीं होता, तो उपयोगकर्ता को लगता है कि वेबसाइट अटक गई है। इसकी जाँच के लिए वही क्रिया करते हुए performance trace देखें। लंबे कार्य, अत्यधिक rendering और भारी गणना अक्सर कारण होते हैं।

समाधान समस्या के अनुसार होगा: भारी कार्य को छोटे हिस्सों में बाँटना, अनावश्यक JavaScript कम करना, या किसी महँगी गणना को तब तक टालना जब तक उसकी आवश्यकता न हो। हर क्रिया के लिए debounce लगाना उत्तर नहीं है; कुछ क्रियाओं में तुरंत प्रतिक्रिया ही अपेक्षित होती है। पहले मापें, फिर बदलें, फिर दोबारा मापें।

## बदलाव के बाद सत्यापन करें

कोई भी सुधार लागू करने के बाद प्रभावित क्रिया को फ़ोन के आकार के पर्दे पर स्वयं परखें। फिर पर्याप्त नए field माप जमा होने दें, क्योंकि कुछ ही आगंतुकों के आँकड़े से निष्कर्ष निकालना भ्रामक हो सकता है। Search Console समान URL को समूह में रखता है और पर्याप्त आँकड़े न होने पर कुछ समूह दिखा ही नहीं सकता। बदलाव से पहले और बाद की तारीखें नोट रखें और समान परिस्थितियों की तुलना करें।

अंत में एक सीमा स्पष्ट रखना आवश्यक है। प्रदर्शन सुधारना उपयोगकर्ता के लिए अच्छा है, लेकिन यह खोज रैंकिंग, आय या AdSense स्वीकृति की गारंटी नहीं देता। Core Web Vitals को वेबसाइट के स्वास्थ्य का एक संकेत मानें, पूरा निर्णय नहीं। सही क्रम यही है: माप पहचानें, कारण खोजें, छोटा बदलाव करें और असली उपयोगकर्ताओं के अनुभव से सत्यापित करें।`,
    "why-your-core-web-vitals-suck-and-how-to-fix-them-for-real",
  ),
  T(
    "सुकन्या समृद्धि योजना: खाता, जमा, परिपक्वता और निकासी के नियम सरल भाषा में",
    "बेटी के लिए खाता खोलने से पहले आयु सीमा, जमा की सीमा, जमा अवधि, परिपक्वता और शिक्षा या विवाह से जुड़ी निकासी की शर्तें समझें।",
    "Finance",
    "2026-04-28",
    `सुकन्या समृद्धि योजना बेटी के भविष्य के लिए बचत करने वाली एक लघु बचत योजना है। बहुत से परिवार इस योजना के बारे में सुनकर सीधे खाता खोलने पहुँच जाते हैं, लेकिन जमा अवधि, परिपक्वता और निकासी के नियम बाद में समझते हैं। यही क्रम उल्टा होना चाहिए। पहले नियम समझें, फिर तय करें कि आपकी परिवारिक योजना के साथ यह खाता कितना मेल खाता है। यह लेख योजना के प्रकाशित नियमों का सार है, किसी व्यक्ति के लिए निवेश सलाह नहीं है, और इसमें भविष्य के प्रतिफल का कोई अनुमान नहीं दिया गया है।

## खाता किसके लिए और कहाँ खुलता है

National Savings Institute के प्रकाशित सार के अनुसार, यह खाता बेटी के दस वर्ष की आयु पूरी करने से पहले खोला जाता है। एक बेटी के लिए एक खाता होता है। खाता डाकघर या अधिकृत बैंक के माध्यम से खोला जा सकता है। खाता खोलने जाने से पहले संबंधित संस्था से वर्तमान दस्तावेज़ सूची की पुष्टि कर लें, क्योंकि जन्म से जुड़े दस्तावेज़ और अभिभावक से जुड़े दस्तावेज़ माँगे जाते हैं और शाखा की प्रक्रिया में छोटे अंतर हो सकते हैं।

यह भी ध्यान रखें कि खाता खोलना और उसमें नियमित जमा करना दो अलग बातें हैं। परिवार को पहले यह सोचना चाहिए कि वे हर वित्तीय वर्ष में कितनी राशि बिना कठिनाई के जमा कर सकते हैं, क्योंकि योजना की जमा सीमाएँ निश्चित हैं।

## जमा की न्यूनतम और अधिकतम सीमा

प्रकाशित सार के अनुसार, एक वित्तीय वर्ष में न्यूनतम ₹250 और अधिकतम ₹1.5 लाख जमा किया जा सकता है। न्यूनतम सीमा कम होने का अर्थ है कि छोटी राशि से भी खाता चालू रखा जा सकता है, लेकिन केवल न्यूनतम जमा करने से बड़ा कोष नहीं बनेगा; यह गणित परिवार को स्वयं समझना होगा। अधिकतम सीमा से ऊपर जमा करने का प्रयास न करें, क्योंकि अतिरिक्त राशि पर योजना के नियम लागू नहीं होंगे और उसे वापस लेने की प्रक्रिया अलग हो सकती है।

यदि किसी वर्ष न्यूनतम जमा न हो पाए तो खाते की स्थिति और उसे पुनः चालू करने के नियम क्या हैं, यह अधिकृत संस्था से पूछें। पुराने उदाहरणों में बताए गए दंड या शुल्क पर भरोसा न करें, क्योंकि नियम बदल सकते हैं। पासबुक और जमा रसीदें संभालकर रखें और संपर्क जानकारी बदलने पर संस्था में अद्यतन कराएँ।

## जमा अवधि और परिपक्वता अलग-अलग हैं

इस योजना में सबसे अधिक भ्रम यहीं होता है। नियमों के अनुसार जमा खाता खुलने से पंद्रह वर्ष तक किया जा सकता है, जबकि सामान्य परिपक्वता खाता खुलने से इक्कीस वर्ष पर होती है। अर्थात जमा करने की अवधि समाप्त होने के बाद भी खाता कुछ वर्षों तक चलता रहता है। बेटी के अठारह वर्ष पूरे होने का अर्थ यह नहीं है कि पूरी राशि स्वतः उपलब्ध हो जाएगी।

एक काल्पनिक समय-रेखा से समझें। यदि किसी पात्र बेटी का खाता 2026 में खुलता है, तो परिवार को जमा अवधि और परिपक्वता की तारीखें पासबुक में दर्ज वास्तविक खाता-खुलने की तारीख से गिननी चाहिए, बेटी की जन्मतिथि से नहीं। यह केवल योजना बनाने का उदाहरण है; इससे भविष्य की ब्याज दर या अंतिम राशि का कोई वादा नहीं बनता। ब्याज दर समय-समय पर अधिसूचित होती है, इसलिए खाता खोलते समय और बाद में भी वर्तमान अधिसूचित दर की जानकारी अधिकृत संस्था या आधिकारिक सूचना से लें, किसी पुराने लेख से नहीं।

## शिक्षा और विवाह से जुड़ी निकासी

योजना में उच्च शिक्षा के लिए निकासी और अठारह वर्ष के बाद विवाह से जुड़ी समय-पूर्व बंदी की शर्तें दी गई हैं। इनमें अनुमत राशि और आवश्यक प्रमाण दोनों महत्वपूर्ण हैं। यह न मान लें कि बेटी से जुड़ा हर खर्च स्वतः योग्य हो जाएगा। शिक्षा के लिए निकासी में संस्था और शुल्क से जुड़े दस्तावेज़ माँगे जा सकते हैं, और विवाह से जुड़ी बंदी में आयु और विवाह के प्रमाण की शर्तें लागू होती हैं।

इसलिए जब भी निकासी का समय आए, पहले अधिकृत संस्था से उस समय लागू शर्तों और दस्तावेज़ों की सूची लें। यदि उद्देश्य नियमों में नहीं आता, तो खाता तोड़ने का कोई वैकल्पिक रास्ता मानकर न चलें। योजना की बनावट ही दीर्घकालीन बचत के लिए है, इसलिए इसे आपातकालीन कोष का विकल्प न समझें। परिवार के पास अलग से तरल बचत होना फिर भी आवश्यक है।

## कर से जुड़ी बात सावधानी से समझें

कर लाभ के बारे में सामान्य दावे सुनने को मिलते हैं, लेकिन कटौती लागू कर नियमों और चुनी गई कर व्यवस्था पर निर्भर करती है। यह न मान लें कि हर व्यक्ति को हर वर्ष एक जैसा लाभ मिलेगा। यदि कर लाभ आपके निर्णय का मुख्य कारण है, तो अपने कर सलाहकार से अपनी स्थिति के अनुसार पूछें।

## खाता खोलने से पहले की जाँच-सूची

पहले बेटी की आयु सीमा की पुष्टि करें। फिर वर्तमान अधिसूचित ब्याज दर, आवश्यक दस्तावेज़ और शाखा की प्रक्रिया जानें। जमा की न्यूनतम और अधिकतम सीमा अपने बजट से मिलाएँ। जमा अवधि और परिपक्वता की तारीखें खाता खुलने की तारीख से लिखकर रख लें। निकासी की शर्तें पहले से पढ़ लें, ताकि बाद में आश्चर्य न हो। अंत में पासबुक, रसीदें और खाते का विवरण सुरक्षित रखें।

सुकन्या समृद्धि योजना उन परिवारों के लिए उपयोगी हो सकती है जो बेटी के लिए लंबे समय तक अनुशासित बचत करना चाहते हैं और नियमों की सीमाएँ स्वीकार करते हैं। निर्णय भावना से नहीं, नियम पढ़कर लें, और किसी भी बदलाव की जानकारी के लिए आधिकारिक सूचना को ही अंतिम मानें।`,
    "sukanya-samriddhi-yojana-in-2026-rules-interest-and-withdrawal",
  ),
  T(
    "बच्चों को ऑनलाइन सुरक्षित कैसे रखें: भारतीय परिवारों के लिए माता-पिता की व्यावहारिक मार्गदर्शिका",
    "पारिवारिक समझौता, ऐप की वर्तमान नियंत्रण सुविधाएँ, गेम और संदेशों में जोखिम पहचानना और बिना दंड के डर के मदद माँगने का माहौल बनाना।",
    "Cyber Security",
    "2026-04-24",
    `बच्चे पढ़ाई, खेल और दोस्तों से बातचीत के लिए फ़ोन और कंप्यूटर का उपयोग करते हैं। माता-पिता के मन में स्वाभाविक प्रश्न रहता है कि बच्चे को ऑनलाइन कैसे सुरक्षित रखा जाए। इसका उत्तर किसी एक सेटिंग में नहीं है। कोई एक ऐप या नियंत्रण सुविधा यह वादा नहीं कर सकती कि बच्चा हर जगह पूरी तरह सुरक्षित रहेगा। सुरक्षा तीन चीज़ों से बनती है: घर में स्पष्ट समझौता, उपयोग हो रहे ऐप की वर्तमान सुविधाओं की सही जानकारी, और ऐसा माहौल जिसमें बच्चा समस्या होने पर बिना डर के बता सके।

## पहले पारिवारिक समझौता बनाएँ

बच्चे के साथ बैठकर सरल भाषा में तय करें कि कौन-सी जानकारी निजी रहेगी, कौन बच्चे से संपर्क कर सकता है, और किस स्थिति में किसी बड़े की मदद लेनी है। घर का पता, स्कूल का नाम, रोज़ का आने-जाने का समय, तस्वीरें और पासवर्ड जैसी जानकारी साझा न करने की बात स्पष्ट करें। यह भी तय करें कि यदि कोई अजनबी उपहार, इनाम या मुफ़्त वस्तु का लालच दे, तो बच्चा बातचीत आगे नहीं बढ़ाएगा और तुरंत बताएगा।

समझौता एकतरफ़ा आदेश न हो। बच्चे की आयु के अनुसार उसकी बात सुनें और कारण समझाएँ। जब बच्चा नियम का कारण समझता है, तो नियम का पालन केवल डर से नहीं होता। उपकरण पर लगाए गए नियंत्रण इस समझौते का सहायक हैं, उसका विकल्प नहीं।

## हर ऐप की वर्तमान सुविधाएँ स्वयं देखें

हर सेवा की गोपनीयता, संदेश और अभिभावक-नियंत्रण सुविधाएँ अलग होती हैं और समय के साथ बदलती भी हैं। कोई एक सार्वभौमिक सेटिंग ऐसी नहीं है जो हर ऐप के हर संदेश को नियंत्रित कर दे। इसलिए बच्चे के फ़ोन में स्थापित ऐप खोलकर स्वयं देखें कि प्रोफ़ाइल कौन देख सकता है, संदेश कौन भेज सकता है, खरीदारी कैसे होती है और रिपोर्ट या ब्लॉक का विकल्प कहाँ है।

आयु के अनुरूप खाते का उपयोग करें और सेवा के वर्तमान नियमों का पालन करें। यदि कोई ऐप बच्चे की आयु के लिए उपयुक्त नहीं है, तो केवल इसलिए अनुमति न दें कि साथी बच्चे उसका उपयोग कर रहे हैं। नया ऐप या नया उपकरण आने पर नियंत्रणों की फिर से जाँच करें, क्योंकि पुरानी सेटिंग नए ऐप पर लागू नहीं होती।

## गेम और संदेशों में जोखिम कैसे पहचानें

एक काल्पनिक शिक्षण उदाहरण लें। ऑनलाइन गेम में कोई खिलाड़ी बच्चे से उसके स्कूल का नाम पूछता है और इनाम का दावा करने के लिए निजी चैट में बुलाता है। सही प्रतिक्रिया है: बातचीत रोकें, आवश्यक प्रमाण सुरक्षित रखें, खाते को ब्लॉक और रिपोर्ट करें, और किसी विश्वसनीय बड़े को बताएँ। कोई व्यक्ति कई सप्ताह तक मित्रवत व्यवहार करे, इससे उसकी पहचान सिद्ध नहीं होती।

बच्चे को यह भी सिखाएँ कि असली कंपनियाँ या स्कूल पासवर्ड नहीं माँगते, और कोई भी व्यक्ति जो बातचीत को माता-पिता से छिपाने को कहे, वह चेतावनी का संकेत है। तस्वीर माँगना, निजी जानकारी के बदले उपहार देना, या मिलने का प्रस्ताव रखना जैसी बातें तुरंत बताने योग्य हैं।

## बताने पर दंड का डर न हो

यह सबसे महत्वपूर्ण हिस्सा है। बच्चे को स्पष्ट कहें कि मदद माँगने पर उपकरण स्वतः छीन नहीं लिया जाएगा। यदि बच्चा यह मानता है कि बताते ही फ़ोन बंद हो जाएगा, तो वह समस्या छिपाएगा और जोखिम बढ़ेगा। उत्पीड़न या अनुचित संदेश की स्थिति में प्लेटफ़ॉर्म की रिपोर्ट प्रक्रिया का उपयोग करें और आवश्यकता पड़ने पर संबंधित अधिकारियों से संपर्क करें।

यदि आर्थिक धोखाधड़ी हुई हो, तो बैंक से तुरंत संपर्क करें और 1930 पर सूचना दें। घटना सिद्ध करने के लिए बच्चे के निजी संदेश या व्यक्तिगत विवरण सार्वजनिक रूप से न डालें। प्रमाण केवल उतना रखें जितना रिपोर्ट के लिए आवश्यक हो, और उसे सुरक्षित जगह रखें।

## समय-समय पर समीक्षा करें

बच्चे के साथ मिलकर अनुमतियाँ, सार्वजनिक प्रोफ़ाइल जानकारी, खरीदारी की सेटिंग और खाता पुनर्प्राप्ति के संपर्क समय-समय पर देखें। यह समीक्षा जासूसी की तरह नहीं, साथ बैठकर की जाने वाली जाँच की तरह होनी चाहिए। बच्चे की आयु बढ़ने के साथ स्वतंत्रता और ज़िम्मेदारी दोनों धीरे-धीरे बढ़ाएँ।

यदि मामला धमकी, शोषण या तत्काल खतरे से जुड़ा हो, तो AI चैटबॉट पर निर्भर न रहें। उचित पेशेवर और आपातकालीन सहायता लें। इस लेख के उदाहरण काल्पनिक शिक्षण स्थितियाँ हैं, किसी वास्तविक बच्चे की रिपोर्ट नहीं। उद्देश्य डर पैदा करना नहीं है; उद्देश्य यह है कि बच्चा ऑनलाइन दुनिया का उपयोग आत्मविश्वास से करे और समस्या आने पर घर में बताना सबसे आसान कदम समझे।
## परिवार की डिजिटल दिनचर्या बनाएँ

सुरक्षा केवल एक बार सेटिंग बदलने से नहीं आती; परिवार में नियमित, शांत बातचीत भी उतनी ही आवश्यक है। सप्ताह में एक बार बच्चे से पूछें कि उसने ऑनलाइन क्या नया देखा, किस खेल या वीडियो ने उसे असहज किया और किसी अजनबी ने संपर्क किया या नहीं। गलती बताने पर तुरंत डाँटने से बच्चा अगली बार बात छिपा सकता है, इसलिए पहले सुनें, फिर साथ मिलकर block, report और privacy विकल्प देखें। घर के सभी वयस्कों के लिए एक ही नियम रखें ताकि बच्चा अलग-अलग उत्तरों का लाभ न उठाए।

सोने से पहले उपकरण साझा स्थान पर चार्ज करना, पढ़ाई के समय notification बंद रखना और भोजन के समय screen-free नियम जैसी छोटी आदतें विवाद घटाती हैं। बच्चे की तस्वीरें सार्वजनिक रूप से साझा करने से पहले स्थान, विद्यालय की वर्दी और पहचान संबंधी जानकारी की जाँच करें। ऑनलाइन उत्पीड़न, ब्लैकमेल या यौन शोषण का संदेह हो तो संदेश मिटाने के बजाय प्रमाण सुरक्षित रखें और राष्ट्रीय साइबर अपराध पोर्टल https://www.cybercrime.gov.in/ पर शिकायत करें; आपात स्थिति में स्थानीय पुलिस से संपर्क करें। MeitY की डिजिटल सुरक्षा जानकारी https://www.meity.gov.in/ भी परिवार के लिए उपयोगी है।
`,
    "how-to-protect-kids-online-a-parent-s-toolkit-for-indian-households",
  ),
  // DUPLICATE of long guide "passport-apply-kaise-karein-fresh-tatkaal-renewal-aur-police-verification" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "पासपोर्ट आवेदन और पुनः जारी करना: 2026 की वास्तविक समय-सीमा",
    "Tatkaal बनाम सामान्य समय-सीमा की यथार्थ जानकारी, अपॉइंटमेंट के सुझाव, पुलिस सत्यापन और अपॉइंटमेंट स्लॉट न मिलने पर क्या करें।",
    "Government Services",
    "2026-04-20",
    `## Choose fresh issue or reissue accurately

Open the official Passport Seva service and use its application and document advisors. A change of address, expiry, lost passport or changed personal particulars can require different supporting evidence. Do not submit a fresh application merely because you cannot find the reissue option.

## Use the official fee calculator

Fees depend on age, booklet choice, service and application category. Compare the calculator with the amount displayed before payment. This guide does not promise a single Normal or Tatkaal end-to-end delivery time; appointment availability, document checks and police verification can affect it.

## Illustrative preparation

An adult reissuing a passport after moving should compare the old record, requested new address and the advisor's evidence list. They save the acknowledgement and appointment details, take the required originals and copies, and avoid booking non-refundable travel on the assumption that submission guarantees dispatch.

## Understand police verification

Passport Seva distinguishes pre, post and no-verification modes subject to the applicant's category and conditions. Do not assume every reissue skips verification or every fresh passport uses post-verification. The authority determines the mode.

## Track and resolve

Check status with the official file details. If a document objection appears, read it and provide the requested correction through official channels. For a minor, use the advisor's specific parental-consent requirements, not a blanket claim that every family needs the same annexure. Keep payment and appointment records. Bharat AI Sathi cannot reserve a slot, approve a passport or guarantee a dispatch date.`,
    "passport-apply-and-reissue-the-actual-timeline-in-2026",
  ),
  T(
    "भारतीय कक्षाओं में AI: छात्रों की सीखने में सच में क्या मदद करता है",
    "अभ्यास प्रश्न, वैकल्पिक व्याख्या और प्रारूप पर प्रतिक्रिया जैसे उपयोग, जिनमें शिक्षक नियंत्रण में रहे और छात्र की सोच दिखाई दे।",
    "Education",
    "2026-04-16",
    `कक्षा में AI के उपयोग पर चर्चा अक्सर दो अतियों में चली जाती है: या तो इसे हर समस्या का समाधान मान लिया जाता है, या पूरी तरह प्रतिबंधित करने की बात होती है। वास्तविकता बीच में है। AI तब मदद करता है जब उससे छात्र की सोच दिखाई देती है और शिक्षक सीखने के उद्देश्य पर नियंत्रण रखता है। AI तब हानि करता है जब वह छात्र का काम ही करके दे देता है और छात्र बिना समझे उत्तर जमा कर देता है। यह लेख सुझाए गए पाठ-डिज़ाइन देता है; यह किसी मापे गए सीखने के परिणाम का दावा नहीं करता।

## अभ्यास के लिए उपयोग करें, उत्तर की नकल के लिए नहीं

उपयोगी कक्षा-गतिविधि वह है जिसमें छात्र को स्वयं सोचना पड़े। AI से अतिरिक्त अभ्यास प्रश्न बनवाना, किसी कठिन अवधारणा की वैकल्पिक व्याख्या माँगना, या छात्र के अपने प्रारूप पर प्रतिक्रिया लेना ऐसे उपयोग हैं। लेकिन यह न मान लें कि बने हुए प्रश्न, अनुवाद या मूल्यांकन केवल आत्मविश्वास भरी भाषा के कारण सही हैं। AI गलत उत्तर भी उतनी ही सहज भाषा में दे सकता है।

इसलिए शिक्षक को सामग्री छात्रों तक पहुँचने से पहले स्वयं जाँचनी चाहिए। यदि प्रश्न में ही त्रुटि है, तो छात्र सही सोचकर भी गलत उत्तर पर पहुँचेगा और भ्रम बढ़ेगा। जाँच में कुछ मिनट लग सकते हैं, लेकिन वही मिनट इस उपयोग को विश्वसनीय बनाते हैं।

## शिक्षक नियंत्रण में रहे

पहले सीखने का उद्देश्य तय करें, फिर साधन चुनें। यदि उद्देश्य भिन्न जोड़ना सिखाना है, तो AI से उसी स्तर के प्रश्न माँगें। यदि उद्देश्य तर्क लिखना है, तो AI से प्रश्न और जाँच-सूची माँगें, तैयार निबंध नहीं। विद्यालय के खातों, सहमति और आँकड़ों से जुड़े नियमों का पालन करें। पहचान योग्य छात्र रिकॉर्ड या व्यक्तिगत समस्याएँ केवल व्याख्या पाने के लिए सार्वजनिक सहायक में न डालें।

छात्रों को यह भी स्पष्ट बताएँ कि AI की मदद कब लेनी है, कब नहीं, और विद्यालय की नीति के अनुसार उसका उल्लेख कहाँ करना है। नियम पहले से स्पष्ट हों तो बाद में अनुशासन की समस्या कम होती है।

## गणित का एक काल्पनिक उदाहरण

एक शिक्षक AI से बढ़ती कठिनाई के तीन भिन्न-जोड़ प्रश्न माँगता है। वह तीनों प्रश्न स्वयं हल करता है और एक गलत उत्तर को छात्रों को देने से पहले सुधारता है। कक्षा में छात्र अपनी विधि समझाते हैं और अपने काम की तुलना जाँचे हुए हल से करते हैं। यहाँ AI ने अभ्यास सामग्री दी, लेकिन प्रश्न की शुद्धता और मूल्यांकन शिक्षक के पास रहा। यही संतुलन हर विषय में लागू होता है: सामग्री बनाना तेज़ हो सकता है, निर्णय मनुष्य का रहना चाहिए।

इसी प्रकार भाषा की कक्षा में AI से वाक्य सुधारने के अभ्यास बनवाए जा सकते हैं, विज्ञान में अवधारणा को रोज़मर्रा के उदाहरण से समझाने को कहा जा सकता है, और सामाजिक विज्ञान में किसी घटना के बारे में प्रश्न बनवाए जा सकते हैं। हर स्थिति में तथ्य की जाँच पाठ्यपुस्तक या विश्वसनीय स्रोत से करें।

## कार्य पूरा करवाने के बजाय सोचने में मदद

लेखन कार्य में AI से तैयार निबंध माँगकर जमा करना सीखने को खोखला करता है। इसके बजाय छात्र AI से ढाँचे पर प्रश्न, प्रमाण की जाँच-सूची, या अपने तर्क की कमज़ोर कड़ी पूछ सकता है। छात्र को अपने काम के हर तथ्यात्मक दावे और संदर्भ का बचाव स्वयं करना आना चाहिए। यदि छात्र यह नहीं बता सकता कि कोई पंक्ति उसके निबंध में क्यों है, तो वह पंक्ति उसकी सीख का हिस्सा नहीं है।

शिक्षक के लिए भी यही सिद्धांत है। AI से पाठ-योजना का प्रारूप लेना ठीक है, लेकिन कक्षा के स्तर, उपलब्ध समय और छात्रों की पिछली जानकारी के अनुसार उसे ढालना शिक्षक का काम है।

## पाठ का मूल्यांकन कैसे करें

पाठ के अंत में यह न देखें कि छात्रों को साधन कितना रोचक लगा; यह देखें कि क्या वे बिना सहायक के नया प्रश्न हल कर सकते हैं। यदि छात्र AI के साथ सही उत्तर देता है लेकिन अकेले उसी प्रकार का प्रश्न नहीं कर पाता, तो सीख अभी अधूरी है। ऐसे में अभ्यास का स्तर या विधि बदलनी होगी।

रिकॉर्ड केवल उतना रखें जितना विद्यालय की नीति माँगती है; हर निजी बातचीत दर्ज करना सार्वभौमिक सुरक्षा आवश्यकता नहीं है। कक्षा के चैटबॉट को मानसिक-स्वास्थ्य पेशेवर न समझें; छात्र की व्यक्तिगत परेशानी में विद्यालय की उचित प्रक्रिया और योग्य सहायता ही सही मार्ग है।

अंत में, AI को कक्षा का सहायक रखें, शिक्षक का विकल्प नहीं। जब उद्देश्य स्पष्ट हो, सामग्री जाँची हुई हो और छात्र की सोच केंद्र में हो, तो यह साधन अभ्यास बढ़ा सकता है। जब यह सोच का स्थान ले ले, तो अंक मिल भी जाएँ, सीख पीछे रह जाती है।
## शिक्षक के लिए सरल मूल्यांकन विधि

किसी AI गतिविधि को सफल मानने से पहले यह तय करें कि छात्र अंत में बिना सहायता क्या कर पाएगा। उदाहरण के लिए, केवल AI से निबंध लिखवाना सीखने का प्रमाण नहीं है; छात्र को अपने शब्दों में मुख्य तर्क समझाना, स्रोत की जाँच करना और एक नया उदाहरण बनाना भी आना चाहिए। कक्षा से पहले शिक्षक स्वयं वही prompt चलाकर गलतियाँ, कठिन शब्द और अनुचित उदाहरण पहचान लें। जहाँ इंटरनेट या उपकरण सीमित हों, वहाँ समूह-कार्य और मुद्रित उदाहरण से समान सीखने का उद्देश्य पूरा किया जा सकता है।

छात्रों के नाम, अंक, स्वास्थ्य या पारिवारिक जानकारी सार्वजनिक AI टूल में न डालें। AI द्वारा दिए गए तथ्य, उद्धरण और गणना को पाठ्यपुस्तक या विश्वसनीय स्रोत से मिलाएँ। NCERT के संसाधन https://ncert.nic.in/ तथा शिक्षा मंत्रालय https://www.education.gov.in/ पाठ्यक्रम-संबंधी जानकारी के लिए आधिकारिक आधार देते हैं। मूल्यांकन में प्रक्रिया को भी अंक दें: अच्छा प्रश्न पूछना, उत्तर की आलोचना करना, सुधार करना और अंतिम कार्य अपने शब्दों में प्रस्तुत करना। इस प्रकार AI उत्तर देने वाली मशीन नहीं, बल्कि अभ्यास, प्रतिक्रिया और जिज्ञासा बढ़ाने का नियंत्रित साधन बनता है।
`,
    "ai-in-indian-classrooms-what-actually-helps-students-learn",
  ),
  T(
    "भारत में फ्रीलांसरों के लिए GST: पंजीकरण सच में कब आवश्यक होता है",
    "कुल कारोबार, अंतर-राज्यीय सेवा पर छूट, निर्यात की शर्तें और रिकॉर्ड रखने की बुनियादी समझ, बिना किसी सार्वभौमिक दावे के।",
    "Finance",
    "2026-04-12",
    `फ्रीलांस काम शुरू करते ही GST पंजीकरण का प्रश्न सामने आता है। कुछ लोग कहते हैं कि ग्राहक दूसरे राज्य का हो तो पंजीकरण अनिवार्य है, कुछ कहते हैं कि विदेशी भुगतान आते ही पंजीकरण करना होगा। दोनों ही सरल दावे अधूरे हैं। पंजीकरण का निर्णय केवल "फ्रीलांसर" शब्द से नहीं होता; वह आपके कुल कारोबार, सेवा के प्रकार, ग्राहक की स्थिति और लागू नियमों पर निर्भर करता है। यह लेख सामान्य जानकारी है, कर सलाह नहीं। अपने तथ्यों पर निर्णय लेने से पहले योग्य कर सलाहकार से पूछें।

## शुरुआत कुल कारोबार से करें

GST Council की पंजीकरण मार्गदर्शिका सेवा के लिए सीमा, कुछ राज्यों के लिए निर्दिष्ट निम्न सीमा और अनिवार्य पंजीकरण की श्रेणियों में अंतर करती है। कुल कारोबार की गणना अखिल भारतीय आधार पर होती है; केवल एक ग्राहक या एक प्लेटफ़ॉर्म की आय देखकर निर्णय न लें। यदि आप कई ग्राहकों, प्लेटफ़ॉर्मों या अपने नाम से जुड़े अन्य व्यवसाय से आपूर्ति करते हैं, तो सलाहकार को पूरी तस्वीर बताएँ।

अपनी वार्षिक आपूर्तियों की सूची बनाएँ: घरेलू ग्राहक, दूसरे राज्य के ग्राहक, विदेशी ग्राहक और प्लेटफ़ॉर्म के माध्यम से हुआ काम अलग-अलग लिखें। यही सूची सलाहकार के लिए सबसे उपयोगी पहला दस्तावेज़ है। सीमा के निकट पहुँचने पर प्रतीक्षा न करें; पहले से पूछना बाद में सुधार करने से आसान होता है।

## अंतर-राज्यीय सेवा का सरल दावा सुधारें

दूसरे राज्य का सेवा ग्राहक होने से हर सीमा-छूट स्वतः समाप्त नहीं हो जाती। Notification 10/2017–Integrated Tax योग्य अंतर-राज्यीय कर-योग्य सेवा आपूर्तिकर्ताओं के लिए सीमा-आधारित छूट का स्पष्ट प्रावधान करता है। इसलिए केवल ग्राहक के राज्य के आधार पर पंजीकरण का निर्णय न लें। लागू वर्तमान प्रावधान और अपवाद अपने तथ्यों के साथ पढ़वाएँ, क्योंकि वस्तुओं की आपूर्ति, प्लेटफ़ॉर्म व्यवस्था या विशेष श्रेणी की स्थिति अलग हो सकती है।

एक काल्पनिक उदाहरण लें। एक डिज़ाइनर के ग्राहक दो राज्यों में हैं। वह अपनी सभी वार्षिक आपूर्तियों की सूची बनाकर सलाहकार से पूछता है कि सेवा सीमा लागू होती है या कोई अनिवार्य पंजीकरण नियम। वह विदेशी काम और प्लेटफ़ॉर्म व्यवस्था को अलग से बताता है। यह जाँच-सूची है, यह निर्णय नहीं कि डिज़ाइनर छूट में है।

## विदेशी भुगतान और निर्यात एक ही बात नहीं

विदेश से भुगतान आ जाना ही सेवा का निर्यात सिद्ध नहीं करता। आपूर्ति का स्थान, प्राप्तकर्ता और अन्य कानूनी शर्तें महत्वपूर्ण हैं। यदि आप पंजीकृत हैं, तो चालान, LUT और रिटर्न से जुड़े दायित्वों के बारे में पूछें। यह न मान लें कि शून्य-दर का अर्थ कोई कागज़ी कार्य नहीं है, और यह भी न मान लें कि हर फ्रीलांसर को हर ग्राहक से GST वसूलना ही होगा।

ग्राहक के साथ अनुबंध में सेवा का विवरण, राशि, कर का व्यवहार और भुगतान की शर्तें स्पष्ट लिखना बाद के विवाद घटाता है। यदि ग्राहक पंजीकरण संख्या या कर चालान माँगता है और आप पंजीकृत नहीं हैं, तो झूठी संख्या कभी न दें; स्थिति स्पष्ट बताकर सलाहकार से मार्ग पूछें।

## रिकॉर्ड विश्वसनीय रखें

अनुबंध, चालान, रसीदें और बैंक रिकॉर्ड संभालकर रखें। प्रत्येक भुगतान को संबंधित काम से जोड़कर लिखें, ताकि बाद में यह सिद्ध करना आसान हो कि राशि किस सेवा के लिए आई। व्यवसाय के तथ्य बदलने पर पंजीकरण की स्थिति फिर से जाँचें: नया ग्राहक प्रकार, प्लेटफ़ॉर्म से बिक्री, या कारोबार में बड़ी वृद्धि निर्णय बदल सकती है।

आवश्यक पंजीकरण के बिना पंजीकृत की तरह GST कभी न वसूलें। यह केवल कागज़ी त्रुटि नहीं है; इससे ग्राहक और आपके दोनों के लिए समस्या बन सकती है। इसी प्रकार, यदि पंजीकरण आवश्यक हो गया है तो केवल इसलिए टालना भी सही नहीं कि प्रक्रिया कठिन लगती है।

## निर्णय का सही क्रम

पहले अपने तथ्य लिखें: कुल कारोबार, ग्राहक कहाँ हैं, सेवा क्या है और भुगतान कैसे आता है। फिर GST Council की मार्गदर्शिका और लागू अधिसूचना के संदर्भ में सलाहकार से पूछें। यदि पंजीकरण करना है, तो चालान और रिटर्न की प्रक्रिया शुरू से समझें। यदि नहीं करना है, तो वह कारण और सीमा लिखकर रखें तथा कारोबार बढ़ने पर फिर जाँच करें।

वर्तमान सूचना और आपके तथ्य ही उत्तर तय करते हैं। यह लेख सार्वभौमिक अंतिम तिथि या हर फ्रीलांसर के लिए एक ही उत्तर नहीं देता। सही प्रश्न "क्या फ्रीलांसर को GST चाहिए" नहीं है; सही प्रश्न है "मेरी आपूर्ति, मेरे कारोबार और मेरे ग्राहकों पर कौन-सा नियम लागू होता है।"
## पंजीकरण से पहले अपने लेन-देन का नक्शा बनाएँ

निर्णय लेने से पहले पिछले बारह महीनों की प्राप्तियाँ, ग्राहक का राज्य या देश, सेवा का प्रकार और invoice की तिथियाँ एक तालिका में रखें। केवल बैंक में आई राशि देखकर turnover का अनुमान न लगाएँ, क्योंकि अग्रिम, refund, विदेशी मुद्रा परिवर्तन और लंबित invoice स्थिति बदल सकते हैं। यदि ग्राहक GSTIN माँगता है तो यह समझें कि वह कर-क्रेडिट, vendor प्रक्रिया या केवल औपचारिकता के लिए माँग रहा है; ग्राहक की माँग अपने आप में कानूनी आवश्यकता सिद्ध नहीं करती।

पंजीकरण के बाद invoice प्रारूप, return तिथियाँ, e-invoice या e-way bill की प्रयोज्यता और रिकॉर्ड रखने की जिम्मेदारी बढ़ जाती है, इसलिए कैलेंडर और लेखा व्यवस्था पहले तैयार करें। अंतरराज्यीय सेवाओं से जुड़ी छूट की अधिसूचना CBIC के आधिकारिक दस्तावेज़ https://cbic-gst.gov.in/hindi/pdf/integrated-tax/10_2017_IT.pdf में तथा पंजीकरण मार्गदर्शन GST Council https://gstcouncil.gov.in/ पर देखें। विदेशी ग्राहक, marketplace, reverse charge या कई राज्यों से आपूर्ति जैसी स्थिति हो तो सामान्य लेख के आधार पर निर्णय न लें; अपने लेन-देन दिखाकर योग्य GST सलाहकार से लिखित राय लेना अधिक सुरक्षित है।
`,
    "gst-for-freelancers-in-india-when-do-you-actually-need-to-register",
  ),
  T(
    "CSC केंद्र कैसे खोजें, उपयोग करें और संचालक बनने से पहले क्या समझें",
    "Common Service Centre पर सहायता लेते समय शुल्क, रसीद और स्वीकृति की सीमा समझें, और केंद्र चलाने के निर्णय से पहले लागत व मांग का वास्तविक आकलन करें।",
    "Digital India",
    "2026-04-08",
    `Common Service Centre, जिसे CSC कहा जाता है, नागरिकों को कई भागीदार सेवाओं तक सहायता के साथ पहुँचने का स्थान है। जिन लोगों के पास घर पर इंटरनेट, प्रिंटर या ऑनलाइन फ़ॉर्म भरने का अनुभव नहीं है, उनके लिए ऐसा केंद्र उपयोगी हो सकता है। लेकिन एक सीमा शुरू से स्पष्ट रखनी चाहिए: CSC आवेदन जमा करने में सहायता कर सकता है, सरकारी स्वीकृति की गारंटी नहीं दे सकता। हर केंद्र हर सेवा भी नहीं देता। इसलिए किसी काम के लिए जाने से पहले यह पूछ लें कि वह केंद्र उस exact सेवा के लिए वर्तमान में अधिकृत है या नहीं, विशेषकर बैंकिंग या पहचान से जुड़े काम में।

## शुल्क पहले पूछें

केंद्र पर काम शुरू कराने से पहले दो प्रकार के शुल्क अलग-अलग समझें: एक सरकारी शुल्क, जो संबंधित विभाग को जाता है, और दूसरा सहायता शुल्क, जो केंद्र अपनी सेवा के लिए लेता है। दोनों की राशि पहले पूछें और रसीद में सेवा तथा भुगतान स्पष्ट लिखा हो, यह सुनिश्चित करें। यदि कोई संचालक स्वीकृति की गारंटी, काम तेज़ कराने का वादा या विभाग के निर्णय को बदलने का दावा करे, तो सावधान रहें। प्रमाणपत्र जारी करना या सरकारी निर्णय लेना संचालक के अधिकार में नहीं होता।

अपने मूल दस्तावेज़ अनिश्चित काल के लिए दुकान पर न छोड़ें। जो दस्तावेज़ आवश्यक हों वही ले जाएँ, उनकी प्रति अपने पास रखें, और काम पूरा होने पर मूल दस्तावेज़ वापस लेना याद रखें। OTP किसी के साथ साझा न करें; यदि किसी सेवा में OTP आवश्यक हो तो वह आपके सामने, आपके उपकरण या आपकी उपस्थिति में ही उपयोग हो।

## जमा करने से पहले फ़ॉर्म स्वयं जाँचें

संचालक के जमा करने से पहले भरा हुआ फ़ॉर्म स्वयं देखें। नाम की वर्तनी, पता, जन्मतिथि और गंतव्य विभाग सही हैं या नहीं, यह आपकी ज़िम्मेदारी भी है, क्योंकि गलती सुधरवाने की प्रक्रिया बाद में आपको ही करनी होगी। यदि पढ़ने में कठिनाई हो तो संचालक से विवरण पढ़कर सुनाने को कहें।

जमा होने के बाद पावती या संदर्भ संख्या अवश्य लें और संभालकर रखें। उसी संख्या से आप विभाग की सेवा में स्थिति देख सकेंगे। केवल मौखिक आश्वासन पर निर्भर न रहें कि काम हो जाएगा। रसीद, तारीख और संदर्भ संख्या बाद में किसी शिकायत या पूछताछ का आधार बनती है।

## एक काल्पनिक उदाहरण

मान लें किसी निवासी को आय प्रमाण पत्र चाहिए। संचालक सही राज्य सेवा पहचानता है, शुल्क समझाता है और जमा करने से पहले भरा फ़ॉर्म दिखाता है। निवासी पावती अपने पास रखता है और स्थिति विभाग के माध्यम से देखता है, बजाय इसके कि मूल पहचान दस्तावेज़ दुकान पर ही छोड़ दे। यह उदाहरण सही क्रम दिखाता है: सेवा की पुष्टि, शुल्क की स्पष्टता, फ़ॉर्म की जाँच, पावती और स्थिति की स्वयं निगरानी।

## देरी होने पर क्या करें

यदि काम में देरी हो, तो सेवा और CSC की आधिकारिक जानकारी से जुड़े संपर्क और शिकायत प्रक्रिया का उपयोग करें। हर लेन-देन पर एक ही सार्वभौमिक समय-सीमा लागू नहीं होती, क्योंकि निर्णय संबंधित विभाग का होता है। शिकायत करते समय रसीद, संदर्भ संख्या और तारीखें साथ रखें। बार-बार नया आवेदन कराने या अतिरिक्त राशि देकर काम तेज़ कराने के वादों से बचें।

## केंद्र चलाना चाहते हैं तो पहले गणित करें

कुछ लोग CSC संचालक बनने में रुचि रखते हैं, जिन्हें Village Level Entrepreneur भी कहा जाता है। इसके लिए वर्तमान CSC पंजीकरण निर्देश पढ़ें, क्योंकि आवेदक श्रेणी के अनुसार प्रशिक्षण, पहचान जाँच और आधारभूत सुविधा की शर्तें बदल सकती हैं। गारंटीकृत पंजीकरण, निश्चित कमीशन या वादा की गई मासिक आय बेचने वाले एजेंटों से बचें।

निवेश से पहले किराया, इंटरनेट, उपकरण, बिजली और स्थानीय वास्तविक मांग का अनुमान लगाएँ। आसपास पहले से कितने केंद्र हैं और लोग किन सेवाओं के लिए आते हैं, यह ज़मीन पर जाकर समझें। आय सेवा की मांग और आपके कार्य-घंटों पर निर्भर करेगी; कोई लेख या एजेंट आपकी आय की गारंटी नहीं दे सकता। यह लेख केंद्रों की सत्यापित संख्या, गारंटीकृत व्यावसायिक आय या पंजीकरण कराने का अधिकार होने का दावा नहीं करता।

CSC का सही उपयोग यही है: सहायता लें, लेकिन अपने दस्तावेज़, OTP और पावती पर नियंत्रण रखें। संचालक बनने का निर्णय भी वादों से नहीं, वर्तमान नियम और अपने क्षेत्र के वास्तविक गणित से लें।
## केंद्र पर जाने से पहले तैयारी और रसीद की जाँच

किसी भी सेवा के लिए जाने से पहले आधिकारिक पोर्टल पर आवश्यक दस्तावेज़, शुल्क और पात्रता देख लें तथा मूल दस्तावेज़ों के साथ स्पष्ट प्रतियाँ रखें। केंद्र पर आवेदन भरते समय नाम, जन्मतिथि, मोबाइल नंबर और पता अपने सामने जाँचें, क्योंकि छोटी वर्तनी-गलती बाद में सुधार की लंबी प्रक्रिया बन सकती है। OTP केवल अपने फोन पर स्वयं दर्ज करें और किसी संचालक या अन्य व्यक्ति को न बताएँ। भुगतान से पहले सेवा-शुल्क और सरकारी शुल्क अलग-अलग पूछें तथा रसीद पर आवेदन संख्या, तिथि, सेवा का नाम और प्राप्त राशि अवश्य देखें।

यदि आवेदन अस्वीकार हो जाए या स्थिति लंबे समय तक न बदले तो पहले संबंधित विभाग के पोर्टल पर acknowledgement संख्या से स्थिति जाँचें। CSC की आधिकारिक जानकारी https://csc.gov.in/ तथा राष्ट्रीय सरकारी सेवा पोर्टल https://services.india.gov.in/ से सेवा और विभाग का सही मार्ग सत्यापित करें। संचालक बनने की इच्छा हो तो केवल आय के दावों पर निवेश न करें; स्थान की माँग, उपकरण, इंटरनेट, बिजली, प्रशिक्षण, कार्यशील पूँजी और शिकायत-समाधान की जिम्मेदारी का यथार्थ बजट बनाएँ। विश्वसनीय केंद्र वही है जो शुल्क पहले बताए, रसीद दे और आपकी निजी जानकारी सुरक्षित रखे।
`,
    "government-csc-centre-how-to-find-use-and-become-one",
  ),
  T(
    "Google Search Console का सही उपयोग: बुनियादी सेटअप से आगे की रिपोर्ट कैसे पढ़ें",
    "Performance, Page indexing, Core Web Vitals और URL Inspection रिपोर्ट को एक-एक पृष्ठ के स्तर पर समझकर सामग्री के निर्णय लें।",
    "Technology",
    "2026-04-04",
    `बहुत से वेबसाइट संचालक Google Search Console में केवल sitemap जमा करके छोड़ देते हैं। sitemap जमा करना शुरुआत है, पूरी विधि नहीं। Search Console की असली उपयोगिता उसकी रिपोर्टों में है, जो बताती हैं कि कौन-से पृष्ठ खोज में दिख रहे हैं, लोग किन शब्दों से आ रहे हैं, कौन-से पृष्ठ index नहीं हुए और क्यों, तथा उपयोगकर्ता अनुभव के माप कैसे हैं। इस लेख में वर्तमान रिपोर्टों को पढ़ने की विधि दी गई है। पुराने मेनू नामों की अपेक्षा न रखें; उदाहरण के लिए पुरानी "Mobile Usability" या "Coverage" जैसी रिपोर्ट उसी रूप में न मिलें तो यह असामान्य नहीं है। कुछ रिपोर्टों के लिए पर्याप्त आँकड़े भी आवश्यक होते हैं।

## Performance रिपोर्ट एक पृष्ठ से शुरू करें

Performance रिपोर्ट में तारीख की सीमा चुनकर पृष्ठ, खोज-शब्द, उपकरण और देश के आयाम देखें। पूरी वेबसाइट का औसत देखकर निर्णय लेना अक्सर भ्रामक होता है, क्योंकि एक लोकप्रिय पृष्ठ बाकी सबको छिपा सकता है। एक पृष्ठ चुनें और देखें कि वह किन खोज-शब्दों पर दिखता है, कितनी बार दिखता है, कितने click मिलते हैं और औसत स्थिति क्या है।

कम click-through rate का कारण केवल कमज़ोर शीर्षक नहीं होता। स्थिति, खोज का उद्देश्य और खोज परिणाम में पृष्ठ का दिखना भी प्रभाव डालते हैं। कोई सार्वभौमिक प्रतिशत लक्ष्य रखकर यह सिद्ध न करें कि पृष्ठ फिर से लिखना ही होगा। पहले यह समझें कि खोजने वाला क्या चाहता है और आपका पृष्ठ वही देता है या नहीं।

## एक काल्पनिक निदान

मान लें एक उपयोगी लेख बहुत बार दिखता है लेकिन click कम मिलते हैं। उसके खोज-शब्दों की तुलना लेख के वास्तविक विषय और औसत स्थिति से करें। यदि लोग वर्तमान आवेदन अंतिम तिथि खोज रहे हैं और पृष्ठ एक सामान्य मार्गदर्शिका है, तो शीर्षक और सामग्री को स्पष्ट करें ताकि पाठक को पहले ही पता चले कि पृष्ठ में क्या है। ऐसी तारीख का वादा न करें जिसे आप सत्यापित नहीं कर सकते। कभी-कभी समस्या शीर्षक की नहीं, उद्देश्य के मेल की होती है; गलत उद्देश्य वाले आगंतुक को लाना किसी के लिए उपयोगी नहीं है।

इसी प्रकार, यदि कोई पृष्ठ ऐसे खोज-शब्द पर दिख रहा है जिसका विषय उसमें है ही नहीं, तो वह खंड जोड़ना या पृष्ठ का दायरा स्पष्ट करना उचित हो सकता है। हर खोज-शब्द के पीछे भागना सामग्री को बिखरा देता है।

## Indexing के कारण शब्दशः पढ़ें

URL Inspection और Page indexing रिपोर्ट यह अलग करने में मदद करती हैं कि पृष्ठ खोजा गया, crawl हुआ, Google ने कौन-सा canonical चुना और index हुआ या नहीं। sitemap जमा करना index होने की गारंटी नहीं है। रिपोर्ट में दिया गया कारण पहले पढ़ें, फिर redirect या canonical tag बदलने का निर्णय लें। बिना कारण समझे बदलाव करने से समस्या और उलझ सकती है।

यह भी याद रखें कि हर पृष्ठ का index होना आवश्यक नहीं है। खाते से जुड़े पृष्ठ या जानबूझकर बाहर रखी गई पतली निर्देशिका जैसी सामग्री को खोज में धकेलने की आवश्यकता नहीं है। निर्णय यह होना चाहिए कि कौन-सा पृष्ठ पाठक के लिए मूल्यवान है और खोज में दिखना चाहिए।

## Core Web Vitals और अन्य रिपोर्ट अलग रखें

Core Web Vitals के लिए Google field data का उपयोग करता है और समान URL को समूह में रखता है। पर्याप्त आँकड़े न हों तो कोई समूह रिपोर्ट में दिख ही नहीं सकता। इसका अर्थ यह नहीं कि पृष्ठ खराब है; अर्थ केवल इतना है कि माप के लिए आँकड़े अपर्याप्त हैं।

Manual actions और security issues को AdSense नीति समीक्षा से अलग रखें। Search Console की चेतावनियाँ ठीक करना अपने आप में AdSense स्वीकृति या रैंकिंग वृद्धि सिद्ध नहीं करता। हर प्रणाली का निर्णय अपने मानदंडों से होता है।

## साप्ताहिक रिकॉर्ड बनाएँ

हर सप्ताह थोड़ा समय निकालकर मुख्य बदलाव नोट करें: किस पृष्ठ का शीर्षक बदला, कौन-सी सामग्री जोड़ी, कौन-सी तकनीकी त्रुटि ठीक की। फिर समान अवधि की तुलना करें। बिना रिकॉर्ड के यह याद रखना कठिन होता है कि सुधार किस बदलाव से आया या गिरावट किस कारण से हुई।

Search Console को अंक देखने का साधन न बनाकर प्रश्न पूछने का साधन बनाएँ: लोग क्या खोज रहे हैं, मेरा पृष्ठ उस प्रश्न का उत्तर देता है या नहीं, और कौन-सा पृष्ठ तकनीकी कारण से बाहर है। इन्हीं प्रश्नों के उत्तर से सामग्री और तकनीक दोनों के निर्णय बेहतर होते हैं।
## हर महीने एक छोटी कार्य-योजना बनाएँ

रिपोर्ट देखने का उद्देश्य केवल graph देखना नहीं, बल्कि अगले सुधार का निर्णय लेना है। महीने की शुरुआत में उन पृष्ठों की सूची बनाएँ जिनके impressions अधिक हैं परंतु clicks कम हैं, फिर शीर्षक, विवरण और पृष्ठ के पहले भाग की प्रासंगिकता जाँचें। इसके बाद उन queries को देखें जिनके लिए आपका पृष्ठ दूसरे पृष्ठ पर है और तय करें कि सामग्री में कौन-सा वास्तविक प्रश्न अनुत्तरित रह गया है। केवल शब्द दोहराने से सुधार नहीं होगा; उपयोगकर्ता को अधिक पूर्ण, अद्यतन और विश्वसनीय उत्तर चाहिए।

Indexing रिपोर्ट में हर excluded पृष्ठ को समस्या न मानें। Duplicate, redirect, noindex और alternate page जैसी स्थितियाँ कई बार जानबूझकर बनाई गई संरचना का परिणाम होती हैं। पहले यह समझें कि पृष्ठ index होना भी चाहिए या नहीं, फिर canonical और आंतरिक लिंक जाँचें। Google की Search Console सहायता https://support.google.com/webmasters/answer/9133276?hl=en तथा Core Web Vitals मार्गदर्शन https://web.dev/articles/defining-core-web-vitals-thresholds आधिकारिक आधार देते हैं। हर बदलाव की तिथि नोट करें और पर्याप्त समय बाद समान अवधि से तुलना करें, ताकि मौसमी उतार-चढ़ाव को अपने सुधार का परिणाम न समझ लिया जाए।
`,
    "how-to-actually-use-google-search-console-past-the-basics",
  ),
  T(
    "भारत में फ्रीलांस काम: प्लेटफ़ॉर्म चुनने से पहले शर्तें, शुल्क और भुगतान सुरक्षा कैसे तुलना करें",
    "Upwork, Fiverr, Toptal, Contra और LinkedIn जैसे माध्यमों की तुलना आय के वादों से नहीं, कार्य-क्षेत्र, शुल्क, भुगतान सुरक्षा और रिकॉर्ड की आदतों से करें।",
    "Jobs",
    "2026-03-30",
    `फ्रीलांस काम शुरू करने वाले के सामने पहला प्रश्न होता है कि काम कहाँ मिलेगा और भुगतान मिलेगा भी या नहीं। Upwork, Fiverr, Toptal, Contra और LinkedIn जैसे माध्यम ग्राहक खोजने और अनुबंध करने के अलग-अलग तरीके देते हैं। यह लेख कोई परीक्षित रैंकिंग नहीं है और यह गारंटी भी नहीं देता कि कोई प्लेटफ़ॉर्म हर फ्रीलांसर को समय पर भुगतान करेगा। सही तरीका यह है कि प्रत्येक माध्यम की वर्तमान पात्रता, शुल्क, भुगतान सुरक्षा और भारत के लिए निकासी शर्तें स्वयं पढ़कर तुलना करें। शर्तें बदलती रहती हैं, इसलिए पुराने लेख या वीडियो के आधार पर निर्णय न लें।

## पहले अपनी सेवा स्पष्ट करें

प्लेटफ़ॉर्म चुनने से पहले यह तय करें कि आप क्या बेच रहे हैं। अस्पष्ट सेवा, जैसे "मैं सब कुछ कर देता हूँ", ग्राहक को भी भ्रमित करती है और आपको भी। एक विशिष्ट परिणाम परिभाषित करें: कार्य का दायरा, संशोधन की सीमा, स्वीकृति के मानदंड और समय-सीमा। छोटा portfolio वास्तविक काम दिखाए, या अभ्यास उदाहरण हों तो उन्हें स्पष्ट रूप से अभ्यास लिखें। ग्राहक का झूठा logo या गढ़ा हुआ प्रशंसा-पत्र लगाकर स्थापित दिखने का प्रयास न करें; यह विश्वास तोड़ता है और खाता भी जोखिम में डाल सकता है।

अपनी कीमत तय करते समय केवल काम के घंटे न गिनें। प्रस्ताव लिखने, संदेशों का उत्तर देने, संशोधन और प्रशासन में लगने वाला समय भी लागत है। यदि कीमत इतनी कम है कि हर परियोजना में घाटा होता है, तो अधिक काम मिलने से स्थिति सुधरती नहीं, बिगड़ती है।

## प्रस्ताव का एक काल्पनिक उदाहरण

मान लें एक फ्रीलांसर ग्राहक के दिए विवरण के आधार पर पाँच उत्पाद-विवरण लिखने का प्रस्ताव देता है, जिसमें संशोधन का एक दौर और निश्चित सुपुर्दगी तिथि शामिल है। समझौते में यह लिखा है कि प्रारूप कौन स्वीकृत करेगा और भुगतान कैसे होगा। प्रस्ताव में बिक्री या खोज रैंकिंग का वादा नहीं है, क्योंकि वह फ्रीलांसर के नियंत्रण में नहीं है। यही स्पष्टता अच्छे प्रस्ताव की पहचान है: क्या मिलेगा, कब मिलेगा, कितने संशोधन होंगे और भुगतान किस शर्त पर होगा।

ग्राहक से काम शुरू करने से पहले आवश्यक सामग्री की सूची भी माँग लें। सामग्री देर से मिलने पर समय-सीमा कैसे बदलेगी, यह पहले से लिखना विवाद घटाता है।

## भुगतान प्रक्रिया की सुरक्षा

सहमत प्लेटफ़ॉर्म या लिखित प्रत्यक्ष अनुबंध का उपयोग करें। यह जाँचें कि काम शुरू करने से पहले milestone का धन जमा होना आवश्यक है या नहीं, और कौन-सा व्यवहार भुगतान सुरक्षा को अमान्य कर देता है। प्लेटफ़ॉर्म के बाहर भुगतान का लालच देकर सुरक्षा से बाहर ले जाने वाले प्रस्तावों से सावधान रहें, विशेषकर जब ग्राहक नया हो।

अंतरराष्ट्रीय प्राप्ति के लिए प्रदाता की भारत में उपलब्धता, मुद्रा शुल्क और बैंक दस्तावेज़ की पुष्टि करें। यह न मान लें कि Wise या Payoneer हर स्थिति में उपलब्ध होगा या हर बैंक एक जैसा दस्तावेज़ माँगेगा। भुगतान मिलने से पहले निकासी का मार्ग परख लेना, बड़ी राशि अटकने के बाद खोजने से बेहतर है।

## रिकॉर्ड रखना व्यवसाय का हिस्सा है

चालान, दायरे की स्वीकृति, भुगतान संदर्भ और संबंधित बैंक दस्तावेज़ संभालकर रखें। विदेशी प्राप्ति और GST या निर्यात का व्यवहार तथ्यों पर निर्भर करता है; एक ही वार्षिक FIRC नियम हर स्थिति में सार्वभौमिक रूप से लागू नहीं होता। कर से जुड़ा प्रश्न हो तो योग्य सलाहकार से अपने तथ्यों के साथ पूछें।

बिना भुगतान वाले काम और ग्राहक खोजने में लगे समय का भी हिसाब रखें। इससे पता चलता है कि कोई प्लेटफ़ॉर्म वास्तव में आपके लिए काम कर रहा है या केवल समय खा रहा है। ये कार्य-आदतें हैं, किसी प्लेटफ़ॉर्म की आय का प्रमाण नहीं।

अंत में, प्लेटफ़ॉर्म को जादू न समझें। स्पष्ट सेवा, ईमानदार portfolio, लिखित दायरा, सुरक्षित भुगतान मार्ग और साफ़ रिकॉर्ड ही वह आधार है जिस पर किसी भी माध्यम में काम टिकता है। माध्यम बदल सकता है, ये आदतें हर जगह काम आती हैं।

## भुगतान सुरक्षा की व्यावहारिक जांच

काम शुरू करने से पहले यह लिखित रूप में तय करें कि काम क्या होगा, कितनी बार सुधार मिलेगा, अंतिम तिथि क्या है और भुगतान किस चरण पर होगा। बड़े काम को छोटे चरणों में बांटें, ताकि पहला चरण पूरा होने पर भुगतान मिले और दोनों पक्षों का भरोसा बने। प्लेटफ़ॉर्म के बाहर भुगतान करने का दबाव आए तो सावधान रहें, क्योंकि विवाद होने पर प्लेटफ़ॉर्म आपकी मदद नहीं कर पाएगा।

अपना बैंक खाता, पहचान पत्र या एक बार का कोड किसी ग्राहक को न भेजें। कोई व्यक्ति पहले पंजीकरण शुल्क, प्रशिक्षण शुल्क या सुरक्षा जमा मांगे तो काम स्वीकार न करें। असली ग्राहक काम के लिए पैसे देता है, काम देने के बदले पैसे नहीं मांगता। धोखाधड़ी की आशंका हो तो राष्ट्रीय साइबर अपराध पोर्टल https://www.cybercrime.gov.in/ पर शिकायत करें।

## कर और रिकॉर्ड की आदत

हर भुगतान की तिथि, ग्राहक का नाम, काम का विवरण और प्राप्त राशि एक साधारण तालिका में लिखते रहें। यह रिकॉर्ड आयकर विवरण भरते समय काम आता है और यह भी दिखाता है कि कौन सा काम वास्तव में लाभ दे रहा है। विदेशी ग्राहक से भुगतान मिले तो बैंक से प्राप्ति का प्रमाण संभालकर रखें। कर संबंधी नियम आपकी कुल आय और काम की प्रकृति पर निर्भर करते हैं, इसलिए आय बढ़ने पर आयकर विभाग की आधिकारिक जानकारी https://www.incometax.gov.in/ देखें या योग्य कर सलाहकार से सलाह लें।

मूल्य तय करते समय केवल समय न गिनें; सुधार, बैठक, सॉफ़्टवेयर खर्च और भुगतान मिलने में लगने वाला समय भी जोड़ें। बहुत कम मूल्य पर काम लेने से बाद में मूल्य बढ़ाना कठिन हो जाता है। अच्छा काम, समय पर सुपुर्दगी और साफ़ संवाद ही दोबारा काम मिलने का सबसे मजबूत आधार है।`,
    "freelance-in-india-5-platforms-that-actually-pay-in-2026",
  ),
  // DUPLICATE of long guide "ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka" — intentionally kept thin
  // (<400 words) so isIndexableBlogPost() noindexes it and the
  // sitemap excludes it. Do not expand; the guide covers this topic.
  T(
    "राशन कार्ड ऑनलाइन स्थिति और सुधार: राज्यवार बुनियादी जानकारी",
    "हर राज्य का अपना PDS पोर्टल होता है। अपना पोर्टल कैसे खोजें, स्थिति कैसे जांचें, सदस्य विवरण कैसे सुधारें और e-copy कैसे डाउनलोड करें।",
    "Government Services",
    "2026-03-26",
    `## Find the state-specific authority

Ration-card administration and corrections depend on the state or union territory. Start with the NFSA portal and the linked state food/civil-supplies service, rather than choosing the first search result. Confirm which authority handles your district and the exact correction.

## Prepare for the requested change

Adding a child, removing a deceased member, changing address and transferring a card are different requests. Use the current state form and evidence list; there is no national Form 3 or Form 4 that applies universally. An uploaded application is not the same as an updated beneficiary record.

## Illustrative member addition

A family checks its state service for adding a newborn, compares the birth record with the existing family details and submits the required documents. They save the reference and later inspect the updated record. They do not assume an e-copy is available in every state or that the entitlement changes immediately.

## Portability is a separate question

One Nation One Ration Card concerns eligible NFSA benefits through the applicable portability system. It is not a universal guarantee for every card or shop transaction. Confirm the current state arrangements and authentication options with the food department or fair-price shop.

## Resolve errors through official channels

Keep receipts, transaction details and complaint references if a benefit is denied or a correction remains pending. Do not pay an unofficial person to guarantee inclusion. The state department controls eligibility and processing; Bharat AI Sathi does not issue cards, decide quotas or confirm a universal completion time.`,
    "ration-card-online-status-and-correction-state-by-state-basics",
  ),
  T(
    "रोज़ के कंप्यूटर काम के 12 उपयोगी shortcut: अपने ऐप में सही कुंजियाँ कैसे खोजें और अभ्यास करें",
    "पता-पट्टी, बंद tab, खोज, undo और formatting-रहित paste जैसे कार्यों के shortcut अपने operating system और ऐप के अनुसार सत्यापित करके सीखें।",
    "Productivity",
    "2026-03-22",
    `कंप्यूटर पर रोज़ एक ही क्रिया बार-बार माउस से करना समय लेता है। Keyboard shortcut इसीलिए उपयोगी हैं, लेकिन एक सावधानी आवश्यक है: shortcut operating system, browser, keyboard layout और ऐप के अनुसार बदलते हैं। यह न मान लें कि हर Command कुंजी सीधे Ctrl से बदल जाएगी। सही विधि यह है कि जिस ऐप का आप वास्तव में उपयोग करते हैं, उसकी वर्तमान सहायता या shortcut सूची देखें, फिर एक-एक करके अभ्यास करें। यह मार्गदर्शिका सुविधा के लिए है; यह हर महीने बचने वाले घंटों का मापा हुआ दावा नहीं करती।

## बारह उपयोगी क्रियाएँ जिनके shortcut खोजें

नीचे बारह क्रियाएँ दी गई हैं। प्रत्येक के लिए अपने ऐप में सही कुंजी खोजकर नोट करें। पहली, browser की पता-पट्टी पर ध्यान ले जाना, ताकि नया पता लिखने के लिए माउस न उठाना पड़े। दूसरी, बंद हुआ tab फिर खोलना। तीसरी, वर्तमान पृष्ठ में पाठ खोजना। चौथी, अगले tab पर जाना। पाँचवीं, खुले window के बीच बदलना। छठी, ऐप की shortcut सहायता खोलना, जिससे बाकी कुंजियाँ वहीं मिल जाती हैं।

सातवीं क्रिया है undo, यानी पिछला संपादन वापस लेना। आठवीं है redo, यानी वापस लिया गया संपादन फिर लागू करना। नौवीं, जहाँ समर्थित हो वहाँ बिना पुरानी formatting के paste करना, ताकि दूसरे स्थान से आया पाठ आपके दस्तावेज़ का रूप न बिगाड़े। दसवीं, चुने हुए पाठ पर link लगाना। ग्यारहवीं, पर्दे के चुने हुए भाग की तस्वीर लेना। बारहवीं, ऐप या दस्तावेज़ के भीतर खोज करना।

इन बारह में से सभी आपके लिए समान रूप से उपयोगी नहीं होंगे। जो क्रिया आप रोज़ करते हैं, उसी का shortcut पहले सीखें। एक साथ बारह रटने से कोई भी याद नहीं रहता।

## Browser का एक काल्पनिक उदाहरण

मान लें आप लेख लिखते समय संदर्भ वाला tab गलती से बंद कर देते हैं। कई desktop browser में Ctrl+Shift+T, या macOS पर Command+Shift+T, हाल में बंद हुआ tab फिर खोलता है। अपने browser में इसकी पुष्टि करें और फिर खुले पते को सत्यापित करके ही उसे स्रोत के रूप में उपयोग करें। यह भी याद रखें कि private browsing window किसी साइट के लिए आपको हर पक्ष से गुमनाम नहीं बनाती; उसका दायरा सीमित होता है।

इसी प्रकार पता-पट्टी और पृष्ठ-खोज के shortcut लंबे दस्तावेज़ या कई tab के साथ काम करते समय बार-बार काम आते हैं। अभ्यास के लिए कोई गैर-महत्वपूर्ण दस्तावेज़ या पृष्ठ चुनें, ताकि गलती से कुछ बिगड़े नहीं।

## महँगी गलतियों से बचें

Delete, send या publish जैसे shortcut महत्वपूर्ण सामग्री पर परीक्षण करके न सीखें। यह भी ध्यान रखें कि ध्यान किस खाने में है; वही कुंजियाँ अलग स्थान पर अलग क्रिया कर सकती हैं। उदाहरण के लिए, किसी पाठ-खाने में काम करने वाली कुंजी किसी अन्य नियंत्रण पर दूसरा परिणाम दे सकती है।

Text expansion, यानी छोटे संकेत से लंबा वाक्यांश लिखना, दोहराए जाने वाले पाठ में समय बचा सकता है। लेकिन साझा snippets में पासवर्ड, OTP या ग्राहक की पहचान जानकारी कभी न रखें। सुविधा के नाम पर संवेदनशील जानकारी को ऐसे स्थान पर रखना जहाँ अन्य लोग पहुँच सकें, जोखिम है।

## अपनी छोटी संदर्भ सूची बनाएँ

अपने उपकरण पर काम करने वाले पाँच shortcut लिखकर रख लें और सामान्य काम के दौरान उनका अभ्यास करें। जब वे बिना सोचे होने लगें, तब अगले पाँच जोड़ें। यदि सहकर्मी दूसरा keyboard उपयोग करते हैं, तो सूची उनके लिए भी सुलभ रखें और अंतर स्पष्ट लिखें।

Shortcut का उद्देश्य दिखावा नहीं, घर्षण घटाना है। जो कुंजी आपके रोज़ के काम को आसान करे वही मूल्यवान है, चाहे वह सूची में किसी भी स्थान पर हो। अपने ऐप की सहायता से सत्यापित करें, छोटे कदमों में अभ्यास करें और संवेदनशील जानकारी को सुविधा से अलग रखें। सप्ताह में एक बार अपनी सूची देखें और जो shortcut अब भी याद नहीं होता, उसे हटाकर वही रखें जिसका उपयोग सच में होता है। यही छोटी और ईमानदार सूची लंबे समय तक काम आती है।

## अभ्यास का आसान तरीका

एक साथ बारह शॉर्टकट याद करने की कोशिश न करें। हर सप्ताह केवल दो शॉर्टकट चुनें और उन्हें अपने असली काम में इस्तेमाल करें। उदाहरण के लिए, पहले सप्ताह प्रतिलिपि बनाना और चिपकाना बिना माउस के करें, दूसरे सप्ताह खोज और पूर्ववत करना सीखें। जब उंगलियां बिना सोचे चलने लगें, तब अगले दो शॉर्टकट जोड़ें। इस तरह एक महीने में आठ शॉर्टकट आपकी आदत बन जाएंगे।

हर ऐप के अपने शॉर्टकट भी होते हैं। ब्राउज़र में नया टैब खोलना, बंद टैब वापस लाना और पते की पट्टी पर जाना रोज़ काम आता है। दस्तावेज़ लिखते समय मोटे अक्षर, सहेजना और खोजना उपयोगी रहता है। Microsoft के आधिकारिक सहायता पृष्ठ https://support.microsoft.com/ पर अपने ऐप के शॉर्टकट की सूची देखकर केवल वही चुनें जो आपके काम से जुड़े हों।

## जब शॉर्टकट काम न करे

कभी-कभी वही कुंजी संयोजन किसी दूसरे ऐप में अलग काम करता है, या कीबोर्ड की भाषा बदल जाने से अक्षर बदल जाते हैं। ऐसी स्थिति में पहले यह देखें कि सही विंडो सक्रिय है या नहीं, फिर कीबोर्ड भाषा जांचें। लैपटॉप पर कुछ कुंजियां Fn कुंजी के साथ काम करती हैं, इसलिए निर्माता की पुस्तिका में वह संयोजन देख लें।

शॉर्टकट का उद्देश्य गति के साथ-साथ थकान घटाना भी है। यदि किसी संयोजन से उंगलियों में खिंचाव होता है तो उसे छोड़कर माउस या मेनू का उपयोग करें। सही मुद्रा, बीच-बीच में विराम और स्क्रीन से दूरी, ये बातें किसी भी शॉर्टकट से अधिक महत्वपूर्ण हैं। धीरे-धीरे बनी आदत ही लंबे समय तक काम आती है।`,
    "the-12-shortcuts-every-knowledge-worker-in-india-should-know",
  ),
  T(
    "आगे भेजने से पहले AI से बनी भ्रामक जानकारी कैसे पहचानें: परिवार के समूह के लिए व्यावहारिक जाँच",
    "केवल तस्वीर देखकर निर्णय न लें; दावे का स्रोत, तारीख और संदर्भ जाँचें, अनिश्चित और खंडित में अंतर रखें और जिम्मेदारी से रिपोर्ट करें।",
    "Cyber Security",
    "2026-03-18",
    `परिवार के WhatsApp समूह में कोई चौंकाने वाली तस्वीर या वीडियो आता है और तुरंत आगे भेजने का मन करता है। यही वह क्षण है जहाँ रुकना सबसे आवश्यक है। भ्रामक जानकारी की जाँच का पहला नियम यह है कि केवल यह न देखें कि सामग्री AI से बनी है या नहीं; पहले यह देखें कि दावा क्या है और वह सच है या नहीं। असली तस्वीर पर झूठा caption लग सकता है, और AI से बनी तस्वीर किसी स्पष्ट रूप से काल्पनिक कहानी का चित्रण भी हो सकती है। तस्वीर की गुणवत्ता देखकर सत्य का अनुमान न लगाएँ, और हर अपरिचित तस्वीर को बनावटी भी न मान लें।

## पहले दावे को स्पष्ट शब्दों में लिखें

जाँच की शुरुआत दावे को एक वाक्य में लिखने से करें: क्या कहा जा रहा है, किसके बारे में, किस स्थान और किस तारीख के बारे में। अक्सर forwarded संदेश में यही मूल जानकारी गायब होती है और केवल भावना रहती है। यदि स्रोत, तारीख और स्थान ही नहीं हैं, तो संदेश को सत्य मानकर आगे बढ़ाने का कोई आधार नहीं है।

भावनात्मक भाषा भी एक संकेत है। जो संदेश गुस्सा, डर या तुरंत कार्रवाई का दबाव बनाए, वह अक्सर जाँच से पहले साझा करवाने के लिए बनाया जाता है। दबाव जितना अधिक हो, रुककर जाँच उतनी ही आवश्यक है।

## जाँच का व्यावहारिक क्रम

पहले सबसे पुराना उपलब्ध स्रोत खोजें। फिर पूरा संदर्भ देखें, केवल कटा हुआ हिस्सा नहीं। दावे से संबंधित आधिकारिक बयान खोजें। Reverse-image search किसी तस्वीर के पुराने उपयोग को दिखा सकता है, जिससे पता चलता है कि तस्वीर किसी अन्य घटना की है। यदि संदेश किसी सरकारी अंतिम तिथि के बारे में है, तो जारी करने वाले विभाग की सूचना सीधे देखें, forwarded तस्वीर पर निर्भर न रहें।

यह भी समझें कि किसी समाचार में चौबीस घंटे के भीतर कवरेज न मिलना झूठ का प्रमाण नहीं है। इसी प्रकार, कई समूहों में एक ही संदेश घूमना सत्य का प्रमाण नहीं है; वह केवल प्रसार का प्रमाण है।

## परिवार-समूह का एक काल्पनिक उदाहरण

मान लें forwarded तस्वीर कहती है कि किसी सरकारी आवेदन की अंतिम तिथि आज रात है। एक पाठक विभाग की सूचना देखता है और पाता है कि अंतिम तिथि अलग है। वह सूचना का link साझा करता है और अंतर समझाता है, बिना निजी फ़ोन नंबर फिर से डाले और बिना भेजने वाले का अपमान किए। यह तरीका दो काम करता है: सही जानकारी पहुँचती है और संबंध भी नहीं बिगड़ता। समूह में सुधार करते समय व्यक्ति पर नहीं, दावे पर ध्यान रखें।

## अनिश्चित और खंडित में अंतर रखें

यदि मूल स्रोत न मिले, तो कहें कि दावा असत्यापित है। यदि पुराना स्रोत सिद्ध करे कि caption की तारीख गलत है, तो वही विशिष्ट त्रुटि समझाएँ। यह दावा न करें कि reverse search या कोई detector पूरी कहानी को गढ़ा हुआ सिद्ध कर देता है, जब वह केवल तस्वीर का पुनः उपयोग दिखाता है। सटीक भाषा विश्वास बनाए रखती है; बढ़ा-चढ़ाकर किया गया खंडन भी उतना ही हानिकारक हो सकता है जितना झूठा दावा।

AI detector के परिणामों को भी अंतिम निर्णय न मानें। वे संकेत दे सकते हैं, प्रमाण नहीं। निर्णय स्रोत, संदर्भ और आधिकारिक जानकारी के मेल से होना चाहिए।

## जिम्मेदारी से रिपोर्ट करें

प्लेटफ़ॉर्म के वर्तमान रिपोर्ट विकल्प और संबंधित प्राधिकरण का उपयोग करें। PIB Fact Check का दायरा सरकार से जुड़े विषयों के लिए विशिष्ट है; वह हर निजी या राजनीतिक दावे का सार्वभौमिक तथ्य-जाँचकर्ता नहीं है। किसी असत्यापित संपर्क नंबर को रिपोर्ट सेवा बताकर न घुमाएँ।

अंत में सरल नियम याद रखें: साझा करने से पहले रुकें, दावा लिखें, स्रोत खोजें, आधिकारिक जानकारी से मिलाएँ और सुधार के लिए link संभालकर रखें। यदि जाँच पूरी न हो सके, तो आगे न भेजना ही सही निर्णय है। एक संदेश कम भेजने से कोई हानि नहीं होती, लेकिन गलत संदेश आगे भेजने से कई लोगों का समय, पैसा या विश्वास टूट सकता है।

## परिवार के समूह में शांति से सुधार कैसे करें

गलत जानकारी भेजने वाले व्यक्ति को समूह में शर्मिंदा न करें। पहले निजी संदेश में बताएं कि आपने आधिकारिक स्रोत पर जांच की और जानकारी पुरानी या गलत निकली। फिर समूह में केवल सही जानकारी और उसका स्रोत भेजें, ताकि बाकी सदस्य भी जांच का तरीका सीखें। राष्ट्रीय साइबर अपराध पोर्टल https://www.cybercrime.gov.in/ पर धोखाधड़ी वाले संदेशों की शिकायत का तरीका दिया गया है।

कुछ संदेश जानबूझकर डर या गुस्सा पैदा करते हैं, ताकि आप बिना सोचे आगे भेज दें। शीर्षक में बड़े अक्षर, अत्यधिक विस्मयादिबोधक चिह्न और तुरंत भेजने का दबाव, ये तीनों संकेत हों तो रुककर जांच अवश्य करें। असली सरकारी सूचना में विभाग का नाम, तिथि और आधिकारिक वेबसाइट का पता स्पष्ट होता है।

## तस्वीर और वीडियो की जांच

पुरानी तस्वीर को नई घटना बताकर भेजना सबसे आम चाल है। तस्वीर में दिखने वाले बोर्ड, मौसम, कपड़े और वाहन की नंबर प्लेट से स्थान और समय का अंदाज़ा लगाएं। वीडियो में आवाज़ और होंठों की गति का मेल, चेहरे के किनारे और पृष्ठभूमि में अजीब बदलाव देखें। फिर भी संदेह रहे तो उसे आगे न भेजें; न भेजना, गलत भेजने से हमेशा बेहतर है।

घर के बुज़ुर्गों के लिए एक सरल नियम बनाएं: पैसे, दवा, नौकरी या सरकारी योजना से जुड़ा कोई भी संदेश पहले परिवार के किसी सदस्य को दिखाएं। यह एक आदत अधिकांश धोखाधड़ी रोक देती है।`,
    "how-to-spot-ai-generated-misinformation-before-you-share-it",
  ),
];

import { GUIDE_POSTS_A } from "./blog-guides-a";
import { GUIDE_POSTS_B } from "./blog-guides-b";
import { GUIDE_POSTS_C } from "./blog-guides-c";
import { GUIDE_POSTS_D } from "./blog-guides-d";
import { GUIDE_POSTS_E } from "./blog-guides-e";
import { GUIDE_POSTS_F } from "./blog-guides-f";

const SOURCE_LINKS = {
  ai: { title: "OpenAI: prompt design guidance", url: "https://developers.openai.com/api/docs/guides/prompt-engineering" },
  pan: { title: "Income Tax Department: Instant e-PAN FAQ", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/Instant%20e-PAN-faq" },
  itr: { title: "Income Tax Department: ITR-1 eligibility and year-specific changes", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ITR1-FAQ" },
  verify: { title: "Income Tax Department: 30-day verification FAQ", url: "https://www.incometax.gov.in/iec/foportal/itr-v-faqs" },
  gst: { title: "CBIC: interstate service registration exemption", url: "https://cbic-gst.gov.in/hindi/pdf/integrated-tax/10_2017_IT.pdf" },
  gstGuide: { title: "GST Council: registration guide", url: "https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration%5Funder%5FGST%5FLaw%5Fnew.pdf" },
  voter: { title: "Election Commission: current Form 8", url: "https://voters.eci.gov.in/formspdf/Form_8_English.pdf" },
  kisan: { title: "PM-KISAN: Know Your Status", url: "https://pmkisan.gov.in/beneficiarystatus_new.aspx" },
  health: { title: "National Health Authority: PM-JAY", url: "https://nha.gov.in/PM-JAY" },
  senior: { title: "NHA: senior-citizen coverage FAQ", url: "https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf" },
  passport: { title: "Passport Seva: document advisor", url: "https://portal1.passportindia.gov.in/AppOnlineProject/docAdvisorSecure/attachmentAdvFresh" },
  passportFee: { title: "Passport Seva: fee calculator", url: "https://portal2.passportindia.gov.in/AppOnlineProject/fee/feeInput" },
  savings: { title: "National Savings Institute: Sukanya Samriddhi", url: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89" },
  upi: { title: "NPCI: fraud awareness", url: "https://www.npci.org.in/fraud-awareness" },
  cyber: { title: "National Cybercrime Reporting Portal", url: "https://www.cybercrime.gov.in/" },
  digi: { title: "DigiLocker: issuer-provided digital documents", url: "https://www.digilocker.gov.in/" },
  react: { title: "React: Thinking in React", url: "https://react.dev/learn/thinking-in-react" },
  search: { title: "Google: current Search Console reports", url: "https://support.google.com/webmasters/answer/9133276?hl=en" },
  vitals: { title: "Google: Core Web Vitals thresholds", url: "https://web.dev/articles/defining-core-web-vitals-thresholds" },
  services: { title: "National Government Services Portal", url: "https://services.india.gov.in/" },
  nfsa: { title: "National Food Security Portal", url: "https://nfsa.gov.in/" },
};

function reviewCorePost(post: BlogPost): BlogPost {
  let sources = [SOURCE_LINKS.ai];
  const slug = post.slug;
  if (slug.startsWith("pan-card")) sources = [SOURCE_LINKS.pan];
  else if (slug.includes("itr-1")) sources = [SOURCE_LINKS.itr, SOURCE_LINKS.verify];
  else if (slug.includes("gst-for")) sources = [SOURCE_LINKS.gst, SOURCE_LINKS.gstGuide];
  else if (slug.startsWith("voter-id") || slug.includes("elections")) sources = [SOURCE_LINKS.voter];
  else if (slug.startsWith("pm-kisan")) sources = [SOURCE_LINKS.kisan];
  else if (slug.startsWith("ayushman")) sources = [SOURCE_LINKS.health, SOURCE_LINKS.senior];
  else if (slug.startsWith("passport")) sources = [SOURCE_LINKS.passport, SOURCE_LINKS.passportFee];
  else if (slug.startsWith("sukanya")) sources = [SOURCE_LINKS.savings];
  else if (slug.includes("upi")) sources = [SOURCE_LINKS.upi, SOURCE_LINKS.cyber];
  else if (slug.includes("kids-online")) sources = [SOURCE_LINKS.cyber, { title: "MeitY: digital safety guidance", url: "https://www.meity.gov.in/" }];
  else if (slug.includes("misinformation")) sources = [SOURCE_LINKS.cyber];
  else if (slug.includes("ai-in-indian-classrooms")) sources = [{ title: "NCERT: official resources", url: "https://ncert.nic.in/" }, { title: "Ministry of Education, Government of India", url: "https://www.education.gov.in/" }];
  else if (slug.startsWith("10-chatgpt-alternatives")) sources = [{ title: "NIST: AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" }, { title: "MeitY, Government of India", url: "https://www.meity.gov.in/" }];
  else if (slug.startsWith("digital-india")) sources = [SOURCE_LINKS.digi];
  else if (slug.includes("react-app")) sources = [SOURCE_LINKS.react];
  else if (slug.includes("web-vitals")) sources = [SOURCE_LINKS.vitals];
  else if (slug.includes("search-console")) sources = [SOURCE_LINKS.search];
  else if (slug.startsWith("ration-card")) sources = [SOURCE_LINKS.nfsa];
  else if (slug.includes("csc-centre")) sources = [{ title: "Common Services Centres: official portal", url: "https://csc.gov.in/" }, SOURCE_LINKS.services];
  else if (slug.includes("government-job")) sources = [SOURCE_LINKS.services];
  else if (slug.includes("laptop-buying")) sources = [{ title: "Department of Consumer Affairs: consumer rights", url: "https://consumeraffairs.gov.in/" }];
  else if (slug.includes("12-shortcuts")) sources = [{ title: "Microsoft Support: keyboard shortcuts", url: "https://support.microsoft.com/" }];
  else if (slug.startsWith("freelance")) sources = [SOURCE_LINKS.cyber, { title: "Income Tax Department", url: "https://www.incometax.gov.in/" }];
  else if (slug.startsWith("aadhaar")) sources = [{ title: "UIDAI: update fees", url: "https://www.uidai.gov.in/images/Aadhaar_Enrolment__and__Update__-__English.pdf" }];
  const isHindi = /[\u0900-\u097F]/.test(post.title);
  const title = isHindi ? post.title
    : slug.startsWith("10-chatgpt-alternatives") ? "How to compare AI assistants for Hindi, study and coding tasks"
    : slug.startsWith("freelance-in") ? "Freelance platforms in India: compare scope, fees and payment terms"
    : slug.startsWith("how-indian-small") ? "How Indian small businesses can test AI on everyday tasks"
    : post.title;
  const description = /[\u0900-\u097F]/.test(post.description)
    ? post.description
    : post.body.split(/\n\n+/).find((block) => !block.startsWith("## "))?.slice(0, 155) ?? post.description;
  return { ...post, title, description, updated: "2027-01-01", sources, readMinutes: Math.max(2, Math.ceil(post.body.split(/\s+/).length / 200)) };
}

// Official/professional sources for long guides that shipped without a
// sources field, chosen by topic so readers can verify fees, dates and
// rules at the issuing authority instead of trusting social-media claims.
function guideSources(post: BlogPost): BlogPost {
  if (post.sources?.length) return post;
  const slug = post.slug;
  const src = (title: string, url: string) => ({ title, url });
  let sources: { title: string; url: string }[];
  if (slug.includes("youtube-thumbnail") || slug.includes("youtube-shorts"))
    sources = [src("YouTube Help: upload and thumbnail guidance", "https://support.google.com/youtube/")];
  else if (slug.includes("ayushman")) sources = [SOURCE_LINKS.health, SOURCE_LINKS.senior];
  else if (slug.includes("driving-licence"))
    sources = [src("Parivahan Sewa: driving licence services", "https://parivahan.gov.in/")];
  else if (slug.includes("voter-id")) sources = [SOURCE_LINKS.voter];
  else if (slug.includes("janam-praman") || slug.includes("birth-certificate"))
    sources = [src("Civil Registration System: birth registration", "https://dc.crsorgi.gov.in/")];
  else if (slug.includes("ration-card")) sources = [SOURCE_LINKS.nfsa];
  else if (slug.includes("upi") || slug.includes("online-fraud") || slug.includes("hack-hone"))
    sources = [SOURCE_LINKS.upi, SOURCE_LINKS.cyber];
  else if (slug.includes("google-sheets"))
    sources = [src("Google Docs Editors Help: Sheets functions", "https://support.google.com/docs/"), src("Microsoft Support: Excel formulas", "https://support.microsoft.com/")];
  else if (slug.includes("scholarship"))
    sources = [src("National Scholarship Portal", "https://scholarships.gov.in/")];
  else if (slug.includes("pm-awas"))
    sources = [src("PMAY-Urban: official portal", "https://pmaymis.gov.in/")];
  else if (slug.includes("aadhaar"))
    sources = [src("UIDAI: Aadhaar services", "https://uidai.gov.in/")];
  else if (slug.includes("pan-card")) sources = [SOURCE_LINKS.pan];
  else if (slug.includes("passport")) sources = [SOURCE_LINKS.passport, SOURCE_LINKS.passportFee];
  else if (slug.includes("gst")) sources = [SOURCE_LINKS.gst, SOURCE_LINKS.gstGuide];
  else if (slug.includes("digital-india")) sources = [SOURCE_LINKS.digi, SOURCE_LINKS.services];
  else if (slug.includes("whatsapp") && slug.includes("marketing"))
    sources = [src("WhatsApp Business Help Centre", "https://faq.whatsapp.com/")];
  else if (slug.includes("career") || slug.includes("interview") || slug.includes("resume"))
    sources = [src("National Career Service", "https://www.ncs.gov.in/")];
  else if (slug.includes("small-business"))
    sources = [src("Ministry of MSME", "https://msme.gov.in/")];
  else if (slug.includes("pdf"))
    sources = [src("Adobe Acrobat Help: working with PDFs", "https://helpx.adobe.com/acrobat.html")];
  else if (slug.includes("sarkari") || slug.includes("documents-taiyar") || slug.includes("photo-signature") || slug.includes("ghar-baithe"))
    sources = [SOURCE_LINKS.services];
  else if (slug.includes("data-kaise-surakshit") || slug.includes("privacy"))
    sources = [SOURCE_LINKS.cyber, src("MeitY: digital safety guidance", "https://www.meity.gov.in/")];
  else sources = [SOURCE_LINKS.ai];
  return { ...post, sources };
}

export const BLOG_POSTS: BlogPost[] = [
  ...GUIDE_POSTS_F.map(guideSources),
  ...GUIDE_POSTS_E.map(guideSources),
  ...GUIDE_POSTS_C.map(guideSources),
  ...GUIDE_POSTS_D.map(guideSources),
  ...GUIDE_POSTS_A.map(guideSources),
  ...GUIDE_POSTS_B.map(guideSources),
  ...CORE_POSTS.map(reviewCorePost),
];

export const BLOG_CATEGORIES = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

// Thin posts stay readable for visitors but are kept out of search indexes
// and the sitemap until their body is expanded, so short pages do not drag
// down the site's content quality in AdSense/Search reviews. The post route
// (robots meta) and the sitemap share this threshold so they cannot drift.
export const BLOG_INDEX_MIN_WORDS = 400;

export function blogBodyWordCount(body: string): number {
  const trimmed = body.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function isIndexableBlogPost(post: Pick<BlogPost, "body">): boolean {
  return blogBodyWordCount(post.body) >= BLOG_INDEX_MIN_WORDS;
}
