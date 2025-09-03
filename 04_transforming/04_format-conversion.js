import OpenAI from "openai";

const openai = new OpenAI();

// Format Conversion: Converting between different data formats
// ChatGPT can translate between formats. The prompt should describe the input and output formats.

console.log("=== Format Conversion ===");
console.log("Converting data between different formats\n");

// Example 1: JSON to HTML Table
console.log("=== JSON to HTML Table ===");
console.log("Converting a JavaScript object/JSON to an HTML table\n");

const dataJson = {
  "restaurant employees": [
    { "name": "Shyam", "email": "shyamjaiswal@gmail.com" },
    { "name": "Bob", "email": "bob32@gmail.com" },
    { "name": "Jai", "email": "jai87@gmail.com" }
  ]
};

const jsonToHtmlPrompt = `Translate the following python dictionary from JSON to an HTML \
table with column headers and title: ${JSON.stringify(dataJson)}`;

console.log("Original JSON data:");
console.log(JSON.stringify(dataJson, null, 2));
console.log("\nPrompt:");
console.log(jsonToHtmlPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const htmlResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: jsonToHtmlPrompt }],
  temperature: 0,
});

console.log("HTML Response:");
console.log(htmlResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 2: CSV to JSON
console.log("=== CSV to JSON ===");
console.log("Converting CSV format to JSON structure\n");

const csvData = `Name,Age,Department,Salary
John Smith,30,Engineering,75000
Sarah Johnson,28,Marketing,65000
Mike Brown,35,Sales,70000`;

const csvToJsonPrompt = `Convert the following CSV data to JSON format with proper structure:

${csvData}`;

console.log("Original CSV data:");
console.log(csvData);
console.log("\nPrompt:");
console.log(csvToJsonPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const jsonResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: csvToJsonPrompt }],
  temperature: 0,
});

console.log("JSON Response:");
console.log(jsonResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 3: XML to YAML
console.log("=== XML to YAML ===");
console.log("Converting XML configuration to YAML format\n");

const xmlData = `<configuration>
  <database>
    <host>localhost</host>
    <port>5432</port>
    <name>myapp</name>
  </database>
  <cache>
    <enabled>true</enabled>
    <ttl>3600</ttl>
  </cache>
</configuration>`;

const xmlToYamlPrompt = `Convert the following XML configuration to YAML format:

${xmlData}`;

console.log("Original XML data:");
console.log(xmlData);
console.log("\nPrompt:");
console.log(xmlToYamlPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const yamlResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: xmlToYamlPrompt }],
  temperature: 0,
});

console.log("YAML Response:");
console.log(yamlResponse.choices[0].message.content);
console.log("\n" + "=".repeat(70) + "\n");

// Example 4: Markdown to HTML
console.log("=== Markdown to HTML ===");
console.log("Converting Markdown content to HTML\n");

const markdownData = `# Project Documentation

## Overview
This project demonstrates **format conversion** capabilities.

### Features
- Data transformation
- Multiple format support
- *Easy to use*

### Code Example
\`\`\`javascript
const data = { name: "example" };
\`\`\`

[Learn more](https://example.com)`;

const markdownToHtmlPrompt = `Convert the following Markdown to clean HTML:

${markdownData}`;

console.log("Original Markdown:");
console.log(markdownData);
console.log("\nPrompt:");
console.log(markdownToHtmlPrompt);
console.log("\n" + "-".repeat(50) + "\n");

const markdownHtmlResponse = await openai.chat.completions.create({
  model: "gpt-4.1-mini",
  messages: [{ role: "user", content: markdownToHtmlPrompt }],
  temperature: 0,
});

console.log("HTML Response:");
console.log(markdownHtmlResponse.choices[0].message.content);

// Key applications of format conversion:
// 1. Data migration between systems
// 2. API response transformation
// 3. Configuration file conversion
// 4. Report generation in different formats
// 5. Content management system integration
// 6. Database import/export operations
