// Fixed preparation examples, not eligibility decisions or verified application records.
export const SERVICE_GUIDANCE: Record<string, { preparation: string; example: string; source?: { title: string; url: string } }> = {
  "aadhaar": {
    preparation: "Separate an address change from document update: uploading proof for existing details is not necessarily a request to change those details. Consult UIDAI's acceptable-document list and the service's current upload instructions. Keep the acknowledgement and check its reference type before tracking.",
    example: "A resident who moved to a new home selects the address-change service and checks that the proof shows the requested address. They do not assume a document-update submission changes the address automatically. This is a practice scenario, not a real application.",
  },
  "pan-card": {
    preparation: "Check whether PAN is already allotted. New application, correction and reprint are different routes. The current Instant e-PAN FAQ excludes existing PAN holders, minors and representative assessees and lists Aadhaar-linked mobile and DigiLocker prerequisites. Compare the selected provider's current fees before paying.",
    example: "An adult with an existing PAN but a spelling error uses the correction route instead of seeking another PAN. They compare the proposed spelling with the accepted evidence and save the acknowledgement. The example does not guarantee issue or timing.",
    source: { title: "Income Tax Department: Instant e-PAN FAQ", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/Instant%20e-PAN-faq" },
  },
  "voter-id": {
    preparation: "ECI Form 8 covers shifting, correction, replacement EPIC and marking as a person with disability. Use Form 6 for the appropriate new-registration request. Read the current form's proof requirements and save the tracking reference. Check the electoral roll separately before an election.",
    example: "An enrolled voter moving home selects shifting under Form 8 and provides the required current-address proof. They track the request rather than filing a second new-voter application. This example does not establish anyone's eligibility.",
    source: { title: "Election Commission: Form 8", url: "https://voters.eci.gov.in/formspdf/Form_8_English.pdf" },
  },
  "passport": {
    preparation: "Use Passport Seva's document advisor and fee calculator for your age and fresh/reissue category. Take the requested originals and copies. Pre, post and no-police-verification modes depend on the applicable conditions; do not assume a reissue automatically skips verification.",
    example: "An adult changing address during reissue checks the advisor, compares the new address with supporting evidence and saves the appointment receipt. They do not book non-refundable travel on a promised dispatch date. This is an illustrative preparation scenario.",
    source: { title: "Passport Seva: document advisor", url: "https://portal1.passportindia.gov.in/AppOnlineProject/docAdvisorSecure/attachmentAdvFresh" },
  },
  "driving-licence": {
    preparation: "Select your state and vehicle class in the transport service. Distinguish learner, new driving licence, renewal and duplicate requests. Check the current medical declaration, test and original-document requirements. Use the expiry actually printed in your record rather than a general age-based estimate.",
    example: "A licence holder seeking renewal checks the existing expiry and class, selects renewal and reads the state checklist before paying. They do not assume a fresh driving-test booking is required for every renewal. The state authority determines the process.",
  },
  "birth-certificate": {
    preparation: "Identify the registrar for the place of birth. Confirm whether registration already exists before requesting delayed registration. The required approval and fees depend on the delay and applicable rules. A hospital record and a civil birth certificate are not interchangeable.",
    example: "A parent with a hospital discharge record first checks whether the birth was already registered. If a record exists, they ask for a certificate copy or correction rather than registering the same birth again. This is not a confirmed local procedure.",
  },
  "income-certificate": {
    preparation: "Ask the requesting scholarship, college or department which income period, family definition, format and certificate date it accepts. Then use the relevant state revenue service. A salary slip alone may not establish all income included under that service's rules.",
    example: "A scholarship applicant records the requested financial year and checks both salary and other income evidence against the state checklist. They verify the certificate's accepted date with the scholarship body rather than assuming three-year validity everywhere.",
  },
  "caste-certificate": {
    preparation: "Distinguish SC/ST, state OBC and central OBC-NCL purposes. Check the applicable community list, issuing authority and prescribed format. A family certificate or an income figure alone does not prove every requirement, and acceptance can differ between recruitment and admission processes.",
    example: "An applicant for a central recruitment checks whether the notice requires a particular OBC-NCL format and issue date before using an existing state certificate. They seek the issuing authority's clarification if the formats differ, rather than editing the certificate.",
  },
  "domicile-certificate": {
    preparation: "Confirm the state's applicant-category and residence rules and the purpose for which the certificate is needed. Current address evidence is not automatically sufficient proof of domicile. Ask which historical records and declarations the department accepts and retain the submission reference.",
    example: "A student applying for a state admission quota checks the admission notice and residence checklist together. They do not assume a recently issued electricity bill proves the required residence history. This is a preparation example, not a legal domicile determination.",
  },
  "e-shram": {
    preparation: "e-Shram is a record for unorganised workers, not automatic monthly income or automatic insurance enrolment. Review the current FAQ and social-security membership conditions. Keep occupation, contact and bank information accurate; linked welfare schemes have separate rules.",
    example: "A worker registers their actual occupation and saves the UAN, then checks a linked scheme's eligibility separately. They do not pay an agent promising a guaranteed stipend solely for holding the card. This is an illustrative scenario.",
    source: { title: "e-Shram: official FAQ", url: "https://www.eshram.gov.in/faqs" },
  },
  "pm-kisan": {
    preparation: "Use Know Your Status and the registration-number help on the official portal. Inspect the actual status of e-KYC, land verification and payment before deciding what to correct. Scheme exclusions still apply; registration and bank seeding do not by themselves prove entitlement.",
    example: "A farmer with completed e-KYC but pending land verification contacts the relevant local office with the status and acknowledgement. Repeating OTP verification or submitting a duplicate request may not fix the land record. No payment date is promised by this example.",
    source: { title: "PM-KISAN: Know Your Status", url: "https://pmkisan.gov.in/beneficiarystatus_new.aspx" },
  },
  "ayushman-bharat": {
    preparation: "NHA distinguishes the general PM-JAY beneficiary route and the 70-plus senior-citizen route. Its senior FAQ requires Aadhaar-based e-KYC. Before planned treatment, confirm hospital empanelment, relevant specialty, package coverage and authorisation with the Ayushman helpdesk.",
    example: "A family checking treatment for an eligible senior verifies the applicable card and hospital package before planned admission. They do not assume every charge at a hospital displaying a PM-JAY sign is covered. Seek medical help promptly in an emergency.",
    source: { title: "NHA: senior-citizen FAQ", url: "https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf" },
  },
  "pm-awas-yojana": {
    preparation: "Distinguish PMAY-G from the current urban programme and its components. The relevant local body must confirm applicant conditions, prior housing benefits and the sanctioned assistance. Historic CLSS figures do not establish a current entitlement.",
    example: "A household in an urban area asks the Urban Local Body which current component applies before using an old rural application checklist. They retain the official acknowledgement and do not treat registration as a sanction or construction payment.",
  },
  "pm-vishwakarma": {
    preparation: "Confirm the notified trade, family conditions, prior benefits and current enrolment instructions. Registration, verification, training, toolkit support and loan sanction are separate stages. Use the authorised process and ask for the written conditions of any credit offer.",
    example: "A tailor describes their actual self-employed trade during enrolment and keeps the verification reference. They do not assume the first submission guarantees training payment or a loan. An invented trade or another person's identity can invalidate a request.",
  },
  "mudra-loan": {
    preparation: "Prepare a business use-of-funds plan, quotations and realistic repayment calculation. Confirm the current category, including any prior-loan conditions for higher limits, with the lender. A maximum scheme limit is not a guaranteed amount, subsidy or universal credit-score threshold.",
    example: "A shop owner seeking equipment finance compares the quotation, proposed instalment, rate and charges in a written lender offer. They do not take a larger loan just because a headline advertises ₹20 lakh. The lender determines sanction and terms.",
  },
  "sukanya-samriddhi": {
    preparation: "NSI lists a ₹250 minimum and ₹1.5 lakh annual maximum and ordinary maturity twenty-one years from opening. Distinguish the fifteen-year deposit period from maturity and special withdrawal conditions. Confirm the currently notified rate and guardian evidence with the authorised institution.",
    example: "A guardian calculates deposit and maturity dates from the opening date in the passbook, not from the child's eighteenth birthday. They check the education-withdrawal rules before planning fees. No future return is guaranteed in this example.",
    source: { title: "National Savings Institute: scheme summary", url: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89" },
  },
  "jan-dhan-yojana": {
    preparation: "Ask the bank about the account's current KYC, operation and card conditions. An account, a card-linked insurance benefit and an overdraft are distinct. Check the applicable eligibility and activation requirements; do not assume an overdraft or insurance payout is automatic.",
    example: "An account holder seeking an overdraft asks the branch for the current qualifying conditions and written repayment terms. They do not count the advertised maximum as money already approved. Keep statements and review unexpected charges with the bank.",
  },
  "nps": {
    preparation: "Distinguish Tier I, Tier II and any separate minor-account route. Check the latest PFRDA rules for your subscriber category, contribution and exit conditions. Market-linked returns are not guaranteed, and tax treatment depends on applicable rules and the tax regime.",
    example: "A saver compares fund choices and charges, then checks the applicable exit rules before committing money needed soon. They do not rely on a universal 60/40 withdrawal rule or a promised annual return. This is not personalised investment advice.",
  },
  "apy": {
    preparation: "Confirm entry eligibility and the selected pension contribution with the servicing bank or authorised service. Contribution depends on entry age and pension choice. Keep the auto-debit account funded and ask about missed contributions, changes and nominee records under the current rules.",
    example: "An eligible applicant compares the required contribution for their age and chosen pension with their monthly budget before signing the mandate. They keep the acknowledgement and verify the first debit rather than assuming submission starts an immediate pension.",
  },
};
