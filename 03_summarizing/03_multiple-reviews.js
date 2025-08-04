import OpenAI from "openai";

const openai = new OpenAI();

// Multiple Review Processing: Batch summarization with consistent approach
// This demonstrates professional patterns for handling multiple similar tasks

const reviews = [
  {
    name: "Panda Plush Toy",
    review: `Got this panda plush toy for my daughter's birthday, 
who loves it and takes it everywhere. It's soft and 
super cute, and its face has a friendly look. It's 
a bit small for what I paid though. I think there 
might be other options that are bigger for the 
same price. It arrived a day earlier than expected, 
so I got to play with it myself before I gave it 
to her.`,
  },
  {
    name: "Standing Lamp",
    review: `Needed a nice lamp for my bedroom, and this one 
had additional storage and not too high of a price 
point. Got it fast - arrived in 2 days. The string 
to the lamp broke during the transit and the company 
happily sent over a new one. Came within a few days 
as well. It was easy to put together. Then I had a 
missing part, so I contacted their support and they 
very quickly got me the missing piece! Seems to me 
to be a great company that cares about their customers 
and products.`,
  },
  {
    name: "Electric Toothbrush",
    review: `My dental hygienist recommended an electric toothbrush, 
which is why I got this. The battery life seems to be 
pretty impressive so far. After initial charging and 
leaving the charger plugged in for the first week to 
condition the battery, I've unplugged the charger and 
been using it for twice daily brushing for the last 
3 weeks all on the same charge. But the toothbrush head 
is too small. I've seen baby toothbrushes bigger than 
this one. I wish the head was bigger with different 
length bristles to get between teeth better because 
this one doesn't. Overall if you can get this one 
around the $50 mark, it's a good deal. The manufacturer's 
replacements heads are pretty expensive, but you can 
get generic ones that're more reasonably priced. This 
toothbrush makes me feel like I've been to the dentist 
every day. My teeth feel sparkly clean!`,
  },
  {
    name: "Blender System",
    review: `So, they still had the 17 piece system on seasonal 
sale for around $49 in the month of November, about 
half off, but for some reason (call it price gouging) 
around the second week of December the prices all went 
up to about anywhere from between $70-$89 for the same 
system. And the 11 piece system went up around $10 or 
so in price also from the earlier sale price of $29. 
So it looks okay, but if you look at the base, the part 
where the blade locks into place doesn't look as good 
as in previous editions from a few years ago, but I 
plan to be very gentle with it. After about a year, 
the motor was making a funny noise. I called customer 
service but the warranty expired already, so I had to 
buy another one. FYI: The overall quality has gone down 
in these types of products, so they are kind of counting 
on brand recognition and consumer loyalty to maintain sales. 
Got it in about two days.`,
  },
];

console.log(
  "Processing multiple product reviews with consistent summarization...\n"
);

// Use for...of loop to process each review with the same template
for (const { name, review } of reviews) {
  console.log(`=== ${name} Review ===`);

  const prompt = `Your task is to generate a short summary of a product \
review from an ecommerce site.

Summarize the review below, delimited by triple quotes, in at most 20 words.

Review: """${review}"""`;

  console.log("Prompt:");
  console.log(prompt);
  console.log("\n" + "-".repeat(50) + "\n");

  const completion = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
  });

  console.log("Summary:");
  console.log(completion.choices[0].message.content);
  console.log("\n" + "=".repeat(70) + "\n");
}

console.log("Batch processing complete! All reviews summarized consistently.");

// Note: This demonstrates several important patterns:
// 1. Using arrays to organize multiple similar data items
// 2. for...of loop with destructuring for clean, readable iteration
// 3. Consistent prompt templates applied to all items
// 4. Professional batch processing patterns for real-world applications
// 5. Clear progress indicators and structured output formatting
