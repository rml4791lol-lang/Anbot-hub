# 知识

三条线，每条一个目录。每条知识一个 Markdown 文件，开头是 frontmatter，一条只讲一件事。

| 目录 | 放什么 | `type` |
|---|---|---|
| [`anbot/`](anbot/README.md) | Anbot 的使用教程：每个功能怎么用、坑在哪。只放不跟代码版本走的那部分 | `tutorial` |
| [`industries/<行业>/`](industries/README.md) | 各行业的知识 | `industry` |
| [`agents/`](agents/README.md) | Bot 和 agent 的说明：它们是什么、怎么配合 | `agent` |

文件格式见 [_template/knowledge.md](_template/knowledge.md)。

## 规矩

- 每个结论都写出处：链接、Anbot 仓库里的文档，或验证时跑的命令。
- 不放任何人的私人资料、记忆和账号。
- 不放跟代码走的文档：设计说明、数据契约、开发说明和给 Bot 读的手册都在 Anbot 仓库。
- 没有来源的结论、编造的内容不收。

## 在 `index.json` 里登记

`knowledge` 里分三组：`anbot`、`industries`、`agents`。每条一行：

```json
{ "id": "<id>", "path": "knowledge/<目录>/<文件>.md", "type": "<类型>", "title": "<标题>" }
```

行业知识再加一个字段 `"industry": "<行业>"`。
