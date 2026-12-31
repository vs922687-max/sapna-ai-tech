// Bharat AI Sathi — long-form editorial guides (part F).
// Each article is 900+ words, written for Indian readers, with
// H2 (##) and H3 (###) structure in simple Hinglish.

import type { BlogPost } from "./blog-posts";

const SLUG_OVERRIDES: Record<string, string> = {
  "How to Make an Ayushman Card: PM-JAY Eligibility Check, e-KYC and Card Download": "ayushman-card-kaise-banayein-pm-jay-eligibility-check-e-kyc-aur-card-download-ka-poora-tareeka",
  "How to Get a Driving Licence: From Learning Licence to Permanent Licence": "driving-licence-kaise-banayein-learning-licence-se-permanent-licence-tak-poora-tareeka",
  "How to Make a Voter ID Card: Form 6, Form 8 Corrections and e-EPIC Download": "voter-id-card-kaise-banayein-form-6-se-naya-naam-form-8-se-correction-aur-e-epic-download",
  "How to Make a Birth Certificate: The 21-Day Rule, Late Registration and Corrections": "janam-praman-patra-birth-certificate-kaise-banayein-21-din-ka-niyam-late-registration-aur-correction",
  "Ration Card: How to Add or Remove a Name and Correct Details": "ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka",
  "Document Checklist for Government Schemes: Aadhaar, Bank, Income Proof and Common Mistakes": "sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan",
  "How to Prepare Photo, Signature and Document PDFs in the Right Size on Your Phone": "mobile-se-sarkari-form-ke-liye-photo-signature-aur-document-pdf-sahi-size-mein-kaise-banayein",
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

export const GUIDE_POSTS_F: BlogPost[] = [
  G(
    "How to Make an Ayushman Card: PM-JAY Eligibility Check, e-KYC and Card Download",
    "How to check PM-JAY eligibility, complete Aadhaar e-KYC and download the Ayushman card for cashless treatment, including the Vay Vandana card for citizens above 70, documents, common mistakes and FAQs.",
    "Government Services",
    "2026-12-31",
    10,
    `Ghar mein koi bimaar pad jaaye aur aspataal ka kharcha lakhon mein jaane lage, toh sabse pehla sawaal yahi hota hai: kya hamara Ayushman card bana hai? Ayushman Bharat Pradhan Mantri Jan Arogya Yojana, jise PM-JAY kehte hain, mein paatra parivaaron ko har saal parivaar ke hisaab se 5 lakh rupaye tak ka cashless ilaaj suchibaddh (empanelled) sarkari aur private aspataalon mein mil sakta hai. Card banana muft hai, lekin ek baat bahut se log galat samajhte hain: yeh card har koi form bharkar nahi bana sakta. Pehle aapke parivaar ka naam yojana ki paatrata list mein hona chahiye, uske baad hi e-KYC karke card banta hai.

Is guide mein hum poora tareeka samjhayenge: kaun paatra hai, list mein naam kaise check karein, mobile se e-KYC karke card kaise download karein, 70 saal se upar ke buzurgon ke liye Ayushman Vay Vandana card kya hai, naam na mile toh kya karein, aur card ka istemal aspataal mein kaise hota hai. Ek baat pehle saaf kar dein — Bharat AI Sathi kisi sarkari vibhaag ya National Health Authority se juda nahi hai aur card banne ya ilaaj milne ki guarantee nahi deta. Paatrata aur card ka final faisla official vyavastha hi karti hai. Kaam hamesha sirf official portal beneficiary.nha.gov.in, official Ayushman App, najdeeki Common Service Centre (CSC) ya suchibaddh aspataal ke Ayushman desk se karein. Kisi ko card banane ke naam par paise ya OTP na dein.

## Pehle samjhein: card tabhi banta hai jab naam list mein ho

PM-JAY koi aisi yojana nahi hai jismein aap nayi arzi dekar apna naam judwa lein. Paatra parivaar pehle se tay soochi se aate hain. Isliye pehla kadam hamesha yahi hai: apna naam list mein dhoondhna. Agar naam mil gaya, toh e-KYC karke card turant download ho sakta hai. Agar naam nahi mila, toh sirf form bharne se card nahi banega — aage ke vikalp hum neeche batayenge.

### Kaun paatra ho sakta hai

- Woh parivaar jo Socio-Economic Caste Census 2011 (SECC 2011) ke aadhaar par vanchit maane gaye the.
- Woh parivaar jinhein rajya sarkaron ne apni soochi se joda hai, kyunki kai rajyon ki apni swasthya yojana PM-JAY ke saath judi hui hai. Isliye ek rajya ki list doosre rajya se alag ho sakti hai.
- ASHA aur Anganwadi karyakarta aur unke parivaar, jinhein baad mein yojana mein shaamil kiya gaya.
- 70 saal ya usse zyada umar ke sabhi buzurg, aay chahe kitni bhi ho. Unke liye alag Ayushman Vay Vandana card banta hai, jiski jaankari neeche di gayi hai.

Apne parivaar ke liye aur kaunsi sarkari yojanaen dekhni chahiye, iska shuruaati idea Bharat AI Sathi ke free Mera Haq Checker (/mera-haq-checker) se le sakte hain. Yeh sirf disha deta hai; eligibility ka final faisla official portal aur sambandhit vibhaag hi karta hai.

## Documents aur cheezein jo pehle taiyar rakhein

Card banane ke liye kagazon ka bada gathar nahi chahiye, lekin sahi cheezein paas hon toh kaam ek baar mein ho jaata hai.

- **Aadhaar card** — har us sadasya ka jiska card banana hai. e-KYC Aadhaar se hi hoti hai.
- **Aadhaar se juda mobile number** — OTP usi number par aata hai. Agar mobile number Aadhaar se juda nahi hai, toh pehle use update karwana pad sakta hai, ya CSC/aspataal desk par fingerprint ya face authentication se e-KYC karwayein.
- **Ration card number ya PM-JAY family ID** — agar aapke paas hai toh list mein parivaar dhoondhna aasaan ho jaata hai. Ration card se juda kaam ho toh hamari guide "Ration card mein naam jodna, naam katwana aur correction kaise karein" (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka) padh sakte hain.
- **Ek chalta hua mobile number** — portal par login ke liye OTP aayega. Yeh number Aadhaar wala hi ho, yeh zaroori nahi, lekin OTP aapke paas aana chahiye.

Naam ki spelling Aadhaar aur ration card mein ek jaisi ho toh e-KYC jaldi approve hoti hai. Agar dono mein farak hai, toh card approval ke liye jaa sakta hai aur samay lag sakta hai. Documents ki taiyari ki poori jaankari ke liye hamari guide "Sarkari yojana ke liye documents taiyar karne ki poori checklist" (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan) bhi kaam aayegi.

## Tareeka 1: Mobile se khud card banayein (portal ya Ayushman App)

Yeh sabse tez tareeka hai aur poora muft hai. Official portal beneficiary.nha.gov.in kholein ya National Health Authority ki official Ayushman App install karein. App install karte samay publisher ka naam zaroor jaanchein, kyunki milte-julte naam wali nakli apps bhi hoti hain.

### Step-by-step tareeka

1. Portal ya app mein **Beneficiary** ke roop mein login chunein.
2. Apna mobile number daalein, captcha bharein aur OTP se verify karein.
3. Yojana chunein: aam parivaar ke liye **PM-JAY**, aur 70 saal ya usse zyada umar ke buzurg ke liye **Ayushman Vay Vandana**.
4. Apna rajya aur jila chunein. Rajya wahi chunein jahan ki list mein aapke parivaar ka naam hone ki sambhavna hai, aam taur par jahan ka ration card bana hai.
5. Parivaar dhoondhein: Aadhaar number, family ID, ration card number ya naam aur pate se search karein, jo vikalp portal par dikhe.
6. Naam mil jaaye toh us sadasya ko chunein jiska card banana hai aur **e-KYC** shuru karein.
7. e-KYC ke liye Aadhaar OTP, fingerprint, iris ya face authentication mein se jo vikalp mile, use poora karein. Live photo bhi maangi jaa sakti hai, isliye roshni achhi rakhein aur chehra saaf dikhayein.
8. Jaankari mil jaaye toh card approve ho jaata hai. Kuchh mamlo mein approval mein kuchh samay lag sakta hai.
9. Approve hone ke baad dobara login karke **Download Card** par click karein aur card ki PDF phone mein surakshit rakhein. Print nikaal kar ghar mein rakhna bhi achha rehta hai, taaki zaroorat ke samay dhoondhna na pade.

Parivaar ke har sadasya ka card alag-alag e-KYC se banta hai. Ek sadasya ka card ban jaane se baaki sabka apne aap nahi ban jaata, isliye har sadasya ke liye yahi process dohraayein.

## Tareeka 2: CSC ya aspataal ke Ayushman desk se banwayein

Agar mobile se e-KYC na ho paaye, Aadhaar se mobile juda na ho, ya naam dhoondhne mein dikkat aaye, toh najdeeki Common Service Centre (CSC) ya kisi suchibaddh aspataal ke Ayushman desk par jaayein. Wahan Pradhan Mantri Arogya Mitra aapki madad karta hai. Aadhaar card aur ration card saath le jaayein. Card banana muft hai; agar koi card banane ke badle paise maange ya OTP maange, toh savdhaan ho jaayein aur official helpline 14555 par shikayat karein.

## 70 saal se upar ke buzurgon ke liye Ayushman Vay Vandana card

October 2024 se 70 saal ya usse zyada umar ke sabhi buzurgon ko, aay ki parwah kiye bina, Ayushman Vay Vandana card mil sakta hai. Iske liye aam taur par sirf Aadhaar ki zaroorat padti hai, kyunki umar Aadhaar se hi saabit hoti hai. Tareeka wahi hai: portal ya app mein login karke yojana mein **Ayushman Vay Vandana** chunein, rajya-jila chunein, Aadhaar se search karke e-KYC poori karein aur card download karein. Agar buzurg ka parivaar pehle se PM-JAY mein hai, toh unke liye alag se top-up cover ki vyavastha bhi batayi jaati hai; vartamaan niyam official portal par confirm karein. Ghar mein buzurg hain toh unka card pehle banwa lein, kyunki ilaaj ki zaroorat sabse zyada unhi ko padti hai aur bimaari ke samay card banwana mushkil hota hai.

## Naam list mein na mile toh kya karein

Naam na milna aam baat hai aur iska matlab yeh nahi ki aapne kuchh galat kiya. Pehle yeh jaanch lein:

- Rajya aur jila sahi chuna hai ya nahi. Ration card jis rajya ka hai, pehle wahi rajya try karein.
- Search ke alag tareeke try karein: kabhi Aadhaar se nahi milta, ration card number ya family ID se mil jaata hai.
- Naam ki spelling ke alag roop try karein, kyunki purani soochi mein naam alag tareeke se likha ho sakta hai.
- Parivaar ke kisi doosre sadasya ke naam se search karke dekhein.

Phir bhi naam na mile toh samajh lein ki aapka parivaar vartamaan PM-JAY list mein nahi hai, aur sirf online form bharkar naam nahi jud sakta. Aisi haalat mein najdeeki CSC ya aspataal ke Ayushman desk par poochhein ki aapke rajya mein naye parivaar jodne ki koi vyavastha hai ya rajya ki apni swasthya yojana mein aap paatra hain ya nahi. Saath hi official helpline 14555 par bhi jaankari le sakte hain. Kisi agent ke kehne par paise dekar naam judwane ka vaada kabhi na maanein.

## Card banne ke baad ilaaj kaise milta hai

Card haath mein hona hi kaafi nahi hai, sahi tareeka jaanna bhi zaroori hai.

- Ilaaj sirf suchibaddh (empanelled) aspataalon mein cashless milta hai. Aspataal jaane se pehle official portal ya helpline 14555 se confirm kar lein ki woh aspataal PM-JAY mein suchibaddh hai ya nahi.
- Aspataal pahunchkar seedha Ayushman desk par jaayein aur card ya Aadhaar dikhayein. Wahan Pradhan Mantri Arogya Mitra aapka ilaaj yojana ke tahat shuru karne mein madad karta hai.
- Cover parivaar ke hisaab se har saal 5 lakh rupaye tak hota hai, har sadasya ke liye alag-alag nahi. Kaunsi bimari aur kaunsa ilaaj cover hoga, yeh yojana ke package niyamon par nirbhar karta hai.
- Agar aspataal card hone ke baad bhi ilaaj ke liye paise maange ya mana kare, toh pehle Ayushman desk aur phir helpline 14555 par shikayat karein. Raseed aur kagaz sambhaal kar rakhein.

## Aam galtiyaan aur unse kaise bachein

1. **Galat rajya chunnna** — list rajya ke hisaab se hoti hai. Ration card wale rajya se shuru karein.
2. **Aadhaar se juda mobile band hona** — OTP nahi aayega aur e-KYC atak jaayegi. Pehle mobile number update karwayein ya CSC jaayein.
3. **Naam ki spelling ka farak** — Aadhaar aur list ke naam mein bada farak ho toh approval ruk sakta hai. Pehle documents mein naam ka milaan jaanchein.
4. **Nakli website ya app par jaankari dena** — sirf beneficiary.nha.gov.in aur official Ayushman App istemal karein. Search mein upar dikhne wali har website official nahi hoti.
5. **Card ke naam par paise dena** — card muft banta hai. Paise ya OTP maangne wala vyakti galat hai.
6. **Sirf ek sadasya ka card banana** — har sadasya ki e-KYC alag hoti hai. Poore parivaar ke card pehle se bana lein.
7. **Bimaari ke samay card banana** — tab samay bhi kam hota hai aur approval mein der bhi ho sakti hai. Card aaj hi bana kar rakhein.
8. **Card download karke bhool jaana** — PDF phone mein aur print ghar mein, dono jagah rakhein, aur parivaar ko bata dein ki card kahan hai.

## Aksar poochhe jaane wale sawaal (FAQ)

### Kya Ayushman card banane ki koi fees hai?

Nahi. Portal, app, CSC ya aspataal desk, har jagah card banana muft hai. Koi paise maange toh helpline 14555 par shikayat karein.

### Mera ration card hai, kya mera Ayushman card pakka banega?

Zaroori nahi. Paatrata PM-JAY ki soochi se tay hoti hai, sirf ration card hone se nahi. Pehle portal par naam check karein.

### Naam list mein hai, lekin e-KYC fail ho rahi hai. Kya karoon?

Pehle jaanchein ki OTP wala mobile Aadhaar se juda hai ya nahi aur naam-janm tithi ka milaan sahi hai ya nahi. Phir bhi na ho toh CSC ya aspataal desk par fingerprint ya face authentication se e-KYC karwayein.

### Card kho gaya hai. Dobara kaise milega?

Portal ya app mein dobara login karke card phir se download kar sakte hain. Card ki PDF phone mein surakshit rakhna isiliye zaroori hai.

### 70 saal se upar ke maa-pita ka card kaise banega?

Portal ya app mein Ayushman Vay Vandana yojana chunein aur Aadhaar se e-KYC karke card download karein. Aay ki koi shart nahi hai.

### Kya card doosre rajya ke aspataal mein chalega?

PM-JAY mein ilaaj suchibaddh aspataalon mein desh bhar mein mil sakta hai, lekin aspataal ka suchibaddh hona zaroori hai. Jaane se pehle portal ya helpline se confirm kar lein.

## Nishkarsh

Ayushman card banana mushkil nahi hai; mushkil tab hoti hai jab bimaari ke samay pata chale ki naam list mein hai hi nahi ya e-KYC atki hui hai. Aaj hi official portal beneficiary.nha.gov.in ya Ayushman App par apne parivaar ka naam check karein, har sadasya ki e-KYC karke card download karein, 70 saal se upar ke buzurgon ka Vay Vandana card zaroor banwayein, aur card ki copy phone aur ghar dono jagah rakhein. Naam na mile toh CSC, aspataal desk ya helpline 14555 se sahi jaankari lein, kisi agent ko paise na dein. Aur yaad rakhein: paatrata, cover aur niyam samay ke saath badal sakte hain, isliye final jaankari hamesha official portal se hi confirm karein. Card pehle se taiyar ho, toh mushkil samay mein parivaar ko sirf ilaaj ki chinta rehti hai, kharche ki nahi.`,
  ),
  G(
    "How to Get a Driving Licence: From Learning Licence to Permanent Licence",
    "Age rules, documents, online application on the Sarathi portal, learner test and driving test preparation, common mistakes and FAQs.",
    "Government Services",
    "2026-12-30",
    10,
    `Bike ya car chalana aata ho, phir bhi bina driving licence ke sadak par gaadi chalana kanoonan galat hai aur challan ke saath-saath haadse ki haalat mein insurance aur kanooni pareshani bhi badh jaati hai. Bahut se log licence isliye nahi banwa paate kyunki unhein lagta hai ki RTO ke chakkar, agent ke paise aur test ka jhanjhat bahut bada hai. Asliyat yeh hai ki process do saaf kadmon mein hota hai: pehle learning licence (learner's licence), phir kuchh samay baad permanent driving licence. Dono ke liye online apply official Sarathi portal se hota hai.

Is guide mein hum poora tareeka samjhayenge: kis umar mein kaunsa licence mil sakta hai, kaunse documents taiyar rakhein, online form kaise bharein, learner test mein kya poochha jaata hai, learning licence milne ke baad kaunse niyam hain, aur permanent licence ke driving test ki taiyari kaise karein. Ek baat pehle saaf kar dein — Bharat AI Sathi kisi sarkari vibhaag ya RTO se juda nahi hai aur licence milne ki guarantee nahi deta. Test pass karna aur licence jaari karna sambandhit RTO aur rajya ke Transport Department ka faisla hota hai. Apply hamesha sirf official portal sarathi.parivahan.gov.in par karein, aur jaankari ke liye parivahan.gov.in dekhein. Kisi agent ko bina raseed ke paise na dein aur apna OTP kisi ko na batayein.

## Pehle samjhein: do kadam, learning licence phir permanent licence

Seedha permanent licence nahi banta. Pehle learning licence banta hai, jo aapko seekhne aur practice karne ki anumati deta hai. Learning licence aam taur par 6 mahine ke liye maanya hota hai. Iske jaari hone ke 30 din poore hone ke baad aap permanent driving licence ke liye apply kar sakte hain, aur yeh apply learning licence ki validity khatm hone se pehle karna hota hai. Isliye samay ka hisaab bahut zaroori hai: learning licence milte hi calendar mein do tareekhein note kar lein — ek 30 din poore hone ki, aur dusri 6 mahine ki validity khatm hone ki. Agar validity nikal jaaye toh aam taur par naya learning licence dobara banwana padta hai, kyunki learning licence renew nahi hota. Tareekh bhoolne se bachne ke liye hamara muft Deadline Reminder (/deadline-reminder) tool istemal kar sakte hain.

## Umar ki shart: kaunsa licence kab mil sakta hai

- **16 saal** — bina gear wali motorcycle (motorcycle without gear) ke liye, mata-pita ya sanrakshak ki likhit sahmati ke saath.
- **18 saal** — gear wali motorcycle aur car jaise halke vahan (Light Motor Vehicle) ke liye.
- **20 saal** — transport vahan, jaise bus ya truck, ke licence ke liye. Iske liye aksar pehle se halke vahan ka licence aur sambandhit prashikshan ki shartein bhi hoti hain, jo rajya ke niyamon se confirm karein.

Umar ka hisaab janam tithi se hota hai, isliye documents mein janam tithi sahi honi chahiye. Janam praman patra na ho ya usmein galti ho, toh hamari guide "Janam praman patra (birth certificate) kaise banayein" (/blog/janam-praman-patra-birth-certificate-kaise-banayein-21-din-ka-niyam-late-registration-aur-correction) kaam aayegi.

## Documents pehle taiyar rakhein

Online form bharte samay photo, signature aur documents upload karne pad sakte hain, aur RTO jaane par original bhi dikhane padte hain. Rajya ke hisaab se list thodi alag ho sakti hai, lekin aam taur par yeh taiyar rakhein:

- **Umar ka saboot** — janam praman patra, 10th ki marksheet, Aadhaar ya PAN jaise documents mein se jo portal maange.
- **Pate ka saboot** — Aadhaar, voter ID, ration card, bank passbook ya bijli/paani ka bill jaisa document jismein vartamaan pata saaf likha ho. Ration card se juda kaam ho toh hamari ration card wali guide (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka) padh sakte hain.
- **Photo aur signature** — haal ki saaf photo aur signature ki file, portal ke bataye size mein.
- **Form 1** — swasthya sambandhi self-declaration, jo aam taur par form ke saath hi bhara jaata hai.
- **Form 1A (medical certificate)** — 40 saal ya usse zyada umar ke aavedakon ke liye aam taur par doctor ka medical certificate lagta hai. Transport licence ke liye medical shartein aur sakht ho sakti hain.

Naam ki spelling saare documents mein ek jaisi honi chahiye. Photo ya signature ka size theek karna ho toh hamara muft Photo/Signature Size tool (/photo-signature-size) aur kagazon ki ek saaf PDF banani ho toh Document PDF Maker (/document-pdf-maker) kaam aayega. Documents ki taiyari ki poori checklist ke liye "Sarkari yojana ke liye documents taiyar karne ki poori checklist" (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan) bhi padhein.

## Step 1: Learning licence ke liye online apply

1. Phone ya computer par official portal **sarathi.parivahan.gov.in** kholein aur apna rajya chunein. Dhyaan dein — address mein "parivahan.gov.in" zaroor ho, milte-julte nakli address par apni jaankari ya paise na dein.
2. "Learner's Licence" ya "Apply for Learner Licence" jaisa option chunein. Har rajya ke portal ka design thoda alag ho sakta hai.
3. Apna naam, janam tithi, pata aur mobile number bilkul waisa likhein jaisa documents mein hai. Gaadi ki shreni (vehicle class) dhyaan se chunein — bina gear motorcycle, gear wali motorcycle, ya car (LMV) — kyunki permanent licence usi shreni ka banega.
4. Photo, signature aur maange gaye documents upload karein. Tasveer dhundli ya kati hui na ho.
5. Fees portal par online bharein aur raseed sambhaal lein. Fees rajya aur shreni ke hisaab se alag hoti hai, isliye sahi raashi portal par dikhne wali hi maanein, kisi ke bataye hue rate par bharosa na karein.
6. Submit hone par jo **application number** mile, use screenshot karke aur kagaz par likh kar rakhein. Status dekhne, test dene aur aage ke har kadam mein yahi number chahiye hoga.
7. Agar portal appointment maange, toh RTO jaane ki tareekh chunein aur us din original documents aur fees ki raseed saath le jaayein. Kuchh rajyon mein Aadhaar-based pehchaan se bina RTO jaaye bhi kaam ho jaata hai — aapke rajya mein kya laagu hai, yeh portal par hi dikhega.

## Learner test: traffic niyam aur nishaan

Learning licence ke liye ek test dena padta hai jismein sadak ke niyam, traffic sign (nishaan), aur suraksha se jude sawal poochhe jaate hain. Kuchh rajyon mein yeh test online ghar baithe hota hai, kuchh mein RTO jaakar dena padta hai. Test se pehle portal par uplabdh sample questions se practice kar lein, khaaskar in cheezon par dhyaan dein:

- Laal, peeli aur hari batti ka matlab aur chauraha paar karne ke niyam.
- Rukne (stop), raasta dene (give way), gati seema, no parking aur one-way jaise nishaan.
- Overtake kab karna hai aur kab bilkul nahi.
- Helmet aur seat belt ke niyam, aur sharab peekar gaadi chalane ke kanooni parinaam.
- Ambulance jaise aapatkaaleen vahan ko raasta dene ka niyam.

Test fail ho jaaye toh ghabrayein nahi — aam taur par retest fees bharkar dobara appointment li ja sakti hai. Sahi niyam portal aur apne RTO se confirm karein.

## Learning licence milne ke baad ke niyam

Learning licence ka matlab hai ki aap seekh sakte hain, akele sadak par gaadi nahi chala sakte. Aam niyam yeh hain:

- Gaadi par aage aur peeche laal rang mein **"L"** ka nishaan lagana hota hai.
- Saath mein ek aisa vyakti baitha hona chahiye jiske paas usi shreni ka permanent driving licence ho aur jo aapko nirdesh de sake.
- Learning licence hamesha saath rakhein, chahe kagaz par ho ya phone mein digital roop mein.
- 30 din poore hone ke baad permanent licence ke liye apply karein, aur 6 mahine ki validity khatm hone se pehle driving test de dein.

Is dauraan roz thodi practice karein — khaaskar dheere chalana, mod lena, brake ka sahi istemal, peeche dekhkar lane badalna, aur gaadi ko surakshit jagah khada karna. Yahi cheezein driving test mein dekhi jaati hain.

## Step 2: Permanent driving licence aur driving test

1. Learning licence ke 30 din poore hone ke baad portal par "Driving Licence" ya "Apply for New Driving Licence" option chunein.
2. Apna learning licence number aur janam tithi daalein, jaankari jaanchein aur fees online bharein.
3. Driving test ke liye RTO ki appointment tareekh chunein.
4. Test wale din original documents, learning licence, appointment ki raseed aur jis shreni ka test hai usi shreni ki gaadi le jaayein. Gaadi ke kagaz (RC, insurance, PUC) sahi hone chahiye.
5. Test mein adhikari aapki chalane ki kshamata dekhta hai — gaadi shuru karna, gear aur clutch ka santulan (car mein), mod, reverse, parking, nishaanon ka paalan aur aatm-vishwas. Ghabrahat mein jaldbazi na karein, nirdesh dhyaan se sunein.
6. Pass hone par licence jaari karne ki prakriya shuru hoti hai. Kuchh rajyon mein card dak se ghar aata hai, kuchh mein digital licence pehle mil jaata hai. Status portal par application number se dekha ja sakta hai.

Test fail ho jaaye toh dobara test ki tareekh aur fees ke niyam portal ya RTO se confirm karke phir se taiyari karein. Ek baar fail hona aam baat hai; kamzori samajhkar practice karna hi sahi raasta hai.

## Digital licence phone mein rakhein

Licence banne ke baad use sarkari DigiLocker ya mParivahan app mein rakhna suvidhajanak hota hai, taaki asal card ghar par surakshit rahe aur zaroorat par phone se dikha sakein. Digital copy kisi anjaan vyakti ko WhatsApp par na bhejein, kyunki ismein aapki personal jaankari hoti hai. Card kho jaaye toh duplicate licence ke liye bhi Sarathi portal par hi apply hota hai; police report jaise documents rajya ke niyam ke hisaab se lag sakte hain.

## Aam galtiyaan jinse kaam atak jaata hai

- Gaadi ki galat shreni chun lena — jaise car chalani hai par sirf motorcycle ka learning licence banwa lena.
- Naam ya janam tithi documents se alag likhna, khaaskar angrezi spelling mein farak.
- Learning licence ki 6 mahine wali validity nikal jaana aur phir se shuru karna padna.
- 30 din poore hue bina permanent licence ke liye apply karne ki koshish.
- Dhundli photo ya purane pate ka document upload karna.
- Application number aur fees ki raseed sambhaal kar na rakhna.
- Test wale din bina original documents ya bina sahi gaadi ke RTO pahunchna.
- Nakli website ya agent ko paise de dena — apply sirf sarathi.parivahan.gov.in par karein aur fees ki official raseed lein.

## Aksar poochhe jaane wale sawal

### Kya learning licence bina RTO jaaye ban sakta hai?

Kuchh rajyon mein Aadhaar-based pehchaan aur online test se learning licence ghar baithe ban jaata hai, jabki kuchh rajyon mein RTO jaana padta hai. Aapke rajya mein kaunsi suvidha hai, yeh Sarathi portal par rajya chunne ke baad saaf dikh jaata hai.

### Fees kitni lagti hai?

Fees rajya, gaadi ki shreni aur seva (learning licence, permanent licence, retest) ke hisaab se alag hoti hai. Sahi raashi hamesha portal par form bharte samay dikhti hai — wahi bharein aur raseed sambhaal lein. Koi isse zyada maange toh savdhaan rahein.

### Learning licence ke kitne din baad permanent licence milega?

Learning licence jaari hone ke 30 din poore hone ke baad permanent licence ke liye apply kar sakte hain. Driving test pass karne ke baad licence jaari hota hai, isliye kul samay aapki appointment aur test par nirbhar karta hai.

### Car aur bike dono ka licence ek saath ban sakta hai kya?

Haan, aavedan ke samay dono shreniyaan chuni ja sakti hain, basharte umar ki shart poori ho. Dono ka driving test dena pad sakta hai, isliye dono ki practice pehle se kar lein.

### Dusre rajya mein shift ho jaayein toh licence chalega kya?

Driving licence poore Bharat mein maanya hota hai. Pata badalne par licence mein pata update karwana aur lambe samay ke liye dusre rajya mein rehne par wahan ke RTO se sambandhit niyam confirm karna achha rehta hai.

### Madad kahan milegi?

Official portal sarathi.parivahan.gov.in aur parivahan.gov.in, apne ilaake ka RTO, aur rajya ke Transport Department ki website. Koi bhi jaankari sirf inhi official zariyon se confirm karein, social media ke daawon par bharosa na karein.

## Aakhri salah

Driving licence do kadmon ka kaam hai: pehle learning licence, phir 30 din ke baad driving test dekar permanent licence. Documents pehle taiyar rakhein, sahi gaadi shreni chunein, traffic nishaanon ki practice karein, aur validity ki tareekh bilkul na bhoolein. Photo-size aur document PDF jaise chhote kaamon ke liye Bharat AI Sathi ke muft tools (/photo-signature-size aur /document-pdf-maker) aapka samay bacha sakte hain — lekin apply aur fees hamesha official Sarathi portal par hi karein. Licence milne ke baad bhi helmet, seat belt aur gati seema ka paalan hi aapki asal suraksha hai.`,
  ),
  G(
    "How to Make a Voter ID Card: Form 6, Form 8 Corrections and e-EPIC Download",
    "How to add your name to the voter list after turning 18, the difference between Form 6 and Form 8, documents needed, status checks and e-EPIC download on your phone.",
    "Government Services",
    "2026-12-29",
    9,
    `Chunaav ke din polling booth par jaakar pata chale ki voter list mein naam hi nahi hai, toh us din kuchh nahi ho sakta. Voter ID card (EPIC) haath mein hona hi kaafi nahi hai — asal baat yeh hai ki aapka naam us kshetra ki voter list (electoral roll) mein darj ho jahan aap rehte hain. 18 saal poore karne wale naujawan, nayi jagah shift hue parivaar, aur shaadi ke baad sasuraal aayi ladkiyaan — in sabke liye naam judwana ya theek karwana zaroori hota hai, aur yeh kaam bilkul muft hota hai.

Is guide mein hum samjhayenge ki naya voter registration Form 6 se kaise hota hai, naam ya pata theek karna ho toh Form 8 kab bharna hai, kaunse documents taiyar rakhein, application ka status kaise dekhein, aur digital voter card yani e-EPIC phone par kaise download karein. Ek baat pehle saaf kar dein — Bharat AI Sathi kisi sarkari vibhaag ya Chunaav Aayog se juda nahi hai aur naam judne ki guarantee nahi deta. Final jaanch aur faisla Electoral Registration Officer (ERO) aur aapke kshetra ke Booth Level Officer (BLO) ke paas hota hai. Apply hamesha sirf official portal voters.eci.gov.in ya ECINet app par karein, kisi agent ko paise na dein.

## Pehle yeh jaanchein: naam list mein hai ya nahi

Apply karne se pehle do minute nikaal kar yeh jaanch lein ki aapka naam pehle se voter list mein toh nahi hai. Official portal voters.eci.gov.in par "Search in Electoral Roll" ka option milta hai, jahan EPIC number ya naam, umar aur rajya daal kar search kar sakte hain. Agar naam mil jaaye aur details sahi hon, toh dobara apply karne ki zaroorat nahi — bas e-EPIC download karke sambhaal lein. Agar naam kisi purane pate par darj hai, toh naya Form 6 bharne ke bajaye Form 8 se pata shift karwayein. Ek hi vyakti ke do jagah naam hona galat hai aur baad mein pareshani ban sakta hai.

## Kaunsa form kab bharna hai

- **Form 6** — pehli baar voter banne ke liye. Jo nagrik 18 saal ke ho gaye hain ya qualifying date (1 January, 1 April, 1 July ya 1 October) tak 18 ke ho jaayenge, woh pehle se apply kar sakte hain.
- **Form 8** — pehle se voter hain aur kuchh badalna hai: ghar shift hua (usi kshetra mein ya dusre kshetra mein), naam ki spelling, janam tithi, photo ya rishtedaar ke naam mein galti, mobile number update, ya khoya/kharaab card dobara chahiye (replacement EPIC).
- **Form 7** — kisi naam ko list se hatane ke liye aapatti ya darkhast, jaise kisi sadasya ki mrityu ho gayi ho ya naam do jagah darj ho.
- **Form 6A** — videsh mein rehne wale Bharatiya nagrikon ke liye, jinhone kisi aur desh ki nagrikta nahi li hai.

Sabse aam galti yahi hoti hai ki pata badalne par log naya Form 6 bhar dete hain. Isse purani entry bhi rehti hai aur nayi darkhast bhi atak sakti hai. Shift ya correction hamesha Form 8 se karein.

## Documents pehle taiyar rakhein

Online form bharte samay photo aur documents upload karne padte hain, isliye pehle taiyari kar lein:

- **Photo** — haal ki saaf passport-size photo, safed ya halki background par, chehra saaf dikhna chahiye.
- **Umar ka saboot** — janam praman patra, 10th ki marksheet, Aadhaar ya PAN jaise documents mein se jo portal maange. Janam praman patra banwana ho toh hamari guide "Janam praman patra (birth certificate) kaise banayein" (/blog/janam-praman-patra-birth-certificate-kaise-banayein-21-din-ka-niyam-late-registration-aur-correction) padh sakte hain.
- **Pate ka saboot** — Aadhaar, ration card, bank passbook, bijli/paani ka bill ya kiraye ka agreement jaisa koi document jismein vartamaan pata saaf likha ho. Ration card se juda kaam ho toh "Ration card mein naam jodna, naam katwana aur correction kaise karein" (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka) guide kaam aayegi.
- **Mobile number** — apna chalu mobile number, kyunki login, OTP aur e-EPIC download sab isi se judta hai.

Photo ya document ki file badi ho ya size match na kare, toh hamare muft tools kaam aayenge — photo ka size theek karne ke liye Photo/Signature Size tool (/photo-signature-size) aur kagazon ki ek saaf PDF banane ke liye Document PDF Maker (/document-pdf-maker) use kar sakte hain. Documents ki taiyari ki poori checklist ke liye "Sarkari yojana ke liye documents taiyar karne ki poori checklist" (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan) bhi padhein.

## Form 6 step-by-step: naya voter registration

1. Phone ya computer par official portal **voters.eci.gov.in** kholein, ya ECINet app download karein. Dhyaan dein — address mein "eci.gov.in" zaroor ho, milte-julte nakli address par apni jaankari na dein.
2. Mobile number se sign up / login karein. OTP sirf official portal par hi daalein, kisi vyakti ko phone par OTP kabhi na batayein.
3. **Form 6** chunein — "New registration for general electors" jaisa option dikhega.
4. Apna naam, janam tithi, ling, mata-pita ya pati/patni ka naam aur vartamaan pata bilkul waisa likhein jaisa documents mein hai. Naam ki spelling mein ek akshar ka farak bhi baad mein correction ka chakkar ban jaata hai.
5. Photo, umar ka saboot aur pate ka saboot upload karein. Tasveer dhundli ya kati hui na ho.
6. Form submit karne se pehle poora preview dhyaan se padhein, phir submit karein.
7. Submit hone par jo **reference number** mile, use screenshot karke aur kagaz par likh kar sambhaal lein. Status dekhne ke liye yahi number chahiye hoga.

Offline tareeka bhi hai — apne kshetra ke BLO ya ERO daftar se form lekar bhara ja sakta hai. Jo log online mein sahaj nahi hain, unke liye BLO se milna sabse aasaan raasta hai.

## Form 8: correction, shift aur replacement card

Naam ki spelling galat hai, photo purani hai, ghar badal gaya hai ya card kho gaya hai — yeh sab Form 8 se hota hai. Portal par login karke Form 8 chunein, apna EPIC number daalein, phir woh option chunein jo aapke kaam ka hai: shifting of residence, correction of entries, replacement EPIC ya mobile number update. Jo badlaav maang rahe hain, uska saboot upload karein — jaise naya pata ho toh naye pate ka document, janam tithi theek karni ho toh janam praman patra ya marksheet. Bina saboot ke correction ki darkhast aksar wapas aa jaati hai.

## Submit ke baad kya hota hai: BLO jaanch aur status

Form submit hona hi antim kadam nahi hai. Aapke kshetra ka BLO aam taur par ghar aakar ya phone par jaankari ki jaanch karta hai, isliye form mein diya mobile number chalu rakhein aur ghar par koi mile iska dhyaan rakhein. Jaanch ke baad ERO darkhast manzoor ya asweekar karta hai.

Status dekhne ke liye portal par "Track Application" mein apna reference number daalein. Wahan dikhega ki darkhast kis stage par hai. Naam manzoor hone ke baad voter list mein jud jaata hai, EPIC card aam taur par dak (speed post) se pate par bheja jaata hai, aur digital e-EPIC turant download ho sakta hai. Is poori seva ke liye koi fees nahi lagti — koi paise maange toh samjhein kuchh galat hai.

## e-EPIC download: digital voter card phone mein

e-EPIC voter card ki official digital PDF hai, jo phone mein rakh sakte hain aur zaroorat par print bhi kar sakte hain. Download ke liye portal par login karke "Download e-EPIC" chunein, apna EPIC number aur rajya daalein. OTP us mobile number par jaayega jo voter record se juda hai. Agar OTP na aaye ya number purana ho gaya ho, toh pehle Form 8 se mobile number update karein, manzoor hone ke baad dobara download karein. Card ki PDF kisi anjaan vyakti ko WhatsApp par na bhejein — ismein aapki personal jaankari hoti hai.

## Aam galtiyaan jinse darkhast atakti hai

- Pata badalne par Form 8 ki jagah naya Form 6 bhar dena, jisse do entry ban jaati hain.
- Naam ya janam tithi documents se alag likhna — khaaskar angrezi spelling mein farak.
- Dhundli photo ya purani photo upload karna, jismein chehra pehchanna mushkil ho.
- Pate ka saboot kisi aur ke naam ka ya purane pate ka laga dena.
- Reference number sambhaal kar na rakhna, phir status dekhne mein pareshani.
- BLO ki jaanch ke samay ghar band milna ya phone band rehna.
- Kisi agent ya nakli website ko paise de dena — yeh seva muft hai, sirf official portal use karein.

## Aksar poochhe jaane wale sawal

### Kya voter ID banwane ki koi fees lagti hai?

Nahi. Form 6, Form 8, voter card aur e-EPIC download — sab muft hain. Koi fees maange toh woh official seva nahi hai.

### 18 saal poore hone se pehle apply kar sakte hain kya?

Haan. Qualifying dates 1 January, 1 April, 1 July aur 1 October hain. Agar aap inmein se kisi date tak 18 ke ho jaayenge, toh pehle se Form 6 bhar sakte hain. Naam usi qualifying date ke hisaab se list mein judega.

### Card kho gaya hai, kya dobara Form 6 bharna padega?

Nahi. Card kho jaaye ya kharaab ho jaaye toh Form 8 mein replacement EPIC ka option chunein. Tab tak e-EPIC download karke kaam chala sakte hain.

### Shaadi ke baad ladki ka naam sasuraal ki list mein kaise judega?

Agar pehle se voter hai, toh Form 8 se pata shift karwayein aur zaroorat ho toh naam/rishtedaar ki jaankari bhi theek karwayein. Naya Form 6 na bharein, warna do jagah naam ho jaayega.

### Naam list mein hai par card nahi mila, vote daal sakte hain kya?

Vote ke liye asal shart voter list mein naam hona hai. Chunaav ke samay polling booth par pehchaan ke liye jo documents maane jaate hain, unki soochi Chunaav Aayog us samay jaari karta hai — isliye chunaav se pehle apna naam list mein jaanch lein aur e-EPIC sambhaal kar rakhein.

### Madad kahan milegi?

Official portal voters.eci.gov.in, ECINet app, apne kshetra ke BLO/ERO daftar, aur voter helpline 1950 (mobile se dial karte samay pehle apne shahar ka STD code lagayein). Koi bhi jaankari sirf inhi official zariyon se confirm karein.

## Aakhri salah

Voter list mein naam judwana ek baar ka kaam hai, lekin chunaav ke aas-paas bheed aur samay ki kami ho jaati hai. 18 saal poore hote hi, ya ghar shift hote hi, Form 6 ya Form 8 bhar dein, reference number sambhaal lein, aur manzoori ke baad e-EPIC phone mein rakh lein. Documents ki taiyari aur photo-size jaise chhote kaamon ke liye Bharat AI Sathi ke muft tools (/photo-signature-size aur /document-pdf-maker) aapka samay bacha sakte hain — lekin apply hamesha official portal par hi karein.`,
  ),
  G(
    "How to Make a Birth Certificate: The 21-Day Rule, Late Registration and Corrections",
    "How to register a birth within 21 days, what late registration involves, documents required and how to correct mistakes on the certificate.",
    "Government Services",
    "2026-12-28",
    9,
    `Bachche ke janam ke baad sabse pehla sarkari kagaz jo banta hai, woh hai janam praman patra, jise aam bol-chaal mein birth certificate kehte hain. School admission, Aadhaar, ration card mein naam jodna, passport — har jagah yahi kagaz janam tithi aur janam sthan ka saboot banta hai. Phir bhi bahut se parivaar ise banwana taal dete hain, aur jab school ya kisi form ke samay zaroorat padti hai, tab pata chalta hai ki der ho chuki hai aur process lamba ho gaya hai.

Is guide mein hum samjhayenge ki janam praman patra kahan aur kaise banta hai, 21 din ka niyam kya hai, agar der ho jaaye toh late registration kaise hota hai, naam baad mein kaise jodein, aur galti ho jaaye toh correction kaise karwayein. Ek baat pehle saaf kar dein — janam ka panjikaran (registration) usi jagah ke Registrar ke paas hota hai jahan bachche ka janam hua tha, aur fees aur documents rajya ke niyamon ke hisaab se thode alag ho sakte hain. Yeh guide aapko sahi disha aur taiyari degi, lekin final niyam apne rajya ke official portal ya sthaniya Registrar daftar se hi confirm karein. Bharat AI Sathi kisi sarkari vibhaag se juda nahi hai aur certificate milne ki guarantee nahi deta.

## Janam praman patra kyun zaroori hai

- 1 October 2023 ya uske baad paida hue bachchon ke liye janam praman patra hi janam tithi aur janam sthan ka ekmaatra sarkari saboot mana jaata hai — school admission, Aadhaar, passport, driving licence, voter list aur sarkari naukri jaise kaamon mein.
- Ration card mein navjaat ka naam jodne ke liye bhi aksar janam praman patra maanga jaata hai. Is vishay par hamari guide "Ration card mein naam jodna, naam katwana aur correction kaise karein" (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka) padh sakte hain.
- Bina registration ke baad mein har kaam mein affidavit aur daftar ke chakkar badh jaate hain, isliye samay par banwana hi sabse aasaan raasta hai.

## 21 din ka niyam: samay par registration bilkul muft

Registration of Births and Deaths Act ke tahat har janam ki soochna 21 din ke andar us kshetra ke Registrar ko deni hoti hai jahan janam hua tha. 21 din ke andar registration muft hota hai, aur registration poora hone ke baad pehla certificate bhi muft milta hai — niyamon ke hisaab se saat din ke andar, kagaz par ya electronic roop mein.

### Aspataal mein janam ho toh

Agar bachcha aspataal ya nursing home mein paida hua hai, toh aam taur par aspataal khud janam ki soochna Registrar ko bhej deta hai. Aapko bas itna karna hai:

- Aspataal mein mata-pita ke naam ki spelling, pata aur mobile number sahi-sahi likhwayein, kyunki certificate par wahi chhapega.
- Discharge ke samay poochhein ki janam registration bhej diya gaya hai ya nahi, aur koi registration number ya SMS aaya ho toh use sambhaal kar rakhein.
- Certificate milne par naam, janam tithi, janam sthan aur mata-pita ke naam dhyaan se jaanchein. Galti dikhe toh turant sudhar ke liye kahein — shuru mein sudhar aasaan hota hai.

### Ghar par janam ho toh

Ghar par janam hone par parivaar ke mukhiya ya mata-pita ko khud soochna deni hoti hai. Kai rajyon mein yeh kaam kendriya Civil Registration System (CRS) portal dc.crsorgi.gov.in par "General Public Signup" karke online ho jaata hai; kuchh rajya aur bade shahar apna alag portal chalate hain. Agar online suvidha na mile, toh nagar palika, gram panchayat ya apne kshetra ke Registrar daftar mein jaakar form bharein. Nazdeeki Common Service Centre (CSC) ya Sewa Kendra se bhi sahi process confirm kar sakte hain.

## Kaunse documents lagenge

Documents rajya ke hisaab se badal sakte hain, lekin aam taur par yeh taiyar rakhein:

- Aspataal ka discharge card ya janam soochna ki copy, agar aspataal mein janam hua ho.
- Mata-pita dono ke Aadhaar card ki copy.
- Pata praman — Aadhaar, voter card, ration card ya bijli bill jaisa koi kagaz jo rajya maange.
- Vivah praman patra, agar maanga jaaye.
- Ghar par janam ki haalat mein rajya ke niyam ke hisaab se ghoshna ya gawah ki jaankari maangi ja sakti hai.

Documents ki saaf scan copy ya PDF pehle se taiyar rakhne se online form bharte samay rukawat nahi aati. Mobile se saaf PDF banana ho toh Bharat AI Sathi ka free Document PDF Maker (/document-pdf-maker) istemal kar sakte hain. Kaunse kagaz kis yojana mein lagte hain, iski poori taiyari ke liye hamari documents checklist wali guide (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan) bhi kaam aayegi.

## Agar 21 din nikal jaayein: late registration

Der ho jaane par bhi registration ho sakta hai, bas process dheere-dheere lamba hota jaata hai. Aam taur par niyam is prakar hain:

- 22 se 30 din ke beech: nirdharit late fee dekar registration ho jaata hai.
- 30 din se 1 saal ke beech: District Registrar ya nirdharit adhikari ki likhit anumati, late fee aur self-attested document lagta hai.
- 1 saal se zyada der: magistrate ke aadesh ke baad hi registration hota hai, aur adhikari ka star der ke hisaab se badhta hai. 1 October 2026 se laagu hue badlaav ke baad do saal se zyada purane janam ke liye Judicial Magistrate ka aadesh chahiye hota hai.

Late fee ki raashi har rajya apne niyamon se tay karta hai, isliye koi ek raashi sab jagah laagu nahi hoti — apne rajya ke portal ya Registrar daftar se sahi fees confirm karein. Der jitni zyada hogi, kagaz aur jaanch utni hi zyada hogi, isliye jaise hi yaad aaye, process shuru kar dein. Bade bachchon ya vayaskon ka janam praman patra banwana ho toh pehle Registrar daftar se yeh confirm karein ki janam pehle se darj toh nahi hai; kai baar purana record mil jaata hai aur sirf copy nikalwani padti hai.

## Bachche ka naam baad mein jodna

Kai baar registration ke samay bachche ka naam tay nahi hota aur certificate bina naam ke ban jaata hai. Aisi haalat mein naam baad mein joda ja sakta hai — model niyamon ke hisaab se registration ke 12 mahine ke andar naam jodna muft hota hai, uske baad rajya ke niyam ke hisaab se fees lag sakti hai. Naam jodne ke liye wahi Registrar daftar ya portal istemal hota hai jahan registration hua tha. Naam ki spelling Aadhaar aur school record mein ek jaisi rakhein, warna aage har form mein mismatch ki dikkat aayegi.

## Galti ho jaaye toh correction kaise karein

Naam ki spelling, janam tithi ya mata-pita ke naam mein galti ho toh sudhar usi Registrar ke paas hota hai jahan registration darj hai. Aam taur par yeh kagaz lagte hain:

- Galat certificate ki copy.
- Sahi jaankari ka saboot — aspataal record, Aadhaar, school record ya jo document rajya maange.
- Sudhar ke liye aavedan form aur nirdharit fees.

Ek baat dhyaan rakhein: janam tithi jaise mool tathya badalna aasaan nahi hota aur uske liye majboot saboot aur adhikari ki jaanch lagti hai. Isliye certificate milte hi har jaankari jaanch lena sabse badi bachat hai. Agar Registrar ka faisla aapke paksh mein na ho, toh niyamon ke tahat District Registrar ke paas appeal ka praavdhaan bhi hai; uski samay-seema aur process daftar se confirm karein.

## Certificate download aur copy kaise milegi

Registration ke baad certificate CRS portal dc.crsorgi.gov.in ya apne rajya ke portal se registration number aur OTP ke zariye download ho sakta hai, jahan yeh suvidha uplabdh ho. Extra copy chahiye ho toh rajya ke niyam ke hisaab se chhoti fees lag sakti hai. Download ki gayi PDF ko phone mein surakshit folder mein rakhein aur ek print ghar par bhi rakhein, taaki school ya form ke samay dhoondhna na pade.

## Aam galtiyaan jinse bachein

- 21 din ka samay nikal jaana: sabse aam aur sabse mehengi galti. Janam ke turant baad calendar mein reminder laga lein.
- Mata-pita ke naam ki spelling Aadhaar se alag likhwana: baad mein har jagah mismatch hota hai.
- Galat jagah apply karna: registration janam sthan ke Registrar ke paas hota hai, vartamaan pate wale daftar mein nahi. Doosre shahar mein janam hua ho toh wahi ke record se certificate milega.
- Nakli website par fees bharna: janam praman patra sirf sarkari Registrar aur official portal (dc.crsorgi.gov.in ya rajya ka gov.in portal) se banta hai. Kisi anjaan website ya vyakti ko Aadhaar number, OTP ya paise na dein.
- Certificate milne par jaanch na karna: chhoti spelling galti baad mein badi pareshaani banti hai.

## Aam sawaal (FAQ)

### Kya janam praman patra online ban sakta hai?
Kai rajyon mein ghar par hue janam ki soochna aur certificate download CRS portal ya rajya portal se online ho jaata hai. Aspataal janam mein soochna aam taur par aspataal bhejta hai. Late registration aur correction ke liye aksar Registrar daftar jaana padta hai.

### Fees kitni lagti hai?
21 din ke andar registration aur pehla certificate muft hai. Uske baad late fee aur extra copy ki fees rajya ke niyamon se tay hoti hai, isliye sahi raashi official portal ya daftar se confirm karein.

### Bachcha doosre shahar mein paida hua tha, ab hum kahin aur rehte hain. Certificate kahan se milega?
Record janam sthan ke Registrar ke paas hota hai. Online download uplabdh ho toh kahin se bhi mil sakta hai, warna janam sthan ke daftar ya wahan ke portal se hi copy/correction hoga.

### Naam tay nahi hai, kya registration ruk jaayega?
Nahi. Bina naam ke registration ho sakta hai aur naam baad mein nirdharit samay ke andar joda ja sakta hai. Registration samay par karwana naam tay hone se zyada zaroori hai.

## Nishkarsh

Janam praman patra bachche ka sabse pehla aur sabse kaam ka sarkari kagaz hai. 21 din ke andar registration muft aur aasaan hai; der hone par fees, anumati aur magistrate tak ke chakkar badh jaate hain. Aspataal janam mein discharge ke samay registration confirm karein, ghar par janam ho toh CRS portal ya sthaniya Registrar se samay par soochna dein, certificate milte hi har jaankari jaanchein, aur PDF surakshit rakhein. Sarkari yojanaon ke liye apni paatrata aur documents ki taiyari jaanchni ho toh Bharat AI Sathi ka free Mera Haq Checker (/mera-haq-checker) bhi dekh sakte hain. Final niyam, fees aur documents hamesha apne rajya ke official portal ya Registrar daftar se confirm karein.`,
  ),
  G(
    "Ration Card: How to Add or Remove a Name and Correct Details",
    "Documents and the complete process to add a family member to a ration card, remove a name and correct errors through official channels.",
    "Government Services",
    "2026-12-27",
    10,
    `Ghar mein bachcha paida ho, shaadi ke baad nayi bahu aaye, kisi sadasya ka nidhan ho jaaye ya ration card par naam ki spelling galat chhap jaaye — in sab haalaton mein ration card update karwana padta hai. Agar naam samay par na jodein toh naye sadasya ko rashan ka hissa nahi milta, aur agar purana naam kata na ho toh eKYC aur jaanch ke samay dikkat aa sakti hai. Bahut se log isliye pareshan hote hain kyunki unhein yeh nahi pata hota ki apply kahan karna hai aur kaunse kagaz lagenge.

Is guide mein hum teenon kaam samjhayenge: naam jodna, naam katwana aur correction. Ek baat pehle saaf kar dein — ration card ka kaam har rajya ki apni Food and Civil Supplies vibhaag aur uske portal se hota hai. Form ka naam, online suvidha aur documents rajya ke hisaab se thode alag ho sakte hain. Isliye yeh guide aapko sahi disha aur taiyari degi, lekin final niyam apne rajya ke official portal ya nazdeeki supply daftar se hi confirm karein. Bharat AI Sathi kisi sarkari vibhaag se juda nahi hai aur naam jodne ya approval ki guarantee nahi deta.

## Pehle samjhein: naam jodna, katwana aur correction alag-alag kaam hain

- Naam jodna (addition): jab parivaar mein naya sadasya aaye — navjaat bachcha, shaadi ke baad patni ya bahu, ya koi sadasya jo pehle chhoot gaya tha.
- Naam katwana (deletion): jab kisi sadasya ka nidhan ho jaaye, beti ki shaadi ke baad woh doosre parivaar ke card mein jaaye, ya koi sadasya hamesha ke liye parivaar se alag ho jaaye.
- Correction: jab naam, janam tithi, ling ya pata galat darj ho aur use theek karna ho.

Teenon ke form aur documents alag hote hain, isliye pehle yeh tay karein ki aapko kaunsa kaam karwana hai. Galat form bharne se application wahin atak jaati hai.

## Apply kahan karein: apne rajya ka official portal

Ration card kendra sarkar ki National Food Security Act (NFSA) ke tahat rajyon ke zariye chalta hai. Isliye correction ya naam jodne ka kaam bhi rajya ke portal par hota hai, kisi ek kendriya website par nahi.

### Sahi portal kaise dhoondhein

- NFSA ki official website nfsa.gov.in par jaayein. Wahan rajyon ke ration card portals ke link diye hote hain; apna rajya chunein aur usi link se aage badhein.
- Punjab ke liye ration card se jude kaam Food, Civil Supplies and Consumer Affairs Department, Punjab ke zariye hote hain. Online services ke liye ERCMS portal (ercms.punjab.gov.in) aur eServices Punjab dekhein, aur jaankari ke liye vibhaag ki website foodsuppb.gov.in hai. Punjab mein kai online services parivaar ki mukhiya mahila sadasya ke login se hoti hain, isliye portal par di gayi shartein dhyaan se padhein.
- Agar aapke rajya mein online suvidha uplabdh nahi hai ya portal par woh service nahi dikh rahi, toh nazdeeki Common Service Centre (CSC), Sewa Kendra, block supply office ya apni Fair Price Shop (rashan ki dukaan) par jaakar sahi form aur process confirm karein.

Kisi bhi anjaan website ya video mein diye gaye link par apna Aadhaar number, OTP ya bank details na bharein. Sarkari portal ka pata hamesha official website se milakar hi kholein, aur OTP kabhi kisi ko na dein.

## Kaunse documents lagenge

Documents rajya ke hisaab se badal sakte hain, lekin aam taur par neeche wale kagaz maange jaate hain. Original ke saath ek saaf photocopy ya scan taiyar rakhein.

### Navjaat bachche ka naam jodne ke liye

- Bachche ka janam praman patra (birth certificate).
- Bachche ka Aadhaar, agar ban gaya ho. Chhote bachchon ke liye Bal Aadhaar banta hai; kai rajya naam jodne ke liye Aadhaar seeding maangte hain.
- Parivaar ke mukhiya ka Aadhaar aur maujooda ration card ki copy.

### Shaadi ke baad patni ya bahu ka naam jodne ke liye

- Vivah praman patra (marriage certificate). Kuchh jagah gram pradhan ya sambandhit adhikari ka praman bhi maanga jaata hai.
- Patni ya bahu ka Aadhaar card.
- Maayke ke ration card se naam katne ka praman, jise deletion certificate ya surrender certificate kehte hain. Yeh sabse zaroori kagaz hai, kyunki ek hi vyakti ka naam do ration cardon mein nahi reh sakta. Pehle maayke wale card se naam katwayein, phir sasural wale card mein jodein.

### Naam katwane ke liye

- Nidhan ki haalat mein mrityu praman patra (death certificate) aur us sadasya ka Aadhaar.
- Shaadi ke kaaran naam katwana ho toh vivah praman patra aur naye parivaar ki jaankari maangi ja sakti hai.
- Parivaar se alag hone ya doosri jagah basne par sambandhit ghoshna ya praman rajya ke niyam ke hisaab se lag sakta hai.

### Naam ya janam tithi correction ke liye

- Us sadasya ka Aadhaar card jismein sahi naam aur janam tithi ho.
- Janam praman patra, voter ID ya school ka record jaise samarthan document.
- Agar Aadhaar mein hi naam galat hai, toh pehle Aadhaar theek karwayein. Ration card portal aapki jaankari Aadhaar se milata hai, isliye Aadhaar galat hoga toh correction phir atak sakta hai.

Documents ki scan copy saaf aur poori honi chahiye. Mobile se documents ko sahi size ki PDF mein badalne ke liye Bharat AI Sathi ka free Document PDF Maker (/document-pdf-maker) use kar sakte hain, lekin file ka size aur format hamesha portal ke nirdesh ke hisaab se rakhein.

## Online apply karne ka aam tareeka

Har rajya ke portal ka design alag hai, lekin kadam aam taur par yahi hote hain:

1. Apne rajya ke official ration card portal par jaayein aur citizen login karein. Login aksar ration card number, registered mobile number par OTP ya Aadhaar OTP se hota hai.
2. Services mein se sahi vikalp chunein — naam jodna, naam katwana ya correction/modification. Naam rajya ke hisaab se alag ho sakta hai.
3. Apna ration card number daalkar maujooda sadasyon ki list jaanch lein, taaki galat card par apply na ho.
4. Naye sadasya ki jaankari bilkul waisi bharein jaisi uske Aadhaar par hai — naam ki spelling, janam tithi aur ling mein ek akshar ka farak bhi jaanch mein rukawat ban sakta hai.
5. Maange gaye documents upload karein. File ka format aur size portal ke nirdesh ke andar rakhein aur upload ke baad preview mein har page jaanch lein.
6. Form submit karke acknowledgement ya application number sambhaal kar rakhein. Isi number se aap status dekh sakenge.

Submit karne ke baad sambandhit adhikari documents ki jaanch karta hai. Kuchh mamlo mein kshetra jaanch bhi ho sakti hai. Samay rajya aur kaam ke hisaab se alag hota hai, isliye kisi ke bataye hue pakke dinon par bharosa na karein; status portal par hi dekhein.

## Offline tareeka: CSC, Sewa Kendra ya supply office

Agar online apply na ho paaye, mobile number Aadhaar se link na ho, ya portal par service band dikhe, toh offline raasta apnayein:

- Apne ilaake ke CSC, Sewa Kendra, block supply office ya Fair Price Shop par jaayein aur apna kaam saaf shabdon mein batayein — naam jodna hai, katwana hai ya correction hai.
- Wahan se sahi form lein. Form ka naam aur number rajya ke hisaab se alag hota hai, isliye daftar se mila form hi bharein.
- Form ke saath documents ki copy lagayein, original jaanch ke liye saath le jaayein.
- Jama karne par raseed ya acknowledgement zaroor lein aur uski photo apne phone mein sambhaal lein.

Koi vyakti agar naam jodne ke badle zyada paise ya pakka approval ka vaada kare, toh savdhaan rahein. Sarkari fees jo bhi ho, woh official raseed ke saath hi dein.

## eKYC aur Aadhaar seeding kyun zaroori hai

Aaj kal ration card ke sadasyon ki Aadhaar seeding aur eKYC par zor diya ja raha hai, taaki duplicate aur galat naam hataye ja sakein aur sahi parivaar ko rashan mile. Iska matlab hai ki parivaar ke sadasyon ka Aadhaar ration card se juda hona chahiye aur samay-samay par eKYC poora karna pad sakta hai.

- Naya naam jodte samay us sadasya ka Aadhaar sahi aur sakriya rakhein.
- Agar kisi sadasya ka eKYC baaki hai, toh pehle use poora karne ka tareeka apni Fair Price Shop ya rajya portal se confirm karein.
- Aadhaar mein mobile number purana hai toh OTP nahi aayega; pehle Aadhaar mein mobile number update karwana pad sakta hai.

Naam jodne se pehle apne baaki documents bhi jaanch lein. Iske liye hamari documents checklist wali guide padh sakte hain: /blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan

## Application reject ya pending kyun rehti hai

### Naam do cardon mein hai

Patni ya bahu ka naam maayke ke card se kate bina sasural ke card mein jodne ki koshish sabse aam wajah hai. Pehle deletion certificate lein, phir jodne ke liye apply karein.

### Naam ki spelling Aadhaar se alag hai

Form mein naam waisa hi likhein jaisa Aadhaar par hai. Agar Aadhaar par hi galti hai, toh pehle Aadhaar correction karwayein.

### Documents dhundhle ya adhoore hain

Scan mein kinare kate hue, photo dhundhli ya page aadha dikh raha ho toh jaanch adhikari use asweekar kar sakta hai. Saaf, poora aur seedha scan upload karein.

### Galat form ya galat service chuni gayi

Naam jodne ke liye correction wala form bharne se kaam nahi hoga. Service chunte samay apna kaam dobara padh lein.

### eKYC ya Aadhaar seeding baaki hai

Parivaar ke kisi sadasya ka eKYC adhoora ho toh nayi application bhi atak sakti hai. Pehle woh poora karein.

## Status kaise dekhein aur aage kya karein

- Portal par acknowledgement ya application number se status dekhein. Kuchh rajyon mein registered mobile par SMS bhi aata hai.
- Status mein agar documents dobara maange gaye hon, toh wahi document saaf copy mein dobara upload karein; poori nayi application bharne se pehle portal ke nirdesh padhein.
- Naam jud jaane ke baad nayi sadasya list portal par jaanch lein aur agle rashan vitran mein Fair Price Shop par bhi confirm kar lein ki naya naam dikh raha hai.
- Agar lambe samay tak koi pragati na ho, toh acknowledgement lekar block supply office ya jila food and supplies daftar mein poochhein. Rajya ke grievance portal ya helpline ki jaankari official website par milti hai.

Apne parivaar ke liye kaunsi sarkari yojanaen dekhni chahiye, iska shuruaati idea Bharat AI Sathi ke free Mera Haq Checker (/mera-haq-checker) se le sakte hain. Yeh sirf disha deta hai; eligibility ka final faisla official portal aur sambandhit vibhaag hi karta hai.

## Aam sawaal

### Bachche ka naam kitni umar mein jod sakte hain?

Janam praman patra banne ke baad aam taur par naam jodne ke liye apply kiya ja sakta hai. Kuchh rajya bachche ke Aadhaar ki shart rakhte hain, isliye apne rajya ke portal par documents ki list pehle dekh lein.

### Kya naam jodne ke liye paise lagte hain?

Fees rajya aur service ke hisaab se alag ho sakti hai; kai jagah yeh kaam bina fees ya mamuli fees mein hota hai. Jo bhi fees dein, official raseed zaroor lein aur kisi ko nakad paise bina raseed ke na dein.

### Patni ka naam maayke ke card se katwana kyun zaroori hai?

Ek vyakti ek hi ration card ka sadasya reh sakta hai. Do jagah naam hone se duplicate entry maani jaati hai aur dono jagah dikkat aa sakti hai. Isliye pehle purane card se naam katwayein, deletion certificate lein, phir naye card mein jodein.

### Naam ki spelling sirf ek akshar galat hai, kya correction zaroori hai?

Haan, chhoti galti bhi eKYC aur doosri yojanaon ke milaan mein rukawat ban sakti hai. Aadhaar ke hisaab se correction karwa lena hi surakshit hai.

### Online apply nahi ho raha, kya karoon?

Pehle yeh jaanchein ki aap sahi rajya ke official portal par hain, mobile number Aadhaar se link hai aur documents ka size-format sahi hai. Phir bhi na ho toh CSC, Sewa Kendra ya block supply office se offline apply karein.

## Nishkarsh

Ration card mein naam jodna, katwana ya correction mushkil kaam nahi hai, bas sahi kram zaroori hai: pehle tay karein ki kaam kaunsa hai, phir uske documents taiyar karein, Aadhaar ki jaankari sahi rakhein, aur apne rajya ke official portal ya nazdeeki supply daftar se hi apply karein. Patni ke mamle mein deletion certificate aur bachche ke mamle mein janam praman patra sabse zaroori kagaz hain. Acknowledgement sambhaal kar rakhein aur status portal par dekhte rahein. Sahi taiyari se aapka kaam bina bhaag-daud ke ho sakta hai, aur parivaar ke har sadasya ko uska haq milta rahega.`,
  ),
  G(
    "Document Checklist for Government Schemes: Aadhaar, Bank, Income Proof and Common Mistakes",
    "A complete checklist of documents usually needed for government schemes, how to keep them updated and mistakes that cause rejection.",
    "Government Services",
    "2026-12-26",
    11,
    `Bahut se log sarkari yojana ke liye eligible hote hain, phir bhi unka form atak jaata hai. Wajah aksar yojana ki shartein nahi hoti, balki documents ki chhoti-chhoti galtiyaan hoti hain: Aadhaar mein naam ki spelling ek tarah ki, bank passbook mein doosri tarah ki; aay praman patra purana; photo dhundhli; ya bank account band ya inactive. Form bharne ki jaldi mein yeh cheezein nazarandaaz ho jaati hain, aur baad mein "documents incomplete" ya "verification pending" dekhkar pareshani hoti hai.

Is guide mein hum ek practical checklist denge jo zyaadatar kendriya aur rajya sarkari yojanaon, scholarship, pension, ration se jude kaam aur doosre sarkari forms mein kaam aati hai. Dhyaan dein: har yojana ke documents, eligibility aur shartein alag hoti hain aur samay ke saath badal bhi sakti hain. Isliye yeh checklist sirf taiyari ka tareeka hai. Final list, last date aur niyam hamesha us yojana ke official portal ya official notification par hi check karein. Bharat AI Sathi kisi sarkari vibhaag se juda nahi hai aur kisi yojana mein selection ya payment ki guarantee nahi deta.

## Pehla step: yojana ki official jaankari se apni list banayein

Documents jama karne se pehle yeh pakka karein ki aap sahi yojana ke liye sahi jagah apply kar rahe hain. Social media post, video ya kisi ke bheje hue message mein aksar purani ya adhoori jaankari hoti hai.

### Official source kaise pehchaanein

- Yojana ka naam likhkar uske official portal par jaayein. Sarkari websites ka domain aam taur par gov.in ya nic.in hota hai, lekin kuchh yojanaon ke official portal alag domain par bhi hote hain, isliye sambandhit vibhaag ki website se diya gaya link hi sabse bharosemand hai.
- Portal par "Guidelines", "Eligibility" ya "Documents Required" wala section padhein.
- Agar form offline bharna hai, toh apne ilaake ke sambandhit sarkari daftar, panchayat, nagar palika ya Common Service Centre (CSC) se sahi form aur document list confirm karein.
- Koi vyakti agar form bharne ke badle "pakka approval" ka vaada kare ya aapka OTP maange, toh wahan ruk jaayein. OTP kabhi kisi ko na dein.

### Apni personal checklist kaagaz par likhein

Official list dekhkar ek saaf list banayein: kaunsa document chahiye, original chahiye ya photocopy, self-attested chahiye ya nahi, aur upload karna hai toh kis format mein. Isi list ke saamne tick lagate jaayein. Yeh chhota sa kaam aakhri samay ki bhaag-daud khatm kar deta hai.

Agar aapko yeh samajhna hai ki aapki umar, parivaar ki sthiti aur kaam ke hisaab se kaunsi yojanaen dekhni chahiye, toh shuruaati idea ke liye Bharat AI Sathi ka free Mera Haq Checker (/mera-haq-checker) dekh sakte hain. Yeh sirf disha deta hai; eligibility ka final faisla official portal aur sambandhit vibhaag hi karta hai.

## Aadhaar: sabse pehle yeh jaanch karein

Zyaadatar yojanaon mein Aadhaar pehchaan ka mukhya document hota hai. Form bharne se pehle apna Aadhaar card dhyaan se padhein.

### Naam, janm tithi aur pata

- Naam ki spelling bilkul waise note karein jaise Aadhaar par chhapi hai. Form mein wahi spelling likhein, chahe aap roz-marra mein naam doosre tareeke se likhte hon.
- Janm tithi din, mahina aur saal ke kram mein check karein. Sirf janm ka saal likha ho toh kuchh forms mein dikkat aa sakti hai; aise mein official nirdesh dekhein.
- Pata purana ho gaya ho, jaise shaadi ya naukri ke kaaran sheher badal gaya ho, toh pehle yeh samjhein ki yojana mein vartamaan pata chahiye ya Aadhaar wala pata. Dono alag hone par niwas praman jaise extra document ki zaroorat pad sakti hai.

### Mobile number linked hai ya nahi

Kai online forms mein Aadhaar se linked mobile number par OTP aata hai. Agar woh number band ho chuka hai ya kisi aur ke paas hai, toh form beech mein atak sakta hai. Aisi sthiti mein pehle Aadhaar mein mobile number update karwane ki official prakriya samjhein. Yeh kaam aam taur par Aadhaar seva kendra se hota hai; kisi anjaan website ya vyakti ko apna Aadhaar number aur OTP dekar "online update" karwane ki koshish na karein. Sahi prakriya aur vartamaan niyam UIDAI ke official portal uidai.gov.in par check karein.

### Aadhaar ki copy surakshit rakhein

Aadhaar ki photocopy har jagah bina soche na dein. Jahan copy deni zaroori ho, wahan copy par kaam ka naam aur tareekh likhne ki aadat achhi maani jaati hai, taaki copy ka galat istemal mushkil ho. Apna Aadhaar number kisi bhi AI chat, social media message ya anjaan form mein na likhein.

## Bank account: payment atakne ki sabse aam wajah

Bahut si yojanaon mein labh seedha bank account mein bheja jaata hai, jise aam bhasha mein DBT kaha jaata hai. Isliye bank details ki galti sabse mehngi padti hai: form approve ho jaaye, phir bhi paisa na pahunche.

### Yeh cheezein bank se confirm karein

- Account chalu (active) hai ya lambe samay se istemal na hone ke kaaran dormant ho gaya hai. Shak ho toh bank branch ya official bank app se sthiti jaanchein.
- Account mein naam ki spelling Aadhaar wale naam se milti hai ya nahi. Chhota sa antar, jaise beech ka naam ek jagah hai aur doosri jagah nahi, verification mein dikkat de sakta hai.
- IFSC code sahi hai. Bank ki shakha badalne ya bank merge hone par IFSC badal sakta hai, isliye purani passbook par chhapa code bina jaanche form mein na bharein. Passbook ya cheque par diya gaya vartamaan code, ya bank ki official jaankari, hi istemal karein.
- Account number ke ank ek-ek karke padhein. Ek ank idhar-udhar hone se payment fail ho sakta hai.

### Aadhaar aur bank ka sambandh

Kuchh yojanaon mein payment Aadhaar se jude bank account mein bheja jaata hai, jabki kuchh mein form mein diya gaya account istemal hota hai. Dono mein farak hai. Isliye official nirdesh padhkar samjhein ki aapki yojana mein kaunsa tareeka laagu hai. Agar Aadhaar seeding ya NPCI mapper jaisi baat nirdeshon mein aaye aur samajh na aaye, toh apni bank branch se seedha poochhein. Kisi agent ko is kaam ke liye apna PIN, OTP ya internet banking password kabhi na dein; bank kabhi yeh nahi maangta.

## Aay praman patra (income certificate)

Jin yojanaon mein parivaar ki aay ke aadhaar par eligibility tay hoti hai, wahan aay praman patra maanga jaata hai. Ismein teen baatein khaas dhyaan dein.

### Kiski aay aur kis avadhi ki

Kuchh yojanaon mein sirf aavedak ki aay dekhi jaati hai, kuchh mein poore parivaar ki. Certificate banwate samay yahi spasht karein ki praman patra kis kaam ke liye chahiye, taaki usmein sahi jaankari darj ho. Galat jaankari dekar certificate banwana baad mein aavedan radd hone ki wajah ban sakta hai, isliye aay hamesha sach-sach batayein.

### Certificate kitna purana chalega

Har yojana aur har rajya ke niyam alag hote hain ki aay praman patra kitna purana maanya hoga. Isliye purana certificate almari se nikaalkar seedha laga dene se pehle official nirdesh mein iski validity check karein. Agar naya banwana pade, toh usmein samay lag sakta hai, isliye yeh kaam sabse pehle shuru karein, form ki last date ke paas nahi.

### Naam aur parivaar ke sadasya

Certificate mein naam ki spelling aur parivaar ke sadasyon ki jaankari apne baaki documents se milakar dekhein. Agar ration card ya parivaar register mein koi sadasya judaa ya hata hai, toh woh badlaav pehle sambandhit jagah par sahi karwana behtar rehta hai.

## Niwas, jaati aur doosre praman patra

### Niwas praman (domicile/residence certificate)

Rajya ki yojanaon mein aksar usi rajya ka niwasi hona zaroori hota hai. Niwas praman patra banwane ke niyam aur documents rajya ke hisaab se alag hote hain. Apne rajya ke official seva portal ya sambandhit daftar se sahi jaankari lein.

### Jaati praman patra (caste certificate)

Agar yojana mein category ke hisaab se chhoot ya aarakshan hai, toh jaati praman patra sahi format mein hona chahiye. Kendriya aur rajya star ki yojanaon mein format alag ho sakta hai. Purana certificate hone par bhi yeh check karein ki woh usi yojana ke liye maanya hai ya nahi. Naam ki spelling yahan bhi Aadhaar aur shiksha ke documents se milni chahiye.

### Shiksha aur umar ke documents

Scholarship aur kuchh doosri yojanaon mein marksheet, school/college ka praman ya janm praman patra maanga jaata hai. Bachchon ke aavedan mein mata-pita ke documents bhi lag sakte hain. Marksheet par naam ki spelling aur janm tithi form se milakar dekhein; farak ho toh pehle use sahi karwane ki prakriya samjhein, kyunki baad mein sudhaar mushkil ho sakta hai.

### Photo aur hastakshar

Haal ki saaf photo rakhein jismein chehra spasht dikhe. Purani, dhundhli ya group photo se kaati gayi tasveer aksar reject hoti hai. Online form ke liye photo aur signature ka size badalna ho toh Bharat AI Sathi ka free Photo/Signature Size tool (/photo-signature-size) istemal kar sakte hain, lekin size hamesha official nirdesh mein diya gaya hi rakhein, andaze se nahi.

## Naam ki spelling mismatch: chhoti galti, badi rukawat

Documents taiyar karte samay sabse kaam ki jaanch yeh hai: saare documents saamne rakhkar naam ki spelling ek-ek akshar karke milayein. Aadhaar, bank passbook, marksheet, ration card aur praman patron mein naam ek jaisa hona chahiye. "Mohd" aur "Mohammad", ya beech ke naam ka hona-na-hona, jaise antar verification mein sawal khade kar sakte hain.

Agar antar mil jaaye toh ghabrayein nahi, lekin use chhupayein bhi nahi. Pehle yeh tay karein ki kaunsa document sabse mukhya hai aur kis document mein sudhaar aasaan hai. Sudhaar ki prakriya har document ke liye alag hoti hai aur usmein samay lag sakta hai, isliye yeh jaanch form bharne se hafton pehle kar lena samajhdari hai. Kisi document ko khud edit karke ya nakli copy banakar milaan karne ki koshish kabhi na karein; yeh aavedan radd hone ke saath-saath kanooni pareshani bhi la sakta hai.

## Copies, scan aur file taiyar karna

### Photocopy aur self-attestation

- Har document ki saaf photocopy karwayein jismein saara text, photo aur mohar (seal) padhne yogya ho. Aadhi kati hui copy na lagayein.
- Jahan self-attested likha ho, wahan copy par apne hastakshar karein. Jahan gazetted officer ya sambandhit adhikari se attestation maanga gaya ho, wahan sirf apne hastakshar kaafi nahi honge; nirdesh dhyaan se padhein.
- Original documents verification ke samay maange ja sakte hain, isliye unhein surakshit rakhein aur form jama karte samay saath le jaayein, jab tak nirdesh kuchh aur na kahein.

### Online upload ke liye scan

Mobile se scan karte samay document ko samtal jagah par rakhein, achhi roshni mein seedhi photo lein aur kinare kaatne (crop) ke baad zoom karke padhein ki har shabd saaf hai ya nahi. Kai documents ko ek PDF mein jodna ho toh Bharat AI Sathi ka free Document PDF Maker (/document-pdf-maker) kaam aa sakta hai. File ka size aur format official portal ke nirdesh ke hisaab se hi rakhein. Upload ke baad preview mein har page kholkar dekhein; galat file ya ulta page upload hona aam galti hai.

## Samay ka plan: last date ka intezaar na karein

Documents, khaaskar naye praman patra, banne mein samay lagta hai. Isliye jaise hi yojana ki jaankari mile, pehle document list banayein aur jo document naya banwana hai uske liye turant aavedan karein. Form bharne ki antim tareekh aur documents jama karne ki tareekh alag-alag ho sakti hai, isliye dono official portal se note karein.

Tareekhein bhoolna aasaan hai, khaaskar jab ghar ke kai sadasyon ke form ek saath chal rahe hon. Apni yaad ke liye Bharat AI Sathi ka free Deadline Reminder (/deadline-reminder) istemal karke apni note ki hui tareekh ka reminder laga sakte hain. Yaad rakhein, reminder sirf aapki sahayata ke liye hai; asli last date hamesha official portal par hi confirm karein, kyunki tareekhein badhai ya badli bhi ja sakti hain.

## Aam galtiyaan jo aavedan atakati hain

1. Social media par dekhi purani document list par bharosa karna, official list na padhna.
2. Aadhaar aur bank mein naam ki spelling alag hona aur use pehle na jaanchna.
3. Band ya dormant bank account ka number form mein bhar dena.
4. Purana aay ya jaati praman patra bina validity jaanche laga dena.
5. Dhundhli photo, ulti scan copy ya galat file upload karna.
6. Mobile number galat bharna, jisse OTP aur status ke message hi na aayein.
7. Form bharne ke baad acknowledgement ya application number sambhaal kar na rakhna.
8. Kisi anjaan vyakti ko OTP, PIN ya original documents de dena.

## Form jama karne ke baad kya sambhaalein

Form online bhara ho ya offline, acknowledgement slip, application ya registration number, aur jama kiye gaye documents ki ek copy apne paas rakhein. Status check karne ke liye yahi number kaam aayega. Agar koi kami (objection) aaye toh use dhyaan se padhein aur sirf wahi document dobara dein jo maanga gaya hai, woh bhi diye gaye samay ke andar aur official tareeke se. Status aur sudhaar ki jaankari ke liye hamesha official portal ya sambandhit daftar hi dekhein.

## Nishkarsh

Sarkari yojana ka form bharna mushkil nahi hai; mushkil tab hoti hai jab documents aakhri samay par jama kiye jaayein. Official list se apni checklist banayein, Aadhaar aur bank mein naam ka milaan karein, praman patron ki validity jaanchein, saaf copies aur scan taiyar rakhein, aur acknowledgement sambhaal kar rakhein. Aur sabse zaroori baat: documents, eligibility, last date aur niyam har yojana ke alag hote hain aur badal sakte hain, isliye apply karne se pehle official portal ya sambandhit sarkari daftar se vartamaan jaankari zaroor confirm karein. Sahi taiyari hi aapke haq tak pahunchne ka pehla kadam hai.`,
  ),
  G(
    "How to Prepare Photo, Signature and Document PDFs in the Right Size on Your Phone",
    "How to resize a photo and signature and create a document PDF within the size limits of online government forms, using only your phone.",
    "Online Forms",
    "2026-12-26",
    10,
    `Sarkari naukri, scholarship, admission ya kisi yojana ka online form bharte samay sabse zyada log ek hi jagah atakte hain: photo upload nahi hoti. Kabhi file size zyada hota hai, kabhi photo ke dimensions galat hote hain, kabhi signature ki file itni chhoti ho jaati hai ki portal use accept hi nahi karta. Phir log cyber cafe bhaagte hain, ya baar-baar wahi galti dohrate hain, aur aakhri din server ki bheed mein form adhoora reh jaata hai.

Achhi baat yeh hai ki yeh saara kaam aap apne mobile se hi kar sakte hain, agar tareeka sahi ho. Is guide mein hum samjhenge ki photo aur signature kaise taiyar karein, documents ko scan karke saaf PDF kaise banayein, aur upload se pehle kya-kya jaanchein. Ek baat pehle hi spasht kar dein: har form ke photo, signature aur document ke size, format aur dimensions alag hote hain. Is guide mein koi fixed size nahi diya gaya hai, kyunki sahi size wahi hai jo aapke form ke official notification ya portal par likha hai. Hamesha wahi padhkar kaam karein.

## Pehle official nirdesh padhein, andaza na lagayein

Photo banane se pehle form ke notification ya portal ke upload section mein yeh teen cheezein note karein.

### Teen cheezein jo note karni hain

- File size: photo aur signature ki file kitne KB ke beech honi chahiye. Aksar nyoonatam aur adhiktam dono seema di hoti hai; file usse chhoti ho tab bhi upload fail ho sakta hai.
- Dimensions: photo ki chaudai aur unchai pixels ya centimeter mein kitni honi chahiye.
- Format: file JPG/JPEG mein chahiye ya PNG mein, aur documents PDF mein chahiye ya image mein.

Yeh jaankari kaagaz par likh lein. Bahut se log purane form ka size yaad karke naya form bharte hain aur wahin galti hoti hai, kyunki har bharti aur har portal ke niyam alag hote hain. Agar nirdesh samajh na aaye toh portal ke FAQ ya helpdesk ki jaankari dekhein, kisi video ke bataye size par aankh band karke bharosa na karein.

## Achhi photo kaise lein ya chunein

Size sahi karne se pehle photo ka sahi hona zaroori hai. Galat photo ko chhota kar dene se woh sahi nahi ho jaati.

### Photo lete samay dhyaan dein

- Haal ki rangeen photo istemal karein jismein aapka vartamaan chehra saaf pehchana jaaye.
- Background saaf aur halke rang ka rakhein, jaisa nirdesh mein kaha gaya ho. Kuchh forms mein safed background spasht roop se maanga jaata hai.
- Chehra camera ki taraf seedha rakhein, aankhein khuli rakhein aur chehre par parchhai na padne dein.
- Selfie lete samay phone ko chehre se thoda door aur aankhon ke star par rakhein, taaki chehra bigda hua na lage. Kisi doosre se photo khinchwana aur bhi behtar rehta hai.
- Filter, beauty mode ya zyada editing wali photo na lagayein. Exam hall ya verification mein chehra photo se milna chahiye.
- Kuchh forms mein photo par naam aur tareekh likhi honi chahiye hoti hai, kuchh mein nahi. Yeh nirdesh padhkar hi tay karein; bina maange naam-tareekh jodna bhi galti ho sakti hai.
- Topi, kaala chashma ya chehra dhakne wali cheez photo mein na ho, jab tak nirdesh mein koi khaas chhoot na di gayi ho.

### Purani studio photo ka istemal

Agar aapke paas studio se khinchwai hui achhi photo hai, toh use mobile se scan karke bhi istemal kar sakte hain. Photo ko samtal jagah par rakhein, upar se seedhi photo lein taaki tedhapan na aaye, aur kinare crop kar dein. Roshni aisi ho ki photo par chamak (glare) na pade. Scan ke baad zoom karke dekhein ki chehra dhundhla toh nahi ho gaya.

## Signature sahi tareeke se banayein

Signature ki galti bhi rejection ki badi wajah hai, aur iska asar baad tak rehta hai kyunki wahi signature exam hall aur joining ke samay bhi karna padta hai.

### Signature karte samay

- Safed saade kaagaz par kaale ya neele pen se, jaisa nirdesh mein kaha gaya ho, apna asli signature karein.
- Capital aksharon mein poora naam likh dena aam taur par signature nahi maana jaata.
- Signature itna bada karein ki scan ke baad saaf dikhe, lekin kaagaz ke kinaron se chipka hua na ho.
- Ek hi kaagaz par do-teen baar signature karke sabse saaf wala chunein, phir sirf usi hisse ko crop karein.
- Signature ke aas-paas zyada khaali jagah na chhodein, warna upload ke baad signature bahut chhota dikhega.

Apna signature kisi ko bhejkar ya kisi aur se karwakar upload na karein. Baad mein milaan ke samay yahi sabse badi dikkat banti hai.

## Photo aur signature ka size mobile se sahi karein

Ab aata hai asal kaam: file ko nirdesh ke size aur dimensions mein laana. Iske liye Bharat AI Sathi ka free Photo/Signature Size tool (/photo-signature-size) istemal kar sakte hain, jo mobile browser mein hi chalta hai. Aam tareeka yeh hai.

### Step-by-step tareeka

1. Tool kholkar apni photo ya signature ki image chunein.
2. Official nirdesh mein diya gaya size aur dimensions wahan bharein. Apne man se koi purana size na daalein.
3. Crop karte samay chehra beech mein rakhein aur sir ke upar thodi jagah chhodein, taaki chehra kata hua na lage.
4. Taiyar file download karke phone ki gallery ya Files mein uska size jaanchein. File par long-press karke ya details mein jaakar KB mein size dekha ja sakta hai.
5. Photo ko zoom karke dekhein: chehra saaf hai, aankhein dikh rahi hain, aur image zyada dhundhli toh nahi ho gayi.

### Size kam karne par quality ka dhyaan

File size bahut zyada kam karne se photo dhundhli ho jaati hai, aur bahut zyada bada rakhne se portal upload nahi karta. Isliye hamesha nirdesh ki seema ke beech ka size rakhein, sabse chhota sambhav size nahi. Agar photo baar-baar resize karne se kharab ho gayi ho, toh mool (original) photo se dobara shuru karein; kharab ho chuki copy ko aur chhota karne se quality aur bigdegi. Original photo hamesha alag se surakshit rakhein, usi par overwrite na karein.

### File ka naam saaf rakhein

Download ki gayi file ka naam simple rakhein, jaise photo.jpg aur signature.jpg. Naam mein khaas chinh (special characters) ya bahut lamba naam kuchh portals par dikkat de sakta hai. Photo aur signature ki file alag-alag pehchan mein rakhein taaki upload ke samay ulta-pulta na ho jaaye; photo ki jagah signature lag jaana aam aur mehngi galti hai.

## Documents ko scan karke PDF banayein

Marksheet, praman patra, Aadhaar ya doosre documents aksar PDF mein maange jaate hain. Mobile se saaf PDF banana mushkil nahi hai, bas kuchh aadatien chahiye.

### Scan karte samay

- Document ko samtal, saaf jagah par rakhein aur kinare seedhe karein.
- Din ki roshni ya achhi safed roshni mein photo lein. Parachhai aur chamak se bachein, khaaskar laminated documents par.
- Phone ko document ke bilkul upar, samaantar (parallel) rakhein taaki text tedha na aaye.
- Poora document frame mein aana chahiye: chaaron kinare, mohar aur hastakshar samet. Aadha kata document reject ho sakta hai.
- Har page ki alag saaf image lein, phir unhein sahi kram mein jodein.

### PDF banana aur size jaanchna

Kai pages ko ek PDF mein jodne ke liye Bharat AI Sathi ka free Document PDF Maker (/document-pdf-maker) istemal kar sakte hain. PDF banane ke baad use kholkar har page dekhein: page ulta toh nahi, kram sahi hai, text padhne yogya hai. Phir file ka size jaanchein aur official nirdesh ki seema se milayein. Agar PDF bahut badi hai toh scan ki quality thodi kam karke dobara banayein, lekin itni kam bhi na karein ki mohar aur chhota text padhna mushkil ho jaaye. Agar portal har document ki alag PDF maangta hai toh sabko ek file mein na jodein; nirdesh jaisa kahe waisa hi karein.

### Kaunsa document, kaunsi file

Upload se pehle ek chhoti list bana lein: kis section mein kaunsi file lagegi. Files ke naam bhi usi hisaab se rakhein, jaise marksheet.pdf ya aay-praman.pdf, taaki galat document galat jagah upload na ho. Yeh chhoti si savdhani verification ke samay badi pareshani se bachati hai.

## Upload karte samay ki jaanch

Files taiyar hone ke baad bhi upload ke samay galti ho sakti hai. Final submit se pehle yeh jaanch zaroor karein.

- Preview mein photo aur signature kholkar dekhein: sahi jagah par hain, ulte nahi lage, chehra saaf dikh raha hai.
- Har document ka preview kholkar pehla aur aakhri page dekhein.
- Form mein bhara naam, janm tithi aur category documents se milayein.
- Mobile number aur email sahi bharein, kyunki aage ki jaankari wahin aayegi.
- Internet connection sthir ho tab upload karein. Beech mein page band ya refresh na karein.
- Submit ke baad confirmation page ya application number ka screenshot aur PDF sambhaal kar rakhein.

Agar upload baar-baar fail ho raha ho, toh pehle file ka size, format aur dimensions nirdesh se dobara milayein. Phir bhi na ho toh portal ke helpdesk ya FAQ mein di gayi jaankari dekhein. Aakhri din ka intezaar karne se server par bheed badh jaati hai, isliye form samay rehte bharna hi sabse surakshit tareeka hai. Apni note ki hui antim tareekh yaad rakhne ke liye Bharat AI Sathi ka free Deadline Reminder (/deadline-reminder) laga sakte hain, lekin asli last date hamesha official portal par hi confirm karein.

## Suraksha ki kuchh zaroori baatein

Photo, signature aur documents aapki pehchaan hain. Inhein har website ya har vyakti ko na bhejein.

- Sirf official portal par hi documents upload karein. Form ke naam par bani nakli websites documents aur paise dono chura sakti hain. Website ka pata notification se milayein.
- Apna Aadhaar number, OTP, bank PIN ya password kisi ko na dein, chahe woh form bharne mein madad ke naam par hi kyun na maange.
- Cyber cafe ya kisi aur ke phone se form bhara ho, toh kaam ke baad apni files wahan se hata dein aur account se log out kar dein.
- Apne documents ki original files apne phone mein ek surakshit folder mein rakhein, taaki agle form mein dobara mehnat na karni pade.

## Aam galtiyaan aur unka hal

### File size seema se zyada hai

Photo ko nirdesh ke dimensions mein resize karke dobara download karein aur size jaanchkar upload karein. Sirf file ka naam badalne se size nahi badalta.

### File size seema se kam hai

Kuchh portals nyoonatam size bhi maangte hain. Aise mein original photo se dobara, behtar quality par file banayein taaki size seema ke andar aaye aur chehra bhi saaf rahe.

### Photo dhundhli dikh rahi hai

Mool photo hi dhundhli hai ya baar-baar resize hua hai. Nayi saaf photo lekar ek hi baar sahi size mein banayein.

### Signature bahut chhota dikh raha hai

Crop mein zyada khaali jagah aa gayi hai. Signature ke chaaron or ki faltu jagah kaatkar dobara file banayein.

### PDF upload nahi ho rahi

File ka format aur size nirdesh se milayein. Kuchh portals sirf PDF lete hain, kuchh sirf image. Galat format ki file naam badalkar PDF nahi ban jaati; use sahi tareeke se dobara banayein.

## Nishkarsh

Mobile se sarkari form ke liye photo, signature aur document PDF banana bilkul sambhav hai. Shart sirf itni hai ki pehle official nirdesh mein diya gaya size, dimensions aur format padhein, saaf photo aur asli signature lein, documents ko seedha aur poora scan karein, aur upload ke baad preview mein har file jaanch lein. Bharat AI Sathi ke free tools — Photo/Signature Size (/photo-signature-size), Document PDF Maker (/document-pdf-maker) aur Deadline Reminder (/deadline-reminder) — is kaam ko aasaan bana sakte hain, lekin size aur niyam hamesha official notification ke hi laagu honge. Form samay par bharein, confirmation sambhaalein, aur apne documents ki suraksha ka dhyaan rakhein.`,
  ),
];
