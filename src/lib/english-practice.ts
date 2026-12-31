export type Category = "daily" | "job" | "travel" | "shopping" | "phone";
export type Level = "easy" | "medium" | "hard";
export interface Sentence { id: string; en: string; pa: string; hi: string; category: Category; level: Level }
export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" }, { id: "daily", label: "Daily Life" }, { id: "job", label: "Job & Interview" },
  { id: "travel", label: "Travel" }, { id: "shopping", label: "Shopping" }, { id: "phone", label: "Phone & WhatsApp" },
];
const s = (id: string, en: string, pa: string, hi: string, category: Category, level: Level): Sentence => ({ id, en, pa, hi, category, level });
export const SENTENCES: Sentence[] = [
  s("d1","Good morning, how are you today?","Suprabhat, ajj tusi kiven ho?","सुप्रभात, आज आप कैसे हैं?","daily","easy"),
  s("d2","I am fine, thank you.","Main theek haan, dhannvaad.","मैं ठीक हूँ, धन्यवाद।","daily","easy"),
  s("d3","Please wait for me here.","Kirpa karke ethe mera intezaar karo.","कृपया यहाँ मेरा इंतज़ार कीजिए।","daily","easy"),
  s("d4","I will come back in ten minutes.","Main das mint ch vapis aa javanga.","मैं दस मिनट में वापस आ जाऊँगा।","daily","easy"),
  s("d5","Can you help me, please?","Ki tusi meri madad kar sakde ho?","क्या आप मेरी मदद कर सकते हैं?","daily","easy"),
  s("d6","I do not understand, please speak slowly.","Mainu samajh nahi aaya, kirpa karke haule bolo.","मुझे समझ नहीं आया, कृपया धीरे बोलिए।","daily","medium"),
  s("d7","Where is the nearest bus stand?","Sab ton nazdeek bus stand kithe hai?","सबसे नज़दीकी बस स्टैंड कहाँ है?","daily","easy"),
  s("d8","I am going to the market with my family.","Main apne parivaar naal bazaar ja reha haan.","मैं अपने परिवार के साथ बाज़ार जा रहा हूँ।","daily","medium"),
  s("d9","Please give me a glass of water.","Kirpa karke mainu ik glass paani de deyo.","कृपया मुझे एक गिलास पानी दीजिए।","daily","easy"),
  s("d10","I have finished my work for today.","Main ajj da apna kam mukaa liya hai.","मैंने आज का अपना काम पूरा कर लिया है।","daily","medium"),
  s("d11","Let us meet tomorrow at the same time.","Aao kal use vele miliye.","आइए कल उसी समय मिलते हैं।","daily","medium"),
  s("d12","I am sorry, I made a mistake.","Mainu maaf karo, mere ton galti ho gayi.","मुझे माफ़ कीजिए, मुझसे गलती हो गई।","daily","easy"),
  s("d13","It is very hot today, drink more water.","Ajj bahut garmi hai, zyada paani piyo.","आज बहुत गर्मी है, ज़्यादा पानी पियो।","daily","medium"),
  s("j1","My name is Vicky and I am from Punjab.","Mera naam Vicky hai te main Punjab ton haan.","मेरा नाम विक्की है और मैं पंजाब से हूँ।","job","easy"),
  s("j2","I am looking for a job.","Main naukri labh reha haan.","मैं नौकरी ढूँढ रहा हूँ।","job","easy"),
  s("j3","I have two years of work experience.","Mainu do saal da kam da tajurba hai.","मुझे दो साल का काम का अनुभव है।","job","medium"),
  s("j4","I can start work from tomorrow.","Main kal ton kam shuru kar sakda haan.","मैं कल से काम शुरू कर सकता हूँ।","job","medium"),
  s("j5","What is the salary for this job?","Is naukri di tankhwah kinni hai?","इस नौकरी की तनख्वाह कितनी है?","job","easy"),
  s("j6","I am a hardworking and honest person.","Main mehnati te imaandar insaan haan.","मैं मेहनती और ईमानदार इंसान हूँ।","job","medium"),
  s("j7","Please tell me about the working hours.","Kirpa karke kam de ghanteyan baare daso.","कृपया काम के घंटों के बारे में बताइए।","job","medium"),
  s("j8","I have completed my studies.","Main apni padhai poori kar layi hai.","मैंने अपनी पढ़ाई पूरी कर ली है।","job","easy"),
  s("j9","I can work in a team.","Main team ch kam kar sakda haan.","मैं टीम में काम कर सकता हूँ।","job","easy"),
  s("j10","Thank you for giving me this opportunity.","Mainu eh mauka den layi dhannvaad.","मुझे यह अवसर देने के लिए धन्यवाद।","job","medium"),
  s("j11","I will try my best to learn quickly.","Main jaldi sikhhan di poori koshish karanga.","मैं जल्दी सीखने की पूरी कोशिश करूँगा।","job","hard"),
  s("j12","When will I get the result of the interview?","Interview da result kadon milega?","इंटरव्यू का परिणाम कब मिलेगा?","job","medium"),
  s("j13","I need one day leave for personal work.","Mainu nijji kam layi ik din di chhutti chahidi hai.","मुझे निजी काम के लिए एक दिन की छुट्टी चाहिए।","job","hard"),
  s("t1","Where is the railway station?","Railway station kithe hai?","रेलवे स्टेशन कहाँ है?","travel","easy"),
  s("t2","I want a ticket to Delhi.","Mainu Delhi di ticket chahidi hai.","मुझे दिल्ली की टिकट चाहिए।","travel","easy"),
  s("t3","How much time will it take to reach there?","Othe pahunchan ch kinna time lagega?","वहाँ पहुँचने में कितना समय लगेगा?","travel","medium"),
  s("t4","Please stop the bus here.","Kirpa karke bus ethe rok deyo.","कृपया बस यहाँ रोक दीजिए।","travel","easy"),
  s("t5","I have lost my way.","Main rasta bhull gaya haan.","मैं रास्ता भूल गया हूँ।","travel","easy"),
  s("t6","Can you show me the way on the map?","Ki tusi mainu map te rasta dikha sakde ho?","क्या आप मुझे नक्शे पर रास्ता दिखा सकते हैं?","travel","medium"),
  s("t7","My train is late by one hour.","Meri train ik ghanta late hai.","मेरी ट्रेन एक घंटा देरी से है।","travel","medium"),
  s("t8","I need a room for two nights.","Mainu do raatan layi kamra chahida hai.","मुझे दो रातों के लिए कमरा चाहिए।","travel","easy"),
  s("t9","Is breakfast included in the price?","Ki keemat ch nashta shamil hai?","क्या कीमत में नाश्ता शामिल है?","travel","medium"),
  s("t10","Please keep my luggage safely.","Kirpa karke mera samaan surakshit rakho.","कृपया मेरा सामान सुरक्षित रखिए।","travel","medium"),
  s("t11","I am travelling with my parents.","Main apne mata-pita naal safar kar reha haan.","मैं अपने माता-पिता के साथ यात्रा कर रहा हूँ।","travel","medium"),
  s("t12","What time does the flight depart?","Flight kis vele uddi hai?","उड़ान किस समय रवाना होती है?","travel","hard"),
  s("s1","How much does this cost?","Eh kinne da hai?","यह कितने का है?","shopping","easy"),
  s("s2","This is too expensive for me.","Eh mere layi bahut mehnga hai.","यह मेरे लिए बहुत महँगा है।","shopping","easy"),
  s("s3","Please give me a discount.","Kirpa karke mainu discount de deyo.","कृपया मुझे छूट दीजिए।","shopping","easy"),
  s("s4","I want a smaller size.","Mainu chhota size chahida hai.","मुझे छोटा आकार चाहिए।","shopping","easy"),
  s("s5","Do you have this in another colour?","Ki eh kise hor rang ch hai?","क्या यह किसी और रंग में है?","shopping","medium"),
  s("s6","I will pay by UPI.","Main UPI naal paise devanga.","मैं UPI से पैसे दूँगा।","shopping","easy"),
  s("s7","Please give me the bill.","Kirpa karke mainu bill de deyo.","कृपया मुझे बिल दीजिए।","shopping","easy"),
  s("s8","I want to return this item.","Main eh cheez vapis karna chaunda haan.","मैं यह वस्तु वापस करना चाहता हूँ।","shopping","medium"),
  s("s9","The quality is not good.","Quality changi nahi hai.","गुणवत्ता अच्छी नहीं है।","shopping","easy"),
  s("s10","Please pack it carefully.","Kirpa karke isnu dhyaan naal pack karo.","कृपया इसे ध्यान से पैक कीजिए।","shopping","medium"),
  s("s11","I am just looking, thank you.","Main sirf vekh reha haan, dhannvaad.","मैं सिर्फ़ देख रहा हूँ, धन्यवाद।","shopping","medium"),
  s("s12","Can I try this before buying?","Ki main khareedan ton pehlan eh try kar sakda haan?","क्या मैं खरीदने से पहले इसे आज़मा सकता हूँ?","shopping","hard"),
  s("p1","Hello, who is speaking?","Hello, kaun bol reha hai?","हैलो, कौन बोल रहा है?","phone","easy"),
  s("p2","Please call me later.","Kirpa karke mainu baad ch call karo.","कृपया मुझे बाद में कॉल कीजिए।","phone","easy"),
  s("p3","I cannot hear you clearly.","Mainu tuhadi awaaz saaf nahi aa rahi.","मुझे आपकी आवाज़ साफ़ नहीं आ रही।","phone","medium"),
  s("p4","I will send you the photo on WhatsApp.","Main tuhanu WhatsApp te photo bhej devanga.","मैं आपको WhatsApp पर फोटो भेज दूँगा।","phone","medium"),
  s("p5","Please send me your location.","Kirpa karke apni location bhej deyo.","कृपया अपनी लोकेशन भेज दीजिए।","phone","easy"),
  s("p6","My phone battery is low.","Mere phone di battery ghat hai.","मेरे फोन की बैटरी कम है।","phone","easy"),
  s("p7","I am busy right now, I will talk later.","Main hun busy haan, baad ch gall karanga.","मैं अभी व्यस्त हूँ, बाद में बात करूँगा।","phone","medium"),
  s("p8","Please save my number.","Kirpa karke mera number save kar lao.","कृपया मेरा नंबर सेव कर लीजिए।","phone","easy"),
  s("p9","Did you receive my message?","Ki tuhanu mera message mil gaya?","क्या आपको मेरा संदेश मिल गया?","phone","medium"),
  s("p10","I will reply in five minutes.","Main panj mint ch jawab devanga.","मैं पाँच मिनट में जवाब दूँगा।","phone","medium"),
  s("p11","Please do not share this number with anyone.","Kirpa karke eh number kise naal share na karo.","कृपया यह नंबर किसी के साथ साझा न करें।","phone","hard"),
  s("p12","Let us talk on a video call tonight.","Aao ajj raat video call te gall kariye.","आइए आज रात वीडियो कॉल पर बात करते हैं।","phone","hard"),
];
export function filterSentences(cat: Category | "all", level: Level | "all"): Sentence[] {
  return SENTENCES.filter((x) => (cat === "all" || x.category === cat) && (level === "all" || x.level === level));
}
export function dailyIndex(dateISO: string, count: number): number {
  if (count <= 0) return 0;
  let h = 0; for (const c of dateISO) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % count;
}
export type Mark = "known" | "learning";
export interface Progress { marks: Record<string, Mark>; lastDate: string; streak: number }
export function updateStreak(p: Progress, todayISO: string): Progress {
  if (p.lastDate === todayISO) return p;
  const y = new Date(todayISO + "T00:00:00Z"); y.setUTCDate(y.getUTCDate() - 1);
  const yesterday = y.toISOString().slice(0, 10);
  return { ...p, lastDate: todayISO, streak: p.lastDate === yesterday ? p.streak + 1 : 1 };
}
export function progressCounts(marks: Record<string, Mark>) {
  const known = Object.values(marks).filter((m) => m === "known").length;
  const learning = Object.values(marks).filter((m) => m === "learning").length;
  return { known, learning, total: SENTENCES.length };
}
export function normalizeSpeech(t: string): string {
  return t.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}
export function speechScore(expected: string, heard: string): number {
  const a = normalizeSpeech(expected).split(" ").filter(Boolean);
  const b = new Set(normalizeSpeech(heard).split(" ").filter(Boolean));
  if (!a.length) return 0;
  return Math.round((a.filter((w) => b.has(w)).length / a.length) * 100);
}
export const ENGLISH_PAGE_URL = "https://www.bharataisathi.com/english-speaking-practice";
export function englishShareText(): string {
  return `Practice English speaking free with Punjabi and Hindi meanings: ${ENGLISH_PAGE_URL}`;
}
