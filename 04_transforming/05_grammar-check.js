import OpenAI from "openai";

const openai = new OpenAI();

// Spellcheck/Grammar check: Using LLMs to proofread and correct text
// To signal to the LLM that you want it to proofread your text, 
// instruct the model to 'proofread' or 'proofread and correct'.

console.log("=== Grammar and Spellcheck ===");
console.log("Using AI to identify and correct common writing errors\n");

// Example texts with various grammar and spelling problems
const testTexts = [
  "The girl with the black and white puppies have a ball.",  // Subject-verb disagreement
  "Yolanda has her notebook.", // Correct sentence
  "Its going to be a long day. Does the car need it's oil changed?",  // Homonyms
  "Their goes my freedom. There going to bring they're suitcases.",  // Homonyms
  "Your going to need you're notebook.",  // Homonyms
  "That medicine effects my ability to sleep. Have you heard of the butterfly affect?", // Homonyms
  "This phrase is to cherck chatGPT for speling abilitty"  // Spelling errors
];

console.log("=== Basic Proofreading Examples ===");
console.log("Testing various grammar and spelling errors\n");

for (const [index, text] of testTexts.entries()) {
  console.log(`Example ${index + 1}:`);
  console.log(`Original: "${text}"`);
  
  const proofreadPrompt = `Proofread and correct the following text
and rewrite the corrected version. If you don't find
any errors, just say "No errors found". Don't use 
any punctuation around the text:

\`${text}\``;
  
  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: proofreadPrompt }],
    temperature: 0,
  });
  
  console.log(`Corrected: ${response.choices[0].message.content}`);
  console.log("-".repeat(60));
}

console.log("\n" + "=".repeat(70) + "\n");

// Example: Comprehensive text correction and improvement
console.log("=== Comprehensive Text Improvement ===");
console.log("Correcting and enhancing a product review\n");

const productReviewText = `Got this for my daughter for her birthday cuz she keeps taking \
mine from my room.  Yes, adults also like pandas too.  She takes \
it everywhere with her, and it's super soft and cute.  One of the \
ears is a bit lower than the other, and I don't think that was \
designed to be asymmetrical. It's a bit small for what I paid for it \
though. I think there might be other options that are bigger for \
the same price.  It arrived a day earlier than expected, so I got \
to play with it myself before I gave it to my daughter.`;

console.log("Original review:");
console.log(productReviewText);
console.log("\n" + "-".repeat(50) + "\n");

// Basic proofreading
const basicProofreadPrompt = `proofread and correct this review: \`${productReviewText}\``;

console.log("Basic proofreading prompt:");
console.log(basicProofreadPrompt);
console.log("\n" + "-".repeat(30) + "\n");

const basicProofreadResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: basicProofreadPrompt }],
  temperature: 0,
});

console.log("Basic correction:");
console.log(basicProofreadResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Enhanced proofreading with style improvement
console.log("=== Enhanced Proofreading with Style Improvement ===");
console.log("Making content more compelling and professional\n");

const enhancedProofreadPrompt = `proofread and correct this review. Make it more compelling. 
Ensure it follows APA style guide and targets an advanced reader. 
Output in markdown format.

Text: \`${productReviewText}\``;

console.log("Enhanced proofreading prompt:");
console.log(enhancedProofreadPrompt);
console.log("\n" + "-".repeat(30) + "\n");

const enhancedProofreadResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: enhancedProofreadPrompt }],
  temperature: 0,
});

console.log("Enhanced version (Markdown formatted):");
console.log(enhancedProofreadResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example: Email proofreading
console.log("=== Professional Email Proofreading ===");
console.log("Correcting and improving business communication\n");

const emailText = `Hi john,

hope your doing well! I wanted to follow up on the meeting we had last week. Their were a few points that I think we should discuss further, particularly around the budget and timeline.

Could we schedual another meeting for next week? I'm availible tuesday or wednesday afternoon.

Let me no if this works for you.

Best,
Sarah`;

const emailProofreadPrompt = `Proofread and correct this business email, making it professional and error-free:

${emailText}`;

console.log("Original email:");
console.log(emailText);
console.log("\nProofreading prompt:");
console.log(emailProofreadPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const emailResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: emailProofreadPrompt }],
  temperature: 0,
});

console.log("Corrected email:");
console.log(emailResponse.choices[0].message.content);

// Key benefits of AI proofreading:
// 1. Catches common grammar mistakes (subject-verb agreement, tense consistency)
// 2. Identifies and corrects homonym errors (there/their/they're, its/it's)
// 3. Fixes spelling mistakes and typos
// 4. Can improve style and tone while maintaining meaning
// 5. Adapts corrections to specific style guides or audiences
// 6. Provides consistent quality across different types of content
