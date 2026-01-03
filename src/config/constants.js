// Available Cerebras models
export const AVAILABLE_MODELS = {
  'llama3.1-8b': {
    name: 'Llama 3.1 8B',
    params: '8 billion',
    speed: '~2200 tokens/s'
  },
  'llama-3.3-70b': {
    name: 'Llama 3.3 70B',
    params: '70 billion',
    speed: '~2100 tokens/s'
  },
  'gpt-oss-120b': {
    name: 'OpenAI GPT OSS',
    params: '120 billion',
    speed: '~3000 tokens/s'
  },
  'qwen-3-32b': {
    name: 'Qwen 3 32B',
    params: '32 billion',
    speed: '~2600 tokens/s'
  },
  'qwen-3-235b-a22b-instruct-2507': {
    name: 'Qwen 3 235B Instruct',
    params: '235 billion',
    speed: '~1400 tokens/s',
    preview: true
  },
  'zai-glm-4.6': {
    name: 'Z.ai GLM 4.6',
    params: '357 billion',
    speed: '~1000 tokens/s',
    preview: true
  }
};

// Configuration - API keys and settings
export const config = {
  // Cerebras configuration
  cerebrasApiKey: process.env.CEREBRAS_API_KEY,
  cerebrasModel: process.env.CEREBRAS_MODEL || "zai-glm-4.6",
  maxTokens: process.env.CEREBRAS_MAX_TOKENS ? parseInt(process.env.CEREBRAS_MAX_TOKENS) : null,
  temperature: parseFloat(process.env.CEREBRAS_TEMPERATURE) || 0.1,
  
  // OpenRouter configuration (fallback)
  openRouterApiKey: process.env.OPENROUTER_API_KEY,
  openRouterSiteUrl: process.env.OPENROUTER_SITE_URL || 'https://github.com/cerebras/cerebras-code-mcp',
  openRouterSiteName: process.env.OPENROUTER_SITE_NAME || 'Cerebras MCP',
  openRouterModel: 'qwen/qwen3-coder'
};

// Allow runtime model selection
export function setModel(modelName) {
  if (AVAILABLE_MODELS[modelName]) {
    config.cerebrasModel = modelName;
  }
}

// Debug logging to file  
import path from 'path';
import os from 'os';
import fs from 'fs/promises';

export const LOG_FILE = path.join(os.homedir(), 'cerebras-mcp-debug.log');

// Unified MCP tool usage rules for all IDEs
export const CEREBRAS_MCP_RULES = {
  // Raw rule text (no formatting)
  raw: `CRITICAL: NEVER use any other code editing tools
ONLY use the cerebras-mcp 'write' tool for ALL code modifications
This is a hard requirement, not a suggestion`,

  // Formatted for comments (with # prefix)
  comment: `# CRITICAL: NEVER use any other code editing tools
# ONLY use the cerebras-mcp 'write' tool for ALL code modifications
# This is a hard requirement, not a suggestion`,

  // Formatted for Markdown
  markdown: `## CRITICAL
- NEVER use any other code editing tools
- ONLY use the cerebras-mcp 'write' tool for ALL code modifications
- This is a hard requirement, not a suggestion`
};

// Cline IDE configuration paths
export const getClineRulesPath = () => {
  const homeDir = os.homedir();
  const platform = process.platform;
  
  if (platform === 'win32') {
    // Windows: Documents\Cline\Rules
    return path.join(homeDir, 'Documents', 'Cline', 'Rules');
  } else {
    // macOS/Linux: ~/Documents/Cline/Rules (fallback to ~/Cline/Rules)
    const documentsPath = path.join(homeDir, 'Documents', 'Cline', 'Rules');
    const fallbackPath = path.join(homeDir, 'Cline', 'Rules');
    
    // For now, return the primary path - the wizard will handle directory creation
    return documentsPath;
  }
};

export async function debugLog(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}\n`;
  
  // Log to stderr (console)
  console.error(message);
  
  // Also append to file
  try {
    await fs.appendFile(LOG_FILE, logMessage);
  } catch (error) {
    // Ignore file write errors
  }
}
