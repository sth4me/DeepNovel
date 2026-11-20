// 大纲生成前覆盖判断 + 生成后写作要求自检
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'deepnovel-outline-req-home-'))
const project = await mkdtemp(join(tmpdir(), 'deepnovel-outline-req-project-'))
process.env.DSH_HOME = home

const abs = (target) => join(target.cwd, target.relativePath)
const fsCtx = {
  resolve: async (relativePath, { cwd }) => ({ cwd, relativePath }),
  stat: async (target) => {
    try {
      const info = await readFile(abs(target))
      return { version: String(info.length) }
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
await service.initProject(project, { title: '要求检查' })
const marker = await service.readJson(project, 'story/project.json')
await service.writeJson(project, 'story/project.json', {
  ...marker,
  writingNotes: '# 要求\n- 每 1–3 章至少一次类型甲事件\n- 每章必须推进主线',
  writingNotesTasks: [],
})
await service.writeJson(project, 'story/premise.json', {
  status: 'confirmed',
  candidates: [],
  chosen: { id: 'c1', title: '测试', premise: '一个故事', protagonist: '主角', genre: ['武侠'], length: { chapters: 30, wordsPerChapter: 2500 } },
})
await service.writeJson(project, 'story/style/contract.json', { status: 'confirmed', fields: { pov: 'third-limited' }, samples: [] })
await service.writeJson(project, 'story/bible/index.json', { status: 'confirmed', characters: [{ id: 'ch1', name: '主角' }], locations: [], rules: [], factions: [], items: [] })
await service.writeJson(project, 'story/plot/outline.json', {
  status: 'confirmed',
  logline: '',
  volumes: [{ id: 'v1', title: '卷一', goal: '解决渡口危机', map: '澜江', exitCriteria: '夺回渡口', targetChapters: 10, chapters: [
    { id: 'c1', number: 1, title: '第一章', synopsis: '主角出门，未发生类型甲事件。', status: 'confirmed' },
    { id: 'c2', number: 2, title: '第二章', synopsis: '主角赶路，未发生类型甲事件。', status: 'confirmed' },
  ] }],
})

const calls = []
service.callJsonModel = async (mockAgent, options = {}) => {
  calls.push(options.kind)
  console.error('MOCK KIND:', options.kind)
  if (options.kind === 'outline.coverage') {
    return { parsed: { coverage: [{ item: 1, status: 'not_covered', evidence: '第1–2章未出现' }], mustApply: [1] }, runId: 'r-cov', usage: {}, first: { durationMs: 1, text: '{}' } }
  }
  if (options.kind === 'outline.generate' || options.kind === 'outline.regenerate') {
    return {
      parsed: { chapters: [
        { number: 3, title: '第三章', synopsis: '主角与人发生类型甲事件，随后推进主线。' },
        { number: 4, title: '第四章', synopsis: '主角继续推进主线。' },
      ] },
      runId: 'r-gen',
      usage: {},
      first: { durationMs: 1, text: '{}' },
    }
  }
  if (options.kind === 'outline.requirement-check') {
    return { parsed: { gaps: [{ item: 2, number: 4, issue: '第4章主线推进不足', advice: '补一次实质推进' }] }, runId: 'r-check', usage: {}, first: { durationMs: 1, text: '{}' } }
  }
  if (options.kind === 'outline.audit') {
    return { parsed: { issues: [], structureIssues: [] }, runId: 'r-audit', usage: {}, first: { durationMs: 1, text: '{}' } }
  }
  return { parsed: {}, runId: 'r-x', usage: {}, first: { durationMs: 1, text: '{}' } }
}

const result = await service.outlineGenerate(project, { fromChapter: 3, toChapter: 4, count: 2, volumeId: 'v1' })
assert.ok(calls.includes('outline.coverage'), '生成前应调用覆盖判断')
assert.ok(calls.includes('outline.generate') || calls.includes('outline.regenerate'), '应生成章纲')
assert.ok(calls.includes('outline.requirement-check'), '生成后应自检写作要求')
assert.equal(result.requirementGaps.length, 1)
assert.equal(result.requirementGaps[0].number, 4)
const audit = await service.readJson(project, 'story/plot/outline-audit.json')
assert.ok(JSON.stringify(audit).includes('写作要求未落实'), '缺口应写入大纲审查')

await rm(home, { recursive: true, force: true })
await rm(project, { recursive: true, force: true })
console.log('outline requirement tests passed')
