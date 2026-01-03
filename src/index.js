#!/usr/bin/env node

/**
 * Cerebras Code MCP Server using Official MCP SDK v0.5.0
 * This provides proper MCP protocol implementation for Cursor integration
 * 
 * IMPORTANT: This server provides a single MCP write tool for ALL code operations.
 * The LLM MUST use this tool instead of editing files directly.
 * - write: For file creation, code generation, and code edits
 */

import { parseArgs } from 'node:util';
import { config, debugLog, LOG_FILE, setModel, AVAILABLE_MODELS } from './config/constants.js';
import { interactiveConfig, removalWizard } from './config/interactive-config.js';
import { startServer } from './server/mcp-server.js';

// Main function
async function main() {
  try {
    // Parse CLI arguments
    const { values } = parseArgs({
      options: {
        config: {
          type: 'boolean',
          short: 'c'
        },
        remove: {
          type: 'boolean',
          short: 'r'
        },
        model: {
          type: 'string',
          short: 'm'
        },
        help: {
          type: 'boolean',
          short: 'h'
        }
      },
      strict: false  // Allow unknown options to not break existing functionality
    });
    
    // Check for help flag
    if (values.help) {
      console.log(`
Cerebras Code MCP Server

Usage:
  cerebras-mcp [options]

Options:
  -c, --config              Run interactive configuration wizard
  -r, --remove              Remove MCP server configuration
  -m, --model <model-name>  Specify which Cerebras model to use (default: zai-glm-4.6)
  -h, --help                Display this help message

Available Models:
${Object.entries(AVAILABLE_MODELS).map(([key, model]) => 
  `  ${key.padEnd(35)} - ${model.name} (${model.params})`
).join('\n')}

Examples:
  cerebras-mcp --model llama-3.3-70b          # Use Llama 3.3 70B
  cerebras-mcp -m qwen-3-32b                   # Use Qwen 3 32B (shorthand)
  cerebras-mcp --config                        # Configure API keys

For more information, visit: https://github.com/kevint-cerebras/cerebras-mcp
      `);
      return;
    }
    
    // Check for configuration flags
    if (values.config) {
      await interactiveConfig();
      return;
    }
    
    if (values.remove) {
      await removalWizard();
      return;
    }
    
    // Handle model selection
    if (values.model) {
      if (AVAILABLE_MODELS[values.model]) {
        setModel(values.model);
        console.error(`✓ Using model: ${AVAILABLE_MODELS[values.model].name} (${values.model})`);
      } else {
        console.error(`⚠️  Unknown model: ${values.model}`);
        console.error(`Available models: ${Object.keys(AVAILABLE_MODELS).join(', ')}`);
        console.error(`Falling back to default model: ${config.cerebrasModel}`);
      }
    }
    
    console.error('Cerebras Code MCP Server starting...');
    console.error(`📝 Debug logs will be written to: ${LOG_FILE}`);
    console.error(`🤖 Using model: ${AVAILABLE_MODELS[config.cerebrasModel].name} (${config.cerebrasModel})`);
    
    await debugLog('=== SERVER STARTUP ===');
    await debugLog('Cerebras Code MCP Server starting...');
    await debugLog(`Log file location: ${LOG_FILE}`);
    
    // Check API keys availability
    if (!config.cerebrasApiKey) {
      console.error("No Cerebras API key found");
      console.error("Get your Cerebras API key at: https://cloud.cerebras.ai");
    } else {
      console.error("Cerebras API key found");
    }
    
    if (!config.openRouterApiKey) {
      console.error("No OpenRouter API key found");
      console.error("Get your OpenRouter API key at: https://openrouter.ai/keys");
    } else {
      console.error("OpenRouter API key found (will be used as fallback)");
    }
    
    if (!config.cerebrasApiKey && !config.openRouterApiKey) {
      console.error("No API keys available. Server will not function properly.");
    }
    
    console.error('Starting MCP server...');
    
    // Start the MCP server
    await startServer();
    
    console.error('🚀 MCP Server connected and ready with AUTO-INSTRUCTION SYSTEM!');
    console.error('🚨 CRITICAL: Enhanced system_instructions will automatically enforce MCP tool usage');
    console.error('🔧 write: MANDATORY tool for ALL code operations (file creation, generation, edits)');
    console.error('✨ Models will automatically use write tool - no user instruction needed!');
    if (config.cerebrasApiKey) {
      console.error('Primary: Cerebras API');
    }
    if (config.openRouterApiKey) {
      console.error('Fallback: OpenRouter API (Cerebras via OpenRouter)');
    }
    
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
}

// Start the server
main();
