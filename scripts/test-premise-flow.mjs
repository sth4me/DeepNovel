// 构思新流程：草稿预览不落盘、确认后锁定、重置删下游、基于构思新建书。
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { mkdtemp, mkdir, readFile, rm, writeFile, stat as fsStat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'deepnovel-premise-home-'))
const project = await mkdtemp(join(tmpdir(), 'deepnovel-premise-project-'))
const newBookParent = await mkdtemp(join(tmpdir(), 'deepnovel-premise-new-'))
const newBook = join(newBookParent, '新书')
process.env.DSH_HOME = home

const abs = (target) => join(target.cwd, target.relativePath)
const fsCtx = {
  resolve: async (relativePath, { cwd }) => ({ cwd, relativePath }),
  stat: async (target) => {
    try {
      const info = await fsStat(abs(target))
      return { version: String(info.size) }
    } catch {
      return null
    }
  },
  readText: async (target) => readFile(abs(target), 'utf8'),
  writeText: async (target, content) => {
    await mkdir(dirname(abs(target)), { recursive: true })
    await writeFile(abs(target), content, 'utf8')
    return { operation: 'update', version: '1' }
  },
}

const { NovelWriterService } = await import('../service.js')
const service = new NovelWriterService({
  fs: fsCtx,
  sandboxPolicy: { resolve: () => ({ mode: 'danger-full-access' }) },
  agentDefaultModel: { currentSelection: () => ({ provider: 'p', model: 'm' }) },
})
await service.initProject(project, { title: '构思测试' })

// 草稿预览：走生成但绝不落盘 candidates/chosen
service.callJsonModel = async () => ({
  parsed: {
    candidates: [{
      title: '测试书名',
      premise: '一个刀客在边城找回被夺走的姓氏。',
      genre: ['武侠'],
      protagonist: '沈砚',
      length: { chapters: 12, wordsPerChapter: 2500 },
    }],
  },
  usage: {},
  runId: 'run-test',
  first: { durationMs: 1, text: '{}' },
})
const draftResult = await service.premiseCandidates(project, { draft: true, count: 1 })
assert.equal(draftResult.drafts.length, 1, 'draft 模式应返回草稿')
assert.equal(draftResult.drafts[0].protagonist, '沈砚')
const storedAfterDraft = await service.readJson(project, 'story/premise.json')
assert.equal((storedAfterDraft?.candidates ?? []).length, 0, 'draft 模式不应把候选写盘')
assert.equal(storedAfterDraft?.chosen ?? null, null)

// 未确认草稿落盘，重启后可恢复
await service.savePremiseDraft(project, {
  fields: { title: '草稿书名', premise: '草稿核心内容', protagonist: '沈砚', length: { chapters: 8, wordsPerChapter: 2000 } },
  referenceId: 'ref-1',
  answers: { type: '都市悬疑', protagonist: '沈砚', goal: '七天内破案' },
  interviewIndex: 3,
})
const savedDraft = await service.readJson(project, 'story/premise.json')
assert.equal(savedDraft.status, 'candidate')
assert.equal(savedDraft.draft.premise, '草稿核心内容', '草稿应写入 premise.json')
assert.equal(savedDraft.draft.referenceId, 'ref-1')
assert.equal(savedDraft.draft.answers.type, '都市悬疑', '访谈答案应随草稿保存')
assert.equal(savedDraft.draft.interviewIndex, 3, '访谈进度应保存')

// 确认草稿后锁定，并清空临时草稿
const confirmed = await service.commitPremiseDraft(project, {
  fields: { title: '测试书名', premise: '一个刀客在边城找回被夺走的姓氏。', protagonist: '沈砚', length: { chapters: 12, wordsPerChapter: 2500 }, answers: { type: '武侠' } },
})
assert.equal(confirmed.status, 'confirmed')
assert.ok(confirmed.chosenHash)
assert.equal((await service.readJson(project, 'story/premise.json')).draft, null, '确认后应清空草稿')

const editable = await service.updatePremise(project, { protagonist: '沈砚（改）' })
assert.equal(editable.chosen.protagonist, '沈砚（改）', '还没生成下游内容时，已确认构思允许直接修改')

// 基于已确认构思新建书：复制构思与文风
await service.writeJson(project, 'story/style/contract.json', { status: 'confirmed', fields: { pov: 'third-limited' } })
const newBookResult = await service.createBookFromPremise(project, { targetRoot: newBook })
assert.equal(newBookResult.title, '测试书名')
const newPremise = await service.readJson(newBook, 'story/premise.json')
assert.equal(newPremise.status, 'confirmed')
assert.equal(newPremise.chosen.premise, '一个刀客在边城找回被夺走的姓氏。')
const copiedStyle = await service.readJson(newBook, 'story/style/contract.json')
assert.equal(copiedStyle.fields.pov, 'third-limited', '新书应复制文风契约')

// 重置构思并删除下游
await service.writeJson(project, 'story/plot/outline.json', {
  status: 'confirmed',
  logline: '',
  volumes: [{ id: 'v1', title: '卷一', chapters: [
    { id: 'ch-1', number: 1, title: '第一章', synopsis: '一', status: 'confirmed' },
    { id: 'ch-2', number: 2, title: '第二章', synopsis: '二', status: 'confirmed' },
  ] }],
})
await service.saveChapterText(project, { number: 1, text: '第一章正文' })
await service.writeJson(project, 'story/bible/entries.json', { status: 'confirmed', characters: [{ id: 'c1', name: '沈砚' }], locations: [], rules: [], factions: [], items: [] })
await assert.rejects(
  () => service.commitPremiseDraft(project, { fields: { title: '有下游时覆盖', premise: '不应写入' } }),
  /已生成下游内容/,
  '已有下游内容时不允许重新确认覆盖',
)
const reset = await service.resetPremiseDownstream(project)
assert.equal(reset.removedChapters, 2, '应统计被删除的章节数')
assert.ok(!existsSync(join(project, 'story', 'plot')), '应删除大纲目录')
assert.ok(!existsSync(join(project, 'story', 'bible')), '应删除设定目录')
assert.ok(!existsSync(join(project, 'story', 'chapters', '001')), '应删除章节正文')
const premiseAfterReset = await service.readJson(project, 'story/premise.json')
assert.equal(premiseAfterReset.status, 'candidate')
assert.equal(premiseAfterReset.chosen, null)
assert.equal(premiseAfterReset.draft, null, '重置后应清空草稿')
assert.ok(existsSync(join(project, 'story', 'style', 'contract.json')), '重置不应删除文风契约')

await rm(home, { recursive: true, force: true })
await rm(project, { recursive: true, force: true })
await rm(newBookParent, { recursive: true, force: true })
console.log('premise flow tests passed')
