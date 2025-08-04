import OpenAI from "openai";

const openai = new OpenAI();

// Issue 2: Text focuses on the wrong details
// This demonstrates how to iteratively refine prompts to target specific audiences

const factSheetChair = `OVERVIEW
- Part of a beautiful family of mid-century inspired office furniture, 
including filing cabinets, desks, bookcases, meeting tables, and more.
- Several options of shell color and base finishes.
- Available with plastic back and front upholstery (SWC-100) 
or full upholstery (SWC-110) in 10 fabric and 6 leather options.
- Base finish options are: stainless steel, matte black, 
gloss white, or chrome.
- Chair is available with or without armrests.
- Suitable for home or business settings.
- Qualified for contract use.

CONSTRUCTION
- 5-wheel plastic coated aluminum base.
- Pneumatic chair adjust for easy raise/lower action.

DIMENSIONS
- WIDTH 53 CM | 20.87"
- DEPTH 51 CM | 20.08"
- HEIGHT 80 CM | 31.50"
- SEAT HEIGHT 44 CM | 17.32"
- SEAT DEPTH 41 CM | 16.14"

OPTIONS
- Soft or hard-floor caster options.
- Two choices of seat foam densities: 
 medium (1.8 lb/ft3) or high (2.8 lb/ft3)
- Armless or 8 position PU armrests 

MATERIALS
SHELL BASE GLIDER
- Cast Aluminum with modified nylon PA6/PA66 coating.
- Shell thickness: 10 mm.
SEAT
- HD36 foam

COUNTRY OF ORIGIN
- Italy`;

// Starting with the length-constrained prompt from Issue 1
const lengthConstrainedPrompt = `Your task is to help a marketing team create a 
description for a retail website of a product based on technical fact sheet.

Write a product description based on the information provided in technical 
specifications delimited by triple quotes.

Use at most 50 words.

Technical specifications: """${factSheetChair}"""`;

console.log("LENGTH-CONSTRAINED PROMPT (from Issue 1):");
console.log(lengthConstrainedPrompt);
console.log("\n" + "=".repeat(70) + "\n");

const lengthConstrainedCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: lengthConstrainedPrompt }],
  temperature: 0,
});

console.log("LENGTH-CONSTRAINED RESPONSE:");
console.log(lengthConstrainedCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Refined prompt targeting furniture retailers with technical focus
const retailerFocusedPrompt = `Your task is to help a marketing team create a 
description for a retail website of a product based on technical fact sheet.

Write a product description based on the information provided in technical 
specifications delimited by triple quotes.

Description is intended for furniture retailers, so should be technical in 
nature and focus on the materials the product is constructed from.

Use at most 50 words.

Technical specifications: """${factSheetChair}"""`;

console.log("RETAILER-FOCUSED PROMPT (technical materials focus):");
console.log(retailerFocusedPrompt);
console.log("\n" + "=".repeat(70) + "\n");

const retailerFocusedCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: retailerFocusedPrompt }],
  temperature: 0,
});

console.log("RETAILER-FOCUSED RESPONSE:");
console.log(retailerFocusedCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Further refined prompt adding product ID requirement
const productIdPrompt = `Your task is to help a marketing team create a 
description for a retail website of a product based on technical fact sheet.

Write a product description based on the information provided in technical 
specifications delimited by triple quotes.

Description is intended for furniture retailers, so should be technical in 
nature and focus on the materials the product is constructed from.

At the end of the description, include every 7-character product ID in the 
technical specification.

Use at most 50 words.

Technical specifications: """${factSheetChair}"""`;

console.log("PRODUCT ID PROMPT (includes specific product IDs):");
console.log(productIdPrompt);
console.log("\n" + "=".repeat(70) + "\n");

const productIdCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: productIdPrompt }],
  temperature: 0,
});

console.log("PRODUCT ID RESPONSE:");
console.log(productIdCompletion.choices[0].message.content);

// Note: This demonstrates how to iteratively refine prompts to target specific
// audiences and include specific details. The progression shows:
// 1. Generic marketing copy (too broad)
// 2. Technical focus for retailers (better audience targeting)
// 3. Including specific product IDs (precise requirements)
