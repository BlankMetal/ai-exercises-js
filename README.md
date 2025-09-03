# AI Exercises - ChatGPT Prompt Engineering

JavaScript exercises for learning prompt engineering techniques with OpenAI's GPT models. These exercises are designed to help developers understand and practice effective prompting strategies.

## Sources

This project is based on content from two excellent repositories:

- **Content Source**: [ChatGPT Prompt Engineering for Developers](https://github.com/ksm26/chatGPT-Prompt-Engineering-for-Developers) - Original Jupyter notebooks containing prompt engineering concepts and examples
  - The original course is available at: https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/
- **Structure Source**: [OpenAI Quickstart Node.js](https://github.com/openai/openai-quickstart-node) - Project structure, JavaScript patterns, and setup methodology

## Prerequisites

- Node.js (version 14 or higher)
- An OpenAI API key

## Setup

1. **Clone or fork this repository**
   ```bash
   git clone <your-repo-url>
   cd ai-exercises
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your OpenAI API key**
   - Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```
   - Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_actual_api_key_here
   ```
   - Get your API key from: https://platform.openai.com/account/api-keys

## Exercise Categories

### 01_guidelines - Fundamental Principles
The `01_guidelines/` directory contains exercises based on fundamental prompt engineering principles. See [01_guidelines/README.md](01_guidelines/README.md) for detailed information about each exercise.

### 02_iterative - Iterative Development
The `02_iterative/` directory contains exercises demonstrating the iterative process of refining prompts to generate better outputs. See [02_iterative/README.md](02_iterative/README.md) for detailed information about each exercise.

### 03_summarizing - Text Summarization
The `03_summarizing/` directory contains exercises focused on text summarization techniques with different constraints and audience targeting. See [03_summarizing/README.md](03_summarizing/README.md) for detailed information about each exercise.

### 04_transforming - Text Transformation
The `04_transforming/` directory contains exercises demonstrating text transformation capabilities including language translation, tone adjustment, format conversion, and grammar checking. See [04_transforming/README.md](04_transforming/README.md) for detailed information about each exercise.

## Tips for Experimentation

- **Fork this repository** to create your own copy for experimentation
- **Modify the prompts** to see how small changes affect outputs
- **Try different temperature settings** (currently set to 0 for consistency)
- **Experiment with different models** by changing the model parameter
- **Add your own examples** to test the techniques with your use cases

## Future Additions

This repository currently contains the Guidelines, Iterative, Summarizing, and Transforming exercises. Future additions may include:

- Sentiment analysis and information extraction
- Content expansion techniques
- Chatbot conversation patterns

## Contributing

Feel free to submit issues or pull requests to improve these exercises or add new ones.

## License

MIT License - see LICENSE file for details.

## Additional Resources

- [ChatGPT Prompt Engineering for Developers Course](https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [OpenAI Cookbook](https://github.com/openai/openai-cookbook)
- [Prompt Engineering Guide](https://www.promptingguide.ai/)
