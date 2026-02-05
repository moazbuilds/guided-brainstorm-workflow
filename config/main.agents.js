const path = require('node:path');
const promptsDir = path.join(__dirname, '..', 'prompts', 'templates');

module.exports = [
  // ========================================
  // Guided Brainstorm Workflow
  // ========================================
  {
    id: 'guided-brainstorm',
    name: 'Guided Brainstorm',
    description: 'Helps people uncover their real problem through guided questioning — one question at a time',
    promptPath: [
      path.join(promptsDir, 'guided-brainstorm', 'guided-brainstorm', 'persona.md'),
      path.join(promptsDir, 'guided-brainstorm', 'guided-brainstorm', 'workflow.md'),
    ],
    chainedPromptsPath: [
      path.join(promptsDir, 'guided-brainstorm', 'guided-brainstorm', 'chained', 'step-01-listen.md'),
      path.join(promptsDir, 'guided-brainstorm', 'guided-brainstorm', 'chained', 'step-02-diagnose.md'),
      path.join(promptsDir, 'guided-brainstorm', 'guided-brainstorm', 'chained', 'step-03-challenge.md'),
      path.join(promptsDir, 'guided-brainstorm', 'guided-brainstorm', 'chained', 'step-04-reframe.md'),
      path.join(promptsDir, 'guided-brainstorm', 'guided-brainstorm', 'chained', 'step-05-action.md'),
    ],
    engine: 'claude',
  },
];
