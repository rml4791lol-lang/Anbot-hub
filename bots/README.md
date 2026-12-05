# 专业 Bot

每个专业 Bot 一个文件夹：`bots/<行业>/<id>/`。调研型和思维型、不归属某一行业的放在 `bots/general/`。

```text
bots/<行业>/<id>/
  bot.json          这个 Bot 的全部设定
  instructions.md   指令：做事的方法和验收标准
  evals.jsonl       可选：出厂评测的任务与检查
  assets/           可选：界面素材
```

从 [_template/](_template/bot.json) 开始复制一份。

## `bot.json` 的字段

| 字段 | 必填 | 内容 |
|---|---|---|
| `schema` | 是 | 固定写 `anbot-hub/bot@1` |
| `id` | 是 | 小写、连字符；和文件夹同名；用过后不改 |
| `version` | 是 | 语义化版本，如 `0.1.0` |
| `license` | 是 | `Apache-2.0`。带了别处来的代码时，在仓库的 `NOTICE` 里登记 |
| `authors` | 是 | 作者名列表 |
| `category` | 是 | Anbot 的固定分类：`industry` 行业型、`research` 调研型、`thinking` 思维型。调研型和思维型可以被 Anbot 直属，行业型的只能归负责人 |
| `industry` | 是 | 所属行业，取 [index.json](../index.json) 里 `industries` 的一个 id。调研型和思维型写 `general` |
| `name` | 是 | 名字，来自 Anbot 的名称库。名称库没有就写 `null`，Anbot 显示技术名并标「名称待定」。不自己编 |
| `title` | 是 | 称号，同上 |
| `role` | 是 | 一句话的岗位名 |
| `summary` | 是 | 一句话：这个 Bot 做什么 |
| `spec` | 是 | 岗位契约，七个字段见下表。每项是一个句子或一个句子列表 |
| `instructions` | 是 | 指令文件的路径，相对这个文件夹，通常是 `instructions.md` |
| `loadout.skills` | 是 | 配装里的技能，最多 5 条。每条三个字段：`name` 是技能的技术名，`purpose` 是一句话、不超过 160 字，`source` 是 `builtin`（随产品）、`project`（项目里）或 `registry`（登记表） |
| `loadout.mcp` | 否 | 用到的 MCP 服务器：`id`、`registryId`。密钥不写在这里，Anbot 只存引用 |
| `loadout.sources` | 否 | 可拉取的开源能力来源：`id`、`url`、`commit`、`license`。GPL 和 AGPL 的只学设计，不进配装 |
| `runtime` | 否 | 建议的运行配置：`agentPreset`（DSH 的 Agent 预设：`standard`、`ptc`、`cordis`）、`effort`、`permission`、`workspace`。用户建 Bot 时可以改。模型默认跟它的负责人，不在这里写 |
| `evals` | 否 | `path` 是评测文件，`startGrade` 是出厂品级（`F` 到 `A`）。没有评测就都写 `null`，品级从 F 起步 |
| `assets` | 否 | 界面素材：`mark` 是头像或标记，`stickers` 是表情包目录；路径相对这个文件夹 |
| `requires` | 否 | `anbot` 是需要的最低版本；`plugins`、`skills` 是它依赖的插件和技能 |

### 岗位契约 `spec` 的七个字段

| 字段 | 写什么 |
|---|---|
| `domain` | 负责的范围 |
| `notResponsible` | 明确不负责的事 |
| `inputs` | 开工前必须拿到的输入 |
| `deliverables` | 交付什么 |
| `dod` | 做到什么算完成 |
| `escalation` | 什么时候交回上层 |
| `stopRules` | 什么时候停 |

## 专业 Bot 的规矩

- 专业 Bot 干活，不和人直接对话；它要问的问题向上层问。指令里不写「问用户」的步骤。
- `dod` 写不出来的 Bot 不收。
- 现成的 Bot 能做的事不重复建；和已有 Bot 职责重叠的不收。
- 名字、称号和标签由 Anbot 给，用户只能加备注。这里不替用户取名。

## 在 `index.json` 里登记

`bots` 里每个 Bot 一行：

```json
{ "id": "<id>", "path": "bots/<行业>/<id>", "industry": "<行业>", "version": "0.1.0", "license": "Apache-2.0", "authors": ["<名字>"] }
```
