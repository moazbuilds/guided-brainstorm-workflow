const path = require('node:path');

module.exports = {
  // User directory placeholders (resolved from user's project root)
  userDir: {},

  // Package directory placeholders (resolved from CodeMachine installation)
  packageDir: {
    guided_brainstorm_system_rules: path.join('prompts', 'templates', 'guided-brainstorm', 'shared', 'system-rules.md'),
  },
};
