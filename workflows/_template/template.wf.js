/* anbot-workflow
{
  "name": "template-name",
  "description": "一句话：这个工作流做什么。",
  "whenToUse": "什么时候该用它：用户怎样提出要求的时候。",
  "params": {
    "input": {
      "type": "string",
      "required": true,
      "description": "这个工作流要处理的东西。"
    }
  },
  "phases": [
    { "title": "干活" },
    { "title": "汇报" }
  ]
}
*/
// 一个子代理只做一件事；先验证再报告；阶段名和子代理名用用户的语言。
phase('干活')
const result = await agent(
  `完成这里写的任务：${args.input}。动手前先读需要的信息。` +
  '交回：做了什么、证据、没能验证的部分。',
  { label: '干活' },
)

phase('汇报')
log(String(result ?? ''))
return {
  conclusion: result === null ? '子代理没有交回结果。' : String(result ?? ''),
  verified: ['这里写验证了什么'],
  notCovered: ['这里写没覆盖什么'],
}
