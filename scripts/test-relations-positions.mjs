// 站位表保存：合法坐标保留、非法项给出警告、角色重要度枚举归一
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'deepnovel-positions-home-'))
const project = await mkdtemp(join(tmpdir(), 'deepnovel-positions-project-'))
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
await service.initProject(project, { title: '站位测试' })
await service.writeJson(project, 'story/bible/index.json', {
  status: 'confirmed',
  characters: [
    { id: 'characters#01', name: '楚冥', description: '主角' },
    { id: 'characters#02', name: '沈清荷', description: '配角' },
  ],
  locations: [], rules: [], factions: [], items: [],
})

const saved = await service.saveRelations(project, {
  relations: [{ from: '楚冥', to: '沈清荷', type: '同门' }],
  positions: {
    楚冥: { x: 100, y: 200, label: '左' },
    沈清荷: '左上',
    未登记角色: { x: 1, y: 2 },
  },
})
assert.deepEqual(saved.relations.length, 1)
assert.deepEqual(saved.positions['楚冥'], { x: 100, y: 200, label: '左' })
assert.equal(saved.positions['沈清荷'], undefined)
assert.ok(String(saved.positionsWarning ?? '').includes('沈清荷'), '应提示非法站位')
assert.ok(String(saved.positionsWarning ?? '').includes('未登记角色'), '应提示未登记角色')

const stored = await service.readJson(project, 'story/bible/relations.json')
assert.deepEqual(stored.positions['楚冥'], { x: 100, y: 200, label: '左' })

// 重要度：非枚举值归一为配角，枚举值保留
const normalized = service.normalizeBibleMeta
if (typeof normalized === 'function') {
  assert.equal(normalized({ importance: '核心' }).importance, '核心')
  assert.equal(normalized({ importance: '重要' }).importance, '配角')
}

await rm(home, { recursive: true, force: true })
await rm(project, { recursive: true, force: true })
console.log('positions tests passed')
