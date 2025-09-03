import OpenAI from "openai";

const openai = new OpenAI();

// Tone Transformation: Adjusting writing style for different audiences
// Writing can vary based on the intended audience. ChatGPT can produce different tones.

console.log("=== Tone Transformation ===");
console.log("Converting between different writing styles and tones\n");

// Example 1: Slang to Business Letter
console.log("=== Slang to Business Communication ===");
console.log("Converting casual slang to professional business language\n");

const slangToBusiness = `Translate the following from slang to a business letter: 
'Dude, This is Joe, check out this spec on this standing lamp.'`;

console.log("Prompt:");
console.log(slangToBusiness);
console.log("\n" + "-".repeat(50) + "\n");

const businessResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: slangToBusiness }],
  temperature: 0,
});

console.log("Response:");
console.log(businessResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 2: Formal to Casual
console.log("=== Formal to Casual Tone ===");
console.log("Converting formal language to casual, friendly tone\n");

const formalToCasual = `Convert this formal message to a casual, friendly tone:
'We regret to inform you that your application has been declined due to insufficient qualifications. Please feel free to reapply when you have acquired the necessary experience.'`;

console.log("Prompt:");
console.log(formalToCasual);
console.log("\n" + "-".repeat(50) + "\n");

const casualResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: formalToCasual }],
  temperature: 0,
});

console.log("Response:");
console.log(casualResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 3: Technical to Non-technical
console.log("=== Technical to Non-technical ===");
console.log("Explaining technical concepts in simple terms\n");

const technicalToSimple = `Rewrite this technical explanation for a non-technical audience:
'The API endpoint utilizes REST architecture with JSON serialization for data transfer, implementing OAuth 2.0 for authentication and rate limiting to prevent abuse.'`;

console.log("Prompt:");
console.log(technicalToSimple);
console.log("\n" + "-".repeat(50) + "\n");

const simpleResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: technicalToSimple }],
  temperature: 0,
});

console.log("Response:");
console.log(simpleResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 4: Customer Support Tone Adjustment
console.log("=== Customer Support Tone Adjustment ===");
console.log("Adjusting tone for empathetic customer service\n");

const customerServiceTone = `Transform this blunt message into an empathetic customer service response:
'Your warranty expired. We can't fix it for free. Pay $200 or buy a new one.'`;

console.log("Prompt:");
console.log(customerServiceTone);
console.log("\n" + "-".repeat(50) + "\n");

const serviceResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: customerServiceTone }],
  temperature: 0,
});

console.log("Response:");
console.log(serviceResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 5: Academic to Conversational
console.log("=== Academic to Conversational ===");
console.log("Converting academic writing to conversational style\n");

const academicToConversational = `Convert this academic text to a conversational blog post style:
'This study investigates the correlation between social media engagement metrics and consumer purchasing behavior through a quantitative analysis of longitudinal data from 10,000 participants over a 12-month period.'`;

console.log("Prompt:");
console.log(academicToConversational);
console.log("\n" + "-".repeat(50) + "\n");

const conversationalResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: academicToConversational }],
  temperature: 0,
});

console.log("Response:");
console.log(conversationalResponse.choices[0].message.content);

// Key applications of tone transformation:
// 1. Business communication - adapting messages for different audiences
// 2. Customer service - maintaining empathetic, helpful tone
// 3. Content creation - matching brand voice and target audience
// 4. Technical documentation - making complex topics accessible
// 5. Social media - adapting content for different platforms
