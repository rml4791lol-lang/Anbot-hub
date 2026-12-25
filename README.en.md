# Anbot-hub

The public knowledge and Bot source repository for [Anbot](https://github.com/rml4791lol-lang/Anbot), a personal agent built on DeepSeek Harness. Anbot takes its professional Bots, ready-made workflows and knowledge from here; this repository is the source of its Bot market.

The content is written in Chinese. This page is the only English index.

## What lives here

| Directory | Holds | Stays out |
|---|---|---|
| `bots/` | Professional Bot sources: role, instructions, job contract, skill loadout, UI assets | Anbot itself and its leads (they ship with the product); anyone's Bot data |
| `workflows/` | Ready-made workflows, grouped by industry | Workflows that ship with the product (in the Anbot repository) |
| `knowledge/anbot/` | Tutorials: how each Anbot feature works and where its pitfalls are | Documentation that tracks the code (design notes, data contracts, dev notes, the manual Bots read) |
| `knowledge/industries/` | Knowledge by industry | Anyone's private files, memories or accounts |
| `knowledge/agents/` | Notes on Bots and agents | |
| `workbench/` | How to build a workbench module: who works, what is stored, where the person acts | Module code |
| `skills/` | Ready-made skills, one standard `SKILL.md` per folder, for the Skills page's "Install from GitHub" | Local paths, accounts and private data of any one person |
| `index.json` | The machine-readable index: the industries and every entry | |

## How to use it

- **In Anbot**: the Bot market installs professional Bots from here and the workflow library takes its definitions from here. Both entry points arrive with later Anbot versions.
- **By hand**: find the entry in `index.json`, then read the files at the path it names. Each Bot is one folder; start with its `bot.json`.

## Rules

- Original material only, or code under an Apache-2.0-compatible license with its source named. The repository is [Apache-2.0](LICENSE).
- No keys, tokens, accounts, server addresses, local paths with a user name, or personal data of any kind.
- A professional Bot's name and title come from Anbot's name library. When the library has none, the field stays `null`; nobody invents one.

## Contributing

Every change goes through a pull request: the automatic checks and a review must pass before it merges. Content that Anbot itself submits takes the same path. The details are in [CONTRIBUTING.md](CONTRIBUTING.md) (Chinese).
