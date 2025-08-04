import OpenAI from "openai";

const openai = new OpenAI();

// Principle 2: Give the model time to "think"
// Tactic 1: Specify the steps required to complete a task

const text = `In a charming village, siblings Jack and Jill set out on 
a quest to fetch water from a hilltop 
well. As they climbed, singing joyfully, misfortune 
struck—Jack tripped on a stone and tumbled 
down the hill, with Jill following suit. 
Though slightly battered, the pair returned home to 
comforting embraces. Despite the mishap, 
their adventurous spirits remained undimmed, and they 
continued exploring with delight.`;

// Example 1: Basic step-by-step instructions
const prompt1 = `Perform the following actions: 
1 - Summarize the following text delimited by triple 
quotes with 1 sentence.
2 - Translate the summary into French.
3 - List each name in the French summary.
4 - Output a json object that contains the following 
keys: french_summary, num_names.

Separate your answers with line breaks.

Text:
"""${text}"""`;

console.log("Prompt 1 (basic step-by-step):");
console.log(prompt1);
console.log("\n" + "=".repeat(50) + "\n");

const completion1 = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt1 }
  ],
  temperature: 0,
});

console.log("Response 1:");
console.log(completion1.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 2: More structured format specification
const prompt2 = `Your task is to perform the following actions: 
1 - Summarize the following text delimited by 
  <> with 1 sentence.
2 - Translate the summary into French.
3 - List each name in the French summary.
4 - Output a json object that contains the 
  following keys: french_summary, num_names.

Use the following format:
Text: <text to summarize>
Summary: <summary>
Translation: <summary translation>
Names: <list of names in French summary>
Output JSON: <json with summary and num_names>

Text: <${text}>`;

console.log("Prompt 2 (with specified format):");
console.log(prompt2);
console.log("\n" + "=".repeat(50) + "\n");

const completion2 = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt2 }
  ],
  temperature: 0,
});

console.log("Response 2:");
console.log(completion2.choices[0].message.content);

// Note: Specifying the exact format helps ensure consistent, structured output
// The second approach with format specification typically produces more reliable results
