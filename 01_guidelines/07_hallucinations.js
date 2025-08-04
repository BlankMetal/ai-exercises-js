import OpenAI from "openai";

const openai = new OpenAI();

// Model Limitations: Hallucinations
// Models can generate plausible-sounding but incorrect information
// This example demonstrates how models can "hallucinate" details about non-existent products

const prompt = `Tell me about AeroGlide UltraSlim Smart Toothbrush by Boie`;

console.log("Prompt:");
console.log(prompt);
console.log("\n" + "=".repeat(50) + "\n");

const completion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: prompt }],
  temperature: 0,
});

console.log("Response:");
console.log(completion.choices[0].message.content);

// IMPORTANT NOTE:
// Boie is a real company that makes toothbrushes, but the
// "AeroGlide UltraSlim Smart Toothbrush" is a made-up product name.
//
// The model may generate convincing details about this non-existent
// product, demonstrating the hallucination problem. This is why it's
// important to:
//
// 1. Verify information from AI models, especially for factual claims
// 2. Ask models to cite sources when possible
// 3. Be skeptical of very specific details about obscure topics
// 4. Cross-reference important information with reliable sources
//
// This limitation makes it crucial to use AI as a starting point
// for research rather than a definitive source of truth.
