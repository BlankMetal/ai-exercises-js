import OpenAI from "openai";

const openai = new OpenAI();

// Summarization with different focuses and constraints
// This demonstrates how to progressively refine summarization prompts

const productReview = `Got this panda plush toy for my daughter's birthday, 
who loves it and takes it everywhere. It's soft and 
super cute, and its face has a friendly look. It's 
a bit small for what I paid though. I think there 
might be other options that are bigger for the 
same price. It arrived a day earlier than expected, 
so I got to play with it myself before I gave it 
to her.`;

// Example 1: Basic summarization without constraints
console.log("=== Basic Summarization ===");
console.log(
  "Demonstrates simple text summarization without specific constraints\n"
);

const basicPrompt = `Your task is to generate a short summary of a product \
review from an ecommerce site.

Summarize the review below, delimited by triple quotes.

Review: """${productReview}"""`;

console.log("Prompt:");
console.log(basicPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const basicCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: basicPrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(basicCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 2: Summarization with word limit
console.log("=== Word-Limited Summarization ===");
console.log("Shows how length constraints affect summary quality and focus\n");

const wordLimitPrompt = `Your task is to generate a short summary of a product \
review from an ecommerce site.

Summarize the review below, delimited by triple quotes, in at most 30 words.

Review: """${productReview}"""`;

console.log("Prompt:");
console.log(wordLimitPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const wordLimitCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: wordLimitPrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(wordLimitCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 3: Shipping-focused summarization
console.log("=== Shipping-Focused Summarization ===");
console.log(
  "Demonstrates audience-specific summarization for shipping department\n"
);

const shippingPrompt = `Your task is to generate a short summary of a product \
review from an ecommerce site to give feedback to the shipping department.

Summarize the review below, delimited by triple quotes, in at most 30 words, \
and focusing on any aspects that mention shipping and delivery of the product.

Review: """${productReview}"""`;

console.log("Prompt:");
console.log(shippingPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const shippingCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: shippingPrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(shippingCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 4: Price-focused summarization
console.log("=== Price-Focused Summarization ===");
console.log("Shows alternative audience targeting for pricing department\n");

const pricePrompt = `Your task is to generate a short summary of a product \
review from an ecommerce site to give feedback to the pricing department.

Summarize the review below, delimited by triple quotes, in at most 30 words, \
and focusing on any aspects that mention pricing and perceived value of the product.

Review: """${productReview}"""`;

console.log("Prompt:");
console.log(pricePrompt);
console.log("\n" + "-".repeat(50) + "\n");

const priceCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: pricePrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(priceCompletion.choices[0].message.content);

// Note: This progression shows how the same source material can be summarized
// differently based on constraints and audience needs:
// 1. Basic summary captures overall sentiment and key points
// 2. Word limits force prioritization of most important information
// 3. Department-specific focus extracts relevant operational insights
// 4. Different departments get different perspectives from the same review
