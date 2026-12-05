# 贡献说明

感谢你为 Anbot-hub 投稿。这里收四类内容，每一类有自己的目录和格式。所有提交都走 pull request：自动检查通过、评审通过后合并。Anbot 自己提交的内容走同一套流程，没有后门。

## 先确认该不该放这里

- **跟代码走的文档不放这里。** 设计说明、数据契约、开发说明和给 Bot 读的手册都在 Anbot 仓库。
- **个人的东西不放这里。** 私人的资料、记忆、账号、聊天、带用户名的本机路径、服务器地址、密钥和令牌，一样都不收。
- **随产品发布的工作流不放这里。** 它们在 Anbot 仓库里。
- **只收原创内容**，或 Apache-2.0 兼容许可（MIT、Apache-2.0、BSD-3）的代码。后者要在 `NOTICE` 里写明出处、所有者和许可证；Apache-2.0 的还要写明改过什么。GPL 和 AGPL 的只学设计。
- **文字用中文。** 专业 Bot 的名字和称号来自 Anbot 的名称库；名称库没有的名字不编，`bot.json` 里写 `null`。

## 四类内容

| 内容 | 放哪 | 格式说明 |
|---|---|---|
| 专业 Bot | `bots/<行业>/<id>/` | [bots/README.md](bots/README.md) |
| 工作流 | `workflows/<行业>/<id>.wf.js` | [workflows/README.md](workflows/README.md) |
| 知识：教程、行业知识、agent 说明 | `knowledge/` | [knowledge/README.md](knowledge/README.md) |
| 工作台模块的做法 | `workbench/<id>.md` | [workbench/README.md](workbench/README.md) |

### 提交一个专业 Bot

1. 复制 `bots/_template/` 到 `bots/<行业>/<id>/`。`id` 用小写和连字符，用过后不改。
2. 填 `bot.json` 和 `instructions.md`。岗位契约的七个字段都要写；`dod`（做到什么算完成）写不出来的 Bot 不收。
3. 需要评测或界面素材时放进同一个文件夹，并在 `bot.json` 里登记路径。
4. 在 `index.json` 的 `bots` 里加一行：`id`、`path`、`industry`、`version`、`license`、`authors`。

### 提交一个工作流

1. 复制 `workflows/_template/template.wf.js` 到 `workflows/<行业>/<id>.wf.js`。
2. 填文件开头的元数据，再写脚本。一个子代理只做一件事；先验证再报告。
3. 在 `index.json` 的 `workflows` 里加一行：`id`、`path`、`industry`、`forPresets`、`version`、`license`、`authors`。

### 提交一条知识

1. 复制 `knowledge/_template/knowledge.md`，按类型放进 `knowledge/anbot/`、`knowledge/industries/<行业>/` 或 `knowledge/agents/`。
2. 一条只讲一件事；每个结论都写出处。
3. 在 `index.json` 的 `knowledge` 里对应的那一组加一行：`id`、`path`、`type`、`title`；行业知识再加 `industry`。

### 提交一个工作台模块的做法

照 `workbench/_template/module.md` 写一份 `workbench/<id>.md`，在 `index.json` 的 `workbench` 里登记。

## 每次提交都要做的

1. 改了、加了、删了条目，就同步 `index.json`。
2. 本地跑一遍检查：`node scripts/validate.mjs`。它查三件事：索引和目录对不对得上，每个条目全不全，有没有不该公开的东西。
3. 开 pull request，按模板填：加了什么、从哪来、怎么验证的。由 AI 代理开的请求在正文里写 `Agent: <Agent> (<Model>)`；提交的作者保留人，不把 AI 工具写成作者，也不加 `Co-authored-by`。
4. 等自动检查和评审。评审看三件事：内容对不对，格式合不合规，有没有不该公开的东西。带着 `Agent` 行的请求还要过一次没参与写码的评审。

## 行业分类

分类的 id 是 [index.json](index.json) 里 `industries` 的 id，目录名用它。已经用过的 id 不改、不删。

| id | 名称 | 范围 |
|---|---|---|
| `general` | 通用 | 不归属某一行业的调研型和思维型 Bot |
| `software` | 软件开发 | 写代码、代码评审、测试、技术文档，以及维护 Anbot 自己 |
| `content` | 内容与发布 | 多平台发布、短视频、文案，以及各平台的账号 |
| `design` | 设计与视觉 | 画板、图像和界面素材 |
| `research` | 调研与知识 | 查资料、整理知识、评测和测评 |
| `sites` | 网站与工具 | 用户的网站、Anbot 做的工具、项目和文件 |
| `life` | 生活与事务 | 日程、习惯，以及家里的设备 |

要加一个新行业：在 `industries` 里加一条，建 `knowledge/industries/<id>/README.md`，再往上表加一行。

分类先定到这里。内容和新的分类都等有专业 Bot 要用时再加，不预先编。

## 版本

每个条目自己带版本号。改了内容就升：改错字升补丁号，加内容升次版本，不兼容的改动升主版本。

## 行为与安全

行为准则见 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)，安全问题见 [SECURITY.md](SECURITY.md)。
