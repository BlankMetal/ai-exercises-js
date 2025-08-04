import OpenAI from "openai";

const openai = new OpenAI();

// Issue 1: The text is too long
// This demonstrates how to iteratively refine prompts to control output length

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

// Initial prompt - often produces verbose output
const initialPrompt = `Your task is to help a marketing team create a 
description for a retail website of a product based on technical fact sheet.

Write a product description based on the information provided in technical 
specifications delimited by triple quotes.

Technical specifications: """${factSheetChair}"""`;

console.log("INITIAL PROMPT (often too verbose):");
console.log(initialPrompt);
console.log("\n" + "=".repeat(70) + "\n");

const initialCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: initialPrompt }],
  temperature: 0,
});

console.log("INITIAL RESPONSE:");
console.log(initialCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Refined prompt with length constraint
const refinedPrompt = `Your task is to help a marketing team create a 
description for a retail website of a product based on technical fact sheet.

Write a product description based on the information provided in technical 
specifications delimited by triple quotes.

Use at most 50 words.

Technical specifications: """${factSheetChair}"""`;

console.log("REFINED PROMPT (with length constraint):");
console.log(refinedPrompt);
console.log("\n" + "=".repeat(70) + "\n");

const refinedCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: refinedPrompt }],
  temperature: 0,
});

console.log("REFINED RESPONSE:");
console.log(refinedCompletion.choices[0].message.content);

// Note: This demonstrates how adding specific length constraints can dramatically
// improve the conciseness of AI-generated content. The initial response is often
// too verbose for marketing copy, while the constrained version is more suitable
// for web product descriptions.
