#!/usr/bin/env node
// The repository's one gate: the index must match the tree, every entry must be complete,
// and nothing private may be published. Run it from anywhere: node scripts/validate.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const problems = []
const fail = (where, what) => problems.push(`${where}: ${what}`)
const read = (path) => readFileSync(join(root, path), 'utf8')
const loadJson = (path) => {
  try {
    return JSON.parse(read(path))
  } catch (error) {
    fail(path, `not valid JSON (${error.message})`)
    return null
  }
}
const files = (dir, out = []) => {
  for (const name of readdirSync(join(root, dir))) {
    if (name === '.git' || name === 'node_modules') continue
    const path = dir === '.' ? name : `${dir}/${name}`
    if (statSync(join(root, path)).isDirectory()) files(path, out)
    else out.push(path)
  }
  return out
}
const isString = (value) => typeof value === 'string' && value.trim() !== ''
const sentences = (value) => (Array.isArray(value) ? value.length > 0 && value.every(isString) : isString(value))
const folders = (dir) => (existsSync(join(root, dir))
  ? readdirSync(join(root, dir)).filter((name) => statSync(join(root, dir, name)).isDirectory())
  : [])

const ID = /^[a-z][a-z0-9]*(?:[-_][a-z0-9]+)*$/
const SKILL = /^[a-z][a-z0-9]*(?:[-_.][a-z0-9]+)*$/
const VERSION = /^\d+\.\d+\.\d+$/
const DATE = /^\d{4}-\d{2}-\d{2}$/
const CATEGORIES = ['research', 'thinking', 'industry']
const SPEC_FIELDS = ['domain', 'notResponsible', 'inputs', 'deliverables', 'dod', 'escalation', 'stopRules']
const SKILL_SOURCES = ['builtin', 'project', 'registry']
const AGENT_PRESETS = ['standard', 'ptc', 'cordis']
// Where each kind of note lives, by its frontmatter type.
const NOTE_FOLDERS = {
  tutorial: 'knowledge/anbot',
  industry: 'knowledge/industries',
  agent: 'knowledge/agents',
  module: 'workbench',
}
const PRIVATE = [
  [/\/Users\/[^\s/"'`]+/, 'a local path with a user name'],
  [/\/home\/[^\s/"'`]+/, 'a local path with a user name'],
  [/[A-Za-z]:\\Users\\/i, 'a local Windows path'],
  [/(?<![\d.])\d{1,3}(?:\.\d{1,3}){3}(?![\d.])/, 'an IP address'],
  [/\bsk-[A-Za-z0-9_-]{16,}/, 'a key'],
  [/\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}/, 'a token'],
  [/\bgithub_pat_[A-Za-z0-9_]{20,}/, 'a token'],
  [/\bxox[baprs]-[A-Za-z0-9-]{10,}/, 'a token'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'a key'],
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, 'an e-mail address'],
]

// ---- index -----------------------------------------------------------------
const index = loadJson('index.json')
const industries = new Set()
const presets = new Set()
const listed = new Map()
const once = (entry, kind) => {
  if (listed.has(entry.id)) fail('index.json', `${kind} id "${entry.id}" is listed twice`)
  listed.set(entry.id, entry)
}
if (index) {
  if (index.schema !== 'anbot-hub/index@1') fail('index.json', 'schema must be anbot-hub/index@1')
  for (const industry of index.industries ?? []) {
    if (!ID.test(industry.id ?? '')) fail('index.json', `industry id "${industry.id}" is not a valid id`)
    if (industries.has(industry.id)) fail('index.json', `industry "${industry.id}" is listed twice`)
    industries.add(industry.id)
    if (!isString(industry.name) || !isString(industry.description)) fail('index.json', `industry "${industry.id}" needs a name and a description`)
  }
  if (!industries.has('general')) fail('index.json', 'the "general" industry is missing')
  for (const preset of index.presets ?? []) {
    if (!ID.test(preset.id ?? '')) fail('index.json', `preset id "${preset.id}" is not a valid id`)
    presets.add(preset.id)
  }
  for (const bot of index.bots ?? []) once(bot, 'Bot')
  for (const workflow of index.workflows ?? []) once(workflow, 'workflow')
}

// ---- professional Bots -----------------------------------------------------
const checkBot = (entry) => {
  const where = entry.path ?? `(Bot "${entry.id}")`
  if (!ID.test(entry.id ?? '')) return fail('index.json', `Bot id "${entry.id}" is not a valid id`)
  if (!existsSync(join(root, where))) return fail('index.json', `Bot "${entry.id}": folder ${where} does not exist`)
  const bot = loadJson(`${where}/bot.json`)
  if (!bot) return
  if (bot.schema !== 'anbot-hub/bot@1') fail(where, 'schema must be anbot-hub/bot@1')
  if (bot.id !== entry.id) fail(where, `id "${bot.id}" differs from the index id "${entry.id}"`)
  for (const field of ['version', 'license', 'role', 'summary']) if (!isString(bot[field])) fail(where, `${field} is missing`)
  if (!VERSION.test(bot.version ?? '')) fail(where, 'version must be semantic, like 1.2.0')
  if (bot.license !== 'Apache-2.0') fail(where, 'license must be Apache-2.0')
  if (!(Array.isArray(bot.authors) && bot.authors.length > 0 && bot.authors.every(isString))) fail(where, 'authors must be a non-empty list of names')
  if (entry.version !== bot.version || entry.license !== bot.license) fail(where, 'version and license must match index.json')
  if (!CATEGORIES.includes(bot.category)) fail(where, `category must be one of ${CATEGORIES.join(', ')}`)
  if (!industries.has(bot.industry)) fail(where, `industry "${bot.industry}" is not in index.json`)
  const home = bot.category === 'industry' ? bot.industry : 'general'
  if (bot.category !== 'industry' && bot.industry !== home) fail(where, `a ${bot.category} Bot sits in "${home}"`)
  if (where !== `bots/${home}/${entry.id}`) fail(where, `path must be bots/${home}/${entry.id}`)
  for (const field of ['name', 'title']) {
    if (bot[field] !== null && !isString(bot[field])) fail(where, `${field} is a name from Anbot's name library, or null`)
  }
  for (const field of SPEC_FIELDS) if (!sentences(bot.spec?.[field])) fail(where, `spec.${field} is missing`)
  if (!isString(bot.instructions)) return fail(where, 'instructions must name a file')
  if (!existsSync(join(root, where, bot.instructions))) fail(where, `${bot.instructions} does not exist`)
  const skills = bot.loadout?.skills
  if (!Array.isArray(skills)) fail(where, 'loadout.skills must be a list')
  if (skills?.length > 5) fail(where, 'loadout.skills holds at most 5 skills')
  for (const skill of skills ?? []) {
    if (!SKILL.test(skill.name ?? '') || skill.name.length > 64) fail(where, `skill name "${skill.name}" is not a valid technical name`)
    if (!isString(skill.purpose) || skill.purpose.length > 160) fail(where, `skill "${skill.name}" needs a purpose of at most 160 characters`)
    if (!SKILL_SOURCES.includes(skill.source)) fail(where, `skill "${skill.name}" has an unknown source "${skill.source}"`)
  }
  for (const item of bot.loadout?.mcp ?? []) if (!isString(item.id)) fail(where, 'each MCP entry needs an id')
  for (const item of bot.loadout?.sources ?? []) {
    if (!isString(item.url) || !isString(item.license)) fail(where, `source "${item.id}" needs a url and a license`)
    if (/^(GPL|AGPL)/i.test(item.license ?? '')) fail(where, `source "${item.id}" is ${item.license}: learn from its design, do not ship it`)
  }
  if (bot.runtime && !AGENT_PRESETS.includes(bot.runtime.agentPreset)) fail(where, `runtime.agentPreset must be one of ${AGENT_PRESETS.join(', ')}`)
  for (const [group, record] of Object.entries({ evals: bot.evals, assets: bot.assets })) {
    for (const [key, value] of Object.entries(record ?? {})) {
      if (value === null) continue
      if (!isString(value) || !existsSync(join(root, where, value))) fail(where, `${group}.${key}: ${value} does not exist`)
    }
  }
  if (bot.evals?.startGrade != null && !/^[A-F]$/.test(bot.evals.startGrade)) fail(where, 'evals.startGrade must be a letter from F to A')
}

// ---- workflows -------------------------------------------------------------
const checkWorkflow = (entry) => {
  const where = entry.path ?? `(workflow "${entry.id}")`
  if (!ID.test(entry.id ?? '')) return fail('index.json', `workflow id "${entry.id}" is not a valid id`)
  if (!existsSync(join(root, where))) return fail('index.json', `workflow "${entry.id}": file ${where} does not exist`)
  const header = read(where).match(/^\/\* anbot-workflow\s*\n([\s\S]*?)\n\*\//)
  if (!header) return fail(where, 'the file must start with a /* anbot-workflow {…} */ header')
  try {
    const meta = JSON.parse(header[1])
    for (const field of ['name', 'description']) if (!isString(meta[field])) fail(where, `header.${field} is missing`)
    if (meta.name !== entry.id) fail(where, `header.name "${meta.name}" differs from the index id "${entry.id}"`)
    if (meta.params != null && typeof meta.params !== 'object') fail(where, 'header.params must be an object')
  } catch (error) {
    fail(where, `the header is not valid JSON (${error.message})`)
  }
  if (!industries.has(entry.industry)) fail(where, `industry "${entry.industry}" is not in index.json`)
  if (where !== `workflows/${entry.industry}/${entry.id}.wf.js`) fail(where, `path must be workflows/${entry.industry}/${entry.id}.wf.js`)
  const forPresets = entry.forPresets ?? []
  if (forPresets.length === 0) fail(where, 'forPresets must name at least one professional preset')
  for (const preset of forPresets) if (!presets.has(preset)) fail(where, `forPresets: "${preset}" is not in index.json`)
  if (!VERSION.test(entry.version ?? '')) fail(where, 'version must be semantic, like 1.2.0')
  if (entry.license !== 'Apache-2.0') fail(where, 'license must be Apache-2.0')
  if (!(Array.isArray(entry.authors) && entry.authors.length > 0 && entry.authors.every(isString))) fail(where, 'authors must be a non-empty list of names')
}

// ---- notes: tutorials, industry knowledge, agent notes, workbench modules --
const checkNote = (entry) => {
  const folder = NOTE_FOLDERS[entry.type]
  if (!folder) return fail('index.json', `note "${entry.id}": type must be ${Object.keys(NOTE_FOLDERS).join(', ')}`)
  const where = entry.path ?? `(note "${entry.id}")`
  if (!existsSync(join(root, where))) return fail('index.json', `note "${entry.id}": file ${where} does not exist`)
  if (!where.startsWith(`${folder}/`) || !where.endsWith('.md')) fail(where, `a ${entry.type} note lives under ${folder}/`)
  if (entry.type === 'industry') {
    if (!industries.has(entry.industry)) fail(where, `industry "${entry.industry}" is not in index.json`)
    if (!where.startsWith(`knowledge/industries/${entry.industry}/`)) fail(where, `path must be under knowledge/industries/${entry.industry}/`)
  }
  const front = read(where).match(/^---\n([\s\S]*?)\n---\n/)
  if (!front) return fail(where, 'the file must start with a frontmatter block')
  const field = (name) => front[1].match(new RegExp(`^${name}:[ \\t]*(.+)$`, 'm'))?.[1].trim()
  if (field('id') !== entry.id) fail(where, `frontmatter id "${field('id')}" differs from the index id "${entry.id}"`)
  if (field('type') !== entry.type) fail(where, `frontmatter type "${field('type')}" differs from the index type "${entry.type}"`)
  if (!isString(field('title'))) fail(where, 'frontmatter title is missing')
  if (field('title') !== entry.title) fail(where, 'title must match index.json')
  for (const name of ['created', 'updated']) if (!DATE.test(field(name) ?? '')) fail(where, `frontmatter ${name} must be a date, like 2026-12-06`)
  if (!/^sources:/m.test(front[1]) || !/^\s+-\s+\S/m.test(front[1])) fail(where, 'frontmatter sources must list at least one source')
}

// ---- run over the index ----------------------------------------------------
for (const bot of index?.bots ?? []) checkBot(bot)
for (const workflow of index?.workflows ?? []) checkWorkflow(workflow)
const notes = [
  ...(index?.knowledge?.anbot ?? []),
  ...(index?.knowledge?.industries ?? []),
  ...(index?.knowledge?.agents ?? []),
  ...(index?.workbench ?? []),
]
for (const note of notes) {
  once(note, 'note')
  checkNote(note)
}

// ---- entries on disk that the index does not know --------------------------
const indexed = new Set([...(index?.bots ?? []), ...(index?.workflows ?? []), ...notes].map((entry) => entry.path))
const orphan = (path) => {
  if (!indexed.has(path)) fail(path, 'exists but is not in index.json')
}
for (const industry of folders('bots')) {
  if (industry === '_template') continue
  for (const id of folders(`bots/${industry}`)) if (id !== '_template') orphan(`bots/${industry}/${id}`)
}
for (const path of files('workflows')) {
  if (path.endsWith('.wf.js') && !path.includes('/_template/')) orphan(path)
}
for (const dir of ['knowledge', 'workbench']) {
  for (const path of files(dir)) {
    if (path.endsWith('.md') && basename(path) !== 'README.md' && !path.includes('/_template/')) orphan(path)
  }
}

// ---- nothing private, and every local link resolves ------------------------
for (const path of files('.')) {
  if (!/\.(?:md|json|js|mjs|yml|yaml|jsonl)$/.test(path)) continue
  const text = read(path)
  for (const [pattern, what] of PRIVATE) if (pattern.test(text)) fail(path, `contains ${what}`)
  if (!path.endsWith('.md')) continue
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = match[1]
    if (/^(?:https?:|mailto:|#)/.test(target)) continue
    const clean = decodeURIComponent(target.split('#')[0])
    if (clean !== '' && !existsSync(join(root, dirname(path), clean))) fail(path, `link to ${target} does not resolve`)
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'))
  console.error(`\n${problems.length} problem(s).`)
  process.exit(1)
}
console.log(`OK: ${industries.size} industries, ${presets.size} presets, ${index.bots.length} Bots, ${index.workflows.length} workflows, ${notes.length} notes.`)
