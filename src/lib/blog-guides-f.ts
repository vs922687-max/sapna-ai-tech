// Bharat AI Sathi — long-form editorial guides (part F).
// Each article is 900+ words, written for Indian readers, with
// H2 (##) and H3 (###) structure in clean, simple English.

import type { BlogPost } from "./blog-posts";

const SLUG_OVERRIDES: Record<string, string> = {
  "How to Make an e-Shram Card: Free Registration, UAN Download and Corrections": "e-shram-card-kaise-banayein-free-registration-uan-download-aur-correction",
  "How to Make a YouTube Thumbnail Free on Your Phone: Complete Thumbnail Maker Guide": "youtube-thumbnail-phone-se-free-kaise-banayein-thumbnail-maker-guide",
  "How to Make an Ayushman Card: PM-JAY Eligibility Check, e-KYC and Card Download": "ayushman-card-kaise-banayein-pm-jay-eligibility-check-e-kyc-aur-card-download-ka-poora-tareeka",
  "How to Get a Driving Licence: From Learning Licence to Permanent Licence": "driving-licence-kaise-banayein-learning-licence-se-permanent-licence-tak-poora-tareeka",
  "How to Make a Voter ID Card: Form 6, Corrections with Form 8 and e-EPIC Download": "voter-id-card-kaise-banayein-form-6-se-naya-naam-form-8-se-correction-aur-e-epic-download",
  "How to Make a Birth Certificate: The 21-Day Rule, Late Registration and Corrections": "janam-praman-patra-birth-certificate-kaise-banayein-21-din-ka-niyam-late-registration-aur-correction",
  "Ration Card: How to Add or Remove a Name and Correct Your Details": "ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka",
  "Document Checklist for Government Schemes: Aadhaar, Bank, Income Proof and Common Mistakes": "sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan",
  "How to Prepare Photos, Signatures and Document PDFs in the Right Size on Your Phone": "mobile-se-sarkari-form-ke-liye-photo-signature-aur-document-pdf-sahi-size-mein-kaise-banayein",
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
    "How to Make an e-Shram Card: Free Registration, UAN Download and Corrections",
    "How unorganised workers can register free on e-Shram — eligibility (age 16–59), preparing your Aadhaar and mobile, the step-by-step online process, UAN card download, correcting your details, common mistakes and frequently asked questions.",
    "Government Services",
    "2027-01-02",
    9,
    `Daily-wage workers, construction labourers, farm workers, domestic workers, street vendors, tailors, drivers, and people doing delivery or gig work — crores of such workers are not permanent employees of any company. For them, the Ministry of Labour and Employment, Government of India, has created the e-Shram portal, a national database of unorganised workers. When you register, you receive a permanent 12-digit Universal Account Number, or UAN, and an e-Shram card.

Understand one thing clearly at the very start: making an e-Shram card does not automatically start monthly payments, and it is not a guarantee of any single scheme. It is your identity as a worker. It helps your information reach the government and makes it easier to check your eligibility for different welfare schemes. Every scheme has its own conditions. So be careful with anyone who says a fixed amount will reach your account as soon as the card is made. Registration is completely free and can be done yourself on the official portal, eshram.gov.in.

## Who can make an e-Shram card

According to the official FAQ, the main conditions for registration are:

- You must be between 16 and 59 years of age.
- You must be a worker in the unorganised sector — home-based, self-employed, or working for wages.
- You must not be a member of EPFO (the provident fund) or ESIC.
- You must not be an income-tax payer. No separate minimum or maximum income limit is stated for registration, but a person who pays income tax is not eligible.

Construction workers, agricultural labourers, domestic workers, street vendors, employees of small shops, workers connected with ASHA and Anganwadi services, fisherfolk, weavers and people doing similar work usually fall in this category. If you are a permanent employee of a company and PF is deducted from your salary, this registration is not for you. Registering with wrong information can later become a reason for a scheme benefit to be stopped, so check the conditions honestly before you proceed.

## What to keep ready before registering

You do not need many documents for online registration, but these things must be with you:

1. **Aadhaar number** — registration is linked to Aadhaar.
2. **The mobile number linked to Aadhaar** — the OTP will come to that number. Keep the phone switched on and with you.
3. **Bank account details** — the account number and IFSC, if the portal asks for them. Enter them only after matching them with your passbook.
4. **Correct information about your work** — you have to select on the portal what work you mainly do.

If your mobile number is not linked to Aadhaar, the online OTP method will not work. In that case, go to the nearest Common Service Centre (CSC) or State Seva Kendra and register through biometric verification. Take your Aadhaar card with you. Remember, registration is free; if someone asks for money in the name of registration, first confirm on the official portal or helpdesk.

Keeping your documents ready in advance helps in every government task. Our document checklist guide (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan) explains in detail how to keep Aadhaar, bank and income proof ready.

## Step by step: online registration from your phone

1. Type **eshram.gov.in** yourself in your phone browser and open the official portal. Do not blindly click any link that arrives on WhatsApp or SMS, because fake websites with similar names are created. Always check the address yourself.
2. Choose the registration option (Register on e-Shram) on the portal.
3. Enter the mobile number linked to Aadhaar, fill in the captcha shown on screen, and answer the questions about EPFO/ESIC membership correctly.
4. Enter the OTP received on your mobile to complete verification. Do not tell the OTP to anyone — no government employee phones you to ask for an OTP.
5. Now enter your Aadhaar number, complete the e-KYC process, and accept the consent only after reading it carefully.
6. Your information from Aadhaar will appear on screen — name, date of birth, address. Check it carefully. If the information in Aadhaar itself is wrong, Aadhaar must be corrected first, because the same information comes into e-Shram.
7. In the next steps, fill in your occupation or work, education, bank account details and nominee information, as the portal asks. Enter everything correctly, especially the bank account number and IFSC.
8. At the end, check all the information once again in the preview, accept the self-declaration and submit.
9. When registration succeeds, your 12-digit UAN will be created and you will get the option to download the e-Shram card. Download the card, keep it safe on your phone, and also keep one printed copy at home.

The portal screens may change from time to time, so do not panic if button names look slightly different; the order stays the same — mobile verification, Aadhaar e-KYC, filling in details, preview and submit. If you get stuck at any step, the portal helpdesk number 14434 is available.

## Downloading and keeping your UAN card safe

Your UAN is a permanent number; it does not change, the card has no expiry date, and it does not need to be renewed. If the card is lost or you change your phone, you can log in to the portal and download the card again. Even so, take these precautions:

- Write the UAN number in your passbook or diary, but do not share your Aadhaar number and OTP with anyone.
- Keep the card PDF in a safe folder on your phone. Our free Document PDF Maker (/document-pdf-maker) can also help you keep documents together in one PDF.
- Note that the e-Shram UAN and the EPFO UAN are different. Both have 12 digits, so when entering a number in any form, check which UAN is being asked for there.

## How to correct wrong information

If your mobile number, address, occupation or bank details change, you can log in to the e-Shram portal and update your information yourself, or get the correction done through a CSC. Keeping information updated is necessary because scheme-related information and benefits are given on the basis of that information. If your old mobile number is closed and the OTP is not arriving, going to a CSC for biometric help is the right path. Do not try to get a correction done by giving your OTP to an unknown person.

## What happens after registration

After registering, you can see information about schemes linked through e-Shram, and for the schemes you are eligible for, you have to apply separately. To understand which scheme may suit you, you can look at our free Mera Haq Checker (/mera-haq-checker), which gives a list of possible schemes and their documents based on a few questions. Final eligibility is always decided by the official rules of the scheme concerned; Bharat AI Sathi does not guarantee the benefit of any scheme.

On completing 60 years of age, you are not required to do anything separately for e-Shram. The card remains, but the conditions of old-age-related schemes are different, so at that time check the information for the scheme concerned from an official source.

## Common mistakes and how to avoid them

1. **Registering on a fake website** — type eshram.gov.in yourself and open it. Entering Aadhaar and OTP on a website whose name differs slightly is dangerous.
2. **Telling your OTP to someone** — enter the OTP only yourself on the portal. A person who phones and asks for an OTP may be a fraudster.
3. **Paying money to get the card made** — registration is free. Be careful if someone asks for money by promising a fixed amount.
4. **Registering while being an EPFO/ESIC member** — registration against the conditions can become a problem later.
5. **Filling in wrong bank details** — even a one-digit mistake in the account number or IFSC can stop a benefit. Match them with your passbook before filling them in.
6. **Leaving wrong Aadhaar information as it is** — if your name or date of birth is wrong in Aadhaar, correct that first.
7. **Expecting money as soon as the card is made** — the card is an identity, not a payment by itself. A scheme requires a separate application and eligibility check.
8. **Not updating your information** — if your mobile or address changes, do correct it on the portal.

## Frequently asked questions (FAQ)

### How much does e-Shram registration cost?

Registration is free. There is no fee for registering yourself on the official portal.

### I am over 60 years of age. Can I register?

No, the age limit for registration is 16 to 59 years. Citizens above 60 should look at other old-age-related schemes, whose conditions are different.

### My mobile is not linked to Aadhaar. What should I do?

The online OTP method will not work. Go to the nearest CSC or State Seva Kendra and register through biometric verification, or first get your mobile number updated in Aadhaar.

### Does the e-Shram card have to be renewed every year?

No. The card has no expiry date and the UAN remains permanent. You should only update your information when it changes.

### My card is made. When will the money come?

Money does not come automatically when the card is made. It is a worker identity; the benefit of any scheme comes through its own eligibility and application process. Do not trust anyone who promises a fixed amount.

### Where should I contact if there is a problem with registration?

See the information given on the official portal, eshram.gov.in, or contact the e-Shram helpdesk on 14434.

## Conclusion

If you work in the unorganised sector, are between 16 and 59 years of age, and are not an EPFO/ESIC member or an income-tax payer, e-Shram registration is a useful identity for you. Keep your Aadhaar and the mobile linked to it ready, open eshram.gov.in yourself and register free of charge, check the information in the preview before submitting, and download and keep your UAN card safe. Do not give your OTP to anyone, stay away from fake websites, and do not treat the card as a guarantee of money — a scheme benefit will always come through its own conditions and application.`,
  ),
  G(
    "How to Make a YouTube Thumbnail Free on Your Phone: Complete Thumbnail Maker Guide",
    "How to make a free YouTube thumbnail, Reel/Shorts cover and Facebook post from your phone — 26 ready-made templates, your own photo, large Hindi, Punjabi and English text, stickers and PNG/JPG download, without logging in, step by step.",
    "Productivity",
    "2027-01-01",
    9,
    `However good a video may be, the viewer first looks at the thumbnail and decides whether to click or move on. On a mobile phone the thumbnail appears very small, so a blurry photo, small letters or too much text often gets ignored. The good news is that you do not need a computer or expensive software for this. Bharat AI Sathi's free Thumbnail Maker (/thumbnail-maker) runs in your phone browser itself, does not ask you to log in, and your photo is not uploaded to any server — all the work happens on your phone.

In this guide we will explain step by step how to make a thumbnail from your phone: how to choose the right size, how to pick a design from 26 ready-made templates to suit your video, how to add and move your own photo, how to write large, clear text in Hindi, Punjabi or English, how to add stickers, and finally how to download a PNG or JPG and put it on YouTube, a Reel or Facebook. We will also cover the common mistakes that make a thumbnail unreadable on a small screen. Let us be clear about one thing first — a good thumbnail can increase the chance of a click, but Bharat AI Sathi does not guarantee views, subscribers or going viral. The result also depends on the subject of the video, its title and the interest of viewers.

## Before you start: why choosing the right size matters

Every platform has a different size, and a picture of the wrong size can get cut or leave empty space at the edges. Thumbnail Maker gives you three sizes ready-made:

- **YouTube Thumbnail — 1280 × 720:** the right size for a normal YouTube video.
- **Reel / Shorts Cover — 1080 × 1920:** for the cover of a vertical video.
- **Facebook Post — 1200 × 630:** for Facebook posts and link sharing.

First decide where the thumbnail will be used, then choose that size. Changing the size later can disturb the position of the text and photo, so deciding the size first is the sensible thing to do.

## Step 1: Open the tool and choose a size

1. Open Bharat AI Sathi's Thumbnail Maker (/thumbnail-maker) in your phone browser. You do not have to install any app and you do not have to log in.
2. Choose your size from the sizes given at the top — 1280 × 720 for YouTube, 1080 × 1920 for a Reel/Shorts, or 1200 × 630 for Facebook.
3. On the page you will see a list of ready-made templates and an editing area (canvas), where your thumbnail will appear as it is made.

## Step 2: Choose a template to suit your video

The tool has 26 ready-made templates, divided into categories such as Horror, Vlog, Family Vlog, Gaming, Live Stream, News, Motivation, Comedy and Tech. In every template the background colours, the place for large text and a sticker are already decided, so you do not have to design from zero.

- For a scary story or mystery video, look at the Horror templates.
- For a daily vlog or family video, choose Vlog or Family Vlog.
- For a gaming video, Gaming is useful; for news or information, News; and for fun and humour, Comedy.

Tap the template that best matches the mood of your video. The design will immediately come into the editing area. Do not worry — the template's text, colours and sticker can all be changed later. The template is only a starting point; the final form will be your own.

## Step 3: Add your own photo

Having your own face or a real photo connected with the video in the thumbnail helps the viewer understand at once what the video is about.

1. From the add-photo option, choose your photo from your phone gallery.
2. The photo will come into the editing area. Drag it with your finger to the right place — usually at one edge, so that space is left on the other side for the text.
3. Use the Photo size slider to make the photo smaller or bigger. Keep the face large enough that the expression is clear even on a small screen.
4. If you want the photo to become the full background, there is a full-screen option too, but then you must make sure the text on top stays readable.

One important point: your photo does not leave your phone. The tool runs in the browser and the photo is not uploaded to a server, so this is a safe method even for a private photo. Even so, do not use another person's photo without their permission, and do not copy and use a picture from a film, a song or another channel — that can bring a copyright complaint.

If you want to remove the photo background and keep only the face or the person, first use our free Background Remover (/background-remover), then add that clean photo here. This makes the thumbnail look even cleaner.

## Step 4: Write the text — only 3 to 5 words

This is where the most mistakes happen. There is no need to write the full video title again on the thumbnail; the title is already shown written below. The job of the thumbnail is only to create curiosity.

1. Tap the template text and write your own text. If you want to add new text, there is an Add Text option too.
2. Keep only **3 to 5 words**, such as "Do not open at 3 AM!" or "24-hour challenge!". Short text can be written in large letters, and that is what gets read on mobile.
3. Choose a font style. For large English letters, bold fonts such as Anton, Bebas Neue or Oswald work well. For Hindi (Devanagari) and Punjabi (Gurmukhi), choose the Hind font style; this makes the letters look clean and thick.
4. Use the Text size slider to make the letters large enough to be read even when the thumbnail is viewed small.
5. Choose a text colour that stands completely apart from the background — white or yellow on a dark background, a dark colour on a light background. Giving an outline colour keeps the letters clearly readable even over a photo.
6. Drag the text with your finger to a place where it does not cover the face. The face and the text should both be clearly visible, separately.

Write in the text only what is truly in the video. A false or exaggerated thumbnail may get a click, but the viewer leaves the video at once and trust in the channel also falls.

## Step 5: Fix the background colours and sticker

- By changing the two background colours (Colour 1 and Colour 2), you can make the template match your channel's colours. Keeping the same colours in every video helps viewers recognise your videos from a distance.
- Among stickers you get an arrow, a circle, a star and emoji. An arrow or circle is good for drawing attention to the thing that is special in the video.
- The sticker's size and colour can also be changed, but do not add more than one or two stickers. Too much decoration makes the thumbnail look crowded and unclear.

## Step 6: Check it small, then download

Before downloading, do one small check: hold the phone a little away or view the thumbnail small. Is the text readable at a glance? Is the face clearly visible? Is one single thing catching attention first? If the answer to all three is yes, the thumbnail is ready.

Then press the Download PNG button. PNG gives the best quality. If you need a smaller file, you can also download a JPG. The downloaded file will be in your phone gallery or Downloads folder, in exactly the size you chose.

## Step 7: Put the thumbnail on your video

- **YouTube:** while uploading the video, or later by opening the video in YouTube Studio, choose this file under Custom thumbnail. Note that the facility to add a custom thumbnail can depend on the channel's status; if the option does not appear, check YouTube's current conditions.
- **Reel / Shorts:** when the option to choose a cover appears at upload time, choose this same 1080 × 1920 file from your gallery. Remember that in the profile grid the middle part shows more, so keeping the face and text in the middle is a good idea.
- **Facebook:** while creating the post, add the 1200 × 630 file as a photo.

If you also want to make a channel banner or Facebook cover, see our free Channel Banner Maker (/banner-maker), and for a shop or greeting poster, Poster Maker (/poster-maker) will help.

## Common mistakes and how to avoid them

1. **Too much text** — writing the whole title on the thumbnail makes the letters small and nothing can be read. Keep only 3 to 5 words.
2. **Text over the face** — if the text comes over the face, the expression is hidden. Keep the face and text in separate places.
3. **Wrong size** — putting a vertical picture for YouTube or a wide picture for a Reel cuts the edges. Choose the size first, then make the design.
4. **Blurry or dark photo** — a blurry photo makes the thumbnail look weak. Use a photo taken from close, in clear light.
5. **Clashing colours** — if the background and text colours are similar, the letters dissolve into it. Use contrasting colours and an outline.
6. **Copying someone else's photo or design** — this can bring a copyright complaint and trouble for the channel. Use only your own photo and your own text.
7. **A false promise** — do not write in the thumbnail what is not in the video at all. The viewer's trust is the channel's real capital.
8. **A completely different style every time** — changing colours and fonts again and again builds no identity. Decide one style for your channel and stick to it.

## Frequently asked questions (FAQ)

### Is Thumbnail Maker really free? Will I have to log in?

Yes, it is completely free and there is no need to log in. Choose a template, change the text and photo, download — that is all.

### Is my photo uploaded to a server?

No. The whole tool runs in your phone browser and the photo is not uploaded anywhere. So your private photo stays on your phone.

### What is the right size for a YouTube thumbnail?

1280 × 720 pixels. For a Reel/Shorts cover, 1080 × 1920 is right, and for a Facebook post, 1200 × 630. All three sizes are ready in the tool.

### Can I write text in Hindi or Punjabi?

Yes, Hindi (Devanagari), Punjabi (Gurmukhi) and English all work. To make Hindi and Punjabi letters look clear, choose the Hind font style.

### Which should I download, PNG or JPG?

Usually choose PNG; the quality stays the best. If there is a file-size limit somewhere and you need a smaller file, download the JPG.

### Will making a good thumbnail definitely increase views?

Not definitely. A clean and honest thumbnail can increase the chance of a click, but the result depends on the subject of the video, its title and viewers' interest. No tool can guarantee views.

## Conclusion

Making a good thumbnail from your phone is no longer a difficult task: in Bharat AI Sathi's free Thumbnail Maker (/thumbnail-maker), choose the right size, take a template that matches the mood of your video, add your own clear photo, write large text of 3 to 5 words, draw attention with one sticker, check it small, download the PNG and put it on your video. Without logging in, without money, and without your photo leaving your phone. Use this same method for every video and keep one recognisable style for your channel — gradually, viewers will start recognising your video just by seeing your thumbnail.`,
  ),
  G(
    "How to Make an Ayushman Card: PM-JAY Eligibility Check, e-KYC and Card Download",
    "How to check PM-JAY eligibility for cashless treatment, complete Aadhaar e-KYC and download your Ayushman card — including the Ayushman Vay Vandana card for citizens above 70 years of age, documents, common mistakes and frequently asked questions.",
    "Government Services",
    "2026-12-31",
    10,
    `If someone at home falls ill and the hospital expense starts running into lakhs, the first question is this: has our Ayushman card been made? Under Ayushman Bharat Pradhan Mantri Jan Arogya Yojana, known as PM-JAY, eligible families can get cashless treatment of up to Rs 5 lakh per year per family in empanelled government and private hospitals. Making the card is free, but many people misunderstand one thing: not everyone can make this card simply by filling in a form. First your family's name must be in the scheme's eligibility list; only after that is the card made through e-KYC.

In this guide we will explain the full process: who is eligible, how to check your name in the list, how to complete e-KYC from your mobile and download the card, what the Ayushman Vay Vandana card for elderly people above 70 years of age is, what to do if your name is not found, and how the card is used in hospital. Let us be clear about one thing first — Bharat AI Sathi is not connected with any government department or the National Health Authority, and does not guarantee that a card will be made or treatment will be given. The final decision on eligibility and the card is made by the official system alone. Always do this work only through the official portal beneficiary.nha.gov.in, the official Ayushman App, the nearest Common Service Centre (CSC), or the Ayushman desk of an empanelled hospital. Do not give anyone money or an OTP in the name of making a card.

## First understand: the card is made only when the name is in the list

PM-JAY is not a scheme in which you submit a new application and get your name added. Eligible families come from a list decided in advance. So the first step is always this: search for your name in the list. If the name is found, the card can be downloaded at once after e-KYC. If the name is not found, the card will not be made merely by filling in a form — we explain the further options below.

### Who can be eligible

- Families that were considered deprived on the basis of the Socio-Economic Caste Census 2011 (SECC 2011).
- Families that state governments have added from their own lists, because many states' own health schemes are linked with PM-JAY. That is why one state's list can differ from another state's.
- ASHA and Anganwadi workers and their families, who were included in the scheme later.
- All elderly people aged 70 years or more, whatever their income. A separate Ayushman Vay Vandana card is made for them, explained below.

For an initial idea of which other government schemes you should look at for your family, you can use Bharat AI Sathi's free Mera Haq Checker (/mera-haq-checker). It only gives a direction; the final decision on eligibility is made by the official portal and the department concerned.

## Documents and things to keep ready first

You do not need a big bundle of papers to make the card, but if the right things are with you, the work is done in one go.

- **Aadhaar card** — of every member whose card is to be made. e-KYC is done through Aadhaar itself.
- **The mobile number linked to Aadhaar** — the OTP comes to that number. If the mobile number is not linked to Aadhaar, you may first have to get it updated, or get e-KYC done at a CSC or hospital desk through fingerprint or face authentication.
- **Ration card number or PM-JAY family ID** — if you have it, searching for the family in the list becomes easier. If you have ration-card-related work, you can read our guide "Ration Card: How to Add or Remove a Name and Correct Your Details" (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka).
- **A working mobile number** — an OTP will come for logging in to the portal. This number does not have to be the Aadhaar one, but the OTP must reach you.

If the spelling of the name is the same in Aadhaar and the ration card, e-KYC is approved quickly. If there is a difference between the two, the card may go for approval and may take time. For full information on preparing documents, our guide "Document Checklist for Government Schemes: Aadhaar, Bank, Income Proof and Common Mistakes" (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan) will also help.

## Method 1: Make the card yourself from your mobile (portal or Ayushman App)

This is the fastest method and it is completely free. Open the official portal beneficiary.nha.gov.in or install the National Health Authority's official Ayushman App. While installing the app, do check the publisher's name, because fake apps with similar names also exist.

### Step-by-step process

1. On the portal or app, choose to log in as a **Beneficiary**.
2. Enter your mobile number, fill in the captcha and verify with the OTP.
3. Choose the scheme: **PM-JAY** for a normal family, and **Ayushman Vay Vandana** for an elderly person aged 70 years or more.
4. Choose your state and district. Choose the state in whose list your family's name is likely to be, usually the state where your ration card was made.
5. Search for the family: by Aadhaar number, family ID, ration card number, or name and address, whichever option the portal shows.
6. If the name is found, select the member whose card is to be made and start **e-KYC**.
7. For e-KYC, complete whichever option you get — Aadhaar OTP, fingerprint, iris or face authentication. A live photo may also be asked for, so keep the light good and show your face clearly.
8. If the information matches, the card is approved. In some cases approval may take some time.
9. After approval, log in again, click **Download Card**, and keep the card PDF safe on your phone. It is also good to take a printout and keep it at home, so you do not have to search for it when needed.

Every family member's card is made through a separate e-KYC. One member's card being made does not automatically make everyone else's, so repeat the same process for each member.

## Method 2: Get it made at a CSC or a hospital Ayushman desk

If e-KYC cannot be done from your mobile, your mobile is not linked to Aadhaar, or you have difficulty searching for the name, go to the nearest Common Service Centre (CSC) or the Ayushman desk of an empanelled hospital. There, the Pradhan Mantri Arogya Mitra helps you. Take your Aadhaar card and ration card with you. Making the card is free; if anyone asks for money in exchange for making the card, or asks for an OTP, be alert and complain on the official helpline 14555.

## Ayushman Vay Vandana card for elderly people above 70 years

From October 2024, all elderly people aged 70 years or more can get the Ayushman Vay Vandana card, regardless of income. For this, usually only Aadhaar is needed, because age is proved from Aadhaar itself. The method is the same: log in to the portal or app, choose **Ayushman Vay Vandana** as the scheme, choose the state and district, search by Aadhaar, complete e-KYC and download the card. If the elderly person's family is already in PM-JAY, a separate top-up cover arrangement is also described for them; confirm the current rules on the official portal. If there are elderly people at home, get their cards made first, because they need treatment the most and making a card at the time of illness is difficult.

## What to do if the name is not found in the list

Not finding the name is common, and it does not mean you did something wrong. First check these things:

- Whether the state and district have been chosen correctly. First try the state whose ration card you have.
- Try different ways of searching: sometimes it is not found by Aadhaar but is found by ration card number or family ID.
- Try different spellings of the name, because in the old list the name may be written in a different way.
- Search by the name of another family member.

Even then, if the name is not found, understand that your family is not in the current PM-JAY list, and the name cannot be added merely by filling in an online form. In such a situation, ask at the nearest CSC or hospital Ayushman desk whether there is any arrangement in your state to add new families, or whether you are eligible under your state's own health scheme. You can also get information on the official helpline 14555. Never accept an agent's promise to get your name added in exchange for money.

## How treatment is received after the card is made

Having the card in hand is not enough; knowing the right method is also necessary.

- Cashless treatment is available only in empanelled hospitals. Before going to a hospital, confirm from the official portal or helpline 14555 whether that hospital is empanelled under PM-JAY.
- On reaching the hospital, go straight to the Ayushman desk and show your card or Aadhaar. There, the Pradhan Mantri Arogya Mitra helps you start your treatment under the scheme.
- The cover is up to Rs 5 lakh per year per family, not separately for each member. Which illness and which treatment will be covered depends on the scheme's package rules.
- If, even after you have a card, the hospital asks for money for treatment or refuses, complain first at the Ayushman desk and then on helpline 14555. Keep receipts and papers safely.

## Common mistakes and how to avoid them

1. **Choosing the wrong state** — the list is state-wise. Start with the state of your ration card.
2. **The mobile linked to Aadhaar being closed** — the OTP will not come and e-KYC will get stuck. First get the mobile number updated, or go to a CSC.
3. **A difference in the spelling of the name** — if there is a big difference between the name in Aadhaar and in the list, approval can stop. First check the name match across documents.
4. **Giving information on a fake website or app** — use only beneficiary.nha.gov.in and the official Ayushman App. Not every website shown at the top in search results is official.
5. **Paying money in the name of the card** — the card is made free. A person asking for money or an OTP is in the wrong.
6. **Making only one member's card** — every member's e-KYC is separate. Make the whole family's cards in advance.
7. **Making the card at the time of illness** — then time is short and approval may also be delayed. Make the card and keep it ready today itself.
8. **Downloading the card and forgetting it** — keep the PDF on your phone and a printout at home, in both places, and tell the family where the card is.

## Frequently asked questions (FAQ)

### Is there any fee for making an Ayushman card?

No. Whether through the portal, the app, a CSC or a hospital desk, making the card is free everywhere. If anyone asks for money, complain on helpline 14555.

### I have a ration card. Will my Ayushman card definitely be made?

Not necessarily. Eligibility is decided by the PM-JAY list, not merely by having a ration card. First check your name on the portal.

### My name is in the list, but e-KYC is failing. What should I do?

First check whether the OTP mobile is linked to Aadhaar and whether the name and date of birth match correctly. If it still does not work, get e-KYC done at a CSC or hospital desk through fingerprint or face authentication.

### My card is lost. How will I get it again?

You can log in to the portal or app again and download the card once more. That is why keeping the card PDF safe on your phone is necessary.

### How will the card of parents above 70 years of age be made?

On the portal or app, choose the Ayushman Vay Vandana scheme and download the card after e-KYC through Aadhaar. There is no income condition.

### Will the card work in a hospital in another state?

Under PM-JAY, treatment can be received in empanelled hospitals across the country, but the hospital must be empanelled. Before going, confirm from the portal or helpline.

## Conclusion

Making an Ayushman card is not difficult; the difficulty comes when, at the time of illness, you discover that the name is not in the list at all or e-KYC is stuck. Today itself, check your family's name on the official portal beneficiary.nha.gov.in or the Ayushman App, complete every member's e-KYC and download the cards, definitely get the Vay Vandana card made for elderly people above 70 years of age, and keep a copy of the card both on your phone and at home. If the name is not found, get correct information from a CSC, a hospital desk or helpline 14555; do not give money to any agent. And remember: eligibility, cover and rules can change with time, so always confirm the final information from the official portal itself. If the card is ready in advance, in a difficult time the family has to worry only about treatment, not about the expense.`,
  ),
  G(
    "How to Get a Driving Licence: From Learning Licence to Permanent Licence",
    "Age rules, documents, online application on the Sarathi portal, preparation for the learner test and driving test, common mistakes and frequently asked questions.",
    "Government Services",
    "2026-12-30",
    10,
    `Even if you know how to ride a bike or drive a car, driving a vehicle on the road without a driving licence is legally wrong, and along with a challan, insurance and legal trouble also increase in case of an accident. Many people cannot get a licence made because they feel that rounds of the RTO, an agent's money and the hassle of the test are too much. The reality is that the process happens in two clear steps: first a learner's licence, then, after some time, a permanent driving licence. Online application for both is done through the official Sarathi portal.

In this guide we will explain the full process: at what age which licence can be obtained, which documents to keep ready, how to fill in the online form, what is asked in the learner test, what rules apply after getting a learner's licence, and how to prepare for the driving test for a permanent licence. Let us be clear about one thing first — Bharat AI Sathi is not connected with any government department or RTO and does not guarantee that a licence will be issued. Passing the test and issuing the licence is the decision of the RTO concerned and the state's Transport Department. Always apply only on the official portal sarathi.parivahan.gov.in, and see parivahan.gov.in for information. Do not give money to any agent without a receipt, and do not tell your OTP to anyone.

## First understand: two steps, learner's licence then permanent licence

A permanent licence is not made directly. First a learner's licence is made, which allows you to learn and practise. A learner's licence is usually valid for 6 months. After 30 days have passed since it was issued, you can apply for a permanent driving licence, and this application must be made before the learner's licence validity ends. So keeping track of time is very necessary: as soon as you get the learner's licence, note two dates in your calendar — one for when 30 days are complete, and the other for when the 6-month validity ends. If the validity passes, usually a new learner's licence has to be made again, because a learner's licence is not renewed. To avoid forgetting the date, you can use our free Deadline Reminder (/deadline-reminder) tool.

## Age conditions: which licence can be obtained when

- **16 years** — for a motorcycle without gear, with the written consent of a parent or guardian.
- **18 years** — for a geared motorcycle and light vehicles such as a car (Light Motor Vehicle).
- **20 years** — for a transport vehicle licence, such as a bus or truck. For this, there are often also conditions of already holding a light vehicle licence and related training; confirm these from your state's rules.

Age is calculated from the date of birth, so the date of birth in your documents must be correct. If you do not have a birth certificate or there is a mistake in it, our guide "How to Make a Birth Certificate: The 21-Day Rule, Late Registration and Corrections" (/blog/janam-praman-patra-birth-certificate-kaise-banayein-21-din-ka-niyam-late-registration-aur-correction) will help.

## Keep documents ready first

While filling in the online form, you may have to upload a photo, signature and documents, and when you go to the RTO you also have to show the original documents. The list may differ slightly by state, but usually keep these ready:

- **Proof of age** — whichever of documents such as a birth certificate, Class 10 marksheet, Aadhaar or PAN the portal asks for.
- **Proof of address** — a document such as Aadhaar, voter ID, ration card, bank passbook or electricity/water bill in which the current address is clearly written. If you have ration-card-related work, you can read our ration card guide (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka).
- **Photo and signature** — a recent clear photo and signature file, in the size stated by the portal.
- **Form 1** — a health-related self-declaration, usually filled in along with the form itself.
- **Form 1A (medical certificate)** — for applicants aged 40 years or more, a doctor's medical certificate is usually required. For a transport licence, the medical conditions may be stricter.

The spelling of the name should be the same in all documents. If you need to fix the photo or signature size, our free Photo/Signature Size tool (/photo-signature-size) will help, and to make one clean PDF of your papers, Document PDF Maker (/document-pdf-maker). For a complete checklist for preparing documents, also read "Document Checklist for Government Schemes: Aadhaar, Bank, Income Proof and Common Mistakes" (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan).

## Step 1: Online application for a learner's licence

1. Open the official portal **sarathi.parivahan.gov.in** on your phone or computer and choose your state. Note — the address must contain "parivahan.gov.in"; do not give your information or money on a similar-looking fake address.
2. Choose an option such as "Learner's Licence" or "Apply for Learner Licence". Each state's portal design may be slightly different.
3. Write your name, date of birth, address and mobile number exactly as they are in your documents. Choose the vehicle class carefully — motorcycle without gear, geared motorcycle, or car (LMV) — because the permanent licence will be made for that same class.
4. Upload your photo, signature and the documents asked for. The picture should not be blurry or cut.
5. Pay the fee online on the portal and keep the receipt safe. The fee differs by state and class, so treat the amount shown on the portal as correct; do not trust a rate told by someone.
6. When the form is submitted, note the **application number** you receive, take a screenshot and write it on paper. This number will be needed to see the status, take the test and at every further step.
7. If the portal asks for an appointment, choose a date to go to the RTO and take the original documents and fee receipt with you that day. In some states, with Aadhaar-based identification, the work is done without going to the RTO — what applies in your state will be shown on the portal itself.

## Learner test: traffic rules and signs

For a learner's licence you have to take a test in which questions are asked about road rules, traffic signs and safety. In some states this test is online, sitting at home; in some, it has to be taken at the RTO. Before the test, practise with the sample questions available on the portal, paying special attention to these things:

- The meaning of red, yellow and green lights and the rules for crossing an intersection.
- Signs such as stop, give way, speed limit, no parking and one-way.
- When to overtake and when absolutely not to.
- The rules for helmets and seat belts, and the legal consequences of driving after drinking alcohol.
- The rule for giving way to emergency vehicles such as an ambulance.

If you fail the test, do not panic — usually a fresh appointment can be taken by paying the re-test fee. Confirm the correct rules from the portal and your RTO.

## Rules after getting a learner's licence

A learner's licence means you can learn; you cannot drive a vehicle alone on the road. The general rules are:

- An **"L"** sign in red has to be displayed at the front and back of the vehicle.
- A person who holds a permanent driving licence of the same class and can instruct you must be seated with you.
- Always keep the learner's licence with you, whether on paper or in digital form on your phone.
- Apply for the permanent licence after 30 days are complete, and take the driving test before the 6-month validity ends.

During this period, practise a little every day — especially driving slowly, taking turns, using the brake correctly, changing lanes after looking behind, and parking the vehicle in a safe place. These are the things seen in the driving test.

## Step 2: Permanent driving licence and the driving test

1. After 30 days of the learner's licence are complete, choose the "Driving Licence" or "Apply for New Driving Licence" option on the portal.
2. Enter your learner's licence number and date of birth, check the information and pay the fee online.
3. Choose an RTO appointment date for the driving test.
4. On the test day, take the original documents, learner's licence, appointment receipt and a vehicle of the same class as the test. The vehicle's papers (RC, insurance, PUC) should be in order.
5. In the test, the officer sees your driving ability — starting the vehicle, gear and clutch balance (in a car), turns, reverse, parking, following signs and confidence. Do not hurry in nervousness; listen to the instructions carefully.
6. On passing, the process of issuing the licence begins. In some states the card comes home by post; in some, a digital licence is received first. The status can be seen on the portal with the application number.

If you fail the test, confirm the rules for a fresh test date and fee from the portal or RTO and prepare again. Failing once is normal; understanding the weakness and practising is the right path.

## Keep a digital licence on your phone

After the licence is made, keeping it in the government DigiLocker or mParivahan app is convenient, so the real card stays safe at home and you can show it from your phone when needed. Do not send the digital copy to an unknown person on WhatsApp, because it contains your personal information. If the card is lost, application for a duplicate licence is also made on the Sarathi portal itself; documents such as a police report may be required according to your state's rules.

## Common mistakes that stall the work

- Choosing the wrong vehicle class — for example, wanting to drive a car but getting a learner's licence only for a motorcycle.
- Writing the name or date of birth differently from the documents, especially a difference in English spelling.
- Letting the learner's licence 6-month validity pass and having to start again.
- Trying to apply for a permanent licence before 30 days are complete.
- Uploading a blurry photo or a document with an old address.
- Not keeping the application number and fee receipt safe.
- Reaching the RTO on the test day without original documents or without the right vehicle.
- Giving money to a fake website or agent — apply only on sarathi.parivahan.gov.in and take the official fee receipt.

## Frequently asked questions

### Can a learner's licence be made without going to the RTO?

In some states, with Aadhaar-based identification and an online test, a learner's licence is made sitting at home, while in some states you have to go to the RTO. Which facility exists in your state becomes clear on the Sarathi portal after choosing your state.

### How much is the fee?

The fee differs by state, vehicle class and service (learner's licence, permanent licence, re-test). The correct amount is always shown on the portal while filling in the form — pay that and keep the receipt safe. If anyone asks for more than this, be careful.

### After how many days of the learner's licence will the permanent licence be received?

You can apply for a permanent licence after 30 days from the learner's licence being issued are complete. The licence is issued after you pass the driving test, so the total time depends on your appointment and test.

### Can a licence for both car and bike be made together?

Yes, both classes can be chosen at the time of application, provided the age condition is met. You may have to take the driving test for both, so practise both in advance.

### If I move to another state, will the licence work?

A driving licence is valid across India. On changing your address, it is good to get the address updated in the licence and, if staying in another state for a long time, confirm the related rules from that state's RTO.

### Where will I get help?

The official portals sarathi.parivahan.gov.in and parivahan.gov.in, your area's RTO, and your state's Transport Department website. Confirm any information only through these official channels; do not trust social media claims.

## Final advice

A driving licence is a two-step task: first a learner's licence, then, after 30 days, a permanent licence by taking the driving test. Keep documents ready first, choose the right vehicle class, practise traffic signs, and do not forget the validity date at all. For small tasks such as photo size and document PDFs, Bharat AI Sathi's free tools (/photo-signature-size and /document-pdf-maker) can save your time — but always do the application and fee only on the official Sarathi portal. Even after getting the licence, following helmet, seat belt and speed-limit rules is your real safety.`,
  ),
  G(
    "How to Make a Voter ID Card: Form 6, Corrections with Form 8 and e-EPIC Download",
    "How to add your name to the voter list after turning 18, the difference between Form 6 and Form 8, the documents needed, checking your application status and downloading the e-EPIC on your phone.",
    "Government Services",
    "2026-12-29",
    9,
    `If you reach the polling station on election day and discover that your name is not in the voter list at all, nothing can be done that day. Having a voter ID card (EPIC) in hand is not enough — the real point is that your name must be recorded in the electoral roll of the area where you live. Young people turning 18, families that have moved to a new place, and girls who have come to their in-laws' home after marriage — all of them need to get their name added or corrected, and this work is completely free.

In this guide we will explain how new voter registration happens through Form 6, when to fill in Form 8 to correct a name or address, which documents to keep ready, how to see the status of your application, and how to download the digital voter card, the e-EPIC, on your phone. Let us be clear about one thing first — Bharat AI Sathi is not connected with any government department or the Election Commission and does not guarantee that your name will be added. The final verification and decision rest with the Electoral Registration Officer (ERO) and your area's Booth Level Officer (BLO). Always apply only on the official portal voters.eci.gov.in or the ECINet app, and do not give money to any agent.

## First check: is your name in the list or not

Before applying, take two minutes and check whether your name is already in the voter list. On the official portal voters.eci.gov.in there is a "Search in Electoral Roll" option, where you can search by EPIC number or by name, age and state. If the name is found and the details are correct, there is no need to apply again — just download the e-EPIC and keep it safe. If the name is recorded at an old address, instead of filling in a new Form 6, get the address shifted through Form 8. Having the same person's name in two places is wrong and can become a problem later.

## Which form to fill in when

- **Form 6** — to become a voter for the first time. Citizens who have turned 18, or will turn 18 by a qualifying date (1 January, 1 April, 1 July or 1 October), can apply in advance.
- **Form 8** — you are already a voter and something has to change: your home has shifted (within the same area or to another area), a mistake in the spelling of the name, date of birth, photo or relative's name, updating your mobile number, or you need a lost or damaged card again (replacement EPIC).
- **Form 7** — an objection or application to remove a name from the list, such as when a member has died or a name is recorded in two places.
- **Form 6A** — for Indian citizens living abroad who have not taken citizenship of any other country.

The most common mistake is that when their address changes, people fill in a new Form 6. This leaves the old entry in place and the new application can also get stuck. Always do a shift or correction through Form 8.

## Keep documents ready first

While filling in the online form, you have to upload a photo and documents, so prepare first:

- **Photo** — a recent, clear, passport-size photo on a white or light background; the face should be clearly visible.
- **Proof of age** — whichever of documents such as a birth certificate, Class 10 marksheet, Aadhaar or PAN the portal asks for. If you need to get a birth certificate made, you can read our guide "How to Make a Birth Certificate: The 21-Day Rule, Late Registration and Corrections" (/blog/janam-praman-patra-birth-certificate-kaise-banayein-21-din-ka-niyam-late-registration-aur-correction).
- **Proof of address** — a document such as Aadhaar, ration card, bank passbook, electricity/water bill or rent agreement in which the current address is clearly written. If you have ration-card-related work, the guide "Ration Card: How to Add or Remove a Name and Correct Your Details" (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka) will help.
- **Mobile number** — your working mobile number, because login, OTP and e-EPIC download are all linked to it.

If the photo or document file is large or the size does not match, our free tools will help — use the Photo/Signature Size tool (/photo-signature-size) to fix the photo size and Document PDF Maker (/document-pdf-maker) to make one clean PDF of your papers. For a complete checklist for preparing documents, also read "Document Checklist for Government Schemes: Aadhaar, Bank, Income Proof and Common Mistakes" (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan).

## Form 6 step by step: new voter registration

1. Open the official portal **voters.eci.gov.in** on your phone or computer, or download the ECINet app. Note — the address must contain "eci.gov.in"; do not give your information on a similar-looking fake address.
2. Sign up or log in with your mobile number. Enter the OTP only on the official portal; never tell an OTP to any person on the phone.
3. Choose **Form 6** — an option such as "New registration for general electors" will appear.
4. Write your name, date of birth, gender, parents' or spouse's name and current address exactly as they are in your documents. Even a one-letter difference in the spelling of the name later becomes rounds of correction.
5. Upload your photo, proof of age and proof of address. The picture should not be blurry or cut.
6. Before submitting the form, read the full preview carefully, then submit.
7. When it is submitted, keep the **reference number** you receive safe — take a screenshot and write it on paper. This number will be needed to see the status.

There is an offline method too — the form can be taken from your area's BLO or ERO office and filled in. For those who are not comfortable online, meeting the BLO is the easiest path.

## Form 8: correction, shifting and replacement card

The spelling of the name is wrong, the photo is old, your home has changed or the card is lost — all of this is done through Form 8. Log in to the portal, choose Form 8, enter your EPIC number, then choose the option that matches your work: shifting of residence, correction of entries, replacement EPIC or mobile number update. Upload proof of the change you are asking for — for example, if it is a new address, a document of the new address; if the date of birth has to be corrected, a birth certificate or marksheet. A correction application without proof usually comes back.

## What happens after submitting: BLO verification and status

Submitting the form is not the final step. Your area's BLO usually verifies the information by coming home or by phone, so keep the mobile number given in the form switched on and make sure someone is available at home. After verification, the ERO approves or rejects the application.

To see the status, enter your reference number in "Track Application" on the portal. There you will see at what stage the application is. After the name is approved, it is added to the voter list, the EPIC card is usually sent to your address by post (speed post), and the digital e-EPIC can be downloaded immediately. There is no fee for this entire service — if anyone asks for money, understand that something is wrong.

## e-EPIC download: the digital voter card on your phone

The e-EPIC is the official digital PDF of the voter card, which you can keep on your phone and print when needed. To download, log in to the portal and choose "Download e-EPIC", and enter your EPIC number and state. The OTP will go to the mobile number linked with the voter record. If the OTP does not come or the number has become old, first update the mobile number through Form 8; after approval, download again. Do not send the card PDF to an unknown person on WhatsApp — it contains your personal information.

## Common mistakes that stall the application

- Filling in a new Form 6 instead of Form 8 when the address changes, creating two entries.
- Writing the name or date of birth differently from the documents — especially a difference in English spelling.
- Uploading a blurry photo or an old photo in which the face is hard to recognise.
- Attaching proof of address in someone else's name or of the old address.
- Not keeping the reference number safe, then having trouble seeing the status.
- The house being found locked, or the phone switched off, at the time of the BLO's verification.
- Giving money to an agent or a fake website — this service is free; use only the official portal.

## Frequently asked questions

### Is there any fee for making a voter ID?

No. Form 6, Form 8, the voter card and e-EPIC download are all free. If anyone asks for a fee, it is not the official service.

### Can I apply before turning 18?

Yes. The qualifying dates are 1 January, 1 April, 1 July and 1 October. If you will turn 18 by any of these dates, you can fill in Form 6 in advance. The name will be added to the list according to that qualifying date.

### My card is lost. Will I have to fill in Form 6 again?

No. If the card is lost or damaged, choose the replacement EPIC option in Form 8. Until then, you can manage by downloading the e-EPIC.

### After marriage, how will a girl's name be added to the list at her in-laws' place?

If she is already a voter, get the address shifted through Form 8 and, if needed, also get the name or relative information corrected. Do not fill in a new Form 6, otherwise the name will be in two places.

### My name is in the list but I have not received the card. Can I vote?

The real condition for voting is that your name is in the voter list. The list of documents valid for identification at the polling station at election time is issued by the Election Commission at that time — so before an election, check your name in the list and keep your e-EPIC safe.

### Where will I get help?

The official portal voters.eci.gov.in, the ECINet app, your area's BLO/ERO office, and the voter helpline 1950 (when dialling from a mobile, first add your city's STD code). Confirm any information only through these official channels.

## Final advice

Getting your name added to the voter list is a one-time task, but near an election there is a crowd and a shortage of time. As soon as you turn 18, or as soon as your home shifts, fill in Form 6 or Form 8, keep the reference number safe, and after approval keep the e-EPIC on your phone. For small tasks such as preparing documents and photo size, Bharat AI Sathi's free tools (/photo-signature-size and /document-pdf-maker) can save your time — but always apply only on the official portal.`,
  ),
  G(
    "How to Make a Birth Certificate: The 21-Day Rule, Late Registration and Corrections",
    "How to register a birth within 21 days, what late registration involves, the documents needed and how to correct mistakes in the certificate.",
    "Government Services",
    "2026-12-28",
    9,
    `The first government paper made after a child's birth is the birth certificate. School admission, Aadhaar, adding a name to the ration card, a passport — everywhere, this is the paper that serves as proof of date of birth and place of birth. Even so, many families keep postponing getting it made, and when it is needed at school or form time, they discover that there has been a delay and the process has become long.

In this guide we will explain where and how a birth certificate is made, what the 21-day rule is, how late registration happens if there is a delay, how to add the name later, and how to get a mistake corrected. Let us be clear about one thing first — registration of a birth is done with the Registrar of the place where the child was born, and the fee and documents may differ slightly according to state rules. This guide will give you the right direction and preparation, but always confirm the final rules from your state's official portal or the local Registrar's office. Bharat AI Sathi is not connected with any government department and does not guarantee that a certificate will be issued.

## Why a birth certificate is necessary

- For children born on or after 1 October 2023, the birth certificate is considered the only government proof of date of birth and place of birth — for tasks such as school admission, Aadhaar, passport, driving licence, the voter list and government jobs.
- A birth certificate is also usually asked for to add a newborn's name to the ration card. On this subject, you can read our guide "Ration Card: How to Add or Remove a Name and Correct Your Details" (/blog/ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka).
- Without registration, affidavits and rounds of offices increase in every later task, so getting it made on time is the easiest path.

## The 21-day rule: registration on time is completely free

Under the Registration of Births and Deaths Act, information about every birth must be given within 21 days to the Registrar of the area where the birth took place. Registration within 21 days is free, and after registration is complete, the first certificate is also free — within seven days according to the rules, on paper or in electronic form.

### If the birth is in a hospital

If the child is born in a hospital or nursing home, the hospital usually sends the birth information to the Registrar itself. You only have to do this much:

- Get the spelling of the parents' names, the address and the mobile number written correctly at the hospital, because that is what will be printed on the certificate.
- At discharge time, ask whether the birth registration has been sent, and if any registration number or SMS has come, keep it safe.
- When you receive the certificate, check the name, date of birth, place of birth and parents' names carefully. If a mistake is visible, ask for correction immediately — correction is easy at the beginning.

### If the birth is at home

When a birth takes place at home, the head of the family or the parents have to give the information themselves. In many states, this work is done online on the central Civil Registration System (CRS) portal dc.crsorgi.gov.in by doing a "General Public Signup"; some states and big cities run their own separate portals. If the online facility is not available, go to the municipality, gram panchayat or your area's Registrar office and fill in the form. You can also confirm the correct process from the nearest Common Service Centre (CSC) or Seva Kendra.

## Which documents will be needed

Documents may change according to the state, but usually keep these ready:

- A copy of the hospital discharge card or birth information, if the birth took place in a hospital.
- Copies of both parents' Aadhaar cards.
- Proof of address — a paper such as Aadhaar, voter card, ration card or electricity bill, whichever the state asks for.
- Marriage certificate, if asked for.
- In the case of a birth at home, a declaration or witness information may be asked for according to state rules.

Keeping clean scanned copies or PDFs of documents ready in advance avoids interruptions while filling in the online form. To make a clean PDF from your mobile, you can use Bharat AI Sathi's free Document PDF Maker (/document-pdf-maker). For full preparation on which papers are needed in which scheme, our document checklist guide (/blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan) will also help.

## If 21 days pass: late registration

Even if there is a delay, registration can still be done; the process just gradually becomes longer. The rules are usually as follows:

- Between 22 and 30 days: registration is done by paying the prescribed late fee.
- Between 30 days and 1 year: written permission of the District Registrar or the prescribed officer, a late fee and self-attested documents are required.
- Delay of more than 1 year: registration happens only after a magistrate's order, and the level of the officer rises according to the delay. After the change that came into effect from 1 October 2026, a Judicial Magistrate's order is required for a birth older than two years.

The amount of the late fee is decided by every state under its own rules, so no single amount applies everywhere — confirm the correct fee from your state's portal or the Registrar's office. The greater the delay, the more papers and verification there will be, so as soon as you remember, start the process. If a birth certificate has to be made for older children or adults, first confirm from the Registrar's office whether the birth is already recorded; many times an old record is found and only a copy has to be taken out.

## Adding the child's name later

Many times, at registration time the child's name is not decided and the certificate is made without a name. In such a situation, the name can be added later — according to the model rules, adding the name within 12 months of registration is free; after that, a fee may apply according to state rules. To add the name, the same Registrar office or portal is used where the registration was done. Keep the spelling of the name the same in Aadhaar and school records, otherwise there will be difficulty with inconsistency in every form later.

## How to correct a mistake

If there is a mistake in the spelling of the name, the date of birth or the parents' names, the correction is done with the same Registrar where the registration is recorded. Usually these papers are needed:

- A copy of the wrong certificate.
- Proof of the correct information — hospital record, Aadhaar, school record, or whichever document the state asks for.
- The application form for correction and the prescribed fee.

Keep one thing in mind: changing a basic fact such as the date of birth is not easy, and it requires strong proof and verification by an officer. That is why checking every detail as soon as you receive the certificate is the biggest saving. If the Registrar's decision is not in your favour, there is also a provision under the rules for an appeal to the District Registrar; confirm its time limit and process from the office.

## How to download the certificate and get a copy

After registration, the certificate can be downloaded from the CRS portal dc.crsorgi.gov.in or your state's portal through the registration number and OTP, where this facility is available. If an additional copy is needed, a small fee may apply according to state rules. Keep the downloaded PDF in a safe folder on your phone and also keep one printout at home, so you do not have to search for it at school or form time.

## Common mistakes to avoid

- Letting the 21-day period pass: the most common and most expensive mistake. Set a reminder in your calendar immediately after the birth.
- Getting the spelling of the parents' names written differently from Aadhaar: later there is inconsistency everywhere.
- Applying at the wrong place: registration is done with the Registrar of the place of birth, not at the office of your current address. If the birth took place in another city, the certificate will be received from the record there.
- Paying a fee on a fake website: a birth certificate is made only through the government Registrar and the official portal (dc.crsorgi.gov.in or the state's gov.in portal). Do not give your Aadhaar number, OTP or money to any unknown website or person.
- Not checking the certificate when you receive it: a small spelling mistake later becomes a big problem.

## Common questions (FAQ)

### Can a birth certificate be made online?

In many states, information about a birth at home and downloading the certificate are done online through the CRS portal or the state portal. In a hospital birth, the hospital usually sends the information. For late registration and corrections, you usually have to go to the Registrar's office.

### How much is the fee?

Registration within 21 days and the first certificate are free. After that, the late fee and the fee for an additional copy are decided by state rules, so confirm the correct amount from the official portal or office.

### The child was born in another city; now we live somewhere else. Where will the certificate be received from?

The record is with the Registrar of the place of birth. If online download is available, it can be received from anywhere; otherwise, the copy or correction will be done only from the office or portal of the place of birth.

### The name is not decided. Will registration stop?

No. Registration can be done without a name, and the name can be added later within the prescribed time. Getting registration done on time is more necessary than deciding the name.

## Conclusion

A birth certificate is a child's first and most useful government paper. Registration within 21 days is free and easy; if there is a delay, the fee, permission and rounds up to a magistrate increase. In a hospital birth, confirm the registration at discharge time; if the birth is at home, give the information on time through the CRS portal or the local Registrar, check every detail as soon as you receive the certificate, and keep the PDF safe. If you want to check your eligibility and document preparation for government schemes, you can also see Bharat AI Sathi's free Mera Haq Checker (/mera-haq-checker). Always confirm the final rules, fee and documents from your state's official portal or the Registrar's office.`,
  ),
  G(
    "Ration Card: How to Add or Remove a Name and Correct Your Details",
    "The documents and full process for adding a family member's name to a ration card, removing a name and correcting mistakes through official channels.",
    "Government Services",
    "2026-12-27",
    10,
    `A child is born at home, a new daughter-in-law arrives after marriage, a member dies, or the spelling of a name is printed wrongly on the ration card — in all these situations, the ration card has to be updated. If a name is not added in time, the new member does not get a share of the ration, and if an old name is not removed, difficulty can arise at the time of eKYC and verification. Many people are troubled because they do not know where to apply and which papers will be needed.

In this guide we will explain all three tasks: adding a name, removing a name and correction. Let us be clear about one thing first — ration card work is done through each state's own Food and Civil Supplies Department and its portal. The name of the form, the online facility and the documents may differ slightly according to the state. So this guide will give you the right direction and preparation, but always confirm the final rules from your state's official portal or the nearest supply office. Bharat AI Sathi is not connected with any government department and does not guarantee that a name will be added or approved.

## First understand: adding, removing and correcting a name are separate tasks

- Adding a name (addition): when a new member comes into the family — a newborn child, a wife or daughter-in-law after marriage, or a member who was left out earlier.
- Removing a name (deletion): when a member dies, when a daughter goes to another family's card after marriage, or when a member separates from the family permanently.
- Correction: when the name, date of birth, gender or address is recorded wrongly and has to be set right.

The forms and documents for all three are different, so first decide which task you need done. Filling in the wrong form stalls the application right there.

## Where to apply: your state's official portal

The ration card runs through the states under the central government's National Food Security Act (NFSA). That is why correction or adding a name is also done on the state's portal, not on any single central website.

### How to find the right portal

- Go to the official NFSA website, nfsa.gov.in. Links to states' ration card portals are given there; choose your state and proceed through that link.
- For Punjab, ration-card-related work is done through the Food, Civil Supplies and Consumer Affairs Department, Punjab. For online services, see the ERCMS portal (ercms.punjab.gov.in) and eServices Punjab, and for information, the department's website is foodsuppb.gov.in. In Punjab, many online services are done through the login of the family's head woman member, so read the conditions given on the portal carefully.
- If the online facility is not available in your state or that service is not visible on the portal, go to the nearest Common Service Centre (CSC), Seva Kendra, block supply office or your Fair Price Shop (ration shop) and confirm the right form and process.

Do not fill in your Aadhaar number, OTP or bank details on any unknown website or a link given in a video. Always open a government portal address only after matching it with the official website, and never give your OTP to anyone.

## Which documents will be needed

Documents may change according to the state, but usually the papers below are asked for. Keep a clean photocopy or scan ready along with the original document.

### To add a newborn child's name

- The child's birth certificate.
- The child's Aadhaar, if it has been made. For small children, Bal Aadhaar is made; many states ask for Aadhaar seeding to add a name.
- The family head's Aadhaar and a copy of the existing ration card.

### To add a wife's or daughter-in-law's name after marriage

- Marriage certificate. At some places, proof from the gram pradhan or the officer concerned is also asked for.
- The wife's or daughter-in-law's Aadhaar card.
- Proof that the name has been removed from the parents' ration card, called a deletion certificate or surrender certificate. This is the most necessary paper, because the same person's name cannot remain in two ration cards. First get the name removed from the parents' card, then add it to the in-laws' card.

### To remove a name

- In the case of death, the death certificate and that member's Aadhaar.
- If the name has to be removed because of marriage, the marriage certificate and information about the new family may be asked for.
- On separating from the family or settling elsewhere, a related declaration or proof may be required according to state rules.

### For correction of name or date of birth

- That member's Aadhaar card in which the name and date of birth are correct.
- Supporting documents such as a birth certificate, voter ID or school record.
- If the name is wrong in Aadhaar itself, first get Aadhaar corrected. The ration card portal matches your information with Aadhaar, so if Aadhaar is wrong, the correction can get stuck again.

Scanned copies of documents should be clean and complete. To convert documents into a PDF of the right size from your mobile, you can use Bharat AI Sathi's free Document PDF Maker (/document-pdf-maker), but always keep the file size and format according to the portal's instructions.

## The general method of online application

Every state's portal design is different, but the steps are usually these:

1. Go to your state's official ration card portal and log in as a citizen. Login is usually through the ration card number, an OTP on the registered mobile number, or Aadhaar OTP.
2. From the services, choose the right option — adding a name, removing a name, or correction/amendment. The name may differ according to the state.
3. Enter your ration card number and check the list of existing members, so that the application is not made on the wrong card.
4. Fill in the new member's information exactly as it is on their Aadhaar — even a one-letter difference in the spelling of the name, date of birth or gender can become an obstacle in verification.
5. Upload the documents asked for. Keep the file format and size within the portal's instructions and check every page in the preview after uploading.
6. Submit the form and keep the acknowledgement or application number safe. With this number you will be able to see the status.

After submitting, the officer concerned verifies the documents. In some cases, field verification may also happen. The time differs according to the state and the task, so do not trust fixed days told by anyone; see the status on the portal itself.

## Offline method: CSC, Seva Kendra or supply office

If the online application cannot be done, the mobile number is not linked to Aadhaar, or the service appears closed on the portal, take the offline path:

- Go to your area's CSC, Seva Kendra, block supply office or Fair Price Shop and state your task in clear words — a name has to be added, removed, or corrected.
- Take the right form from there. The name and number of the form differ according to the state, so fill in only the form received from the office.
- Attach copies of the documents with the form; take the original documents along for verification.
- On submitting, definitely take a receipt or acknowledgement and keep its photo safe on your phone.

If a person promises to add a name in exchange for a lot of money or guaranteed approval, be careful. Whatever the government fee is, pay it only against an official receipt.

## Why eKYC and Aadhaar seeding are necessary

These days, emphasis is being given to Aadhaar seeding and eKYC of ration card members, so that duplicate and wrong names can be removed and the right family gets the ration. This means family members' Aadhaar should be linked with the ration card, and eKYC may have to be completed from time to time.

- While adding a new name, keep that member's Aadhaar correct and active.
- If a member's eKYC is pending, first confirm the method to complete it from your Fair Price Shop or the state portal.
- If the mobile number in Aadhaar is old, the OTP will not come; first you may have to get the mobile number updated in Aadhaar.

Before adding a name, check your other documents too. For this, you can read our document checklist guide: /blog/sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan

## Why an application is rejected or stays pending

### The name is in two cards

Trying to add a wife's or daughter-in-law's name to the in-laws' card without it being removed from the parents' card is the most common reason. First take the deletion certificate, then apply to add the name.

### The spelling of the name differs from Aadhaar

Write the name in the form exactly as it is on Aadhaar. If the mistake is on Aadhaar itself, first get Aadhaar corrected.

### Documents are blurry or incomplete

If the edges are cut in the scan, the photo is blurry or the page is half visible, the verifying officer can reject it. Upload a clean, complete and straight scan.

### The wrong form or wrong service was chosen

Filling in the correction form to add a name will not work. While choosing the service, read your task once again.

### eKYC or Aadhaar seeding is pending

If a family member's eKYC is incomplete, the new application can also get stuck. Complete that first.

## How to see the status and what to do next

- See the status on the portal with the acknowledgement or application number. In some states, an SMS also comes to the registered mobile.
- If documents are asked for again in the status, upload the same documents again in a clean copy; before filling in a whole new application, read the portal's instructions.
- After the name is added, check the new member list on the portal and, at the next ration distribution, also confirm at the Fair Price Shop that the new name is visible.
- If there is no progress for a long time, take the acknowledgement and ask at the block supply office or the district food and supply office. Information about the state's grievance portal or helpline is available on the official website.

For an initial idea of which government schemes you should look at for your family, you can use Bharat AI Sathi's free Mera Haq Checker (/mera-haq-checker). It only gives a direction; the final decision on eligibility is made by the official portal and the department concerned.

## Common questions

### At what age can a child's name be added?

After the birth certificate is made, an application can usually be made to add the name. Some states keep a condition of the child's Aadhaar, so first see the list of documents on your state's portal.

### Does adding a name cost money?

The fee may differ according to the state and service; at many places this work is done without a fee or for a nominal fee. Whatever fee you pay, definitely take an official receipt, and do not give cash money to anyone without a receipt.

### Why is it necessary to remove a wife's name from her parents' card?

A person can remain a member of only one ration card. If the name is in two places, it is treated as a duplicate entry and difficulty can arise at both places. That is why, first get the name removed from the old card, take the deletion certificate, then add it to the new card.

### The spelling of the name is wrong by only one letter. Is correction necessary?

Yes, even a small mistake can become an obstacle in eKYC and in matching with other schemes. Getting it corrected according to Aadhaar is the safe thing to do.

### The online application is not working. What should I do?

First check that you are on the correct state's official portal, the mobile number is linked to Aadhaar, and the documents' size and format are right. If it still does not work, apply offline through a CSC, Seva Kendra or block supply office.

## Conclusion

Adding, removing or correcting a name in the ration card is not a difficult task; only the right order is necessary: first decide what the task is, then prepare its documents, keep the Aadhaar information correct, and apply only through your state's official portal or the nearest supply office. In a wife's case, the deletion certificate, and in a child's case, the birth certificate, are the most necessary papers. Keep the acknowledgement safe and keep seeing the status on the portal. With the right preparation, your work can be done without running around, and every member of the family will keep getting their due.`,
  ),
  G(
    "Document Checklist for Government Schemes: Aadhaar, Bank, Income Proof and Common Mistakes",
    "A complete checklist of documents usually needed for government schemes, how to keep them updated, and the mistakes that get applications rejected.",
    "Government Services",
    "2026-12-26",
    11,
    `Many people are eligible for a government scheme, yet their form gets stuck. The reason is usually not the scheme's conditions, but small mistakes in the documents: the spelling of the name is one way in Aadhaar and another way in the bank passbook; the income certificate is old; the photo is blurry; or the bank account is closed or inactive. In the hurry of filling in the form, these things go unnoticed, and later seeing "documents incomplete" or "verification pending" causes trouble.

In this guide we will give a practical checklist that is useful for most central and state government schemes, scholarships, pensions, ration-related work and other government forms. Note: every scheme's documents, eligibility and conditions are different and can also change with time. So this checklist is only a method of preparation. Always check the final list, final date and rules on that scheme's official portal or official notification itself. Bharat AI Sathi is not connected with any government department and does not guarantee selection or payment in any scheme.

## First step: make your list from the scheme's official information

Before collecting documents, make sure you are applying for the right scheme at the right place. A social media post, a video or a message sent by someone usually contains old or incomplete information.

### How to recognise an official source

- Write the scheme's name and go to its official portal. Government websites usually have a gov.in or nic.in domain, but some schemes' official portals are also on a different domain, so the link given from the department concerned's website is the most trustworthy.
- Read the "Guidelines", "Eligibility" or "Documents Required" section on the portal.
- If the form has to be filled in offline, confirm the right form and document list from the government office concerned in your area, the panchayat, the municipality or a Common Service Centre (CSC).
- If a person promises "guaranteed approval" in exchange for filling in the form, or asks for your OTP, stop there. Never give your OTP to anyone.

### Write your personal checklist on paper

Looking at the official list, make a clean list: which document is needed, whether the original is needed or a photocopy, whether it should be self-attested or not, and if it has to be uploaded, in which format. Keep marking against this list. This small task ends the last-minute running around.

If you want to understand which schemes you should look at according to your age, family situation and work, for an initial idea you can see Bharat AI Sathi's free Mera Haq Checker (/mera-haq-checker). It only gives a direction; the final decision on eligibility is made by the official portal and the department concerned.

## Aadhaar: check this first

In most schemes, Aadhaar is the main identity document. Before filling in the form, read your Aadhaar card carefully.

### Name, date of birth and address

- Note the spelling of the name exactly as it is printed on Aadhaar. Write the same spelling in the form, even if in daily life you write your name in a different way.
- Check the date of birth in day, month and year order. If only the year of birth is written, difficulty can arise in some forms; in that case, see the official instructions.
- If the address has become old, such as the city changing because of marriage or a job, first understand whether the scheme needs the current address or the Aadhaar address. If the two are different, an additional document such as proof of residence may be needed.

### Is the mobile number linked or not

In many online forms, an OTP comes to the mobile number linked to Aadhaar. If that number is closed or is with someone else, the form can get stuck in the middle. In such a situation, first understand the official process to get the mobile number updated in Aadhaar. This work is usually done through an Aadhaar Seva Kendra; do not try to get an "online update" done by giving your Aadhaar number and OTP to an unknown website or person. Check the correct process and current rules on UIDAI's official portal, uidai.gov.in.

### Keep a copy of Aadhaar safe

Do not give a photocopy of Aadhaar everywhere without thinking. Where giving a copy is necessary, writing the name of the task and the date on the copy is considered a good habit, so that misuse of the copy becomes difficult. Do not write your Aadhaar number in any AI chat, social media message or unknown form.

## Bank account: the most common reason payment gets stuck

In many schemes, the benefit is sent directly to the bank account, which in common language is called DBT. That is why a mistake in bank details costs the most: the form may be approved, yet the money does not arrive.

### Confirm these things with the bank

- Whether the account is active or has become dormant because of not being used for a long time. If in doubt, check the status from the bank branch or the official bank app.
- Whether the spelling of the name in the account matches the name in Aadhaar. A small difference, such as a middle name being present in one place and not in the other, can cause difficulty in verification.
- Whether the IFSC code is correct. On the bank branch changing or banks merging, the IFSC can change, so do not fill in the code printed on an old passbook in the form without checking. Use only the current code given on the passbook or cheque, or the bank's official information.
- Read the digits of the account number one by one. One digit here or there can make the payment fail.

### The relationship between Aadhaar and the bank

In some schemes, payment is sent to the bank account linked to Aadhaar, while in some, the account given in the form is used. The two are different. So read the official instructions and understand which method applies in your scheme. If things such as Aadhaar seeding or the NPCI mapper appear in the instructions and you do not understand them, ask your bank branch directly. Never give your PIN, OTP or internet banking password to any agent for this work; the bank never asks for these.

## Income certificate

In schemes where eligibility is decided on the basis of the family's income, an income certificate is asked for. Pay special attention to three things in it.

### Whose income, and of which period

In some schemes only the applicant's income is seen; in some, the whole family's. While getting the certificate made, make it clear what task the certificate is needed for, so that the correct information is recorded in it. Getting a certificate made by giving wrong information can later become a reason for the application to be cancelled, so always state income truthfully.

### How old a certificate will be accepted

Every scheme and every state has different rules about how old an income certificate will be valid. So before taking an old certificate out of the cupboard and attaching it directly, check its validity in the official instructions. If a new one has to be made, it can take time, so start this work first, not near the form's final date.

### Name and family members

Match and see the spelling of the name and the information about family members in the certificate against your other documents. If a member has been added or removed in the ration card or family register, it is better to first get that change corrected at the place concerned.

## Residence, caste and other certificates

### Residence certificate (domicile/residence certificate)

In state schemes, it is usually necessary to be a resident of that state. The rules and documents for getting a residence certificate made differ according to the state. Take the correct information from your state's official service portal or the office concerned.

### Caste certificate

If the scheme has a concession or reservation according to category, the caste certificate should be in the correct format. The format can differ in central and state-level schemes. Even if you have an old certificate, check whether it is valid for that scheme or not. Here too, the spelling of the name should match Aadhaar and education documents.

### Education and age documents

In scholarships and some other schemes, a marksheet, school/college proof or a birth certificate is asked for. In a child's application, the parents' documents may also be needed. Match and see the spelling of the name and the date of birth on the marksheet against the form; if there is a difference, first understand the process to get it corrected, because correction later can be difficult.

### Photo and signature

Keep a recent, clear photo in which the face is clearly visible. An old, blurry photo, or a picture cut from a group photo, is usually rejected. To change the photo and signature size for an online form, you can use Bharat AI Sathi's free Photo/Signature Size tool (/photo-signature-size), but always keep the size given in the official instructions, not by guesswork.

## Inconsistent spelling of the name: a small mistake, a big obstacle

While preparing documents, the most useful check is this: keep all the documents in front of you and match the spelling of the name letter by letter. The name should be the same in Aadhaar, the bank passbook, the marksheet, the ration card and the certificates. Differences such as "Mohd" and "Mohammad", or a middle name being present or not, can raise questions in verification.

If you find a difference, do not panic, but do not hide it either. First decide which document is the most important and in which document correction is easy. The correction process is different for every document and can take time, so doing this check weeks before filling in the form is sensible. Never try to match documents by editing a document yourself or making a fake copy; along with the application being cancelled, this can also bring legal trouble.

## Preparing copies, scans and files

### Photocopies and self-attestation

- Get a clean photocopy of every document in which all the text, photo and seal are readable. Do not attach a half-cut copy.
- Where self-attested is written, sign on the copy yourself. Where attestation by a gazetted officer or the officer concerned is asked for, only your own signature will not be enough; read the instructions carefully.
- Original documents may be asked for at verification time, so keep them safe and take them along while submitting the form, unless the instructions say something else.

### Scanning for online upload

While scanning from your mobile, keep the document on a flat surface, take a straight photo in good light, and after cropping the edges, zoom in and read whether every word is clear or not. To join many documents into one PDF, Bharat AI Sathi's free Document PDF Maker (/document-pdf-maker) can help. Keep the file size and format only according to the official portal's instructions. After uploading, open and see every page in the preview; uploading the wrong file or an upside-down page is a common mistake.

## Planning time: do not wait for the final date

Documents, especially new certificates, take time to be made. So as soon as you get information about a scheme, first make the document list and immediately apply for whichever document has to be made new. The final date for filling in the form and the date for submitting documents can be different, so note both from the official portal.

Forgetting dates is easy, especially when forms for many members of the house are going on together. For your own memory, you can use Bharat AI Sathi's free Deadline Reminder (/deadline-reminder) to set a reminder for your noted date. Remember, the reminder is only for your help; always confirm the real final date on the official portal itself, because dates can also be extended or changed.

## Common mistakes that stall an application

1. Trusting an old document list seen on social media and not reading the official list.
2. The spelling of the name being different in Aadhaar and the bank, and not checking it first.
3. Filling in the number of a closed or dormant bank account in the form.
4. Attaching an old income or caste certificate without checking its validity.
5. Uploading a blurry photo, an upside-down scanned copy or the wrong file.
6. Filling in the mobile number wrongly, so that OTP and status messages do not come at all.
7. Not keeping the acknowledgement or application number safe after filling in the form.
8. Giving an OTP, PIN or original documents to an unknown person.

## What to keep after submitting the form

Whether the form was filled in online or offline, keep the acknowledgement slip, the application or registration number, and one copy of the submitted documents with you. This number will be useful for checking the status. If an objection comes, read it carefully and give again only the document that is asked for, that too within the given time and through the official method. For status and correction information, always see only the official portal or the office concerned.

## Conclusion

Filling in a government scheme form is not difficult; the difficulty comes when documents are collected at the last moment. Make your checklist from the official list, match the name in Aadhaar and the bank, check the validity of certificates, keep clean copies and scans ready, and keep the acknowledgement safe. And the most necessary thing: documents, eligibility, final date and rules are different for every scheme and can change, so before applying, definitely confirm the current information from the official portal or the government office concerned. The right preparation is the first step to reaching your due.`,
  ),
  G(
    "How to Prepare Photos, Signatures and Document PDFs in the Right Size on Your Phone",
    "How to resize a photo and signature within the size limits of online government forms and make document PDFs, using only your phone.",
    "Online Forms",
    "2026-12-26",
    10,
    `While filling in an online form for a government job, scholarship, admission or any scheme, most people get stuck at the same place: the photo does not upload. Sometimes the file size is too large, sometimes the photo dimensions are wrong, sometimes the signature file becomes so small that the portal does not accept it at all. Then people run to a cyber cafe, or repeat the same mistake again and again, and on the last day, in the crowd on the server, the form remains incomplete.

The good news is that you can do all this work from your own mobile, if the method is right. In this guide we will understand how to prepare a photo and signature, how to scan documents and make a clean PDF, and what to check before uploading. Let us be clear about one thing first: every form's photo, signature and document size, format and dimensions are different. No fixed size is given in this guide, because the right size is the one written in your form's official notification or on the portal. Always read that and work accordingly.

## First read the official instructions; do not guess

Before making the photo, note these three things in the form's notification or the portal's upload section.

### Three things to note

- File size: between how many KB the photo and signature files should be. Usually both a minimum and a maximum limit are given; if the file is smaller than that, the upload can still fail.
- Dimensions: how much the photo's width and height should be in pixels or centimetres.
- Format: whether the file is needed in JPG/JPEG or PNG, and whether documents are needed in PDF or as an image.

Write this information on paper. Many people fill in a new form remembering the size from an old form and make the mistake right there, because every recruitment and every portal has different rules. If you do not understand the instructions, see the information in the portal's FAQ or helpdesk; do not blindly trust a size told in a video.

## How to take or choose a good photo

Before fixing the size, the photo itself must be right. Making a wrong photo smaller does not make it right.

### Pay attention while taking the photo

- Use a recent colour photo in which your current face is clearly recognisable.
- Keep the background clean and light-coloured, as stated in the instructions. In some forms, a white background is explicitly asked for.
- Keep your face straight towards the camera, keep your eyes open, and do not let a shadow fall on your face.
- While taking a selfie, keep the phone a little away from your face and at eye level, so the face does not look distorted. Getting the photo taken by someone else is even better.
- Do not use a photo with a filter, beauty mode or heavy editing. In the examination hall or at verification, your face should match the photo.
- In some forms, the name and date must be written on the photo; in some, not. Decide this only after reading the instructions; adding a name and date without being asked can also be a mistake.
- There should be no cap, dark glasses or anything covering the face in the photo, unless a special exemption is given in the instructions.

### Using an old studio photo

If you have a good photo taken at a studio, you can also use it by scanning it with your mobile. Keep the photo on a flat surface, take a straight photo from above so there is no tilt, and cut the edges. The light should be such that there is no glare on the photo. After scanning, zoom in and see whether the face has become blurry.

## Make the signature in the right way

A signature mistake is also a big reason for rejection, and its effect lasts later because the same signature has to be done in the examination hall and at the time of joining.

### While signing

- On plain white paper, with a black or blue pen, as stated in the instructions, do your real signature.
- Writing your full name in capital letters is usually not considered a signature.
- Make the signature large enough to be clearly visible after scanning, but not stuck to the edges of the paper.
- Sign two or three times on the same paper, choose the cleanest one, then cut only that part.
- Do not leave too much empty space around the signature, otherwise after uploading the signature will look very small.

Do not upload a signature by sending it to someone or getting it done by someone else. At matching time later, this becomes the biggest difficulty.

## Fix the photo and signature size from your mobile

Now comes the real work: bringing the file to the size and dimensions in the instructions. For this, you can use Bharat AI Sathi's free Photo/Signature Size tool (/photo-signature-size), which runs in the mobile browser itself. The general method is this.

### Step-by-step process

1. Open the tool and choose your photo or signature image.
2. Fill in the size and dimensions given in the official instructions there. Do not enter any old size from your own mind.
3. While cropping, keep the face in the middle and leave a little space above the head, so the face does not look cut.
4. Download the prepared file and check its size in your phone gallery or Files. By long-pressing the file or going into its details, the size in KB can be seen.
5. Zoom in and look at the photo: the face is clear, the eyes are visible, and the image has not become too blurry.

### Pay attention to quality while reducing size

Reducing the file size too much makes the photo blurry, and keeping it too large means the portal does not upload it. So always keep a size in the middle of the limit in the instructions, not the smallest possible size. If the photo has been spoiled by resizing again and again, start again from the original photo; making an already spoiled copy smaller will worsen the quality further. Always keep the original photo safe separately; do not overwrite it.

### Keep the file name clean

Keep the downloaded file's name simple, such as photo.jpg and signature.jpg. Special characters in the name or a very long name can cause difficulty on some portals. Keep the photo and signature files separately identifiable so there is no mix-up at upload time; a signature being uploaded in place of the photo is a common and expensive mistake.

## Scan documents and make a PDF

Marksheets, certificates, Aadhaar or other documents are usually asked for in PDF. Making a clean PDF from a mobile is not difficult; it just needs a few habits.

### While scanning

- Keep the document on a flat, clean surface and straighten the edges.
- Take the photo in daylight or good white light. Avoid shadow and glare, especially on laminated documents.
- Keep the phone exactly above the document, parallel to it, so the text does not come out tilted.
- The whole document should be in the frame: all four edges, including the seal and signature. A half-cut document can be rejected.
- Take a separate clean image of every page, then join them in the correct order.

### Making the PDF and checking its size

To join many pages into one PDF, you can use Bharat AI Sathi's free Document PDF Maker (/document-pdf-maker). After making the PDF, open it and see every page: the page is not upside down, the order is correct, the text is readable. Then check the file size and match it with the limit in the official instructions. If the PDF is too large, reduce the scan quality a little and make it again, but not so much that reading the seal and small text becomes difficult. If the portal asks for a separate PDF for every document, do not join everything into one file; do exactly as the instructions say.

### Which document, which file

Before uploading, make a small list: which file will go in which section. Keep the file names accordingly too, such as marksheet.pdf or aay-praman.pdf, so the wrong document is not uploaded in the wrong place. This small caution saves you from big trouble at verification time.

## Checking at upload time

Even after the files are ready, a mistake can happen at upload time. Before the final submission, definitely do this check.

- Open and see the photo and signature in the preview: they are in the right place, not upside down, and the face is clearly visible.
- Open the preview of every document and see the first and last page.
- Match the name, date of birth and category filled in the form with the documents.
- Fill in the mobile number and email correctly, because further information will come there.
- Upload when the internet connection is stable. Do not close or refresh the page in between.
- After submitting, keep a screenshot and PDF of the confirmation page or application number safe.

If the upload is failing again and again, first match the file size, format and dimensions with the instructions once more. If it still does not work, see the information given in the portal's helpdesk or FAQ. Waiting for the last day increases the crowd on the server, so filling in the form in good time is the safest method. To remember your noted final date, you can set Bharat AI Sathi's free Deadline Reminder (/deadline-reminder), but always confirm the real final date on the official portal itself.

## Some necessary safety points

Your photo, signature and documents are your identity. Do not send them to every website or every person.

- Upload documents only on the official portal. Fake websites made in the name of a form can steal both documents and money. Match the website address with the notification.
- Do not give your Aadhaar number, OTP, bank PIN or password to anyone, even if they ask in the name of helping you fill in the form.
- If you filled in the form at a cyber cafe or on someone else's phone, after the work remove your files from there and log out of the account.
- Keep the original files of your documents in a safe folder on your phone, so you do not have to work hard again for the next form.

## Common mistakes and their solutions

### The file size is more than the limit

Resize the photo to the dimensions in the instructions, download it again, check the size and upload it. Merely changing the file name does not change the size.

### The file size is less than the limit

Some portals also ask for a minimum size. In that case, make the file again from the original photo, at better quality, so the size comes within the limit and the face also stays clear.

### The photo looks blurry

Either the original photo itself is blurry, or it has been resized again and again. Take a new, clear photo and make it in the right size in one go.

### The signature looks very small

Too much empty space has come in while cropping. Cut the extra space around the signature and make the file again.

### The PDF is not uploading

Match the file format and size with the instructions. Some portals take only PDF, some only an image. A file in the wrong format does not become a PDF by changing its name; make it again in the correct way.

## Conclusion

Making a photo, signature and document PDF for a government form from a mobile is completely possible. The only condition is that you first read the size, dimensions and format given in the official instructions, take a clear photo and a real signature, scan documents straight and complete, and after uploading, check every file in the preview. Bharat AI Sathi's free tools — Photo/Signature Size (/photo-signature-size), Document PDF Maker (/document-pdf-maker) and Deadline Reminder (/deadline-reminder) — can make this work easy, but the size and rules will always be those of the official notification. Fill in the form on time, keep the confirmation safe, and pay attention to the safety of your documents.`,
  ),
];
