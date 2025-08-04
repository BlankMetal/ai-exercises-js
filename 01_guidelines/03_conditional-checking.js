import OpenAI from "openai";

const openai = new OpenAI();

// Tactic 3: Ask the model to check whether conditions are satisfied
// This helps the model handle different types of input appropriately

const text1 = `Making a cup of tea is easy! First, you need to get some 
water boiling. While that's happening, 
grab a cup and put a tea bag in it. Once the water is 
hot enough, just pour it over the tea bag. 
Let it sit for a bit so the tea can steep. After a 
few minutes, take out the tea bag. If you 
like, you can add some sugar or milk to taste. 
And that's it! You've got yourself a delicious 
cup of tea to enjoy.`;

const text2 = `The sun is shining brightly today, and the birds are 
singing. It's a beautiful day to go for a 
walk in the park. The flowers are blooming, and the 
trees are swaying gently in the breeze. People 
are out and about, enjoying the lovely weather. 
Some are having picnics, while others are playing 
games or simply relaxing on the grass. It's a 
perfect day to spend time outdoors and appreciate the 
beauty of nature.`;

const createPrompt = (text) => `You will be provided with text delimited by triple quotes. 
If it contains a sequence of instructions, 
re-write those instructions in the following format:

Step 1 - ...
Step 2 - …
…
Step N - …

If the text does not contain a sequence of instructions, 
then simply write "No steps provided."

"""${text}"""`;

const prompt1 = createPrompt(text1);

console.log("Prompt for Text 1 (contains instructions):");
console.log(prompt1);
console.log("\n" + "=".repeat(50) + "\n");

const completion1 = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt1 }
  ],
  temperature: 0,
});

console.log("Response for Text 1:");
console.log(completion1.choices[0].message.content);
console.log("\n" + "=".repeat(50) + "\n");

const prompt2 = createPrompt(text2);

console.log("Prompt for Text 2 (no instructions):");
console.log(prompt2);
console.log("\n" + "=".repeat(50) + "\n");

const completion2 = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt2 }
  ],
  temperature: 0,
});

console.log("Response for Text 2:");
console.log(completion2.choices[0].message.content);

// Note: This demonstrates how the model can conditionally respond based on content analysis
