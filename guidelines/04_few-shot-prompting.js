import OpenAI from "openai";

const openai = new OpenAI();

// Tactic 4: "Few-shot" prompting
// Provide examples to help the model understand the desired style or format

const prompt = `Your task is to answer in a consistent style.

<child>: Teach me about patience.

<grandparent>: The river that carves the deepest 
valley flows from a modest spring; the 
grandest symphony originates from a single note; 
the most intricate tapestry begins with a solitary thread.

<child>: Teach me about resilience.`;

console.log("Prompt:");
console.log(prompt);
console.log("\n" + "=".repeat(50) + "\n");

const completion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt }
  ],
  temperature: 0, // Low temperature to maintain consistent style
});

console.log("Response:");
console.log(completion.choices[0].message.content);

// Note: The model learns from the example and responds in the same poetic, metaphorical style
// This technique is powerful for maintaining consistent tone, format, or approach
