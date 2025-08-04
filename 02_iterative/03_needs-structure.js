import OpenAI from "openai";

const openai = new OpenAI();

// Issue 3: Description needs a table of dimensions
// This demonstrates how to iteratively add structured output requirements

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

// Starting with the retailer-focused prompt from Issue 2
const retailerPrompt = `Your task is to help a marketing team create a 
description for a retail website of a product based on technical fact sheet.

Write a product description based on the information provided in technical 
specifications delimited by triple quotes.

Description is intended for furniture retailers, so should be technical in 
nature and focus on the materials the product is constructed from.

At the end of the description, include every 7-character product ID in the 
technical specification.

Use at most 50 words.

Technical specifications: """${factSheetChair}"""`;

console.log("RETAILER-FOCUSED PROMPT (from Issue 2):");
console.log(retailerPrompt);
console.log("\n" + "=".repeat(70) + "\n");

const retailerCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: retailerPrompt }],
  temperature: 0,
});

console.log("RETAILER-FOCUSED RESPONSE:");
console.log(retailerCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Final refined prompt with table and HTML formatting requirements
const structuredPrompt = `Your task is to help a marketing team create a 
description for a retail website of a product based on a technical fact sheet.

Write a product description based on the information provided in the technical 
specifications delimited by triple quotes.

The description is intended for furniture retailers, so should be technical in 
nature and focus on the materials the product is constructed from.

At the end of the description, include every 7-character Product ID in the 
technical specification.

After the description, include a table that gives the product's dimensions. 
The table should have two columns. In the first column include the name of the 
dimension. In the second column include the measurements in inches only.

Give the table the title 'Product Dimensions'.

Format everything as HTML that can be used in a website. Place the description 
in a <div> element.

Technical specifications: """${factSheetChair}"""`;

console.log("STRUCTURED PROMPT (with table and HTML formatting):");
console.log(structuredPrompt);
console.log("\n" + "=".repeat(70) + "\n");

const structuredCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: structuredPrompt }],
  temperature: 0,
});

console.log("STRUCTURED RESPONSE:");
console.log(structuredCompletion.choices[0].message.content);

// Note: This demonstrates the complete iterative refinement process:
// 1. Started with verbose, unfocused output
// 2. Added length constraints
// 3. Targeted specific audience (retailers) and materials focus
// 4. Added specific requirements (product IDs)
// 5. Added structured output (HTML table with dimensions)
// Each iteration builds upon the previous improvements while adding new requirements.
