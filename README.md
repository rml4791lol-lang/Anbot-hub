# Anbot-hub

Anbot 的公开知识与 Bot 来源仓库。Anbot 从这里取专业 Bot、现成的工作流和知识；这里也是它 Bot 市场的来源。

[English index](README.en.md)

## 这里放什么

| 目录 | 放什么 | 不放什么 |
|---|---|---|
| [`bots/`](bots/README.md) | 专业 Bot 的来源：角色、指令、岗位契约、技能配装、界面素材 | Anbot 和负责人（它们随产品走）；任何人的 Bot 数据 |
| [`workflows/`](workflows/README.md) | 现成的工作流，按行业分类 | 随产品发布的工作流（在 Anbot 仓库里） |
| [`knowledge/anbot/`](knowledge/anbot/README.md) | Anbot 的使用教程：每个功能怎么用、坑在哪 | 跟代码走的文档（设计说明、数据契约、开发说明、给 Bot 读的手册，都在 Anbot 仓库） |
| [`knowledge/industries/`](knowledge/industries/README.md) | 各行业的知识 | 任何人的私人资料、记忆、账号 |
| [`knowledge/agents/`](knowledge/agents/README.md) | Bot 和 agent 的说明 | |
| [`workbench/`](workbench/README.md) | 工作台模块怎么做：谁在做、存什么、人在哪儿动手 | 模块的代码（在 Anbot 仓库或各自的插件仓库） |
| [`skills/`](skills/README.md) | 现成技能，每个目录一个标准 `SKILL.md`，供技能包页「从 GitHub 安装」 | 某个人的本机路径、账号和私人资料 |
| [`index.json`](index.json) | 机器读的总索引：行业分类和每一个条目 | |

## 怎么用

- **在 Anbot 里**：Bot 市场从这里装专业 Bot，工作流从这里取定义。两个入口随 Anbot 的版本陆续接上。
- **手动**：先看 [`index.json`](index.json) 找到条目，再按条目里的路径读文件。每个 Bot 一个文件夹，从 `bot.json` 读起。

## 约定

- 中文为主，[README.en.md](README.en.md) 是唯一的一页英文索引。
- 只收原创内容，或 Apache-2.0 兼容许可的代码并写明出处。整个仓库用 [Apache-2.0](LICENSE)。
- 不放密钥、令牌、账号、服务器地址、带用户名的本机路径，以及任何个人的数据。
- 专业 Bot 的名字和称号来自 Anbot 的名称库。名称库没有的名字不编，`bot.json` 里留空。

## 参与贡献

提交都走 pull request：自动检查通过、评审通过后合并。Anbot 自己提交的内容走同一套。做法见[贡献说明](CONTRIBUTING.md)。

Anbot 本体在 [rml4791lol-lang/Anbot](https://github.com/rml4791lol-lang/Anbot)。
