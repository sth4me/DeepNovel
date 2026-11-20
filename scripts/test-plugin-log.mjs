// 插件错误日志：写入、读取、条数限制、缺失文件
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'deepnovel-pluginlog-home-'))
process.env.DSH_HOME = home

const { NovelWriterService } = await import('../service.js')
const service = new NovelWriterService({})

const empty = await service.readPluginLogs(10)
assert.deepEqual(empty.entries, [], '无日志时返回空数组')

await service.appendPluginLog({ action: 'chapter-draft', projectRoot: 'D:/x', message: '模型调用失败：403', code: 'LLM_ERROR', stack: 'Error: x\n  at y' })
await service.appendPluginLog({ tool: 'novel_chapter', message: '找不到第 99 章' })

const logs = await service.readPluginLogs(10)
assert.equal(logs.entries.length, 2)
assert.equal(logs.entries[0].message, '找不到第 99 章', '新的在前')
assert.equal(logs.entries[1].action, 'chapter-draft')
assert.equal(logs.entries[1].code, 'LLM_ERROR')
assert.ok(logs.path.includes('errors.log'))

const limited = await service.readPluginLogs(1)
assert.equal(limited.entries.length, 1)
assert.equal(limited.entries[0].message, '找不到第 99 章')

await rm(home, { recursive: true, force: true })
console.log('plugin log tests passed')
