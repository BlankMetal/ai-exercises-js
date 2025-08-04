import OpenAI from "openai";

const openai = new OpenAI();

// Tactic 1: Use delimiters to clearly indicate distinct parts of the input
// Delimiters can be anything like: """, < >, <tag> </tag>, :

const text = `You should express what you want a model to do by 
providing instructions that are as clear and 
specific as you can possibly make them. 
This will guide the model towards the desired output, 
and reduce the chances of receiving irrelevant 
or incorrect responses. Don't confuse writing a 
clear prompt with writing a short prompt. 
In many cases, longer prompts provide more clarity 
and context for the model, which can lead to 
more detailed and relevant outputs.`;

// Using triple quotes as delimiters to clearly separate the text to be summarized
const prompt = `Summarize the text delimited by triple quotes 
into a single sentence.

"""${text}"""`;

console.log("Prompt:");
console.log(prompt);
console.log("\n" + "=".repeat(50) + "\n");

const completion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt }
  ],
  temperature: 0, // Low temperature for consistent, focused responses
});

console.log("Response:");
console.log(completion.choices[0].message.content);
