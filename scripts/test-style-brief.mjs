// 一句话生成文风契约：不落盘、字段过滤、无结果报错。
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'deepnovel-style-home-'))
const project = await mkdtemp(join(tmpdir(), 'deepnovel-style-project-'))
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
await service.initProject(project, { title: '文风测试' })
await service.writeJson(project, 'story/premise.json', {
  status: 'confirmed',
  candidates: [],
  chosen: { id: 'c1', title: '测试', premise: '一个核心故事', protagonist: '主角', genre: ['都市'], length: { chapters: 60, wordsPerChapter: 2500 } },
})

service.callJsonModel = async () => ({
  parsed: {
    fields: {
      voice: '冷硬克制的第三人称',
      pacing: '每 500 字一个推进',
      must: ['短句', '对白留白'],
      never: ['解释动机'],
      extraKey: '应被忽略',
    },
    samples: ['他推开门。屋里没有人。'],
  },
  usage: {},
  runId: 'run-style',
  first: { durationMs: 1, text: '{}' },
})

const generated = await service.generateStyleFromBrief(project, { brief: '冷硬克制，短句' })
assert.equal(generated.fields.voice, '冷硬克制的第三人称')
assert.deepEqual(generated.fields.must, ['短句', '对白留白'])
assert.equal(generated.fields.extraKey, undefined, '非白名单字段应被忽略')
assert.equal(generated.samples.length, 1)
const contract = await service.readJson(project, 'story/style/contract.json').catch(() => null)
assert.equal(contract?.fields?.voice ?? null, null, '生成不应直接落盘契约')

service.callJsonModel = async () => ({ parsed: { fields: {} }, usage: {}, runId: 'run-empty', first: { durationMs: 1, text: '{}' } })
await assert.rejects(() => service.generateStyleFromBrief(project, { brief: 'x' }), /没有返回可用的文风字段/)

await rm(home, { recursive: true, force: true })
await rm(project, { recursive: true, force: true })
console.log('style brief tests passed')
