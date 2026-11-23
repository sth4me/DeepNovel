// 内容拦截：保留已产出正文、区分输入级/输出级、按配置从断点续写。
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'

const home = await mkdtemp(join(tmpdir(), 'deepnovel-bc-home-'))
const project = await mkdtemp(join(tmpdir(), 'deepnovel-bc-project-'))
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

// 每次 stream 调用按剧本回放一段 chunk 序列，用来模拟「先拦一次、再续写成功」。
let script = []
let streamCalls = 0
const llm = {
  listProviders: () => [],
  listModels: async () => [],
  resolveModelInfo: async () => ({ reasoning: { efforts: [] } }),
  stream: () => {
    const plan = script[streamCalls] ?? []
    streamCalls += 1
    return (async function* () {
      for (const chunk of plan) yield chunk
    })()
  },
}

const { NovelWriterService } = await import('../service.js')
const service = new NovelWriterService({
  fs: fsCtx,
  sandboxPolicy: { resolve: () => ({ mode: 'danger-full-access' }) },
  agentDefaultModel: { currentSelection: () => ({ provider: 'primary', model: 'm1' }) },
  llm,
})
await service.initProject(project, { title: '拦截续写测试' })

const blocked = { type: 'finish', reason: { kind: 'error', failure: { message: 'Provider stopped with: PROHIBITED_CONTENT' } } }
const stopped = { type: 'finish', reason: { kind: 'stop' } }
const delta = (text) => ({ type: 'text-delta', text })

const setProject = async (patch) => {
  const current = await service.readJson(project, 'story/project.json')
  await service.writeJson(project, 'story/project.json', {
    ...current,
    models: { draft: { provider: 'primary', model: 'm1' } },
    ...patch,
  })
}

const call = () =>
  service.callModel(project, {
    task: 'draft',
    system: 'system',
    messages: [{ role: 'user', content: [{ type: 'text', text: '写第一章' }] }],
    continuation: true,
  })

// 1) 输出级拦截 + 续写成功：两次调用拼成一整段。
await setProject({})
script = [
  [delta('前半段正文。'), blocked],
  [delta('后半段正文。'), stopped],
]
streamCalls = 0
const continued = await call()
assert.equal(continued.text, '前半段正文。后半段正文。', '续写应把两段拼接成完整正文')
assert.ok(continued.continuation, '结果应带续写信息')
assert.equal(continued.continuation.rounds, 1, '应只续写 1 轮')
assert.equal(continued.continuation.incomplete, false, '正常收尾应标记为已写完')
assert.equal(streamCalls, 2, '主调用 1 次 + 续写 1 次')

// 2) 输入级拦截：一个字都没产出，不续写，直接失败并标注输入级。
script = [[blocked]]
streamCalls = 0
await assert.rejects(call(), (error) => {
  assert.match(error.message, /输入级/, '错误信息应标注输入级拦截')
  assert.equal(error.partialChars, 0, '输入级拦截不应有已产出正文')
  return true
})
assert.equal(streamCalls, 1, '输入级拦截不应触发续写')

// 3) 关闭续写：输出级拦截仍然保留已产出字数用于诊断，但不重试。
await setProject({ automation: { blockContinuation: { enabled: false, rounds: 2 } } })
script = [[delta('只写了一半。'), blocked]]
streamCalls = 0
await assert.rejects(call(), (error) => {
  assert.match(error.message, /输出级/, '错误信息应标注输出级拦截')
  assert.ok(error.partialChars > 0, '应记录已产出字数')
  return true
})
assert.equal(streamCalls, 1, '关闭续写后不应额外调用模型')

// 4) 每轮都被拦：把每轮已产出的部分接上，耗尽轮数后标记未写完。
await setProject({ automation: { blockContinuation: { enabled: true, rounds: 2 } } })
script = [
  [delta('第一段。'), blocked],
  [delta('第二段。'), blocked],
  [delta('第三段。'), blocked],
]
streamCalls = 0
const twice = await call()
assert.equal(twice.text, '第一段。第二段。第三段。', '每轮被拦都应接上该轮已产出部分')
assert.equal(twice.continuation.rounds, 2, '应耗尽 2 轮续写')
assert.equal(twice.continuation.incomplete, true, '耗尽轮数仍被拦应标记未写完')
assert.ok(twice.continuation.lastError, '应记录最后一轮失败原因')
assert.equal(streamCalls, 3, '主调用 1 次 + 续写 2 次')

// 5) rounds=0：等同只诊断不续写。
await setProject({ automation: { blockContinuation: { enabled: true, rounds: 0 } } })
script = [[delta('半段。'), blocked]]
streamCalls = 0
await assert.rejects(call(), /输出级/)
assert.equal(streamCalls, 1, 'rounds=0 时不应续写')

// run 记录里应能看到续写与拦截诊断。
const store = await service.storeFor(project)
const runs = store.listRuns(50)
assert.ok(runs.some((run) => run.kind === 'model.continuation'), '应写入 model.continuation 记录')
const errorRun = runs.find((run) => run.kind === 'model.error')
assert.ok(errorRun, '应写入 model.error 记录')
assert.match(String(errorRun.blockedStage), /输入级|输出级/, 'model.error 应带拦截级别')
assert.equal(typeof errorRun.partialChars, 'number', 'model.error 应带已产出字数')

await rm(home, { recursive: true, force: true })
await rm(project, { recursive: true, force: true })
console.log('block continuation tests passed')
