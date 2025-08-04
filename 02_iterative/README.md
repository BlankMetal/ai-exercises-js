# Iterative Prompt Development Exercises

These exercises demonstrate the iterative process of refining prompts to generate better marketing copy from a product fact sheet, based on the L3-Iterative lesson from the ChatGPT Prompt Engineering for Developers course.

## Running the Exercises

Each exercise can be run independently:

```bash
node 02_iterative/01_too-long.js
node 02_iterative/02_wrong-focus.js
node 02_iterative/03_needs-structure.js
```

## Exercise Overview

These exercises follow the iterative refinement process using a furniture product fact sheet, showing how to progressively improve prompts by addressing specific issues.

### 01_too-long.js - Issue 1: The text is too long
- **Problem**: Initial prompts often generate verbose, lengthy descriptions
- **Solution**: Add specific length constraints (e.g., "Use at most 50 words")
- **Learning**: Demonstrates how length constraints dramatically improve conciseness
- **Comparison**: Shows before/after responses to highlight the improvement

### 02_wrong-focus.js - Issue 2: Text focuses on the wrong details  
- **Problem**: Generic marketing copy doesn't serve specific audiences
- **Solution**: Target specific audiences and focus on relevant details
- **Progression**:
  1. Length-constrained but generic copy
  2. Technical focus for furniture retailers
  3. Include specific product IDs from specifications
- **Learning**: Shows how audience targeting and specific requirements improve relevance

### 03_needs-structure.js - Issue 3: Description needs a table of dimensions
- **Problem**: Plain text descriptions lack structured information
- **Solution**: Add requirements for tables, HTML formatting, and structured output
- **Features**:
  - HTML formatting for web use
  - Dimensions table with specific column requirements
  - Measurements converted to inches only
- **Learning**: Demonstrates how to add complex formatting and structure requirements

## Key Learning Points

### The Iterative Process
1. **Start Simple**: Begin with a basic prompt to establish baseline
2. **Identify Issues**: Analyze output to find specific problems
3. **Refine Incrementally**: Address one issue at a time
4. **Build Upon Success**: Each iteration improves on the previous version
5. **Test and Compare**: Always compare new output with previous versions

### Common Prompt Issues and Solutions
- **Too Verbose** → Add length constraints
- **Wrong Audience** → Specify target audience and their needs
- **Missing Details** → Add specific requirements for information inclusion
- **Poor Structure** → Request specific formatting (HTML, tables, JSON)
- **Generic Output** → Focus on specific aspects relevant to use case

### Best Practices for Iteration
- **Be Specific**: Vague requirements lead to inconsistent results
- **One Change at a Time**: Isolate the impact of each refinement
- **Preserve What Works**: Build on successful elements from previous iterations
- **Test Edge Cases**: Try different inputs to ensure robustness
- **Document Changes**: Keep track of what works and what doesn't

## The Furniture Example

All exercises use the same furniture product fact sheet containing:
- **Overview**: Product family, options, settings
- **Construction**: Technical build details
- **Dimensions**: Measurements in both CM and inches
- **Options**: Customization choices
- **Materials**: Detailed material specifications
- **Origin**: Manufacturing location

This comprehensive fact sheet provides rich source material for demonstrating how different prompt refinements extract and present different aspects of the same information.

## Experimentation Tips

- **Try Different Lengths**: Experiment with 25, 50, 100 word limits
- **Change Audiences**: Target consumers vs. retailers vs. manufacturers
- **Vary Formats**: Request JSON, XML, or different HTML structures
- **Add Constraints**: Include brand voice, tone, or style requirements
- **Test Other Products**: Apply the same iterative approach to different domains

## Real-World Applications

This iterative approach applies to many scenarios:
- **Product Descriptions**: E-commerce, catalogs, specifications
- **Content Generation**: Blog posts, social media, newsletters
- **Data Extraction**: Converting technical specs to user-friendly formats
- **Audience Adaptation**: Same content for different stakeholders
- **Format Conversion**: Plain text to structured formats

The key is to start simple, identify specific issues, and refine incrementally while building on what works.
