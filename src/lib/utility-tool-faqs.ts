// Unique, tool-specific FAQs for every utility tool (replaces the shared template FAQs).
export type UtilityToolFaq = { q: string; a: string };
export const UTILITY_TOOL_FAQS: Record<string, UtilityToolFaq[]> = {
  "word-counter": [
    {
      q: "How does the word counter treat hyphenated words and numbers?",
      a: "It generally counts text separated by spaces as individual words, so a hyphenated compound such as 'well-known' counts as one, while standalone numbers also count. Always compare this method with the rules of your exam, publisher, or application form.",
    },
    {
      q: "Why can two word counters give slightly different totals for the same essay?",
      a: "Tools differ on headings, footnotes, URLs, hyphenated compounds, symbols, and text inside tables. Pasting only the main body gives a cleaner comparison, and the limit-setter's own counter remains the deciding measure when submission rules are strict.",
    },
    {
      q: "What else can I check besides the total number of words?",
      a: "You can also review characters, sentences, and paragraphs to judge whether writing is dense or broken into readable sections. A high sentence count with few paragraphs often signals that long blocks should be split for clarity.",
    },
  ],
  "character-counter": [
    {
      q: "What is the difference between characters with spaces and without spaces?",
      a: "The with-spaces total includes every space between words, while the without-spaces total counts only letters, numbers, punctuation, and symbols. Social posts and SMS limits usually include spaces, so check which measure your platform specifies before trimming text.",
    },
    {
      q: "Do line breaks and emojis affect my character count?",
      a: "Line breaks may be counted as characters by some platforms and ignored by others, while emojis can occupy more than one underlying code unit. For a strict limit, paste the final formatted message and leave a small safety margin.",
    },
    {
      q: "How can I shorten text that is only slightly over a character limit?",
      a: "Remove filler words, repeated adjectives, and unnecessary punctuation first, then shorten phrases rather than deleting key facts. Recheck both totals after each edit, because removing spaces alone can distort readability and may not satisfy the platform's counting method.",
    },
  ],
  "case-converter": [
    {
      q: "When should I use Title Case instead of Sentence case?",
      a: "Title Case capitalises the main words and suits headings, book names, and presentation titles. Sentence case capitalises mainly the first word and proper nouns, making it better for normal sentences, descriptions, and most professional body text.",
    },
    {
      q: "What is the difference between camelCase and snake_case?",
      a: "camelCase joins words without spaces and capitalises each word after the first, as in 'userName'. snake_case joins lowercase words with underscores, as in 'user_name'. Programming languages and naming conventions determine which style is appropriate for variables.",
    },
    {
      q: "Will converting case fix spelling or punctuation mistakes too?",
      a: "No, case conversion changes letter capitalisation only; it does not correct spelling, grammar, spacing, or missing punctuation. Review names, abbreviations, and acronyms afterwards, because automatic title or sentence formatting can wrongly change terms such as 'GST' or 'iPhone'.",
    },
  ],
  "remove-duplicate-lines": [
    {
      q: "Does removing duplicate lines keep the first copy or the last copy?",
      a: "Keeping the first occurrence preserves the original order of your list while deleting later repeats. That is usually preferable for names, keywords, and inventory items, because the first position often reflects how the list was intentionally arranged.",
    },
    {
      q: "Are lines with different capitalisation treated as duplicates?",
      a: "They may be treated as different unless matching ignores case, since 'Apple' and 'apple' are not identical text. Normalise capitalisation first when case should not matter, but keep it when product codes or passwords are case-sensitive.",
    },
    {
      q: "Why might duplicate lines remain after cleaning a copied list?",
      a: "Hidden trailing spaces, tabs, punctuation, or invisible characters can make apparently identical lines differ. Trimming extra spaces before deduplication helps, although lines with genuinely different spellings or codes should be reviewed manually rather than merged automatically.",
    },
  ],
  "remove-empty-lines": [
    {
      q: "What counts as an empty line in copied text?",
      a: "An empty line contains no visible characters, although it may still hold spaces or tabs copied from a document or spreadsheet. Removing those lines compacts lists and code, but it can also remove deliberate paragraph spacing in prose.",
    },
    {
      q: "Should I remove every blank line from an article before publishing?",
      a: "Usually not, because blank lines separate paragraphs and make long articles easier to scan. Remove excess blank lines instead, leaving one clear break between paragraphs unless the publishing platform adds its own spacing automatically.",
    },
    {
      q: "Why do blank lines appear when copying from a PDF or spreadsheet?",
      a: "PDF extraction often inserts breaks where columns or page elements end, while spreadsheets may copy unused rows as empty lines. Cleaning the result before pasting into a form prevents gaps from shifting addresses, item lists, or imported records.",
    },
  ],
  "remove-extra-spaces": [
    {
      q: "What is the difference between trimming spaces and collapsing spaces?",
      a: "Trimming removes spaces from the beginning and end of text or lines, while collapsing replaces repeated internal spaces and tabs with one space. Both steps together produce clean names, addresses, and sentences without changing the actual words.",
    },
    {
      q: "Can removing extra spaces damage code or formatted tables?",
      a: "Yes, indentation in code and aligned columns in plain-text tables depend on repeated spaces or tabs. Clean ordinary prose freely, but preserve structured formatting where spacing controls readability, syntax, or the position of values in each row.",
    },
    {
      q: "Why do extra spaces cause problems in forms and spreadsheets?",
      a: "A trailing space can make 'Delhi ' fail to match 'Delhi' in searches, filters, and duplicate checks. Cleaning copied names, emails, and codes before import reduces mismatches, although internal spaces in genuine multi-word names must remain.",
    },
  ],
  "reverse-text": [
    {
      q: "What is the difference between reversing characters, words, and lines?",
      a: "Reversing characters flips every letter, turning 'cat' into 'tac'. Reversing words keeps each word readable but changes their order, while reversing lines moves the last line first. Choose the mode that matches your puzzle or formatting purpose.",
    },
    {
      q: "Can reversed text be converted back to the original?",
      a: "Yes, applying the same reversal again normally restores the original text, provided no characters were edited or lost in between. Keep an untouched copy for important material, especially where emojis or combined accents may not reverse cleanly.",
    },
    {
      q: "Why might emojis or Hindi text look broken after reversal?",
      a: "Some emojis and Indic scripts are built from multiple connected code units, so reversing each unit separately can split a symbol or reorder vowel signs incorrectly. Check the output visually before using it in a message, design, or puzzle.",
    },
  ],
  "sort-text": [
    {
      q: "Should I sort lines A to Z or by length?",
      a: "Alphabetical sorting suits names, keywords, and reference lists that people need to find quickly. Sorting by length helps when checking short labels, passwords, or entries that may exceed a display limit, with the shortest or longest lines grouped together.",
    },
    {
      q: "Why do numbers sometimes sort in an unexpected order?",
      a: "Text sorting compares characters from left to right, so '10' can appear before '2' because '1' comes first. Padding numbers with leading zeros, such as '02' and '10', makes plain-text lists follow the intended numeric sequence.",
    },
    {
      q: "How do capital letters affect alphabetical sorting?",
      a: "Some sort methods place all capital letters before lowercase ones, separating 'Banana' from 'apple' unexpectedly. Converting a copy to one case before sorting gives a more natural dictionary order, while the original list remains available for comparison.",
    },
  ],
  "text-compare": [
    {
      q: "What does a line-by-line text comparison show me?",
      a: "It highlights lines that were added, removed, or changed between two versions, making edits easier to spot than reading both documents separately. It is especially useful for revised lists, code snippets, terms, and copied records with small differences.",
    },
    {
      q: "Why can identical-looking texts still show differences?",
      a: "Trailing spaces, tabs, different line breaks, curly quotes, or invisible characters can differ even when the visible words match. Cleaning extra spaces in both versions before comparing helps reveal whether the remaining differences are meaningful content changes.",
    },
    {
      q: "Is text comparison enough to verify a legal or official document?",
      a: "It can locate changed lines quickly, but it cannot judge whether a change is legally important or whether formatting, signatures, and attachments match. For contracts or official records, review highlighted differences carefully and seek qualified advice where consequences matter.",
    },
  ],
  "lorem-ipsum": [
    {
      q: "What is Lorem Ipsum used for in design work?",
      a: "Lorem Ipsum is placeholder text that shows how headings, paragraphs, and spacing will look before real content is ready. It helps judge layout and typography without readers being distracted by unfinished wording or missing copy.",
    },
    {
      q: "Should I generate paragraphs, sentences, or individual words?",
      a: "Choose paragraphs for article and page layouts, sentences for cards or descriptions, and words for buttons, labels, and short headings. Matching the placeholder length to the expected final content gives a more realistic test of wrapping and spacing.",
    },
    {
      q: "Can Lorem Ipsum be left in a published website or document?",
      a: "No, placeholder text should always be replaced before publishing, because visitors and search engines need real information. Check every page, caption, and metadata field afterwards, since forgotten filler looks unprofessional and can harm trust and indexing.",
    },
  ],
  "age-calculator": [
    {
      q: "How is exact age calculated from a date of birth?",
      a: "Exact age counts completed years first, then completed months and remaining days from the birth date to the selected date. Someone born on 10 May turns a year older on 10 May, not at the start of that calendar year.",
    },
    {
      q: "Why does my age in years differ from the result of subtracting birth year?",
      a: "Subtracting years alone ignores whether this year's birthday has happened yet. If the birthday is still ahead, completed age is one year less than the simple year difference, which matters for school admission, exams, and eligibility cut-offs.",
    },
    {
      q: "How are leap-day birthdays handled in age calculations?",
      a: "People born on 29 February have no exact calendar birthday in non-leap years, so organisations may treat 28 February or 1 March as the relevant date. For legal eligibility, follow the authority's stated rule rather than assuming either date.",
    },
  ],
  "emi-calculator": [
    {
      q: "Which three inputs determine a loan EMI?",
      a: "EMI depends on the principal borrowed, the annual interest rate, and the repayment tenure in months. Increasing principal or rate raises the EMI, while a longer tenure lowers each instalment but usually increases total interest paid overall.",
    },
    {
      q: "Why is total interest higher when I choose a longer tenure?",
      a: "A longer tenure spreads repayment over more months, so interest is charged on the outstanding balance for longer. The monthly burden falls, but the combined interest can rise substantially; compare both EMI and total payment before deciding.",
    },
    {
      q: "Does an EMI estimate include processing fees and insurance?",
      a: "Usually not; a basic EMI calculation covers principal and interest only, excluding processing fees, insurance, stamp charges, and penalties. Treat the result as an estimate, not financial advice, and confirm the lender's full repayment schedule before signing.",
    },
  ],
  "gst-calculator": [
    {
      q: "How do I know whether to add GST or remove GST from an amount?",
      a: "Add GST when the quoted amount is the base price before tax, and remove GST when the amount already includes tax. Mixing these up changes both taxable value and tax, so check whether an invoice price is inclusive or exclusive.",
    },
    {
      q: "How is GST split between CGST and SGST on an intra-state sale?",
      a: "For an intra-state supply, the total GST rate is generally split equally into CGST and SGST components. Inter-state supplies usually attract IGST instead, so place of supply matters; verify current rules with official guidance or a tax professional.",
    },
    {
      q: "Why should I confirm the GST rate before calculating an invoice?",
      a: "The applicable rate depends on the goods or services classification and can change through government notifications. Using an outdated or wrong slab creates invoice and return mismatches, so confirm the current rate from official sources before billing.",
    },
  ],
  "gst-inclusive": [
    {
      q: "What does a GST-inclusive amount mean?",
      a: "A GST-inclusive amount is the final price that already contains tax, such as a retail MRP or a quoted total. Reverse calculation separates that total into the base value and the GST portion included within it.",
    },
    {
      q: "Why is the GST inside an inclusive price not simply the rate percentage of the total?",
      a: "Because the tax was calculated on the smaller base price, not on the final total. For example, 18% GST inside ₹118 is ₹18 on a ₹100 base, which is less than 18% of ₹118 itself.",
    },
    {
      q: "When would I need to reverse-calculate GST from a total?",
      a: "It is useful when a customer paid a round inclusive amount and you must record taxable value and tax separately for invoicing or returns. Confirm the correct rate and treatment with official guidance or your accountant before filing.",
    },
  ],
  "gst-exclusive": [
    {
      q: "What does a GST-exclusive price mean?",
      a: "A GST-exclusive price is the base amount before tax is added, common in business quotations where tax is shown separately. Adding the applicable GST rate to that base gives the final invoice amount payable by the customer.",
    },
    {
      q: "How do I add GST to a base price correctly?",
      a: "Multiply the base price by the GST rate to find the tax amount, then add that tax back to the base. For instance, 18% GST on ₹1,000 is ₹180, making the final payable amount ₹1,180 before other charges.",
    },
    {
      q: "Are discounts applied before or after adding GST?",
      a: "A discount shown on the invoice before supply generally reduces the taxable value, so GST is calculated on the discounted price. Post-sale discounts have stricter conditions, so confirm the treatment with official guidance or a tax professional.",
    },
  ],
  "sip-calculator": [
    {
      q: "What does a SIP calculator actually estimate?",
      a: "It estimates the future value of fixed monthly mutual-fund investments using an assumed annual return over your chosen period. The result separates total amount invested from estimated gains, showing how regular contributions and compounding may build wealth.",
    },
    {
      q: "Why can actual SIP returns differ from the calculator result?",
      a: "Market returns fluctuate, so a constant assumed rate cannot predict real mutual-fund performance, charges, or taxes. Treat projections as planning estimates, not guaranteed returns or investment advice, and review scheme documents and your risk profile before investing.",
    },
    {
      q: "How does starting a SIP earlier change the outcome?",
      a: "Starting earlier gives contributions more years to compound, so the same monthly amount can grow into a larger corpus than starting later. Time in the market often matters as much as contribution size, although returns remain market-linked and uncertain.",
    },
  ],
  "loan-calculator": [
    {
      q: "What should I compare besides the monthly loan payment?",
      a: "Compare total interest, total repayment, processing fees, prepayment charges, and whether the rate is fixed or floating. A slightly lower EMI over a much longer tenure can cost far more overall than a shorter, manageable repayment period.",
    },
    {
      q: "How does a part-prepayment affect my loan?",
      a: "A part-prepayment reduces outstanding principal, which can either lower future EMIs or shorten the remaining tenure depending on the lender's option. Check prepayment charges first, and treat calculations as estimates rather than personalised financial advice.",
    },
    {
      q: "What is the difference between fixed and floating interest rates?",
      a: "A fixed rate stays constant for an agreed period, making EMIs predictable, while a floating rate moves with a benchmark and can raise or lower payments. Ask how often the rate resets and whether tenure changes when it moves.",
    },
  ],
  "percentage-calculator": [
    {
      q: "How do I calculate a percentage of a number?",
      a: "Multiply the number by the percentage and divide by 100; for example, 15% of 200 is 200 multiplied by 15, divided by 100, giving 30. This method works for discounts, marks, commissions, and tax amounts alike.",
    },
    {
      q: "How is percentage change different from percentage points?",
      a: "Percentage change measures relative movement, so rising from 40% to 50% is a 25% increase. The difference between the two rates is 10 percentage points. Confusing these terms commonly distorts reports about interest rates and exam scores.",
    },
    {
      q: "How do I find the original value after a percentage increase?",
      a: "Divide the increased value by one plus the percentage expressed as a decimal; after a 20% rise, divide by 1.20. Simply subtracting 20% of the new value gives the wrong answer because the base has changed.",
    },
  ],
  "bmi-calculator": [
    {
      q: "How is BMI calculated from height and weight?",
      a: "BMI equals weight in kilograms divided by height in metres squared. For example, 70 kilograms at 1.75 metres gives a BMI near 22.9. Imperial height and weight must be converted consistently before applying the same formula.",
    },
    {
      q: "Why can BMI misclassify muscular or older adults?",
      a: "BMI uses only height and weight, so it cannot distinguish muscle from body fat or show where fat is stored. Athletes may appear overweight despite low fat, while older adults may carry risk at a seemingly normal BMI.",
    },
    {
      q: "Should I make health decisions based only on my BMI result?",
      a: "No, BMI is a screening estimate, not a diagnosis. Waist size, blood pressure, blood tests, fitness, and medical history also matter, so discuss concerning results or symptoms with a qualified healthcare professional rather than self-treating.",
    },
  ],
  "bmr-calculator": [
    {
      q: "What does BMR mean in a calorie calculation?",
      a: "Basal Metabolic Rate estimates calories your body burns at complete rest for breathing, circulation, and organ function. It is a starting point only; daily calorie needs are higher once movement, work, and exercise are included.",
    },
    {
      q: "How does the Mifflin-St Jeor equation estimate BMR?",
      a: "It combines weight, height, age, and sex into a formula widely used for estimating resting calorie needs in adults. Because individual metabolism varies, the result is an approximation that should be adjusted using real weight trends over time.",
    },
    {
      q: "Why is eating below my BMR not automatically a safe weight-loss plan?",
      a: "Very low intake can cause nutrient deficiencies, muscle loss, fatigue, and hormonal problems, especially without supervision. Use BMR as general information, not medical advice, and consult a qualified professional before following a restrictive diet.",
    },
  ],
  "discount-calculator": [
    {
      q: "How is the final price after a percentage discount calculated?",
      a: "The calculator multiplies the marked price by the discount percentage to find the saving, then subtracts that saving from the marked price. For example, 30% off ₹2,000 saves ₹600, leaving a final price of ₹1,400.",
    },
    {
      q: "Is an extra 20% off on top of 50% off equal to 70% off?",
      a: "No. Stacked discounts apply one after another, so the second percentage is taken from the already reduced price. A ₹1,000 item at 50% off becomes ₹500, and another 20% off leaves ₹400, which is 60% off overall.",
    },
    {
      q: "Does the result include GST, delivery or coupon limits?",
      a: "No, it only applies the percentage discount to the price you enter. GST, delivery, convenience fees and coupon caps are not included, so add any charges shown at checkout to know the exact amount you will actually pay.",
    },
  ],
  "profit-calculator": [
    {
      q: "How is the profit percentage calculated here?",
      a: "Profit is selling price minus cost price, and the percentage is calculated on the cost price. Buying at ₹800 and selling at ₹1,000 gives ₹200 profit, which is 25% on cost, before delivery or commission charges.",
    },
    {
      q: "What should I include in the cost price?",
      a: "Include everything spent to get the item ready to sell: purchase price, transport, packaging, platform commission and payment fees. Leaving these out makes profit look higher than it really is, especially for online orders with delivery charges.",
    },
    {
      q: "What happens if the selling price is lower than the cost?",
      a: "The result shows a loss instead of profit, with the loss amount and its percentage on cost. For example, buying at ₹1,000 and selling at ₹850 means a ₹150 loss, or 15% of the cost price.",
    },
  ],
  "profit-margin": [
    {
      q: "How is profit margin different from markup?",
      a: "Margin is profit as a percentage of revenue, while markup is profit as a percentage of cost. A ₹200 profit on ₹1,000 revenue is a 20% margin, but a 25% markup on the ₹800 cost.",
    },
    {
      q: "Is this gross margin or net margin?",
      a: "This calculates gross margin from revenue and direct cost of goods sold. Rent, salaries, marketing, interest and tax are not deducted, so your net margin will be lower once those operating expenses are also taken into account.",
    },
    {
      q: "What profit margin should my business aim for?",
      a: "There is no single healthy figure; it depends on your industry, sales volume and overheads. Compare your margin with similar businesses and your own past months, and check that gross profit comfortably covers rent, salaries and other fixed costs.",
    },
  ],
  "date-difference": [
    {
      q: "Does the day count include both the start and end dates?",
      a: "No, it measures the gap between the two dates, so 1 January to 2 January is one day. If you need an inclusive count, for example for leave or a hotel stay, add one day to the result.",
    },
    {
      q: "How are the months and years figures worked out?",
      a: "Months are estimated by dividing total days by 30 and years by dividing by 365, so they are rounded approximations. Use the exact day count for deadlines, eligibility cut-offs or anything where one day changes the outcome.",
    },
    {
      q: "Can I enter the later date first?",
      a: "Yes, the order does not matter because the calculator shows the absolute difference between the two dates. The result is the same either way, which is handy when you are counting days since a past event.",
    },
  ],
  "time-calculator": [
    {
      q: "What format should I enter the times in?",
      a: "Enter each duration as hours, minutes and seconds separated by colons, such as 01:30:00 for one and a half hours. The result is shown in the same HH:MM:SS format after adding or subtracting the two durations.",
    },
    {
      q: "Can it handle durations longer than 24 hours?",
      a: "Yes, because it adds durations rather than clock times, so hours can go beyond 24. Adding 20:00:00 and 10:00:00 gives 30:00:00, which is useful for totalling work hours, video runtimes or travel legs across several days.",
    },
    {
      q: "What if I subtract a longer time from a shorter one?",
      a: "The result is shown with a minus sign, for example subtracting 02:00:00 from 01:30:00 gives -00:30:00. That simply means the second duration is thirty minutes longer than the first, rather than being an error in your entry.",
    },
  ],
  "unit-converter": [
    {
      q: "Which units can I convert between?",
      a: "Length covers metres, kilometres, centimetres, millimetres, miles, yards, feet and inches; weight covers kilograms, grams, milligrams, pounds, ounces and tonnes; volume covers litres, millilitres, cubic metres, gallons, fluid ounces and cups, plus Celsius, Fahrenheit and Kelvin temperatures.",
    },
    {
      q: "Why is temperature converted separately from the other units?",
      a: "Temperature scales have different zero points, so conversion needs an offset as well as multiplication: Fahrenheit equals Celsius times 9/5 plus 32. Length, weight and volume simply scale by a fixed factor, which is why they share one converter.",
    },
    {
      q: "Is the gallon here a US or imperial gallon?",
      a: "It uses the US gallon of about 3.785 litres, and the cup is taken as 0.24 litres. If a recipe or fuel figure uses imperial gallons, roughly 4.546 litres, convert with that difference in mind to avoid errors.",
    },
  ],
  "currency-converter": [
    {
      q: "Where do the exchange rates come from?",
      a: "Rates are dated reference rates fetched from the Frankfurter service for 15 currencies, including INR, USD, EUR, GBP, AED and SAR. The rate date is shown with the result so you can judge how recent the figure is.",
    },
    {
      q: "Will my bank or money changer give me exactly this amount?",
      a: "Usually not. This is a mid-market reference rate, while banks and exchangers add a spread and may charge fees, so the amount you actually receive is normally a little lower. Always confirm the final quote before sending money.",
    },
    {
      q: "Why does the converted amount change from day to day?",
      a: "Currency values move with market trading, interest rates and economic news, so the reference rate updates regularly. A conversion checked today may differ tomorrow, which matters for large transfers, import payments or pricing goods in a foreign currency.",
    },
  ],
  "fuel-cost": [
    {
      q: "How is the trip fuel cost estimated?",
      a: "Distance is divided by your vehicle's mileage to get litres needed, then multiplied by the fuel price per litre. A 300 km trip at 15 km per litre needs 20 litres, costing ₹2,000 at ₹100 per litre.",
    },
    {
      q: "Which mileage figure should I enter?",
      a: "Use your vehicle's real-world mileage, not the brochure figure, and match it to the trip: city traffic with air-conditioning can use far more fuel than steady highway driving. Checking your last few tankfuls gives a more honest average.",
    },
    {
      q: "What costs does this estimate leave out?",
      a: "It covers fuel only, not tolls, parking, food stops or vehicle wear. Fuel prices also vary between states and cities along your route, so add a buffer on long trips and check prices where you plan to refill.",
    },
  ],
  "simple-interest": [
    {
      q: "What formula does the simple interest calculator use?",
      a: "It uses interest equals principal multiplied by rate multiplied by time, divided by 100, with the rate per year and time in years. So ₹10,000 at 7% for five years earns ₹3,500 interest, making ₹13,500 in total.",
    },
    {
      q: "How is simple interest different from compound interest?",
      a: "Simple interest is always calculated on the original principal, so it grows by the same amount every year. Compound interest is calculated on the growing balance, meaning interest itself earns interest and the total rises faster over long periods.",
    },
    {
      q: "Does this match what a bank will actually pay or charge?",
      a: "Not exactly. Banks may compound interest, deduct TDS on deposit interest, or add fees and penal charges on loans. Treat this as a clear estimate for comparing options, and confirm the bank's own calculation before committing your money.",
    },
  ],
  "compound-interest": [
    {
      q: "What compounding frequencies can I choose?",
      a: "You can compound annually, half-yearly, quarterly, monthly or daily. More frequent compounding at the same annual rate produces slightly more interest, because each period's interest starts earning its own interest sooner than it would with yearly compounding.",
    },
    {
      q: "Why does compounding matter more over long periods?",
      a: "Each period's interest is added to the balance, so growth accelerates like a snowball. Over a few years the difference from simple interest is modest, but over fifteen or twenty years compounding can add a very large extra amount.",
    },
    {
      q: "Does the result include tax or inflation?",
      a: "No, it shows the nominal amount before tax, fees and inflation. Interest income may be taxed, and rising prices reduce what the final amount can buy, so compare returns after tax and inflation when judging a long-term investment.",
    },
  ],
  "meta-tag-generator": [
    {
      q: "Which tags does this generator produce?",
      a: "It builds the title tag, meta description, keywords, optional author tag and viewport tag, plus basic Open Graph and Twitter card tags using the same title and description. Paste the output inside the head section of your page.",
    },
    {
      q: "How long should my title and meta description be?",
      a: "Keep titles around 50 to 60 characters and descriptions around 150 to 160 characters so search engines usually show them without cutting text off. Put the main topic early, write naturally, and give every page its own unique pair.",
    },
    {
      q: "Do meta keywords still help with Google ranking?",
      a: "Google has ignored the meta keywords tag for ranking for many years, so stuffing it with words brings no benefit. Focus instead on a clear title, an honest description that earns clicks, and content that genuinely answers the search.",
    },
  ],
  "sitemap-generator": [
    {
      q: "How do I use the generated sitemap?",
      a: "Paste one full URL per line, download the sitemap.xml file, upload it to your website's root folder, then submit its address in Google Search Console. Each URL is listed with today's date and the change frequency you selected.",
    },
    {
      q: "Which pages should I include in a sitemap?",
      a: "Include only canonical, indexable pages you want search engines to find, such as articles, tools and category pages. Leave out login, checkout, admin, duplicate and noindex pages, since listing them sends crawlers to pages you do not want indexed.",
    },
    {
      q: "Does a sitemap guarantee my pages will be indexed?",
      a: "No. A sitemap helps search engines discover your URLs, but indexing still depends on content quality, internal links and crawl budget. Pages that are thin, duplicated or blocked by robots.txt may be discovered yet never appear in search results.",
    },
  ],
  "robots-txt-generator": [
    {
      q: "Where does the robots.txt file go?",
      a: "Upload it to the root of your domain so it is reachable at yoursite.com/robots.txt, exactly that filename in lowercase. Search engine crawlers look there first, and a file placed in a subfolder will simply be ignored by them.",
    },
    {
      q: "Does disallowing a page hide it from Google?",
      a: "No. Disallow stops crawlers fetching the page, but Google can still index the URL from links without seeing its content. To keep a page out of results, allow crawling and add a noindex meta tag on the page itself.",
    },
    {
      q: "What does the user-agent line mean?",
      a: "It names which crawlers the following rules apply to; an asterisk means all crawlers. You can add separate groups for specific bots, but one careful rule set for everyone, plus your sitemap line, suits most small websites perfectly well.",
    },
  ],
  "og-generator": [
    {
      q: "What do Open Graph tags control?",
      a: "They decide the title, description, image and URL shown when your page is shared on Facebook, LinkedIn, WhatsApp and similar platforms. Without them, those platforms guess from page content, often picking the wrong image or an awkward text snippet.",
    },
    {
      q: "What size should the og:image be?",
      a: "Use an image around 1200 by 630 pixels with an absolute URL starting with https, so previews look sharp on large cards. Keep important text away from the edges, since different platforms crop the image in slightly different ways.",
    },
    {
      q: "Why is my old preview still showing after I changed the tags?",
      a: "Platforms cache link previews, so edits may not appear immediately. Use Facebook's Sharing Debugger to force a fresh scrape of the URL, and check that the new image URL itself is publicly reachable without any login or hotlink protection.",
    },
  ],
  "twitter-card-generator": [
    {
      q: "Which Twitter card type does this generate?",
      a: "It generates a summary_large_image card with title, description and image tags, giving shared links a wide preview image on X. That larger visual usually earns more attention in the feed than the small square summary card format.",
    },
    {
      q: "Do I still need Open Graph tags if I add Twitter tags?",
      a: "Yes, ideally add both. X falls back to Open Graph values when Twitter tags are missing, but Facebook, LinkedIn and WhatsApp rely on Open Graph, so including both sets keeps previews correct wherever your link gets shared.",
    },
    {
      q: "Why does my X preview show no image?",
      a: "Common causes are a relative image path instead of a full https URL, an image blocked by robots.txt or hotlink protection, or stale cache. Fix the URL, confirm the image opens publicly, then re-share to fetch a fresh preview.",
    },
  ],
  "slug-generator": [
    {
      q: "What makes a good URL slug?",
      a: "A good slug is short, lowercase, descriptive and separated by hyphens, like best-budget-phones-india. It should tell readers and search engines what the page is about before they click, without stuffing in repeated keywords or unnecessary words like 'the' and 'and'.",
    },
    {
      q: "How does this tool clean up my title?",
      a: "It lowercases the text, removes accents and punctuation, and replaces spaces with single hyphens. So 'Hello World! India @2026' becomes hello-world-india-2026, a tidy slug you can paste straight into your CMS or page URL field.",
    },
    {
      q: "Should I change the slug of an already published page?",
      a: "Avoid it unless necessary, because changing a URL breaks existing links, bookmarks and search rankings for that page. If you must change it, set up a permanent 301 redirect from the old address to the new one immediately.",
    },
  ],
  "canonical-generator": [
    {
      q: "What does a canonical tag actually do?",
      a: "It tells search engines which URL is the preferred version when similar or duplicate pages exist, such as print versions or tracking-parameter URLs. Ranking signals then consolidate on the canonical page instead of being split across several near-identical copies.",
    },
    {
      q: "Where should the canonical tag be placed?",
      a: "Place it inside the head section of every duplicate or variant page, pointing to the one preferred absolute URL. The preferred page itself should also carry a self-referencing canonical tag, which removes ambiguity for crawlers visiting it directly.",
    },
    {
      q: "Is a canonical tag a guaranteed instruction?",
      a: "No, it is a strong hint rather than a directive. Google may ignore it if the pages differ too much in content, or if sitemaps, internal links and redirects point to a different URL, so keep all signals consistent.",
    },
  ],
  "keyword-density": [
    {
      q: "How is keyword density calculated here?",
      a: "Each word longer than two letters is counted, then divided by the total word count and shown as a percentage. The twenty most frequent words are listed, so you can quickly spot terms you may be repeating too often.",
    },
    {
      q: "What keyword density should I aim for?",
      a: "There is no magic percentage that guarantees rankings. Write naturally for readers first; if a phrase appears so often the text sounds forced, trim it. Search engines now judge topic coverage and usefulness far more than exact repetition counts.",
    },
    {
      q: "Does this checker understand phrases and synonyms?",
      a: "No, it counts single words exactly as written, so 'phone' and 'phones' are treated separately and two-word phrases are not grouped. Use it as a quick repetition check, then read the text aloud to judge naturalness yourself.",
    },
  ],
  "schema-generator": [
    {
      q: "Which schema types can this generator create?",
      a: "It creates JSON-LD for Article, Product, FAQPage, Organization and LocalBusiness. Fill in the name, URL, description and image, add a price for products, then paste the generated script into your page's head or body section.",
    },
    {
      q: "Will adding schema guarantee rich results in Google?",
      a: "No. Correct schema makes a page eligible for rich results like FAQ dropdowns or product prices, but Google decides whether to show them based on quality and policy. Markup must also match visible page content, or it may be ignored.",
    },
    {
      q: "What should I check before publishing the generated schema?",
      a: "Replace placeholder values such as the sample FAQ question and generic author name with your real details, then test the page in Google's Rich Results Test. Fix any errors it reports before expecting enhanced listings in search results.",
    },
  ],
  "sitemap-validator": [
    {
      q: "What does this validator actually check?",
      a: "It parses the XML you paste to confirm it is well-formed, then counts the url and loc entries it finds. A parse error or a sitemap with no URL entries is reported, so basic structural mistakes are caught quickly.",
    },
    {
      q: "What does it not check about my sitemap?",
      a: "It does not visit your URLs, so it cannot detect 404 pages, redirects, noindex tags or wrong canonicals listed inside. It also does not verify lastmod dates or the 50,000-URL limit, so still review the file in Search Console.",
    },
    {
      q: "My sitemap passed here but Search Console reports errors. Why?",
      a: "Search Console checks far more: whether listed URLs return errors, are blocked, or differ from canonical versions, and whether the file itself can be fetched. Use its Sitemaps report to see the exact failing URLs and fix those pages.",
    },
  ],
  "json-formatter": [
    {
      q: "What does formatting JSON actually change?",
      a: "Formatting adds consistent indentation and line breaks so nested objects and arrays are readable. It does not change keys, values, or data order, so the formatted JSON should behave exactly like the original in any program.",
    },
    {
      q: "Why does the formatter reject my JSON with trailing commas?",
      a: "JSON is stricter than JavaScript: trailing commas, single quotes, comments, and unquoted keys are invalid. Remove the comma after the last item, use double quotes around keys and strings, then format again to confirm it parses.",
    },
    {
      q: "Should I use 2-space or 4-space indentation?",
      a: "Two spaces keep deeply nested API responses compact and are common in JavaScript projects, while four spaces can be easier to scan in documentation. Pick the style your team or codebase already uses for consistency.",
    },
  ],
  "json-validator": [
    {
      q: "What is the difference between valid JSON and correct data?",
      a: "Validation only checks syntax: brackets, quotes, commas, and value types follow JSON rules. It cannot know whether a price, date, or user ID is correct for your application, so valid JSON can still contain wrong business data.",
    },
    {
      q: "Why does validation fail on NaN or undefined?",
      a: "JSON has no NaN, Infinity, or undefined values, even though JavaScript allows them. Replace NaN with null or a quoted string, remove undefined fields entirely, and ensure numbers use plain decimal notation without leading plus signs.",
    },
    {
      q: "How do I find the exact error location in a large file?",
      a: "Start from the reported line or character position, then check the nearest preceding comma, bracket, and quote. A missing closing brace often makes the parser complain later, so matching each opening bracket in order usually reveals it.",
    },
  ],
  "json-viewer": [
    {
      q: "When is a tree viewer better than formatted text?",
      a: "A tree viewer helps with large, deeply nested responses because you can collapse branches you do not need and expand only the relevant object. Formatted text is better when copying, diffing, or searching the complete document.",
    },
    {
      q: "Why do long strings or arrays look truncated in the viewer?",
      a: "Viewers often shorten very long values to keep the tree readable and responsive. Expand that node or copy the underlying value before judging it, because truncation in the display does not mean the JSON itself is incomplete.",
    },
    {
      q: "Can I trust the viewer to show numbers exactly as stored?",
      a: "Most viewers parse JSON into JavaScript values, so very large integers beyond safe precision may display rounded. For account numbers or long IDs, store them as strings in the source to preserve every digit exactly.",
    },
  ],
  "html-formatter": [
    {
      q: "Will formatting HTML change how my page looks?",
      a: "Formatting mainly adjusts indentation and line breaks between tags, so layout should stay the same. Be careful inside pre, textarea, and script blocks, where whitespace is meaningful and reformatting could alter displayed text or code.",
    },
    {
      q: "Why are inline elements split across lines after formatting?",
      a: "Some formatters treat every tag as a block and break lines aggressively, which can add unwanted spaces between inline links or spans. Check buttons, navigation menus, and icon-plus-text rows visually after formatting before publishing the result.",
    },
    {
      q: "Does formatted HTML load faster?",
      a: "No, readable indentation usually makes the file slightly larger, not faster. Use formatted HTML while editing and debugging, then minify or compress production files with gzip or Brotli if you want smaller transfers to visitors.",
    },
  ],
  "css-minifier": [
    {
      q: "What does CSS minification remove?",
      a: "It strips comments, unnecessary whitespace, trailing semicolons, and sometimes shortens colours or zero values. The rules and cascade order remain, so keep your readable source file and publish only the minified copy to production.",
    },
    {
      q: "Can minifying CSS break calc() expressions?",
      a: "Yes, if spaces around plus and minus inside calc() are removed, browsers may reject the declaration. A safe minifier preserves those required spaces, so test layouts using calc(), var(), and media queries after minifying.",
    },
    {
      q: "Is minification still useful if my server uses gzip?",
      a: "Yes, but gains are smaller because gzip already compresses repeated whitespace well. Minification still reduces parsing size slightly and helps when files are served uncompressed, while combining many small stylesheets usually matters more.",
    },
  ],
  "js-minifier": [
    {
      q: "How is JavaScript minification different from obfuscation?",
      a: "Minification removes whitespace and comments and may shorten local variable names to reduce size, while keeping behaviour identical. Obfuscation deliberately makes code hard to understand and is not a reliable way to protect secrets in browsers.",
    },
    {
      q: "Why can minifying break code that relies on function names?",
      a: "If your code reads function.name, uses eval, or expects specific global names, renaming can change behaviour. Keep public API names unmangled, avoid eval-based patterns, and run your full test suite on the minified build.",
    },
    {
      q: "Should I minify JavaScript during development?",
      a: "No, keep readable code and source maps while developing so stack traces point to real lines. Minify only the production bundle, and retain its source map privately if you need to debug errors from users.",
    },
  ],
  "sql-formatter": [
    {
      q: "Does formatting SQL change the query result?",
      a: "Formatting only rearranges keywords, indentation, and line breaks for readability; it should not change tables, conditions, or values. Always compare the formatted query before running it, especially around strings, comments, and vendor-specific syntax.",
    },
    {
      q: "Why does my dialect-specific SQL format incorrectly?",
      a: "Databases differ in quoting, placeholders, and functions: MySQL uses backticks, PostgreSQL supports dollar quoting, and SQL Server uses brackets. Choose the matching dialect when available, or manually check those sections after formatting.",
    },
    {
      q: "How should I format long JOIN and WHERE clauses?",
      a: "Put each JOIN on its own line with its ON condition indented, and break WHERE conditions by AND or OR. This makes missing join conditions and accidental cross joins much easier to spot during review.",
    },
  ],
  "xml-formatter": [
    {
      q: "Why must XML have exactly one root element?",
      a: "XML documents require a single root that contains every other element, unlike HTML fragments with several top-level tags. If formatting fails, wrap sibling elements in one parent or check for stray text outside the root.",
    },
    {
      q: "Can indentation change the meaning of XML data?",
      a: "Yes, in mixed content where text and elements appear together, added whitespace can become part of the text value. For data feeds with significant spaces, preserve original formatting or configure the parser to ignore insignificant whitespace.",
    },
    {
      q: "What causes mismatched tag errors when formatting XML?",
      a: "XML is case-sensitive and every opening tag needs its exact closing partner, so <Name> cannot close with </name>. Self-closing tags must end with />, and attributes always need quoted values, unlike some HTML shorthand.",
    },
  ],
  "url-encoder": [
    {
      q: "Which characters must be percent-encoded in a URL?",
      a: "Spaces, quotes, angle brackets, and non-ASCII characters cannot appear safely in URLs, so they become percent codes like %20 for space. Reserved characters such as & and = also need encoding when they are data, not separators.",
    },
    {
      q: "Why does my encoded URL contain %2520?",
      a: "That means an already-encoded %20 was encoded again, turning its percent sign into %25. Encode raw text only once, and if a link shows double encoding, decode it first, check the value, then encode once.",
    },
    {
      q: "Should I encode a whole URL or only its parameters?",
      a: "Encode only individual parameter values, not the whole address, otherwise :// and ? become percent codes and the link breaks. Build the base URL normally, then encode search terms, names, or redirect targets separately.",
    },
  ],
  "url-decoder": [
    {
      q: "What does percent-decoding turn %E2%82%B9 into?",
      a: "Those three bytes decode as the UTF-8 form of the rupee sign ₹. Correct decoding depends on knowing the original character encoding; treating UTF-8 bytes as Latin-1 produces garbled text often called mojibake.",
    },
    {
      q: "Why does a plus sign sometimes become a space?",
      a: "In query strings using application/x-www-form-urlencoded rules, + represents a space, so decoding converts it back. In a URL path segment, plus is normally a literal plus, which is why context matters when decoding.",
    },
    {
      q: "Is it safe to decode a link someone sent me?",
      a: "Decoding only reveals the text; it does not make the destination trustworthy. Inspect the real domain carefully before opening it, because encoded characters can hide look-alike domains, redirect parameters, or misleading paths.",
    },
  ],
  "base64-encoder": [
    {
      q: "Is Base64 encoding a way to hide passwords?",
      a: "No. Base64 is not encryption and anyone can decode it instantly without a key, so never use it to protect passwords, tokens, or private data. Use proper encryption and secure password hashing instead.",
    },
    {
      q: "Why is Base64 output longer than the original text?",
      a: "Base64 represents every three bytes of input as four ASCII characters, increasing size by roughly one third. Padding equals signs may be added at the end when the input length is not divisible by three.",
    },
    {
      q: "When should I use URL-safe Base64 instead?",
      a: "Standard Base64 can contain + and /, which have special meanings in URLs and filenames. URL-safe Base64 replaces them with - and _, making encoded tokens safer to place in links without extra percent-encoding.",
    },
  ],
  "base64-decoder": [
    {
      q: "Why does decoding fail when padding is missing?",
      a: "Many decoders expect the length to be a multiple of four, including = padding at the end. If padding was stripped for a URL or token, add it back or use a decoder that accepts unpadded input.",
    },
    {
      q: "Why does decoded text show strange characters?",
      a: "The original bytes may not be UTF-8 text; they could be an image, compressed data, or another encoding. Decoding Base64 only recovers bytes, so you must interpret those bytes with the correct file type or charset.",
    },
    {
      q: "Does decoding Base64 verify who sent the data?",
      a: "No. Base64 has no signature, checksum, or authentication, and anyone can alter then re-encode the content. For integrity, compare a trusted hash or verify a digital signature from the original sender separately.",
    },
  ],
  "uuid-generator": [
    {
      q: "What does the version number in a UUID mean?",
      a: "The version digit shows how the UUID was generated: version 4 is mostly random, while version 1 includes time and node information. Most applications should use version 4 unless they specifically need time ordering.",
    },
    {
      q: "Can a UUID be used as a secret password or token?",
      a: "No. A UUID is an identifier, not a secret credential, and version 1 UUIDs can reveal timing information. Even random UUIDs should not replace properly generated, securely stored access tokens for authentication.",
    },
    {
      q: "How likely are two random UUIDs to collide?",
      a: "Version 4 UUIDs contain 122 random bits, so accidental collisions are astronomically unlikely when generated with a proper random source. Your database should still enforce a unique constraint to catch bugs or faulty generators.",
    },
  ],
  "md5-generator": [
    {
      q: "Is MD5 safe for storing passwords?",
      a: "No. MD5 is broken and extremely fast, so attackers can test billions of guesses and find collisions easily. Never store passwords with MD5; use a dedicated password hash such as Argon2id, bcrypt, or scrypt.",
    },
    {
      q: "What is an MD5 hash still useful for?",
      a: "It can act as a quick fingerprint for detecting accidental file corruption or duplicate files when security is not involved. For downloads or integrity checks against tampering, use SHA-256 or a signature instead.",
    },
    {
      q: "Why does the same text sometimes produce different MD5 hashes?",
      a: "Hashing works on exact bytes, so different line endings, trailing spaces, or character encodings produce different hashes. Confirm whether the input includes a final newline and whether it is encoded as UTF-8 before comparing.",
    },
  ],
  "sha256-generator": [
    {
      q: "How long is a SHA-256 hash and why?",
      a: "SHA-256 always produces 256 bits, usually shown as 64 hexadecimal characters, regardless of input size. Changing even one character should produce a completely different-looking hash, which is why it suits integrity checking.",
    },
    {
      q: "Can SHA-256 be reversed to recover the original text?",
      a: "No practical method reverses SHA-256 directly, but short or predictable inputs can be guessed and hashed until a match appears. That is why plain SHA-256 is unsuitable for passwords without a slow, salted password hash.",
    },
    {
      q: "How do I verify a downloaded file with SHA-256?",
      a: "Generate the hash of your downloaded file and compare every character with the publisher's checksum from a trusted source. If they differ, do not run the file; download it again or investigate possible corruption.",
    },
  ],
  "qr-code-generator": [
    {
      q: "How much text can a QR code hold?",
      a: "Capacity depends on error-correction level and character type, reaching thousands of characters at low correction. Shorter content makes a less dense code that scans faster and more reliably, especially when printed small.",
    },
    {
      q: "What does error correction level change?",
      a: "Higher error correction lets a QR code scan despite dirt, folds, or a logo covering part of it, but makes the pattern denser. Use higher levels for printed posters and lower levels for clean screens.",
    },
    {
      q: "Why will my QR code not scan when printed?",
      a: "Common causes are low contrast, insufficient white margin around the code, printing too small, or stretching it out of square. Keep dark modules on a light background, preserve the quiet zone, and test before bulk printing.",
    },
  ],
  "barcode-generator": [
    {
      q: "Which barcode format should I choose for retail products?",
      a: "Retail products normally need an officially assigned GTIN encoded as EAN-13 or UPC-A, depending on the market. Inventing your own number may scan locally but will not be recognised by other stores or marketplaces.",
    },
    {
      q: "What is the check digit at the end of a barcode?",
      a: "The final digit is calculated from the preceding numbers to catch scanning or typing errors. If you change any digit manually without recalculating it, scanners and inventory software may reject the barcode as invalid.",
    },
    {
      q: "Why does Code 128 suit internal inventory labels?",
      a: "Code 128 encodes letters, numbers, and symbols compactly, making it flexible for warehouse SKUs, serial numbers, and shelf labels. It is not a retail GTIN format, so use it for internal tracking only.",
    },
  ],
  "password-generator": [
    {
      q: "How long should a generated password be?",
      a: "Use at least 16 characters for important accounts, and longer where the site allows it, because length adds strength faster than complexity rules. Store each unique password in a reputable password manager.",
    },
    {
      q: "Why exclude similar characters like O and 0?",
      a: "Excluding look-alike characters such as capital O, zero, lowercase l, and one reduces errors when a password must be typed manually. For passwords only pasted from a manager, keeping the full character set is stronger.",
    },
    {
      q: "Is a passphrase better than a random character password?",
      a: "A passphrase of several unrelated random words is easier to type and remember while remaining strong if it is long enough. Random characters suit manager-stored passwords; passphrases suit device logins you enter often.",
    },
  ],
  "password-strength": [
    {
      q: "What matters more: length or symbols?",
      a: "Length usually matters more, because each extra character multiplies the guesses an attacker must try. A long passphrase can outperform a short password packed with symbols, especially if the short one follows predictable patterns.",
    },
    {
      q: "Why is a password containing my name or birth year weak?",
      a: "Attackers try personal details, common words, keyboard walks, and leaked passwords before random guessing. Names, birth years, team names, and simple substitutions like @ for a add little protection against modern cracking tools.",
    },
    {
      q: "Does a strong score mean my account is safe?",
      a: "No. Strength estimates cannot detect reuse across sites, phishing, malware, or missing two-factor authentication. Use a unique password everywhere, enable two-factor authentication, and change any password that appeared in a data breach.",
    },
  ],
  "random-number": [
    {
      q: "What is the difference between random and pseudo-random numbers?",
      a: "Pseudo-random generators produce sequences from a mathematical seed, so they repeat if the seed repeats. Cryptographically secure generators use unpredictable system entropy, making their outputs suitable for tokens, shuffling prizes, or security-sensitive choices.",
    },
    {
      q: "Why can the same number appear twice in a row?",
      a: "Independent random draws have no memory, so repeats are expected occasionally, just as a coin can land heads repeatedly. If repeats must be avoided, generate a shuffled list or sample without replacement instead.",
    },
    {
      q: "Is a random number generator fair for a prize draw?",
      a: "It can be, if the range includes every eligible entry exactly once and the result is recorded transparently. For valuable prizes, publish the entry list beforehand and keep evidence of the draw for disputes.",
    },
  ],
  "color-picker": [
    {
      q: "What is the difference between the HEX, RGB and HSL values shown?",
      a: "They describe the same colour in three notations. HEX suits CSS and design tools, RGB lists red, green and blue amounts, and HSL describes hue, saturation and lightness, which is easier when creating lighter or darker shades.",
    },
    {
      q: "Why does my picked colour look different on another phone or in print?",
      a: "Screens differ in brightness, calibration and colour range, so the same code can look slightly different elsewhere. Printers use CMYK inks instead of screen light, so vivid blues, greens and oranges often print duller than expected.",
    },
    {
      q: "How do I pick a colour that keeps text readable on it?",
      a: "Choose a background clearly darker or lighter than your text, not a similar mid-tone. Test the actual words at their real size, because small thin text needs stronger contrast than large bold headings to stay readable.",
    },
  ],
  "hex-to-rgb": [
    {
      q: "Why does the converter reject a short code like #F80?",
      a: "This tool accepts only the full six-digit form, so expand shorthand by doubling each digit first: #F80 becomes #FF8800. Then the red, green and blue pairs can be read and converted into RGB values correctly.",
    },
    {
      q: "What do the three RGB numbers actually mean?",
      a: "Each number is the intensity of one light colour, from 0 for none to 255 for full strength. For example, rgb(255, 136, 0) mixes full red, medium green and no blue, producing a strong orange.",
    },
    {
      q: "Can I convert a HEX code that includes transparency?",
      a: "Eight-digit HEX codes add an alpha pair for opacity, but this converter reads only six digits. Remove the final alpha pair to convert the colour itself, and note the opacity separately for use as an RGBA value.",
    },
  ],
  "rgb-to-hex": [
    {
      q: "Why must each RGB value stay between 0 and 255?",
      a: "Each colour channel is stored as one byte, which holds exactly 256 levels numbered 0 to 255. Values outside that range cannot be written as a two-digit HEX pair, so they are limited to the nearest valid level.",
    },
    {
      q: "Why does my HEX result sometimes contain a leading zero, like #0A3F9C?",
      a: "Every channel must occupy exactly two HEX digits, so small values are padded with a zero. Dropping that zero would shift the remaining digits into the wrong channels and produce a completely different colour when used elsewhere.",
    },
    {
      q: "What happens to transparency when converting RGBA to HEX?",
      a: "A standard six-digit HEX code has no room for opacity, so the alpha part of RGBA is lost. If transparency matters, keep the RGBA value, or write an eight-digit HEX code with the alpha pair added at the end.",
    },
  ],
  "digital-clock": [
    {
      q: "Where does this clock get its time from?",
      a: "It reads the date and time from your own device and updates every second. If the displayed time looks wrong, check your phone or computer clock and time-zone settings, because the page cannot correct a wrongly set device.",
    },
    {
      q: "What changes when I switch between 12-hour and 24-hour format?",
      a: "Only the display changes, not the actual time. In 12-hour format, 13:05 appears as 1:05 PM, while 24-hour format keeps counting past noon, which avoids AM and PM confusion in timetables, travel and official schedules.",
    },
    {
      q: "Why might the seconds appear to pause or jump?",
      a: "Browsers slow down timers in background tabs to save battery, and a sleeping device pauses updates entirely. When you return to the tab, the clock reads the device time again and jumps straight to the correct second.",
    },
  ],
  "countdown-timer": [
    {
      q: "How do I set a countdown of five minutes?",
      a: "The duration box takes seconds, so multiply minutes by sixty: five minutes is 300 seconds. Enter 300, press Start, and the display counts down in hours, minutes and seconds until it reaches zero and shows the finished message.",
    },
    {
      q: "Will the timer alert me if I close the tab or lock my phone?",
      a: "No. The countdown runs inside this open page, and the finish message appears on screen rather than as a phone alarm. Keep the tab open and the device awake if you are relying on it for cooking or study.",
    },
    {
      q: "What is the difference between Pause and Reset?",
      a: "Pause freezes the remaining time so you can continue the same countdown later by starting again from where it stopped. Reset clears the remaining time completely, so the next start begins again from the full duration you entered.",
    },
  ],
  stopwatch: [
    {
      q: "What does the Lap button record?",
      a: "Lap saves the total elapsed time at the moment you press it, while the stopwatch keeps running. To find one lap's duration, subtract the previous lap total from the next, which is how split times are worked out.",
    },
    {
      q: "How precise is the displayed time?",
      a: "The display shows hundredths of a second, calculated from your device clock rather than by counting screen refreshes. Your own reaction time when pressing Start and Stop still affects results, so treat close finishes as approximate.",
    },
    {
      q: "Does pausing lose my laps or elapsed time?",
      a: "Pausing freezes the elapsed time and keeps your recorded laps listed below. Pressing Start resumes from the same point. Only Reset clears everything back to zero, so avoid it until you have noted the times you need.",
    },
  ],
  calendar: [
    {
      q: "How do I check which weekday a future date falls on?",
      a: "Use the arrow buttons to move month by month until you reach the right month and year, then read the weekday heading above the date. Weeks here start on Sunday, so check the column heading carefully.",
    },
    {
      q: "Does this calendar show public holidays or festivals?",
      a: "No, it shows plain month dates with today highlighted, without holiday, festival or event information. Holiday dates vary by state and year, so confirm them from an official government list before planning leave or travel around them.",
    },
    {
      q: "Why does February sometimes have 29 days?",
      a: "A leap day is added every four years, with rare century exceptions, to keep the calendar aligned with Earth's orbit. That extra 29 February shifts the weekdays of later dates compared with the previous year.",
    },
  ],
  notepad: [
    {
      q: "Where is my note saved, and can I open it on another device?",
      a: "Your text auto-saves in this browser's local storage on this device only; it is not uploaded or synced to an account. Opening the notepad on another phone, browser or private window will show a separate, empty note.",
    },
    {
      q: "Is it safe to keep passwords or bank details in this notepad?",
      a: "No. The note is stored unencrypted in the browser, so anyone using this device or browser profile could read it, and clearing browser data can erase it. Keep passwords in a password manager and copy important notes elsewhere.",
    },
    {
      q: "What happens if I clear my browser history or site data?",
      a: "Clearing site data or local storage deletes the saved note permanently, with no backup or undo available. Before clearing, copy anything important into a file or message you control, then check the notepad is empty afterwards if privacy matters.",
    },
  ],
  clipboard: [
    {
      q: "Why does the Paste from clipboard button sometimes get blocked?",
      a: "Browsers guard clipboard reading because copied text may be private, so they may demand permission, a secure page, or refuse entirely. If pasting is blocked, tap inside the box and use your keyboard's own paste option instead.",
    },
    {
      q: "Is it safe to paste passwords or OTP codes here?",
      a: "Avoid it. Anything copied stays on your device clipboard where other apps may read it, and pasted secrets can linger in the text box. Never paste passwords, OTPs or bank details into tools you do not fully trust.",
    },
    {
      q: "Why does copied text sometimes paste with different formatting?",
      a: "This tool copies plain text only, so fonts, colours, links and tables from the original app are stripped away. That is useful for cleaning text before pasting into forms, but use the original app when formatting must be preserved.",
    },
  ],
  "image-compressor": [
    {
      q: "What quality setting should I choose for a form upload?",
      a: "Start around 70 percent and compare the preview and file size shown. Lower quality shrinks the file more but adds blur and blocky edges, so raise it again if text, faces or document details start looking unclear.",
    },
    {
      q: "Why did my transparent PNG gain a solid background after compression?",
      a: "The compressed download is saved as a JPG, and JPG cannot store transparency. Transparent areas are flattened into a solid colour, so keep the original PNG if you need a see-through background for a logo or sticker.",
    },
    {
      q: "Does compression change my image dimensions?",
      a: "No, the width and height in pixels stay the same; only the encoding quality changes, which reduces file size. If a website also limits dimensions, resize the image first, then compress it to meet both requirements.",
    },
  ],
  "resize-image": [
    {
      q: "What does Keep aspect ratio do?",
      a: "It locks the width-to-height proportion, so changing one side adjusts the other automatically and faces do not stretch or squash. Turn it off only when a form demands exact dimensions and slight distortion is acceptable.",
    },
    {
      q: "Why does my enlarged image look blurry?",
      a: "Resizing cannot invent detail that was never captured. Making an image larger spreads the original pixels over a bigger area, softening edges. For sharp results, start from the largest original photo you have instead of enlarging a small copy.",
    },
    {
      q: "Which size should I use for a profile photo or thumbnail?",
      a: "Match the size the platform requests, commonly square for profile photos, and keep the subject centred with some margin. Uploading far larger than needed wastes data, while too small an image looks soft on large screens.",
    },
  ],
  "crop-image": [
    {
      q: "What do the X and Y values mean?",
      a: "X and Y set the top-left corner of the crop area, measured in pixels from the image's top-left corner. Width and Height then decide how much is kept from that point, so all four values work together.",
    },
    {
      q: "How do I crop a square photo for a profile picture?",
      a: "Set Width and Height to the same value, then adjust X and Y until the face sits inside that square with a little space above the head. Crop, check the preview, and fine-tune the numbers if needed.",
    },
    {
      q: "Why does my cropped image look lower quality than the original?",
      a: "Cropping keeps only part of the original pixels, so a small crop stretched across a big display looks soft. Choose the largest crop area that still removes what you want, and start from the full-size original photo.",
    },
  ],
  "jpg-to-png": [
    {
      q: "Will converting to PNG restore quality lost in the JPG?",
      a: "No. JPG compression permanently discarded some detail when the photo was first saved, and PNG can only preserve what remains. The converted file stops further loss from re-saving, but it cannot bring back blurred or blocky areas.",
    },
    {
      q: "Why is the PNG file usually much larger than the JPG?",
      a: "PNG uses lossless compression that keeps every pixel exactly, which suits screenshots, text and graphics but is inefficient for photographs. A photo saved as PNG can be several times larger, so convert only when PNG is specifically required.",
    },
    {
      q: "Does the converted PNG get a transparent background?",
      a: "No, conversion changes the file format, not the picture content, so the background stays exactly as photographed. Removing a background is a separate editing step; a JPG simply has no transparency information to carry across.",
    },
  ],
  "png-to-jpg": [
    {
      q: "Why convert a PNG photo to JPG at all?",
      a: "JPG files are far smaller for photographs, so they upload faster and fit strict size limits on job, exam and government forms. The trade-off is slight quality loss, which is barely noticeable in ordinary photos at normal sizes.",
    },
    {
      q: "What happens to transparent areas in my PNG?",
      a: "JPG cannot store transparency, so see-through areas are flattened to a solid colour, often black or white depending on the tool. Check the preview before downloading, especially for logos, signatures and stickers with transparent backgrounds.",
    },
    {
      q: "When should I avoid converting PNG to JPG?",
      a: "Avoid it for screenshots, diagrams and images with sharp text or flat colours, where JPG compression creates fuzzy halos around edges. Keep PNG for those, and reserve JPG conversion for photographs and size-limited uploads.",
    },
  ],
  "webp-converter": [
    {
      q: "Why is WebP smaller than JPG or PNG for websites?",
      a: "WebP uses newer compression that keeps similar visual quality in fewer bytes, often noticeably less than JPG for photos and PNG for graphics. Smaller files load faster, which helps visitors on slow mobile connections.",
    },
    {
      q: "Will every app and website accept a WebP image?",
      a: "Modern browsers and most current apps open WebP, but some older software, printers and strict government or job portals still demand JPG or PNG. Check the accepted formats before converting an image meant for a specific upload.",
    },
    {
      q: "Can I convert a WebP file back to JPG here?",
      a: "This converter produces WebP from images such as JPG and PNG; it does not turn WebP back into JPG. Keep your original files, because converting between lossy formats repeatedly also reduces quality a little each time.",
    },
  ],
  "image-to-base64": [
    {
      q: "What is the data URL this tool produces used for?",
      a: "It embeds the image directly inside HTML, CSS or JSON as text, so no separate image file is needed. That suits small icons and logos, but large photos make pages heavy and harder to cache efficiently.",
    },
    {
      q: "Why is the Base64 text longer than the original image file?",
      a: "Base64 represents binary data using printable characters, which adds roughly one-third extra size. This tool also re-encodes the picture as PNG, so a JPG photo may produce especially long text compared with its original file.",
    },
    {
      q: "What happens to an animated GIF or photo metadata?",
      a: "The image is redrawn on a canvas and saved as a still PNG, so animation is lost and only one frame remains. Embedded details such as camera location metadata are also left behind in the converted text.",
    },
  ],
  "base64-to-image": [
    {
      q: "Why does my pasted Base64 text show as invalid?",
      a: "This tool expects a complete data URL beginning with data:image/, not raw Base64 characters alone. If you only have the raw text, add the correct prefix for its format, such as data:image/png;base64, before the characters.",
    },
    {
      q: "How do I know which format the decoded image is?",
      a: "Read the prefix: data:image/png means PNG, data:image/jpeg means JPG, and data:image/webp means WebP. The download may carry a generic name, so rename the extension to match the real format if another app refuses it.",
    },
    {
      q: "Is it safe to decode Base64 from an unknown sender?",
      a: "Base64 is only an encoding, not proof of safety, and it can hide any file type behind image-looking text. Decode only strings from sources you trust, and never open downloaded files that are not the image you expected.",
    },
  ],
  "rotate-image": [
    {
      q: "Which angle fixes a sideways phone photo?",
      a: "Use 90 or 270 degrees depending on which way the photo leans; if the result ends up upside down, rotate the other way. A 180-degree turn fixes photos that are completely upside down rather than sideways.",
    },
    {
      q: "Why does a 45-degree rotation leave empty corners?",
      a: "Tilting a rectangle inside a rectangular frame exposes triangular gaps at the corners, which are filled with transparency in the downloaded PNG. Right-angle rotations of 90, 180 or 270 degrees fill the frame completely with no gaps.",
    },
    {
      q: "Do the image dimensions change after rotating?",
      a: "At 90 or 270 degrees the width and height swap, so a landscape photo becomes portrait and the reverse. At 180 degrees dimensions stay the same. Check the new orientation before uploading where fixed dimensions are required.",
    },
  ],
  "flip-image": [
    {
      q: "What is the difference between horizontal and vertical flipping?",
      a: "Horizontal flipping mirrors left and right, like looking in a mirror, while vertical flipping turns the image upside down by mirroring top and bottom. Choose horizontal to reverse a person's facing direction in a photo.",
    },
    {
      q: "Why does text in my flipped image read backwards?",
      a: "Mirroring reverses everything, including letters, logos and number plates. That can expose a flipped selfie or make documents unreadable, so avoid flipping images containing text unless the mirrored effect is exactly what you want.",
    },
    {
      q: "Does flipping reduce image quality or change its size?",
      a: "No, flipping only rearranges the existing pixels, keeping the same width, height and detail. The result downloads as PNG, which may be larger than a JPG original even though the picture itself has not gained quality.",
    },
  ],
};
export const UTILITY_FAQ_SLUGS = Object.keys(UTILITY_TOOL_FAQS);
