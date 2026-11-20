// 流程型技能：provider 暴露、正文与 references 可读、可开关。
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const project = await mkdtemp(join(tmpdir(), 'deepnovel-flow-skill-'))
await mkdir(join(project, 'story'), { recursive: true })
await writeFile(join(project, 'story', 'project.json'), JSON.stringify({ title: '技能测试', initializedAt: new Date().toISOString() }), 'utf8')

const { createCraftSkillProvider, isBuiltinSkillName } = await import('../skills.js')
const { FLOW_SKILLS, flowSkillByName, flowSkillReferences, flowSkillReference } = await import('../flow-skills.js')

const provider = createCraftSkillProvider({ readCraftDisabledByCwd: async () => [] })
const listed = await provider.list({ cwd: project })
const storyOpen = listed.find((item) => item.name === 'flow-premise')
assert.ok(storyOpen, 'provider 应列出 flow-premise')
assert.equal(storyOpen.source, 'builtin')
assert.ok(Array.isArray(storyOpen.metadata.references) && storyOpen.metadata.references.length >= 3, '应暴露 references 目录')
assert.ok(isBuiltinSkillName('flow-premise'), '流程技能应视为内置技能')

const detail = await provider.get(storyOpen)
assert.ok(detail, 'provider 应能取到流程技能正文')
assert.match(detail.content, /Phase 1/)
assert.match(detail.content, /novel_skill/)
assert.ok(detail.content.length > 1500, '正文应有足够内容')
const premiseSkill = FLOW_SKILLS.find((skill) => skill.name === 'flow-premise')
assert.ok(Array.isArray(premiseSkill.questions) && premiseSkill.questions.length >= 8, '构思技能应带访谈问题')
for (const key of ['type', 'protagonist', 'goal', 'conflict', 'length']) {
  assert.ok(premiseSkill.questions.some((item) => item.key === key && item.required), `必填问题应包含 ${key}`)
}
assert.ok(premiseSkill.questions.some((item) => Array.isArray(item.options) && item.options.length >= 2), '问题应带候选答案')


const references = flowSkillReferences(flowSkillByName('flow-premise'))
assert.deepEqual(references.map((item) => item.name).sort(), [
  'audience-fit',
  'genre-map',
  'hook-and-pacing',
  'interview-questions',
  'premise-checklist',
])
const interview = flowSkillReference('flow-premise', 'interview-questions')
assert.ok(interview && interview.content.includes('追问'), '应能读取追问脚本')
assert.equal(flowSkillReference('flow-premise', 'not-exists'), null, '不存在的资料应返回 null')

// 全部流程技能存在且可读
const expectedNames = ['flow-premise', 'flow-outline', 'flow-revise', 'flow-draft', 'flow-scan', 'flow-deconstruct', 'flow-style']
for (const name of expectedNames) {
  const skill = flowSkillByName(name)
  assert.ok(skill, `应存在 ${name}`)
  assert.ok(skill.content.length > 380, `${name} 正文不应为空`)
  assert.ok(flowSkillReferences(skill).length >= 1, `${name} 应带 references`)
}
assert.equal(FLOW_SKILLS.length, expectedNames.length, '流程技能数量应与清单一致')
assert.ok(flowSkillReferences(flowSkillByName('flow-style')).length >= 5, 'flow-style 应有 5 个题材模块')
assert.ok(flowSkillReference('flow-outline', 'outline-checklist').content.includes('检查清单'))
assert.ok(flowSkillReference('flow-revise', 'deslop-checklist').content.includes('去 AI 味'))
assert.ok(flowSkillReference('flow-draft', 'draft-brief-checklist').content.includes('章末钩子'))
assert.ok(flowSkillReference('flow-scan', 'scan-template').content.includes('对标'))
assert.ok(flowSkillReference('flow-deconstruct', 'deconstruct-template').content.includes('结构'))

// 关闭开关时不暴露
const disabledProvider = createCraftSkillProvider({ readCraftDisabledByCwd: async () => ['flow-premise'] })
const listedDisabled = await disabledProvider.list({ cwd: project })
assert.ok(!listedDisabled.some((item) => item.name === 'flow-premise'), '禁用后不应列出')

// 非写作项目不暴露技能
const plain = await mkdtemp(join(tmpdir(), 'deepnovel-flow-plain-'))
const plainListed = await provider.list({ cwd: plain })
assert.equal(plainListed.length, 0, '非写作项目不应暴露技能')

await rm(project, { recursive: true, force: true })
await rm(plain, { recursive: true, force: true })
console.log('flow skill tests passed')
