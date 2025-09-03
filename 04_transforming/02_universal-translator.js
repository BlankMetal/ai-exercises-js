import OpenAI from "openai";

const openai = new OpenAI();

// Universal Translator: Real-world scenario
// Imagine you're in charge of IT at a large multinational e-commerce company.
// Users message you with IT issues in all their native languages.
// Your staff speaks only their native languages. You need a universal translator!

console.log("=== Universal Translator for IT Support ===");
console.log("Handling multilingual IT support requests\n");

// Sample IT support messages in various languages
const userMessages = [
  "La performance du système est plus lente que d'habitude.",  // French: System performance is slower than normal         
  "Mi monitor tiene píxeles que no se iluminan.",              // Spanish: My monitor has pixels that are not lighting
  "Il mio mouse non funziona",                                 // Italian: My mouse is not working
  "Mój klawisz Ctrl jest zepsuty",                             // Polish: My keyboard has a broken control key
  "我的屏幕在闪烁"                                               // Chinese: My screen is flashing
];

console.log("Processing IT support requests from users around the world...\n");

for (const issue of userMessages) {
  console.log("=".repeat(60));
  
  // Step 1: Identify the language
  const languagePrompt = `Tell me what language this is: \`${issue}\``;
  
  const languageResponse = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: languagePrompt }],
    temperature: 0,
  });
  
  const detectedLanguage = languageResponse.choices[0].message.content;
  console.log(`Original message (${detectedLanguage}): ${issue}`);
  
  // Step 2: Translate to English and Korean for different support teams
  const translationPrompt = `Translate the following text to English \
and Korean: \`${issue}\``;
  
  const translationResponse = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: translationPrompt }],
    temperature: 0,
  });
  
  console.log("\nTranslations:");
  console.log(translationResponse.choices[0].message.content);
  console.log("\n");
}

console.log("=".repeat(60));
console.log("\n=== Enhanced Universal Translator ===");
console.log("Adding technical context and urgency assessment\n");

// Enhanced version: Add technical categorization and urgency
const enhancedPrompt = `You are a universal translator for IT support. 
For each message, provide:
1. Original language identification
2. English translation
3. Technical category (Hardware/Software/Network/Other)
4. Urgency level (Low/Medium/High/Critical)

Message: "${userMessages[1]}"`;

console.log("Enhanced prompt:");
console.log(enhancedPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const enhancedResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: enhancedPrompt }],
  temperature: 0,
});

console.log("Enhanced response:");
console.log(enhancedResponse.choices[0].message.content);

// Key benefits of universal translation:
// 1. Enables global customer support without language barriers
// 2. Allows staff to work in their native languages
// 3. Provides consistent service quality across languages
// 4. Can be enhanced with domain-specific context
// 5. Scales to support any number of languages
