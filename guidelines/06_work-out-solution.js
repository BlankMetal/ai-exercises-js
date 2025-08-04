import OpenAI from "openai";

const openai = new OpenAI();

// Tactic 2: Instruct the model to work out its own solution before rushing to a conclusion
// This prevents the model from making hasty judgments and improves accuracy

// NOTE: This is more relevant for older models. More powerful models like GPT-4.1 can handle
// complex reasoning tasks directly, but this approach is still useful for structured
// problem-solving tasks where step-by-step reasoning is beneficial.

const question = `I'm building a solar power installation and I need 
help working out the financials. 
- Land costs $100 / square foot
- I can buy solar panels for $250 / square foot
- I negotiated a contract for maintenance that will cost 
me a flat $100k per year, and an additional $10 / square 
foot
What is the total cost for the first year of operations 
as a function of the number of square feet.`;

const studentSolution = `Let x be the size of the installation in square feet.
Costs:
1. Land cost: 100x
2. Solar panel cost: 250x
3. Maintenance cost: 100,000 + 100x
Total cost: 100x + 250x + 100,000 + 100x = 450x + 100,000`;

// First approach: Direct evaluation (often leads to incorrect assessment)
const prompt1 = `Determine if the student's solution is correct or not.

Question:
${question}

Student's Solution:
${studentSolution}`;

console.log("Prompt 1 (direct evaluation - often incorrect):");
console.log(prompt1);
console.log("\n" + "=".repeat(50) + "\n");

const completion1 = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
//   model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt1 }
  ],
  temperature: 0,
});

console.log("Response 1:");
console.log(completion1.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Second approach: Work out solution first, then compare
const prompt2 = `Your task is to determine if the student's solution 
is correct or not.
To solve the problem do the following:
- First, work out your own solution to the problem. 
- Then compare your solution to the student's solution 
and evaluate if the student's solution is correct or not. 
Don't decide if the student's solution is correct until 
you have done the problem yourself.

Use the following format:
Question:
"""
question here
"""
Student's solution:
"""
student's solution here
"""
Actual solution:
"""
steps to work out the solution and your solution here
"""
Is the student's solution the same as actual solution 
just calculated:
"""
yes or no
"""
Student grade:
"""
correct or incorrect
"""

Question:
"""
${question}
""" 
Student's solution:
"""
${studentSolution}
"""
Actual solution:`;

console.log("Prompt 2 (work out solution first - more accurate):");
console.log(prompt2);
console.log("\n" + "=".repeat(50) + "\n");

const completion2 = await openai.chat.completions.create({
  model: "gpt-3.5-turbo",
//   model: "gpt-4.1-mini",
  messages: [
    { role: "user", content: prompt2 }
  ],
  temperature: 0,
});

console.log("Response 2:");
console.log(completion2.choices[0].message.content);

// Note: The student's solution is actually incorrect - maintenance should be 100,000 + 10x, not 100x
// The second approach is more likely to catch this error because it forces the model to work through the problem step by step
