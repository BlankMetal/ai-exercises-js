import OpenAI from "openai";

const openai = new OpenAI();

// Translation: Using ChatGPT's multilingual capabilities
// ChatGPT is trained with sources in many languages, giving it translation abilities

console.log("=== Basic Translation ===");
console.log("Translating English text to Spanish\n");

// Example 1: Basic English to Spanish translation
const basicTranslationPrompt = `Translate the following English text to Spanish: \
\`Hi, I would like to order a blender\``;

console.log("Prompt:");
console.log(basicTranslationPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const basicTranslation = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: basicTranslationPrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(basicTranslation.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 2: Language identification
console.log("=== Language Identification ===");
console.log("Identifying the language of given text\n");

const languageIdentificationPrompt = `Tell me which language this is: 
\`Combien coûte le lampadaire?\``;

console.log("Prompt:");
console.log(languageIdentificationPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const languageIdentification = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: languageIdentificationPrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(languageIdentification.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 3: Multiple language translation
console.log("=== Multiple Language Translation ===");
console.log("Translating to multiple languages including creative variants\n");

const multiLanguagePrompt = `Translate the following text to French and Spanish
and English pirate: \
\`I want to order a basketball\``;

console.log("Prompt:");
console.log(multiLanguagePrompt);
console.log("\n" + "-".repeat(50) + "\n");

const multiLanguageTranslation = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: multiLanguagePrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(multiLanguageTranslation.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 4: Formal vs Informal translation
console.log("=== Formal vs Informal Translation ===");
console.log("Demonstrating different levels of formality in translation\n");

const formalInformalPrompt = `Translate the following text to Spanish in both the \
formal and informal forms: 
'Would you like to order a pillow?'`;

console.log("Prompt:");
console.log(formalInformalPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const formalInformalTranslation = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: formalInformalPrompt }],
  temperature: 0,
});

console.log("Response:");
console.log(formalInformalTranslation.choices[0].message.content);

// Key learning points about translation:
// 1. ChatGPT can translate between many language pairs
// 2. It can identify languages from text samples
// 3. It understands formal vs informal registers
// 4. It can even translate to creative variants (like "pirate English")
// 5. Translation quality is generally high for common languages
