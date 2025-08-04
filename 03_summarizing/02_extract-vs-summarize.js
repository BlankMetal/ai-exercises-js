import OpenAI from "openai";

const openai = new OpenAI();

// Extract vs Summarize: Understanding the difference in approach and precision
// This demonstrates how word choice in prompts affects output accuracy

const productReview = `Got this panda plush toy for my daughter's birthday, 
who loves it and takes it everywhere. It's soft and 
super cute, and its face has a friendly look. It's 
a bit small for what I paid though. I think there 
might be other options that are bigger for the 
same price. It arrived a day earlier than expected, 
so I got to play with it myself before I gave it 
to her.`;

// Example 1: Using "summarize" instruction for shipping focus
console.log("=== Summarize Approach (Shipping Focus) ===");
console.log(
  "Using 'summarize' instruction - may include broader context and interpretation\n"
);

const summarizePrompt = `Your task is to generate a short summary of a product \
review from an ecommerce site to give feedback to the Shipping department.

Summarize the review below, delimited by triple quotes, in at most 30 words, \
and focusing on any aspects that mention shipping and delivery of the product.

Review: """${productReview}"""`;

console.log("Prompt:");
console.log(summarizePrompt);
console.log("\n" + "-".repeat(50) + "\n");

const summarizeCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: summarizePrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(summarizeCompletion.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 2: Using "extract" instruction for shipping focus
console.log("=== Extract Approach (Shipping Focus) ===");
console.log(
  "Using 'extract' instruction - focuses on pulling specific information only\n"
);

const extractPrompt = `Your task is to extract relevant information from \
a product review from an ecommerce site to give \
feedback to the Shipping department.

From the review below, delimited by triple quotes \
extract the information relevant to shipping and \
delivery. Limit to 30 words.

Review: """${productReview}"""`;

console.log("Prompt:");
console.log(extractPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const extractCompletion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: extractPrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(extractCompletion.choices[0].message.content);

// Note: Key differences between "summarize" and "extract" for shipping focus:
// 1. SUMMARIZE: May include broader context even when shipping info is limited
// 2. EXTRACT: Focuses strictly on pulling out shipping-specific information
// 3. EXTRACT is more precise when specific information exists
// 4. SUMMARIZE may provide context when specific details are minimal
// This comparison shows how word choice affects precision in domain-specific tasks
