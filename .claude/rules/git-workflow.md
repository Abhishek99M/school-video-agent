# Git Workflow

## Branches
- main — stable, working video pipeline
- feature/{desc} — new components or features
- fix/{desc} — bug fixes

## Commits
- Format: {type}: {short description}
- Types: feat, fix, refactor, style, chore
- Examples:
  - feat: add PhotoGrid component with 2x2 and 3x3 layouts
  - fix: correct Ken Burns zoom direction calculation
  - style: adjust section title font size and shadow
  - chore: update remotion to latest version

## When to Commit
- After each new component is working
- After composition changes that render correctly
- After adding new slash commands or rules
- Never commit broken/non-rendering code
