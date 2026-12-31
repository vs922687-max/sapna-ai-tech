// Bharat AI Sathi — long-form editorial guides (part C).

import type { BlogPost } from "./blog-posts";

const SLUG_OVERRIDES: Record<string, string> = {
  "हिंदी में AI का उपयोग कैसे करें: शुरुआती लोगों के लिए चरण-दर-चरण मार्गदर्शिका": "ai-ko-hindi-mein-kaise-use-karein-beginners-ke-liye-step-by-step-guide",
  "भारत में छात्रों के लिए सर्वश्रेष्ठ AI टूल: पढ़ाई, नोट्स और परीक्षा की तैयारी (2026)": "students-ke-liye-best-ai-tools-india-mein-padhai-notes-aur-exam-prep-2026",
  "AI से रिज़्यूमे कैसे लिखें: फ्रेशर्स और नौकरी बदलने वालों के लिए उदाहरण": "ai-se-resume-kaise-likhein-freshers-aur-job-switchers-ke-liye-examples-ke-saath",
  "छोटे व्यवसायों के लिए AI: किराना दुकानों, बुटीक और स्थानीय सेवाओं के लिए व्यावहारिक मार्गदर्शिका": "small-business-ke-liye-ai-kirana-boutique-aur-local-services-ka-practical-playbook",
  "सरकारी योजनाएँ समझें: PM Kisan, Ayushman Bharat, PMAY, Mudra और Sukanya Samriddhi": "sarkari-yojanayein-explained-pm-kisan-ayushman-bharat-pmay-mudra-aur-sukanya-samriddhi-ek-jagah",
};
const G = (
  title: string,
  description: string,
  category: BlogPost["category"],
  date: string,
  readMinutes: number,
  body: string,
  author = "Bharat AI Sathi Editorial",
): BlogPost => ({
  slug: SLUG_OVERRIDES[title] ?? title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
  title,
  description,
  category,
  author,
  date,
  readMinutes,
  body: body.trim(),
});

export const GUIDE_POSTS_C: BlogPost[] = [
  G(
    "हिंदी में AI का उपयोग कैसे करें: शुरुआती लोगों के लिए चरण-दर-चरण मार्गदर्शिका",
    "हिंदी में AI से सवाल पूछने, संदेश लिखने और सीखने की शुरुआती मार्गदर्शिका, कॉपी किए जा सकने वाले उदाहरणों के साथ।",
    "Artificial Intelligence",
    "2026-11-12",
    6,
    `हिंदी में AI का उपयोग करने के लिए परफ़ेक्ट English, coding या महँगा course ज़रूरी नहीं है। आप अपना सवाल Roman Hindi, देवनागरी या दोनों भाषाओं के मेल में लिख सकते हैं। सबसे काम की शुरुआत किसी असली, छोटे काम से होती है: office का संदेश सुधारना, मुश्किल paragraph समझना, या दुकान के लिए विनम्र जवाब बनाना। AI को सहायक समझिए, अंतिम अधिकार नहीं।

इस मार्गदर्शिका में हम पहली बातचीत से लेकर जवाब की जाँच करने तक का व्यावहारिक तरीका देखेंगे। Bharat AI Sathi का AI Chat (/chat) एक शुरुआती बिंदु हो सकता है; किसी भी tool में उपलब्ध विकल्प और उपयोग की शर्तें पहले देखिए। **हिंदी में सवाल पूछना बिल्कुल ठीक है**, लेकिन सही संदर्भ देना और निजी जानकारी बचाना भाषा चुनने जितना ही महत्वपूर्ण है।

## हिंदी में AI से क्या करवा सकते हैं

AI text का draft, सारांश, व्याख्या और विचार बनाने में उपयोगी है। मान लीजिए आपको school में छुट्टी की application देनी है। आप वजह, dates और प्राप्तकर्ता बताकर सरल application का draft माँग सकते हैं। लेकिन AI आपकी तरफ़ से school को application भेज चुका है, ऐसा न मानिए। Draft बनाना और असल में कार्रवाई करना अलग चीज़ें हैं।

### Roman Hindi या देवनागरी कैसे चुनें

जिस script में आप सहज हैं उसी में लिखिए। Roman Hindi में एक शब्द कई तरह लिखा जा सकता है, इसलिए अस्पष्ट बात को दोबारा समझाइए। अगर model ने "कल" को yesterday समझा, जब आप tomorrow कहना चाहते थे, तो exact date लिख दीजिए। भाषा से ज़्यादा स्पष्टता मायने रखती है।

### English शब्दों का ज़बरदस्ती अनुवाद न करें

Bank statement, spreadsheet और interview जैसे आम शब्द English में रखना स्वाभाविक है। आप कह सकते हैं: हिंदी में समझाओ, लेकिन technical terms English में रखो और उनका सरल अर्थ बताओ। Translator (/translator) को भाषा सहायता के लिए देख सकते हैं; महत्वपूर्ण कानूनी या चिकित्सा शब्दावली की जाँच योग्य व्यक्ति से कराइए।

## पहला सवाल: चार चीज़ें ज़रूर बताएँ

अच्छे prompt में काम, संदर्भ, पाठक और output का format होता है। सिर्फ़ "अच्छा संदेश लिखो" कहने से सामान्य जवाब मिल सकता है। इसके बदले बताइए कि संदेश किसलिए है, किसे भेजना है, क्या जानकारी पक्की है और कितना छोटा रखना है। शुरुआत में लंबा prompt लिखने की ज़रूरत नहीं; दो साफ़ वाक्य भी काफ़ी हो सकते हैं।

- काम: customer के delivery सवाल का जवाब draft करो।
- संदर्भ: parcel dispatch हुआ है, delivery date अभी confirm नहीं है।
- पाठक: हिंदी बोलने वाला customer, लहजा सम्मानजनक रखो।
- Format: तीन छोटे वाक्य, कोई पक्का delivery वादा नहीं।

### कॉपी करने योग्य शुरुआती prompt

मुझे अपने manager को छुट्टी के लिए संदेश लिखना है। वजह निजी काम है, dates मैं बाद में भरूँगा। Roman Hindi में दो विनम्र versions दो, हर version छोटा हो। कोई चिकित्सा कारण या emergency ख़ुद से मत जोड़ो। जहाँ जानकारी missing हो वहाँ square brackets में placeholder रखो।

इस prompt का फ़ायदा यह है कि AI को बनावटी वजह गढ़ने की अनुमति नहीं मिलती। Output आने के बाद अपनी dates भरिए और लहजा जाँचिए। अगर आप सामान्यतः "sir" नहीं बोलते, तो ज़बरदस्ती औपचारिक भाषा रखने की ज़रूरत नहीं। संदेश आपका लगना चाहिए, machine का नहीं।

## जवाब को बातचीत में बेहतर बनाइए

पहला जवाब अंतिम version नहीं होता। आप follow-up में बोल सकते हैं: इसे आधा छोटा करो, मुश्किल शब्द हटाओ, एक उदाहरण जोड़ो, या पहले मान्यताएँ बताओ। एक ही बार में दस अलग काम देने के बजाय पहले व्याख्या, फिर उदाहरण, फिर अंतिम draft माँगना शुरुआती लोगों के लिए आसान रहता है।

अगर जवाब ग़लत दिशा में चला गया, तो बस दोबारा वही सवाल न दोहराइए। बताइए कि क्या ग़लत था: मुझे personal loan नहीं, school scholarship समझनी है। नई बातचीत तब उपयोगी है जब पुराना संदर्भ बार-बार बाधा बन रहा हो। हर महत्वपूर्ण अनुरोध में ज़रूरी तथ्य दोबारा देना भी मदद करता है।

- इस व्याख्या को class eight के student के स्तर पर लिखो।
- पहले मुझसे तीन clarification questions पूछो।
- सिर्फ़ मेरी दी हुई जानकारी से draft बनाओ।
- जिस बात पर sure नहीं हो, उसे स्पष्ट रूप से अनिश्चित बताओ।

## AI की बात जाँचने का सीधा तरीका

AI आत्मविश्वास भरे लहजे में ग़लत जवाब भी दे सकता है। हिंदी में धाराप्रवाह जवाब मिलना सही होने की गारंटी नहीं है। सरकारी पात्रता, exam dates, दवाई, tax और bank charges पर आधिकारिक जानकारी देखिए। अगर tool कोई source का नाम बताता है, तो उस source को ख़ुद खोलकर संबंधित page और date जाँचिए; सिर्फ़ नाम देखकर भरोसा मत कीजिए।

गणना हो तो calculator या spreadsheet से कुल मिलाइए। अनुवाद हो तो नाम, numbers, dates और नकारात्मक शब्दों जैसे "नहीं" को मूल से मिलाइए। एक छोटा शब्द छूटने से अर्थ उल्टा हो सकता है। चिकित्सा लक्षणों या कानूनी विवाद में AI से बुनियादी व्याख्या लेना और पेशेवर सलाह लेना अलग बातें हैं।

एक उपयोगी जाँच की आदत है: जवाब में से तीन तथ्यात्मक दावे अलग लिखिए। हर दावे के सामने नोट कीजिए कि आपने उसे कहाँ confirm किया। जो confirm न हो उसे publish, forward या application में उपयोग मत कीजिए। परिवार के WhatsApp group में भेजने से पहले भी यही अनुशासन रखिए।

## Privacy और सुरक्षा: क्या share नहीं करना

Aadhaar number, OTP, password, bank login, पूरी medical report और किसी और के निजी documents सार्वजनिक AI chat में मत डालिए। Sample बनाने के लिए काल्पनिक नाम और masked details उपयोग करें। Office document upload करने से पहले employer की policy देखिए। Chat delete कर देने का मतलब हर service में तुरंत स्थायी deletion नहीं होता।

AI से बने संदेश में payment link या phone number आए तो आँख बंद करके उपयोग न करें। आपने जो verified contact दिया था उसी से मिलाइए। कोई chatbot अगर job, subsidy या prize के बदले OTP माँगे, तो बातचीत रोक दीजिए। Tool की privacy settings, retention policy और permissions समझना भी बुनियादी digital literacy का हिस्सा है।

## सात दिन की सरल अभ्यास योजना

अभ्यास का लक्ष्य हर रोज़ नया app खोलना नहीं, एक दोहराई जा सकने वाली आदत बनाना है। छोटी notebook में काम, prompt, ग़लती और अंतिम सुधार लिखिए। इससे आपको पता चलेगा कि कौन-सा निर्देश बार-बार काम आता है। संवेदनशील सामग्री के बदले सार्वजनिक या ख़ुद लिखा sample उपयोग कीजिए, ताकि सीखने के चक्कर में privacy से समझौता न हो।

- दिन एक: अपने लिखे paragraph को सरल हिंदी में बदलवाइए।
- दिन दो: विनम्र reminder के दो versions बनवाइए।
- दिन तीन: मुश्किल शब्द का उदाहरण के साथ अर्थ पूछिए।
- दिन चार: एक गणना की स्वतंत्र जाँच कीजिए।
- दिन पाँच: अस्पष्ट prompt को संदर्भ देकर बेहतर कीजिए।
- दिन छह: जवाब में बिना आधार के दावे ढूँढिए।
- दिन सात: अपना दोबारा उपयोग होने वाला prompt template save कीजिए।

हर अभ्यास के बाद पूछिए: क्या इस output को बिना समझे भेजना सुरक्षित होता? अगर जवाब नहीं है, तो आपने सही सीखने का बिंदु पकड़ा है। AI की गति तभी काम आती है जब editing और जाँच की ज़िम्मेदारी आप रखते हैं। धीरे शुरू करना, अनावश्यक प्रयोग से बेहतर हो सकता है।

## निष्कर्ष

हिंदी में AI का उपयोग करना किसी विशेष शब्दावली की परीक्षा नहीं है। साफ़ सवाल, पर्याप्त संदर्भ, छोटे follow-ups और स्वतंत्र जाँच से शुरुआत कीजिए। अपनी privacy बचाइए और अंतिम जवाब को अपनी समझ से approve कीजिए। अच्छा AI workflow वही है जो आपको ज़्यादा सक्षम बनाए, बिना सोचे निर्भर नहीं।`,
  ),
  G(
    "भारत में छात्रों के लिए सर्वश्रेष्ठ AI टूल: पढ़ाई, नोट्स और परीक्षा की तैयारी (2026)",
    "भारतीय छात्रों के लिए पढ़ाई के नोट्स, सारांश, अभ्यास और परीक्षा की तैयारी हेतु उपयोगी AI टूल, हर एक की ईमानदार सीमाओं के साथ।",
    "Education",
    "2026-11-11",
    6,
    `छात्रों के लिए सर्वश्रेष्ठ AI tool वही है जो उनकी सीखने की समस्या हल करे, न कि बस सबसे प्रभावशाली जवाब लिखे। किसी को chapter समझना है, किसी को बिखरे notes व्यवस्थित करने हैं, और किसी को exam के लिए अभ्यास चाहिए। इसलिए यह 2026 मार्गदर्शिका ranking या guaranteed marks का वादा नहीं करती; यह बताती है कि अलग काम के लिए tool कैसे चुनें और उपयोग करें।

Free access, file limits, भाषा समर्थन और paid plans बदल सकते हैं, इसलिए वर्तमान विवरण provider के आधिकारिक page पर confirm करें। Bharat AI Sathi का AI Chat (/chat), Translator (/translator) और PDF tool (/pdf) संबंधित शुरुआती बिंदु हो सकते हैं; उपलब्ध functions ख़ुद जाँचें। **AI को tutor और अभ्यास साथी बनाइए, अपनी मेहनत का विकल्प नहीं।**

## पहले अपनी पढ़ाई की समस्या तय कीजिए

सर्वश्रेष्ठ tool खोजने से पहले एक वाक्य लिखिए: मुझे किस चीज़ में दिक्कत है? अगर concept स्पष्ट नहीं है, तो notes का सुंदर सारांश समाधान नहीं होगा। अगर concept आता है लेकिन exam में समय कम पड़ता है, तो timed practice चाहिए। Tool को सीखने के लक्ष्य से मिलाना app की लोकप्रियता से ज़्यादा उपयोगी है।

### Concept समझने के लिए conversational AI

ChatGPT, Gemini या किसी समान सहायक से concept को अलग-अलग स्तरों पर समझाने को कह सकते हैं। इनके वर्तमान free features और उपलब्धता आधिकारिक product pages पर देखिए। Prompt में class, board या course और पहले से ज्ञात जानकारी बताइए। सिर्फ़ "आसान समझाओ" के बदले बोलिए कि पहले रोज़मर्रा का उदाहरण, फिर परिभाषा और अंत में एक जाँच प्रश्न चाहिए।

### Source-आधारित notes के लिए document tools

NotebookLM जैसे source-oriented tools प्रासंगिक हो सकते हैं, लेकिन supported files, account आवश्यकताएँ और limits पहले जाँचें। Source से जवाब बनाना भी शून्य-ग़लती की गारंटी नहीं है। PDF tool (/pdf) पर उपलब्ध document विकल्प देखिए; किसी विशेष upload, OCR या सारांश feature को बिना जाँचे न मानिए। Scanned pages में ग़ायब text ख़ास दिक्कत बन सकता है।

### भाषा की बाधा के लिए अनुवाद सहायता

English textbook पढ़ते समय Translator (/translator) या दूसरी अनुवाद service से मुश्किल अंश का अर्थ समझ सकते हैं। Technical terms की मूल spelling साथ रखिए, क्योंकि exam paper में वही आ सकती है। परिभाषा को इतना सरल न करें कि वैज्ञानिक अर्थ बदल जाए। अंतिम notes को textbook के संबंधित paragraph से दोबारा मिलाइए।

## Chapter को उपयोगी notes में बदलने का workflow

पहले syllabus और निर्धारित textbook से topic की सीमा निकालिए। फिर छोटा प्रासंगिक अंश दीजिए, पूरी copyrighted book अनावश्यक रूप से upload मत कीजिए। AI से headings, key terms और संभावित भ्रम के बिंदु निकलवाइए। उसके बाद book बंद करके ख़ुद छोटी व्याख्या लिखिए। अगर आप सिर्फ़ बने-बनाए notes पढ़ रहे हैं, तो समझ और पहचान के बीच का फ़र्क़ छूट सकता है।

कॉपी करने योग्य prompt: इस अंश से revision notes बनाओ। सिर्फ़ दिए गए source की जानकारी उपयोग करो। हर मुख्य concept के नीचे छोटी व्याख्या और एक self-test प्रश्न दो। जो source में नहीं है उसे मत जोड़ो। जहाँ text अस्पष्ट या अधूरा हो, वहाँ अनुमान लगाने के बजाय बताओ कि मुझे मूल page जाँचना चाहिए।

- Notes के हर section को source chapter से मिलाएँ।
- परिभाषाओं और formulas की शब्दावली स्वतंत्र रूप से जाँचें।
- Diagram labels अपनी textbook से verify करें।
- अतिरिक्त दावों को अलग रखें, syllabus का हिस्सा न मानें।

## Exam की तैयारी में active recall को प्राथमिकता दीजिए

AI से जवाब मिल जाना और exam में जवाब याद आना अलग कौशल हैं। Tool से एक समय पर एक प्रश्न पूछने को कहिए, और अपना प्रयास देने से पहले समाधान न देखिए। जब ग़लती हो, तो सीधा पूरा जवाब लेने के बजाय hint माँगिए। इस प्रक्रिया में थोड़ी कठिनाई सामान्य है; वही आपको बताती है कि concept सच में कितना स्पष्ट है।

कॉपी करने योग्य prompt: मैं इस topic का revision कर रहा हूँ। एक समय पर एक प्रश्न पूछो। मेरे जवाब के बाद बताओ कि कौन-सा बिंदु ग़ायब है, लेकिन पहले मुझे सुधार का मौका दो। प्रश्नों को easy से medium तक ले जाओ। इन्हें असली exam prediction मत बोलो; ये सिर्फ़ अभ्यास प्रश्न हैं।

AI से बने question bank में ग़लत विकल्प, अस्पष्ट जवाब या syllabus से बाहर के topics हो सकते हैं। पिछले papers और आधिकारिक sample papers को मुख्य अभ्यास source रखिए। नवीनतम syllabus, exam pattern, application deadlines और admit card notices board, university या exam authority के आधिकारिक portal पर ही confirm कीजिए। Coaching-शैली के आत्मविश्वास को आधिकारिक घोषणा समझना जोखिम भरा है।

## Maths और coding के जवाब कैसे जाँचें

Maths में अंतिम जवाब सही दिखने पर भी बीच का step ग़लत हो सकता है। AI से हर परिवर्तन का कारण पूछिए, फिर ख़ुद गणना कीजिए। Units, signs और मान्यताओं पर ख़ास ध्यान दीजिए। संख्यात्मक उदाहरण से नियम जाँचना उपयोगी है, लेकिन एक उदाहरण से सामान्य प्रमाण स्थापित नहीं होता। Textbook समाधान या teacher से संदेह दूर कीजिए।

Coding में बने-बनाए snippet को बिना समझे assignment में paste करना कमज़ोर सीखना है। पहले समस्या को अपने शब्दों में समझाइए, फिर pseudocode लिखिए। सहायक से code review या bug की व्याख्या माँगिए। Sample inputs के अलावा empty input, duplicate values और invalid data जैसे edge cases जाँचिए। Passwords, API keys और college system credentials कभी paste मत कीजिए।

## Assignment नैतिकता और निजी data का ध्यान

हर संस्थान की AI policy अलग हो सकती है। कुछ courses brainstorming की अनुमति देते हैं, कुछ मूल्यांकित लेखन में प्रतिबंध रखते हैं। Teacher से अनुमत उपयोग पूछिए और जहाँ आवश्यक हो वहाँ सहायता का खुलासा कीजिए। AI detector के score को मौलिकता का विश्वसनीय प्रमाणपत्र समझना ठीक नहीं; अपने drafts, references और working notes सँभालना ज़्यादा उपयोगी आदत है।

Fake citations सबसे आम जोखिमों में से एक हैं। किसी बने-बनाए book title, author या paper को bibliography में तभी दीजिए जब आपने source ख़ुद verify किया हो। सहपाठियों के marks, identity cards, phone numbers या निजी feedback upload मत कीजिए। नाबालिग छात्र account आयु आवश्यकताओं और अभिभावक मार्गदर्शन के संबंधित नियमों का पालन करें। साझा device पर logout भी याद रखें।

## Budget और साप्ताहिक routine का व्यावहारिक निर्णय

Paid subscription लेने से पहले free access में एक असली chapter का trial कीजिए। देखिए व्याख्या उपयोगी है या आपको हर जवाब दोबारा लिखना पड़ता है। Usage caps, renewal शर्तें, cancellation और data policies पढ़िए। Free label का मतलब unlimited access नहीं, और paid label का मतलब परफ़ेक्ट सटीकता नहीं। सिर्फ़ exam की चिंता की वजह से subscription लेना ज़रूरी नहीं।

- Monday को syllabus के हिसाब से साप्ताहिक topics चुनें।
- हर study session में पहले ख़ुद पढ़ना और प्रयास करें।
- AI से सिर्फ़ अटके हुए बिंदु या लक्षित अभ्यास में मदद लें।
- Weekend पर बिना AI के छोटा self-test दें।
- ग़लतियों की सूची से अगले हफ़्ते की revision योजना बनाएँ।

अपनी प्रगति का माप बने हुए pages नहीं, स्वतंत्र रूप से हल हुए प्रश्न रखिए। अगर tool के बिना topic समझा नहीं पा रहे, तो notes और छोटे कीजिए और textbook पर लौट आइए। Teachers, libraries और peer study groups को AI के चक्कर में बदलना ज़रूरी नहीं; अक्सर इनका मेल ज़्यादा व्यावहारिक होता है।

## निष्कर्ष

छात्रों के लिए सर्वश्रेष्ठ AI setup सरल हो सकता है: verified अध्ययन सामग्री, एक व्याख्या tool और नियमित self-testing। Sources जाँचिए, शैक्षणिक नियमों का पालन कीजिए और महत्वपूर्ण काम ख़ुद समझकर पूरा कीजिए। AI तब उपयोगी है जब आपकी स्वतंत्र समझ बढ़े, सिर्फ़ assignment जल्दी submit न हो।`,
  ),
  G(
    "AI से रिज़्यूमे कैसे लिखें: फ्रेशर्स और नौकरी बदलने वालों के लिए उदाहरण",
    "फ्रेशर्स और नौकरी बदलने वालों के लिए रिज़्यूमे के उदाहरण और चरण-दर-चरण तरीका, projects और अनुभव को सचाई से बताने समेत।",
    "Jobs",
    "2026-11-10",
    6,
    `रिज़्यूमे में सबसे मुश्किल काम अक्सर layout नहीं, अपने काम को साफ़ और सच्चे bullets में लिखना होता है। फ्रेशर्स के पास projects होते हैं पर उन्हें बताना नहीं आता; नौकरी बदलने वाले रोज़ की ज़िम्मेदारियाँ लिख देते हैं, लेकिन अपना योगदान स्पष्ट नहीं करते। AI इस editing समस्या में मदद कर सकता है, अगर आप उसे verified कच्चा माल दें।

यह मार्गदर्शिका रिज़्यूमे के सामान्य sections या design का परिचय नहीं है। हम पहले/बाद के rewrites, कॉपी करने योग्य prompts, job post के हिसाब से tailoring और अंतिम जाँच पर ध्यान देंगे। नीचे के उदाहरण **सिर्फ़ illustrative samples** हैं, किसी असली उम्मीदवार की उपलब्धियाँ नहीं। Bharat AI Sathi का Resume Builder (/resume) और Career Hub (/career) संबंधित संसाधनों के रूप में देख सकते हैं।

## Rewrite से पहले अपना evidence bank बनाइए

एक rough document में लिखिए कि आपने असल में क्या किया, किस tool से किया, किस संदर्भ में किया और उसका कौन-सा परिणाम verify कर सकते हैं। फ्रेशर के लिए class project, internship, volunteering और परिवार के व्यवसाय का असली काम प्रासंगिक हो सकता है। नौकरी बदलने वाले के लिए work samples और approved performance notes उपयोगी हो सकते हैं, लेकिन company के रहस्य copy मत कीजिए।

### तथ्यों को तीन समूहों में रखिए

Confirm किए तथ्य अलग, अनुमानित यादें अलग और अज्ञात परिणाम अलग रखें। अगर आपको याद नहीं कि कितने tickets संभाले, तो AI से number न बनवाइए। परिणाम को गुणात्मक भाषा में बता सकते हैं: pending requests को track करने के लिए shared log बनाया। हर bullet को percentage या रुपये का आँकड़ा देना अनिवार्य नहीं है।

कॉपी करने योग्य prompt: मैं नीचे अपने असली काम दे रहा हूँ। इन्हें रिज़्यूमे bullets में rewrite करने से पहले ग़ायब संदर्भ के पाँच प्रश्न पूछो। कोई उपलब्धि, number, tool या ज़िम्मेदारी invent मत करो। अगर परिणाम उपलब्ध नहीं है तो action और scope पर ध्यान दो। मेरे योगदान और team के योगदान को स्पष्ट रूप से अलग रखो।

## फ्रेशर्स: कमज़ोर project lines को विशिष्ट बनाइए

### उदाहरण: college web project

पहले: College project में website बनाई और team के साथ काम किया। इस line में project का उद्देश्य, उम्मीदवार की भूमिका और असली implementation स्पष्ट नहीं है। Recruiter को समझ नहीं आता कि आपने coding की, design बनाया या सिर्फ़ presentation दिया। Rewrite से पहले अपना योगदान पहचानना ज़रूरी है।

बाद में: College library project के लिए book search interface बनाया, JavaScript से title filtering implement की और team के test cases के आधार पर empty search handling सुधारी। यह उदाहरण तभी उपयोग करें जब आपने सच में यह काम किया हो। अगर database teammate ने बनाया था, तो पूरी application develop करने का दावा अपने नाम न लिखिए।

### उदाहरण: volunteer coordination

पहले: College event आयोजित किया और communication skills सुधारीं। बाद में: College event के volunteer shifts को shared spreadsheet में व्यवस्थित किया और schedule बदलावों के लिए साझा update संदेश draft किया। नई line अमूर्त गुण के बजाय असली व्यवहार दिखाती है। अगर attendance या participants की verified संख्या है तो जोड़ सकते हैं; वरना बिना number के भी line विशिष्ट है।

एक और कॉपी करने योग्य prompt: इन project notes से तीन संक्षिप्त bullets बनाओ। हर bullet में एक मुख्य action रखो। Team leadership तभी लिखो जब notes में उसका evidence हो। Beginner-स्तर के योगदान को senior-स्तर की architecture भाषा में मत बदलो। अंत में बताओ कि interview में मुझे कौन-से implementation details समझाने आने चाहिए।

## नौकरी बदलने वाले: ज़िम्मेदारी को योगदान में बदलिए

### उदाहरण: customer support का काम

पहले: Customer queries संभालता था और reports बनाता था। बाद में: Customer enquiries को issue type के हिसाब से log किया, अनसुलझे cases को supervisor तक escalate किया और shift handover के लिए pending list बनाए रखी। यह rewrite प्रक्रिया और ownership दिखाता है, बिना fake satisfaction score या response-time सुधार जोड़े।

### उदाहरण: operations और accounts support

पहले: Invoices और vendors manage किए। बाद में: Vendor invoices को purchase records से मिलाया, mismatched entries को review के लिए flag किया और payment follow-up sheet update की। अगर आप approval authority नहीं थे, तो "approved payments" लिखना भ्रामक होगा। Assisted, reviewed और approved जैसे verbs ज़िम्मेदारी के अलग स्तर दिखाते हैं।

AI कभी-कभी नियमित काम को transformed, revolutionised या spearheaded जैसी बढ़ा-चढ़ाकर कही भाषा दे देता है। सरल verbs ज़्यादा विश्वसनीय हो सकते हैं: checked, drafted, tracked, tested, reconciled। Career switch में transferable skills दिखाइए, लेकिन पुरानी भूमिका को नया designation मत बनाइए। Sales support का अनुभव मूल्यवान है; उसे काल्पनिक product manager अनुभव बनाना ज़रूरी नहीं।

## हर job post के लिए लक्षित version बनाइए

Job description को आवश्यकताओं की सूची में बदलिए: अनिवार्य skills, रोज़ का काम, पसंदीदा अनुभव और application निर्देश। फिर अपने evidence bank से मेल खाते तथ्य चुनिए। जिस skill का evidence नहीं है, उसे कमी मानिए। AI को keyword stuffing का काम देने के बजाय प्रासंगिक अनुभव का क्रम और शब्दावली सुधारने को कहिए।

कॉपी करने योग्य prompt: यह job description और मेरे verified अनुभव notes हैं। हर मुख्य आवश्यकता के सामने मेल खाता evidence या "no evidence" लिखो। सिर्फ़ समर्थित आवश्यकताओं के लिए bullets सुझाओ। Job post की शब्दावली copy मत करो। मेरे पास जो skill नहीं है उसे skills section में मत जोड़ो, और ग़ायब आवश्यकताओं को सीखने की कमियों के रूप में अलग बताओ।

मान लीजिए एक operations भूमिका spreadsheet tracking पर ध्यान देती है और दूसरी customer communication पर। पहले version में reconciliation और tracking bullets को ऊपर रखिए; दूसरे में query handling और escalation को। तथ्य वही रहेंगे, ज़ोर बदलेगा। हर application के लिए पूरा career इतिहास दोबारा invent करना tailoring नहीं है। Employer के माँगे file format और submission निर्देशों को प्राथमिकता दीजिए।

## अंतिम शब्दावली का interview test कीजिए

हर rewritten bullet को ज़ोर से पढ़कर तीन सवाल पूछिए: मैंने ठीक क्या किया, कैसे किया, और इसका evidence क्या है? अगर आप व्याख्या नहीं दे सकते, तो bullet सरल कीजिए। Technical term सिर्फ़ प्रभावशाली लगने के लिए मत रखिए। Interviewer उस term से संबंधित व्यावहारिक उदाहरण पूछ सकता है।

AI Chat (/chat) में anonymised bullets देकर mock follow-up प्रश्न माँग सकते हैं। Company का नाम, client details और गोपनीय मान हटा दीजिए। Prompt रखिए: इन bullets को देखकर interviewer के संभावित clarification प्रश्न लिखो। मेरे लिए जवाब invent मत करो। जो दावे अस्पष्ट या अतिआत्मविश्वासी हैं उन्हें पहचानो और सुरक्षित विकल्प सुझाओ।

## Submit करने से पहले अंतिम checklist

Resume Builder (/resume) में उपलब्ध विकल्प देखिए, लेकिन अंतिम exported file ख़ुद खोलकर जाँचें। किसी tool का score interview या ATS selection की गारंटी नहीं होता। एक master रिज़्यूमे और हर application का स्पष्ट नाम वाला version रखना उपयोगी है। इससे recruiter की call आने पर आपको पता रहेगा कि किस company को कौन-सा version भेजा था।

- हर number के लिए विश्वसनीय source या निजी record है।
- Team के परिणाम को निजी उपलब्धि के रूप में नहीं लिखा।
- Dates, designation और शिक्षा documents से मेल खाते हैं।
- आवश्यक keywords सिर्फ़ असली skills के लिए उपयोग हुए हैं।
- Contact details और file खुलना manually जाँचा है।
- PDF से text copy करके reading order देखा है।
- हर bullet पर interview में ठोस उदाहरण दे सकते हैं।

अंतिम pass में spelling के साथ निरंतरता भी देखिए: वर्तमान भूमिका के लिए present tense और पूरे हुए काम के लिए past tense, जहाँ उपयुक्त हो। दोस्त या mentor से एक सरल-भाषा review माँगिए। अगर उन्हें योगदान समझ नहीं आता, तो और adjectives जोड़ने के बजाय वाक्य छोटा और विशिष्ट कीजिए। ईमानदार स्पष्टता रिज़्यूमे की सबसे उपयोगी editing प्राथमिकता है।

## निष्कर्ष

AI से मज़बूत रिज़्यूमे लिखने का तरीका fake उपलब्धियाँ बनाना नहीं, verified काम को स्पष्ट भाषा देना है। Evidence bank बनाइए, उदाहरणों को अपनी वास्तविकता के हिसाब से rewrite कीजिए, job post के लिए ज़ोर बदलिए और checklist से अंतिम version जाँचिए। हर line ऐसी हो जिसे आप interview में आत्मविश्वास से समझा सकें।`,
  ),
  G(
    "छोटे व्यवसायों के लिए AI: किराना दुकानों, बुटीक और स्थानीय सेवाओं के लिए व्यावहारिक मार्गदर्शिका",
    "छोटे भारतीय व्यवसायों के लिए व्यावहारिक AI उपयोग: customer जवाब, offers, posters, invoices और रोज़ के records, लागत और privacy जाँच के साथ।",
    "Artificial Intelligence",
    "2026-11-09",
    6,
    `किराना दुकान, बुटीक या स्थानीय repair service में AI की उपयोगी भूमिका चमक-दमक वाली नहीं होती। अक्सर असली काम है बार-बार आने वाले सवालों का draft जवाब, festival offer की साफ़ copy, invoice के details व्यवस्थित करना और stock notes को पढ़ने योग्य बनाना। मालिक को बदलने के बजाय AI रोज़ के छोटे लेखन और व्यवस्था के कामों में मदद कर सकता है।

इस मार्गदर्शिका में हम कम-जोखिम वाले workflows से शुरुआत करेंगे। Bharat AI Sathi का AI Chat (/chat), Poster Maker (/poster-maker) और Invoice generator (/invoice) संबंधित tools के रूप में देखें, लेकिन वर्तमान विकल्प और शर्तें ख़ुद देखें। **किसी भी draft को customer तक भेजने से पहले मालिक की approval ज़रूर हो**; AI की ग़लती भी व्यवसाय की ज़िम्मेदारी बन सकती है।

## पहले व्यवसाय की एक verified जानकारी sheet बनाइए

व्यवसाय का नाम, खुलने का समय, delivery क्षेत्र, return policy, उपलब्ध सेवाएँ और verified कीमतें एक सरल sheet में रखिए। हर entry के साथ update date लिखना उपयोगी है। AI को यही approved जानकारी दीजिए। अगर blouse stitching का delivery समय हर order पर निर्भर करता है, तो fixed deadline sheet में मत लिखिए। जिस बात पर confirmation चाहिए, उसे स्पष्ट रूप से शर्त के साथ रखिए।

### किराना के लिए WhatsApp जवाब workflow

Customer पूछता है कि कोई item उपलब्ध है या delivery होगी। AI से सिर्फ़ draft बनवाइए, stock का अंतिम जवाब असली shelf या register देखकर दीजिए। Prompt: इस पूछताछ का विनम्र Roman Hindi जवाब बनाओ। उपलब्धता अभी जाँचनी है। Customer का नाम या पता दोहराओ मत। Confirmation के बिना delivery समय, discount या payment की माँग मत जोड़ो।

Manual copy-and-send workflow से शुरू करना ज़्यादा सुरक्षित है। AI Chat पर draft बनाना WhatsApp के साथ automatic integration होने का दावा नहीं है। अगर कभी बाहरी automation उपयोग करें, तो platform policies, customer की सहमति और ग़लत-संदेश सुधार प्रक्रिया समझिए। Customer की पूरी chat history upload करने के बजाय सिर्फ़ न्यूनतम प्रासंगिक प्रश्न anonymise करके उपयोग कीजिए।

### बुटीक के लिए order स्पष्टीकरण

बुटीक में measurement, fabric और trial dates संवेदनशील या बदलने योग्य हो सकती हैं। AI से checklist बनवा सकते हैं: design reference मिला, fabric customer देगा या दुकान, fitting appointment confirm हुआ या नहीं। किसी customer का body measurement सार्वजनिक chat में paste न करें। जवाब में appointment को proposed या confirmed स्पष्ट लिखिए, वरना अनावश्यक असहमति हो सकती है।

### स्थानीय सेवाओं के लिए quotation जवाब

Repair technician या home service provider AI से inspection से पहले का सामान्य जवाब draft कर सकता है। Prompt में लिखिए कि अंतिम quote site inspection और parts की उपलब्धता पर निर्भर करेगा। AI को काल्पनिक warranty, fixed repair सफलता या guaranteed आगमन समय जोड़ने न दें। Customer को estimate और अंतिम approved bill का फ़र्क़ समझाना भरोसे के लिए महत्वपूर्ण है।

## Festival posters: पहले offer, फिर design

Poster बनाने से पहले offer का असली व्यावसायिक निर्णय लीजिए: किस item पर, कितने दिन, क्या exclusions हैं और stock की शर्त क्या है। AI से आकर्षक headline माँगना आसान है, लेकिन अस्पष्ट offer customer शिकायतें ला सकता है। Poster Maker (/poster-maker) के उपलब्ध विकल्प जाँचें और अंतिम creative में phone number, पता, dates और spelling manually verify करें।

कॉपी करने योग्य prompt: हमारे बुटीक के festival announcement के लिए तीन छोटे headline विकल्प दो। कोई discount percentage मत बनाओ। Offer details के लिए placeholder रखो। लहजा गर्मजोशी भरा हो, झूठी जल्दबाज़ी या guaranteed best price जैसे दावे न हों। अंत में मुझे कौन-सी व्यावसायिक जानकारी confirm करनी है उसकी छोटी checklist दो।

- कीमत और offer मालिक ने approve किया है।
- वैधता और exclusions स्पष्ट रूप से पढ़ने योग्य हैं।
- Photo उपयोग करने की अनुमति या अधिकार है।
- Contact details और दुकान का समय वर्तमान हैं।
- भाषा customer आधार के लिए स्वाभाविक है।

## Invoices: AI को accountant मत समझिए

Invoice generator (/invoice) से उपलब्ध invoice workflow देखिए। व्यवसाय के details, item विवरण, मात्रा और approved rates विश्वसनीय records से भरिए। AI rough service notes को साफ़ विवरणों में बदल सकता है, लेकिन tax लागू होना, GST treatment और अनिवार्य fields अनुमान नहीं लगाने चाहिए। संबंधित अनुपालन के लिए accountant या योग्य सलाहकार से confirm करें।

अगर customer ने advance दिया है, तो payment record से राशि मिलाइए। Subtotal, discount, लागू tax और balance स्वतंत्र रूप से गणना कीजिए। AI के लिखे कुल को अंतिम प्रमाण मत मानिए। Invoice numbering और सुधार की निरंतर प्रक्रिया रखिए, ताकि staff duplicate bill न भेजे। Customer के bank details या अनावश्यक पहचान जानकारी prompt में देने की ज़रूरत नहीं है।

एक व्यावहारिक रोज़ की routine है: staff rough order note लिखे, मालिक details verify करे, फिर invoice draft तैयार हो। भेजने से पहले item नाम और units जाँचें। Kilogram और packet, per piece और per pair का mismatch छोटा लग सकता है, पर payment विवाद बना सकता है। अंतिम invoice copy अपने authorised व्यावसायिक records में रखें।

## Google Business Profile posts को तथ्यात्मक रखिए

Google Business Profile पर post करने के लिए AI से caption विचार ले सकते हैं। Profile manage करने की access और posting का असली step अलग है; बना हुआ caption ख़ुद publish नहीं होता। वर्तमान content policies और उपलब्ध post विकल्प Google के आधिकारिक help pages पर जाँचें। मौसमी समय या अस्थायी बंद की जानकारी असली schedule से मेल खानी चाहिए।

Prompt: हमारी repair दुकान Sunday को बंद रहेगी। Monday से नियमित समय होगा। इस update का छोटा हिंदी और English draft दो। कोई अतिरिक्त सेवा, discount या location detail invent मत करो। Customer को असुविधा के लिए विनम्र acknowledgement दो, लेकिन emergency support का वादा मत करो क्योंकि वह उपलब्ध नहीं है।

Fake customer reviews, बनाए गए testimonials और प्रतिस्पर्धी के ख़िलाफ़ दावों से बचिए। असली customer feedback का सार्वजनिक जवाब लिखते समय निजी order details उजागर न करें। नकारात्मक review पर रक्षात्मक जवाब के बजाय समस्या स्वीकार कीजिए और निजी समाधान channel दीजिए। Refund या replacement तभी वादा करें जब व्यवसाय ने approve किया हो।

## Inventory notes: text साफ़ करें, stock verify करें

AI हस्तलिखित या rough stock notes की शब्दावली व्यवस्थित करने में मदद कर सकता है, लेकिन उपलब्ध input features पहले जाँचें। असली मात्रा register, billing system या physical count से confirm होनी चाहिए। ग़ायब unit, duplicate item और अस्पष्ट product variant को अनुमान से भरवाना ख़तरनाक है। Inventory निर्णय के लिए बने-बनाए सारांश को source records का विकल्प मत बनाइए।

- Item का exact नाम और size अलग नोट करें।
- ख़राब और बिकने योग्य stock अलग रखें।
- अस्पष्ट मात्रा के सामने recheck लिखें।
- Supplier order मालिक की approval के बाद भेजें।

## लागत और rollout का समझदारी भरा तरीका

Free tools में usage caps, watermarks, export प्रतिबंध या अन्य शर्तें हो सकती हैं; वर्तमान विवरण आधिकारिक pages पर confirm करें। Paid plan लेने से पहले एक workflow को कुछ दिन manually जाँचिए। Subscription के अलावा staff training, editing समय और privacy नियंत्रण भी लागत हैं। सिर्फ़ बने संदेशों की मात्रा को उत्पादकता मत समझिए।

एक notebook में काम, draft बनाने का समय, सुधार का समय और अंतिम समस्या नोट कीजिए। अगर AI drafts बार-बार ग़लत कीमत जोड़ते हैं, तो prompt और source sheet सुधारिए। संवेदनशील billing या customer विवादों पर automation बढ़ाने से पहले human review रखिए। पहले एक staff सदस्य को approved templates सिखाना, पूरी दुकान को नए tools देने से आसान हो सकता है।

## निष्कर्ष

छोटे व्यवसाय में AI का सर्वश्रेष्ठ उपयोग स्पष्ट drafts और व्यवस्थित जानकारी है, बिना जाँचे वादे नहीं। Verified sheet से काम शुरू कीजिए, customer data कम share कीजिए और हर बाहरी संदेश approve कीजिए। एक उपयोगी workflow विश्वसनीय हो जाए, तभी अगला जोड़ें। व्यवसाय का भरोसा किसी भी बने-बनाए shortcut से ज़्यादा मूल्यवान है।`,
  ),
  G(
    "सरकारी योजनाएँ समझें: PM Kisan, Ayushman Bharat, PMAY, Mudra और Sukanya Samriddhi",
    "प्रमुख भारतीय सरकारी योजनाओं का सरल भाषा में परिचय, वे किसकी मदद करती हैं, और आधिकारिक portals पर पात्रता कहाँ जाँचें।",
    "Government Services",
    "2026-11-08",
    6,
    `PM Kisan, Ayushman Bharat, PMAY, Mudra और Sukanya Samriddhi अलग-अलग ज़रूरतों के लिए हैं। कोई खेती करने वाले परिवारों के लिए आय सहायता से जुड़ी है, कोई पात्र परिवारों के अस्पताल इलाज से, कोई आवास, व्यवसाय ऋण या बालिका बचत से। इन्हें एक ही तरह की मुफ़्त धनराशि वाली योजना समझना सबसे पहली ग़लती है। सही योजना समझने के बाद ही पात्रता और application का रास्ता जाँचें।

**Bharat AI Sathi सरकारी website नहीं है।** Government Services (/gov) और Eligibility Checker (/gov/eligibility) को शुरुआती जानकारी के लिए देख सकते हैं, लेकिन इनका output आधिकारिक पात्रता approval नहीं है। योजना के नियम, लाभ, आय सीमाएँ, dates, documents और स्थानीय कार्यान्वयन बदल सकते हैं। Apply करने से पहले वर्तमान शर्तें संबंधित आधिकारिक portal और authorised office से verify करना ज़रूरी है।

## PM Kisan: पात्र भूमिधारक किसान परिवारों के लिए

PM-KISAN का व्यापक उद्देश्य पात्र भूमिधारक किसान परिवारों को वित्तीय आय सहायता देना है। हर किसान स्वतः पात्र नहीं होता; परिवार की परिभाषा, भूमि records और बहिष्करण श्रेणियाँ मायने रखती हैं। किराये पर खेती करना या किसी और की भूमि पर खेती करना अपने आप लाभार्थी स्थिति स्थापित नहीं करता। अपनी विशेष स्थिति को वर्तमान आधिकारिक दिशानिर्देशों के अनुसार जाँचिए।

### Documents और आधिकारिक application रास्ता

आम तौर पर Aadhaar, bank account details, mobile number और भूमिधारण records प्रासंगिक होते हैं। Exact document सूची और verification प्रक्रिया PM-KISAN portal pmkisan.gov.in पर देखिए। New Farmer Registration, लाभार्थी स्थिति और e-KYC से संबंधित वर्तमान निर्देश आधिकारिक portal पर follow कीजिए। ज़रूरत पड़े तो authorised CSC या स्थानीय कृषि कार्यालय से मदद लें; रसीद सँभालकर रखें।

आम ग़लतियों में Aadhaar और bank नाम का mismatch, पुरानी भूमि entry और अधूरी आवश्यक verification शामिल हो सकती हैं। Payment न आने पर तुरंत नया duplicate registration करना समाधान नहीं है। पहले स्थिति और अस्वीकृति या pending का कारण देखिए। Agent के guaranteed किस्त के दावे पर भरोसा मत कीजिए, और OTP ख़ुद enter कीजिए।

## Ayushman Bharat: PM-JAY और स्वास्थ्य कवरेज समझिए

Ayushman Bharat के अलग-अलग घटक हैं; यहाँ ध्यान Pradhan Mantri Jan Arogya Yojana, या PM-JAY, पर है। यह पात्र लाभार्थियों को empanelled अस्पतालों में covered इलाज के लिए स्वास्थ्य आश्वासन सहायता देती है। इससे हर अस्पताल का हर bill स्वतः मुफ़्त नहीं होता। पात्रता के रास्ते, covered packages और राज्य व्यवस्थाओं को आधिकारिक जानकारी से समझना चाहिए।

### पात्रता और अस्पताल verification का रास्ता

National Health Authority की आधिकारिक site nha.gov.in और PM-JAY portal pmjay.gov.in से authorised लाभार्थी सेवाओं तक पहुँचें। पहचान प्रमाण, परिवार details और लागू पात्रता documents माँगे जा सकते हैं। वरिष्ठ नागरिकों के लिए लागू वर्तमान प्रावधान और onboarding रास्ता भी आधिकारिक portal पर जाँचें; पुरानी सामान्य पात्रता सूची को हर मामले पर लागू न करें।

अस्पताल जाने से पहले empanelment और संबंधित इलाज package verify करें। Ayushman desk या authorised सहायता channel से आवश्यक documents और approval प्रक्रिया पूछें। आम ग़लती है card को अप्रतिबंधित reimbursement card समझना, या non-empanelled सुविधा पर coverage मान लेना। Emergency में इलाज में देरी न करें; चिकित्सा team और आधिकारिक सहायता से उपलब्ध विकल्प स्पष्ट करें।

## PMAY: शहरी और ग्रामीण आवास रास्ते अलग हैं

Pradhan Mantri Awas Yojana पात्र परिवारों की आवास ज़रूरतों से जुड़ी योजना है। PMAY-Urban 2.0 और PMAY-Gramin की पात्रता शर्तें, कार्यान्वयन और सहायता रास्ते अलग हैं। लाभ को हर आवेदक के bank account में एक fixed नकद राशि समझना ठीक नहीं। स्थान, परिवार की स्थिति और लागू घटक के हिसाब से प्रक्रिया बदल सकती है।

### Documents और कहाँ से शुरुआत करें

शहरी आवेदक PMAY-U के आधिकारिक portal pmay-urban.gov.in और उससे जुड़े authorised application channels पर वर्तमान निर्देश देखें। ग्रामीण आवेदक PMAY-G portal pmayg.nic.in और gram panchayat या block office से चयन और verification प्रक्रिया समझें। Aadhaar, परिवार details, bank जानकारी, आय-संबंधी documents और लागू संपत्ति या भूमि records प्रासंगिक हो सकते हैं; exact सूची आधिकारिक रास्ते से confirm करें।

आम ग़लतियों में शहरी और ग्रामीण प्रक्रिया मिलाना, मौजूदा घर के स्वामित्व की जानकारी छिपाना और ग़लत परिवार details देना शामिल हैं। Application भर देना आवंटन या sanction की गारंटी नहीं है। ग्रामीण पहचान में स्थानीय verification और आधिकारिक सूचियों की भूमिका समझिए। बिचौलिए को payment करके guaranteed घर दिलवाने के वादे से सावधान रहें।

## Mudra: व्यवसाय ऋण है, मुफ़्त अनुदान नहीं

Pradhan Mantri Mudra Yojana पात्र छोटे व्यवसाय गतिविधियों के लिए संस्थागत ऋण से जुड़ी है। इसका व्यापक उद्देश्य आय अर्जित करने वाले micro enterprises को वित्त तक पहुँच देना है। ऋण चुकाना होता है। श्रेणी सीमाएँ, अनुमत गतिविधियाँ और पात्रता का वर्तमान विवरण आधिकारिक दिशानिर्देशों पर जाँचें; किसी पुराने social media chart को अंतिम नियम मत मानिए।

आधिकारिक MUDRA website mudra.org.in पर योजना जानकारी देखें, फिर भाग लेने वाले bank या authorised ऋण संस्थान से application प्रक्रिया confirm करें। पहचान और पता प्रमाण, व्यवसाय details, bank statements, प्रस्तावित धन उपयोग और लागू registration documents माँगे जा सकते हैं। ऋणदाता credit मूल्यांकन करता है; ब्याज, अवधि और charges को sanction documents में समझना ज़रूरी है।

आम ग़लतियाँ हैं कमज़ोर व्यवसाय अनुमान देना, चुकाने की क्षमता अनदेखा करना और ऋण को subsidy समझना। व्यवसाय योजना में बिक्री या लाभ के fake आँकड़े मत डालिए। Processing के नाम पर अज्ञात निजी UPI account में payment मत कीजिए। लिखित शर्तें पढ़कर पूछिए कि कुल चुकौती क्या होगी और देरी पर क्या शर्तें लागू होंगी।

## Sukanya Samriddhi: बालिका के लिए बचत account

Sukanya Samriddhi Account एक छोटा बचत विकल्प है जो पात्र बालिका के भविष्य के बचत लक्ष्यों से जुड़ा है। यह तुरंत scholarship या स्वतंत्र रूप से निकाला जाने वाला wallet नहीं है। अभिभावक, account खोलने की आयु, जमा, निकासी और परिपक्वता के नियम लागू होते हैं। वर्तमान ब्याज दर और जमा शर्तें India Post या संबंधित सरकारी small savings अधिसूचनाओं से confirm करें।

India Post की आधिकारिक website indiapost.gov.in पर Sukanya Samriddhi जानकारी देखें, या authorised post office और भाग लेने वाले bank से account खोलने की प्रक्रिया पूछें। बालिका का जन्म प्रमाणपत्र, अभिभावक की पहचान और पता प्रमाण, photographs और account form आम तौर पर प्रासंगिक होते हैं। संस्थान से exact KYC आवश्यकताएँ और वर्तमान forms confirm करके ही जाएँ।

आम ग़लतियों में आयु पात्रता जाँचे बिना documents ले जाना, जमा नियम भूलना और धन को अल्पकालिक ख़र्चों के लिए उपलब्ध मान लेना शामिल हैं। निकासी और बंद करने की शर्तें पहले समझिए। Tax उपचार व्यक्तिगत स्थिति और वर्तमान कानून पर निर्भर कर सकता है; सिर्फ़ marketing संदेश देखकर निवेश निर्णय न लें। अपनी तरलता ज़रूरतों का भी ध्यान रखें।

## Apply करने से पहले साझा सुरक्षा checklist

पहले अपनी ज़रूरत लिखिए: सहायता, इलाज, घर, ऋण या दीर्घकालिक बचत। फिर आधिकारिक जानकारी की date देखिए और संबंधित कार्यालय से अस्पष्ट बिंदु पूछिए। Browser में portal पता ख़ुद type कीजिए या मंत्रालय की verified website से navigate कीजिए। Search ad, forwarded संदेश और मिलते-जुलते domain को आधिकारिक मान लेना सुरक्षित नहीं है।

- Aadhaar, bank और application में spelling निरंतरता जाँचें।
- सिर्फ़ आवश्यक documents share करें, अनावश्यक copies नहीं।
- मूल documents और खाली हस्ताक्षरित forms agent के पास न छोड़ें।
- Application number, पावती और authorised payment रसीद रखें।
- OTP, PIN और passwords किसी सहायक को न बताएँ।
- अस्वीकृति या pending स्थिति का आधिकारिक कारण पहले समझें।

अगर portal की प्रक्रिया समझ न आए, तो authorised सहायता लें और submit किए details ख़ुद देखें। किसी जानकारी website का पात्रता परिणाम sanction पत्र नहीं होता। परिवार के सदस्य की तरफ़ से form भरते समय उनकी सहमति लें और bank details दोबारा जाँचें। Duplicate application या झूठी घोषणा भविष्य की verification को और कठिन बना सकती है।

## निष्कर्ष

इन पाँच योजनाओं को एक सूची के बजाय अलग-अलग वित्तीय और सामाजिक ज़रूरतों के tools समझिए। Bharat AI Sathi सरकारी website नहीं है और approval की गारंटी नहीं देता। वर्तमान नियम आधिकारिक portals पर verify कीजिए, documents मिलाइए और authorised application रास्ता उपयोग कीजिए। सही जानकारी और सावधानीपूर्वक जाँच, जल्दबाज़ी में submit किए form से ज़्यादा उपयोगी हैं।`,
  ),
];
