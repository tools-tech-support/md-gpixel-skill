// Every scene in scenes/<name>/index.tsx shows up here; Vite updates this glob when a file is added.
// This reference ships no example scenes (the worked examples are the deck styles in deck/examples and the
// micro-transitions in motion/micro): build yours from STAGE.md.
export const examples = Object.keys(import.meta.glob('../scenes/*/index.tsx'))
  .map(path => path.split('/').at(-2)!)
  .sort()
  .map(id => ({ id, name: id.split('-').map(word => word[0].toUpperCase() + word.slice(1)).join(' '), kind: 'Scene', group: 'Scenes', note: '' }))
export const groups = ['Scenes']
