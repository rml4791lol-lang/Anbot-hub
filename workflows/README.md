# 工作流库

每个工作流一个文件：`workflows/<行业>/<id>.wf.js`。文件开头是一段 `/* anbot-workflow {…} */` 注释写元数据，正文是脚本。格式和 Anbot 里保存的工作流定义相同。

从 [_template/template.wf.js](_template/template.wf.js) 开始复制一份。

## 头部的字段

| 字段 | 必填 | 内容 |
|---|---|---|
| `name` | 是 | 和文件名相同（不含 `.wf.js`），小写、连字符 |
| `description` | 是 | 一句话：它做什么 |
| `whenToUse` | 建议 | 什么时候该用它。Bot 靠这一句判断要不要调用 |
| `params` | 否 | 参数声明。每个参数写 `type`、`required`、`description`，可选 `default` |
| `phases` | 否 | 阶段标题列表，每项 `{ "title": "…" }` |

## 脚本

脚本在 Anbot 的受限进程里跑，能用的全局只有 `agent`、`parallel`、`pipeline`、`phase`、`log`、`args`。一个 `agent()` 调用是一个子代理、一个新会话；子代理失败时它返回 `null`。

- 一个子代理只做一件事；各自独立还是共用一个，在脚本里写明。
- 先验证再报告：结论、发现和它的证据与状态、验证了什么、没覆盖什么。
- 阶段名和子代理名用用户的语言。
- 循环有上限，不嵌套。

完整的打法在 Anbot 仓库里，是随产品发布的技能 `anbot-workflow-authoring`。

## 提交时

- 在 [index.json](../index.json) 的 `workflows` 里登记：

  ```json
  { "id": "<id>", "path": "workflows/<行业>/<id>.wf.js", "industry": "<行业>", "forPresets": ["<专业预设的 id>"], "version": "0.1.0", "license": "Apache-2.0", "authors": ["<名字>"] }
  ```

- `industry` 取 `industries` 里的一个 id；`forPresets` 取 `presets` 里的 id，写这个工作流适合哪些专业 Bot。行业不填 `general`。
- 脚本里不写密钥、账号、服务器地址或带用户名的路径。
- 随产品发布的工作流不放这里。

## 行业目录

目录按行业分，和 [专业 Bot](../bots/README.md) 用同一套 id。第一个行业目录随第一条工作流建立。
