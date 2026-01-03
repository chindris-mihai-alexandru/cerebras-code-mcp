# Cerebras Code MCP Server v1.3.3

This MCP server is designed for **planning with Claude Code, Cline, or Cursor** and **making changes with Cerebras** to maximize speed and intelligence while avoiding API limits. Use your preferred AI for planning and strategy, then leverage Cerebras for high-quality code generation.

It will use the Qwen 3 Coder model, and can be embedded in IDEs like Claude Code and Cline, with beta support for Cursor.

## ✨ New in v1.3.3

- **Project Restructure**: Organized project into smaller, more manageable components for DX purposes
- **Stronger Instruction**: Improved `write` usage count among models
- **Claude Code - Enhanced Visual Diffs**: Displays changes/edits in a pretty format
- **VS Code Support**: Added install/remove support for VS Code
- **Update Config Wizard for Messy Configs**: Added a removal wizard that helps uninstall

## 1. Install the NPM Package
```bash
npm install -g cerebras-code-mcp
```

## 2. Get Cerebras API key
Visit [cloud.cerebras.ai](https://cloud.cerebras.ai) and create an API key

[OPTIONAL] Add OpenRouter as a backup in case you hit your Cerebras rate limits
Visit [OpenRouter](https://openrouter.ai/) and get a key to use as a fallback provider.

You can set this key in your MCP settings under OPENROUTER_API_KEY, and it will trigger automatically if anything goes wrong with calling Cerebras.


## 3. Run the Setup Wizard for Claude Code / Cursor / Cline / VS Code (Copilot)
```bash
cerebras-mcp --config
```

Use the setup wizard to configure the tool on your machine.

If you're using Cursor, it will ask you to copy and paste a prompt into your Cursor User Rules.

## 4. Model Selection (Optional)

By default, Cerebras Code MCP uses the `zai-glm-4.6` model. You can specify a different model using the `--model` flag:

```bash
cerebras-mcp --model llama-3.3-70b
```

Available models:
- `llama3.1-8b` - Llama 3.1 8B (8 billion parameters, ~2200 tokens/s)
- `llama-3.3-70b` - Llama 3.3 70B (70 billion parameters, ~2100 tokens/s)
- `gpt-oss-120b` - OpenAI GPT OSS (120 billion parameters, ~3000 tokens/s)
- `qwen-3-32b` - Qwen 3 32B (32 billion parameters, ~2600 tokens/s)
- `qwen-3-235b-a22b-instruct-2507` - Qwen 3 235B Instruct (235 billion parameters, ~1400 tokens/s, Preview)
- `zai-glm-4.6` - Z.ai GLM 4.6 (357 billion parameters, ~1000 tokens/s, Preview, Default)

You can also set the `CEREBRAS_MODEL` environment variable to change the default model.

To see all options:
```bash
cerebras-mcp --help
```

## 5. Removal/Cleanup (Optional)
```bash
cerebras-mcp --remove
```

Use the removal wizard to clean up configurations for any IDE or perform a complete cleanup.

## 6. Usage

The MCP tool will appear as `write` in your tool list. It supports:

- **Natural language prompts**: Just describe what you want in plain English
- **Context files**: Include multiple files as context for better code understanding
- **Visual diffs**: See changes with Git-style diffs

Example usage:
```
Create a REST API with Express.js that handles user authentication
```