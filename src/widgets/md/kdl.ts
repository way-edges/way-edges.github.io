import { refractor } from 'refractor/lib/all.js'

// Prism has no KDL grammar
function kdl(Prism: any) {
  Prism.languages.kdl = {
    comment: { pattern: /\/\/.*|\/\*[\s\S]*?\*\//, greedy: true },
    string: { pattern: /"(?:\\.|[^"\\])*"/, greedy: true },
    property: { pattern: /(^[ \t]*|[{;][ \t]*)[a-z_][\w-]*/im, lookbehind: true },
    boolean: /\b(?:true|false|null)\b/,
    number: /-?\b\d+(?:\.\d+)?\b/,
    punctuation: /[{};]/,
  }
}
kdl.displayName = 'kdl'
kdl.aliases = [] as string[]

refractor.register(kdl as any)
