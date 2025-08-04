# Guidelines Exercises

These exercises are based on the fundamental principles of prompt engineering from the ChatGPT Prompt Engineering for Developers course.

## Running the Exercises

Each exercise can be run independently:

```bash
node 01_guidelines/01_delimiters.js
node 01_guidelines/02_structured-output.js
node 01_guidelines/03_conditional-checking.js
node 01_guidelines/04_few-shot-prompting.js
node 01_guidelines/05_step-by-step-thinking.js
node 01_guidelines/06_work-out-solution.js
node 01_guidelines/07_hallucinations.js
```

## Exercise Overview

### Principle 1: Write Clear and Specific Instructions

**01_delimiters.js** - Use delimiters to clearly separate different parts of input
- Demonstrates using triple quotes to separate text for summarization
- Shows how delimiters prevent prompt injection and improve clarity

**02_structured-output.js** - Request structured formats like JSON for consistent responses
- Asks for book recommendations in JSON format
- Makes responses easy to parse programmatically

**03_conditional-checking.js** - Ask the model to check conditions before responding
- Tests two different texts: one with instructions, one without
- Shows how models can handle different input types appropriately

**04_few-shot-prompting.js** - Provide examples to guide the model's response style
- Uses a grandparent/child dialogue example
- Demonstrates how examples help maintain consistent tone and format

### Principle 2: Give the Model Time to "Think"

**05_step-by-step-thinking.js** - Break complex tasks into sequential steps
- Compares basic step-by-step vs. format-specified approaches
- Shows how explicit formatting improves output consistency

**06_work-out-solution.js** - Have the model work out its own solution before evaluation
- Compares direct evaluation vs. "work out solution first" approaches
- Demonstrates how this prevents hasty, incorrect judgments

### Model Limitations

**07_hallucinations.js** - Understand and identify when models generate false information
- Asks about a non-existent product from a real company
- Illustrates the importance of fact-checking AI responses

## Key Learning Points

1. **Clarity over brevity** - Longer, more specific prompts often work better
2. **Structure helps** - Requesting specific formats improves consistency
3. **Examples guide behavior** - Few-shot prompting is powerful for style consistency
4. **Step-by-step reasoning** - Breaking down complex tasks improves accuracy
5. **Verification is crucial** - Always fact-check important information from AI models

## Experimentation Tips

- Try modifying the prompts to see how small changes affect outputs
- Experiment with different delimiters (""", <>, ###, etc.)
- Test the conditional checking with your own text examples
- Create your own few-shot examples for different styles
- Try the step-by-step approach with other complex problems
