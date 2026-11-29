/*
 * Plugin API code: returns the Penpot file's tokens in the format Penpot
 * imports, so tokens.json is the file's tokens and nothing else. Run it after a
 * token changes in Penpot, from the design repo root:
 *
 *   ~/Projects/personal/scripts/penpot.sh code scripts/export-tokens.js \
 *     | jq '.result' > tokens.json
 *
 * Tokens are sorted by name in each set, so a diff shows only what changed.
 */
const catalog = penpot.library.local.tokens
const tokens = {}

for (const set of catalog.sets) {
  const root = (tokens[set.name] = {})
  const sorted = [...set.tokens].sort((a, b) => a.name.localeCompare(b.name))
  for (const token of sorted) {
    const path = token.name.split(".")
    const leaf = path.pop()
    let node = root
    for (const key of path) node = node[key] ??= {}
    node[leaf] = {
      $value: token.value,
      $type: token.type,
      ...(token.description ? { $description: token.description } : {}),
    }
  }
}

tokens.$themes = catalog.themes.map((theme) => ({
  group: theme.group,
  name: theme.name,
  selectedTokenSets: Object.fromEntries(
    theme.activeSets.map((set) => [set.name, "enabled"])
  ),
}))
tokens.$metadata = { tokenSetOrder: catalog.sets.map((set) => set.name) }

return tokens
