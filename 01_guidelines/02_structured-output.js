import OpenAI from "openai";

const openai = new OpenAI();

// Tactic 2: Ask for a structured output
// JSON, HTML, or other structured formats help ensure consistent, parseable responses

const prompt = `Generate a list of three made-up book titles along 
with their authors and genres. 
Provide them in JSON format with the following keys: 
book_id, title, author, genre.`;

console.log("Prompt:");
console.log(prompt);
console.log("\n" + "=".repeat(50) + "\n");

const completion = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt }
  ],
  temperature: 0, // Low temperature for consistent, structured responses
  response_format: {
    type: "json_schema",
    json_schema: {
      name: "book_list",
      strict: true,
      schema: {
        type: "object",
        properties: {
          books: {
            type: "array",
            items: {
              type: "object",
              properties: {
                book_id: {
                  type: "string",
                  description: "Unique identifier for the book"
                },
                title: {
                  type: "string",
                  description: "The title of the book"
                },
                author: {
                  type: "string",
                  description: "The author of the book"
                },
                genre: {
                  type: "string",
                  description: "The genre of the book"
                }
              },
              required: ["book_id", "title", "author", "genre"],
              additionalProperties: false
            }
          }
        },
        required: ["books"],
        additionalProperties: false
      }
    }
  }
});

console.log("Response:");
const rawJson = completion.choices[0].message.content;
const parsedJson = JSON.parse(rawJson);
console.log(JSON.stringify(parsedJson, null, 2));

// Note: The structured output makes it easy to parse and use the response programmatically
// You could parse this JSON and use it in your application
