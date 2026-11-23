// 设定增量补充：按名字生成完整条目、去重已有、不写盘
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'deepnovel-bible-sup-home-'))
const project = await mkdtemp(join(tmpdir(), 'deepnovel-bible-sup-project-'))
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
await service.initProject(project, { title: '补充测试' })
await service.writeJson(project, 'story/premise.json', {
  status: 'confirmed',
  candidates: [],
  chosen: { id: 'c1', title: '测试', premise: '一个江湖故事', protagonist: '主角', genre: ['武侠'], length: { chapters: 30, wordsPerChapter: 2500 } },
})
await service.writeJson(project, 'story/style/contract.json', { status: 'confirmed', fields: { pov: 'third-limited' }, samples: [] })
await service.writeJson(project, 'story/bible/index.json', {
  status: 'confirmed',
  characters: [{ id: 'characters#01', name: '楚冥', description: '主角' }],
  locations: [{ id: 'locations#01', name: '青梧剑派', description: '门派' }],
  rules: [],
  factions: [],
  items: [],
})
await service.writeJson(project, 'story/plot/outline.json', {
  status: 'candidate',
  logline: '',
  volumes: [{ id: 'v1', title: '卷一', map: '江南', goal: '复仇', exitCriteria: '夺回山门', targetChapters: 10, chapters: [
    { id: 'c1', number: 1, title: '第一章', synopsis: '楚冥在栖霞谷遇到沈清荷，被血莲坞的人追杀。', status: 'candidate' },
  ] }],
})

let calledKind = null
service.callJsonModel = async (mockAgent, options = {}) => {
  calledKind = options.kind
  return {
    parsed: {
      entries: [
        { kind: 'character', name: '沈清荷', role: '恩师幼女', description: '温顺但外柔内刚，擅长医术。', traits: ['温顺', '坚韧'], goal: '替父亲守住剑谱' },
        { kind: 'location', name: '栖霞谷', description: '青梧剑派后山山谷，有药圃与瀑布。' },
        { kind: 'faction', name: '血莲坞', description: '江南血莲宗分坛，行事狠辣。' },
        { kind: 'character', name: '楚冥', role: '主角', description: '不应重复' },
      ],
    },
    runId: 'r-sup',
    usage: {},
    first: { durationMs: 1, text: '{}' },
  }
}

const result = await service.supplementBibleEntries(project, { fromOutline: true })
assert.equal(calledKind, 'bible.supplement.outline')
assert.equal(result.characters.length, 1, '已有角色应被跳过')
assert.equal(result.characters[0].name, '沈清荷')
assert.equal(result.locations.length, 1)
assert.equal(result.factions.length, 1)
assert.ok(result.skipped.some((item) => item.name === '楚冥'), '重复名字应进 skipped')
assert.equal(result.total, 3)
const bible = await service.readJson(project, 'story/bible/index.json')
assert.equal(bible.characters.length, 1, '补充生成不应直接写盘')

await rm(home, { recursive: true, force: true })
await rm(project, { recursive: true, force: true })
console.log('bible supplement tests passed')
