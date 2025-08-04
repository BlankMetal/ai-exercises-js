# AI Exercises - ChatGPT Prompt Engineering

JavaScript exercises for learning prompt engineering techniques with OpenAI's GPT models. These exercises are designed to help developers understand and practice effective prompting strategies.

## Sources

This project is based on content from two excellent OpenAI repositories:

- **Content Source**: [ChatGPT Prompt Engineering for Developers](https://github.com/openai/chatgpt-prompt-engineering-for-developers) - Original Jupyter notebooks containing prompt engineering concepts and examples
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

### Guidelines
The `guidelines/` directory contains exercises based on fundamental prompt engineering principles. See [guidelines/README.md](guidelines/README.md) for detailed information about each exercise.

## Tips for Experimentation

- **Fork this repository** to create your own copy for experimentation
- **Modify the prompts** to see how small changes affect outputs
- **Try different temperature settings** (currently set to 0 for consistency)
- **Experiment with different models** by changing the model parameter
- **Add your own examples** to test the techniques with your use cases

## Future Additions

This repository currently contains the Guidelines exercises. Future additions may include:

- Iterative prompt development techniques
- Text summarization strategies
- Sentiment analysis and information extraction
- Text transformation and translation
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
