window.__ModuleLoader__.load({
  id: '@sth4me/deepnovel',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const useState = React.useState
    const useEffect = React.useEffect
    const useRef = React.useRef

    const GLOBAL_RUNNING = { current: {} }
    const runningListeners = new Set()
    const readGlobalRunning = () => GLOBAL_RUNNING.current
    const writeGlobalRunning = (next) => {
      GLOBAL_RUNNING.current = next
      for (const listener of runningListeners) {
        try {
          listener(next)
        } catch {
          // ignore broken listeners
        }
      }
    }

    const TAB_ID = '@sth4me/deepnovel/desk'
    const TAB_KIND = 'novel-writer-desk'

    const CSS = `
.nw-root{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-1);font-size:12px;line-height:1.6}
.nw-header{padding:13px 14px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);flex:0 0 auto}
.nw-title-row{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.nw-title{font-size:14px;font-weight:650;letter-spacing:.01em}
.nw-path{font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.nw-next{display:flex;align-items:center;gap:6px;margin-top:8px;font-size:11px;color:var(--dsw-alias-label-secondary);flex-wrap:wrap}
.nw-next b{color:var(--dsw-alias-brand-primary);font-weight:600}
.nw-progress{display:flex;gap:3px;margin-top:9px}
.nw-progress span{flex:1;height:3px;border-radius:2px;background:var(--dsw-alias-border-l1)}
.nw-progress span.ok{background:var(--dsw-alias-state-success-primary)}
.nw-progress span.cur{background:var(--dsw-alias-state-warn-primary)}
.nw-nav{display:flex;gap:2px;padding:0 8px;border-bottom:1px solid var(--dsw-alias-border-l1);overflow-x:auto;flex:0 0 auto;scrollbar-width:none}
.nw-nav::-webkit-scrollbar{display:none}
.nw-step{display:inline-flex;align-items:center;gap:6px;padding:9px;border:none;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap}
.nw-step:hover{color:var(--dsw-alias-label-primary)}
.nw-step.active{color:var(--dsw-alias-label-primary);border-bottom-color:var(--dsw-alias-brand-primary)}
.nw-dot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-idle-primary);flex:0 0 auto}
.nw-dot.ok{background:var(--dsw-alias-state-success-primary)}
.nw-dot.cur{background:var(--dsw-alias-state-warn-primary)}
.nw-dot.bad{background:var(--dsw-alias-state-error-primary)}
.nw-main{flex:1;overflow:auto;padding:14px;min-height:0;scrollbar-width:thin}
.nw-bible-tabs{margin:4px 0 12px;display:flex;flex-direction:column;gap:6px}
.nw-bible-tab-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.nw-bible-tab-row.secondary{padding-top:6px;border-top:1px dashed var(--dsw-alias-border-l1)}
.nw-section-head{margin:26px 2px 10px;padding-top:16px;border-top:1px solid var(--dsw-alias-border-l1)}
.nw-section-head.first{border-top:none;margin-top:6px;padding-top:0}
.nw-section-title{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--dsw-alias-label-secondary)}
.nw-section-hint{font-size:11px;opacity:.55;margin-top:2px}
.nw-card{background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);border-radius:10px;padding:12px;margin-bottom:10px;transition:border-color .15s}
.nw-card:hover{border-color:var(--dsw-alias-border-l2)}
.nw-h2{font-size:13px;font-weight:650;margin:0 0 4px}
.nw-h3{font-size:12px;font-weight:600;margin:0 0 6px}
.nw-muted{color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.7}
.nw-p{font-size:12px;line-height:1.75;margin:4px 0}
.nw-guide{display:flex;flex-direction:column;gap:4px;margin:8px 0 0;padding:0}
.nw-guide li{font-size:11px;color:var(--dsw-alias-label-secondary);line-height:1.65;margin-left:14px}
.nw-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.nw-actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.nw-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:27px;padding:4px 10px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:11px;line-height:17px;cursor:pointer;white-space:nowrap;transition:background .12s,border-color .12s,color .12s}
.nw-btn:hover:not(:disabled){background:var(--dsw-alias-bg-layer-1);border-color:var(--dsw-alias-border-l2)}
.nw-btn.primary{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}
.nw-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
.nw-btn.danger{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}
.nw-btn.ghost{border-color:transparent;color:var(--dsw-alias-label-secondary)}
.nw-btn.ghost:hover:not(:disabled){color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.nw-btn:disabled{opacity:.4;cursor:default}
.nw-btn.icon{width:28px;min-height:27px;padding:0}
.nw-badge{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;border:1px solid var(--dsw-alias-label-secondary);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:15px;white-space:nowrap}
.nw-chip-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.nw-chip{display:flex;align-items:center;gap:5px;padding:4px 8px;border-radius:8px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);font-size:10.5px}
.nw-badge.ok{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary)}
.nw-badge.cur{border-color:var(--dsw-alias-state-warn-primary);color:var(--dsw-alias-state-warn-primary)}
.nw-badge.bad{border-color:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-state-error-primary)}
.nw-field{margin-top:8px}
.nw-label{display:block;font-size:10px;font-weight:600;color:var(--dsw-alias-label-secondary);margin-bottom:4px}
.nw-input,.nw-textarea,.nw-select{width:100%;box-sizing:border-box;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:7px;color:var(--dsw-alias-label-primary);padding:6px 8px;font:inherit;font-size:11px;line-height:1.5;outline:none;transition:border-color .12s}
.nw-input:focus,.nw-textarea:focus,.nw-select:focus{border-color:var(--dsw-alias-brand-primary)}
.nw-textarea{resize:vertical;min-height:56px}
.nw-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
@media (max-width:560px){.nw-grid-2{grid-template-columns:1fr}}
.nw-empty{border:1px dashed var(--dsw-alias-border-l1);border-radius:10px;padding:18px 14px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.7}
.nw-banner{display:flex;align-items:flex-start;gap:8px;border-radius:9px;padding:9px 10px;margin-bottom:10px;font-size:11px;line-height:1.6}
.nw-banner.warn{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-state-warn-primary) 40%,transparent)}
.nw-toast{position:absolute;left:12px;right:12px;bottom:12px;z-index:5;padding:9px 11px;border-radius:9px;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l2);box-shadow:0 8px 24px rgba(0,0,0,.24);font-size:11px;color:var(--dsw-alias-label-primary);animation:nw-in .18s ease-out}
@keyframes nw-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.nw-assist-wrap{position:fixed;right:18px;bottom:18px;z-index:80;display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.nw-assist-fab{width:44px;height:44px;border-radius:50%;border:1px solid var(--dsw-alias-brand-primary);background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-brand-primary);font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.28)}
.nw-assist{width:min(540px,94vw);height:min(76vh,720px);display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid var(--dsw-alias-border-l2);border-radius:14px;background:var(--dsw-alias-bg-overlay);box-shadow:0 20px 50px rgba(0,0,0,.36)}
.nw-assist.expanded{width:min(960px,96vw);height:88vh}
.nw-assist-head{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary)}
.nw-assist-msgs{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:8px;padding-right:4px}
.nw-assist-msg{font-size:12px;line-height:1.65;padding:9px 11px;border-radius:10px;white-space:pre-wrap;color:var(--dsw-alias-label-primary)}
.nw-assist-msg.user{background:var(--dsw-alias-bg-layer-2);align-self:flex-end;max-width:86%}
.nw-assist-msg.assistant{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);max-width:92%}
.nw-assist-plan{display:flex;flex-direction:column;gap:6px;padding:10px;border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}
.nw-assist-action{font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary);padding:4px 0;border-bottom:1px dashed var(--dsw-alias-border-l1)}
.nw-assist-action:last-child{border-bottom:none}
.nw-assist-think summary{font-size:11px;color:var(--dsw-alias-label-secondary);cursor:pointer;margin-bottom:4px}
.nw-assist-think div{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);white-space:pre-wrap}
.nw-assist-input{display:flex;flex-direction:column;gap:6px}
.nw-assist-input textarea{width:100%;min-height:78px;max-height:200px;padding:9px 10px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1.55;resize:vertical}
.nw-assist-input textarea:focus{outline:2px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,transparent);outline-offset:1px}
.nw-assist-input-row{display:flex;justify-content:space-between;align-items:center;gap:6px}
.nw-assist .nw-error{font-size:11px;color:var(--dsw-alias-state-error-primary)}
.nw-md{font-size:12px;line-height:1.7;color:var(--dsw-alias-label-primary)}
.nw-md p{margin:0 0 6px}
.nw-md p:last-child{margin-bottom:0}
.nw-md h3,.nw-md h4,.nw-md h5,.nw-md h6{margin:8px 0 4px;font-size:12.5px;font-weight:600}
.nw-md ul,.nw-md ol{margin:2px 0 6px;padding-left:18px}
.nw-md li{margin:2px 0}
.nw-md code{padding:0 4px;border-radius:4px;background:var(--dsw-alias-bg-layer-2);font-size:11px}
.nw-md pre.nw-md-code{margin:6px 0;padding:8px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);overflow:auto;font-size:11px}
.nw-md blockquote{margin:4px 0;padding:4px 10px;border-left:2px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary)}
.nw-md hr{margin:8px 0;border:none;border-top:1px solid var(--dsw-alias-border-l1)}
.nw-md a{color:var(--dsw-alias-brand-primary);text-decoration:underline}
.nw-assist-embedded{width:100%;height:100%;min-height:0;border:none;border-radius:0;box-shadow:none;padding:0;background:transparent;gap:8px}
.nw-assist-embedded,.nw-assist-embedded *{box-sizing:border-box}
.nw-assist-embedded .nw-assist-input textarea{width:100%;min-height:64px}
.nw-assist-embedded .nw-assist-msgs{max-height:none;width:100%;overflow-x:hidden}
.nw-assist-embedded .nw-assist-msg{max-width:100%}
.nw-assist-embedded .nw-assist-input{width:100%}
.nw-assist-embedded .nw-assist-plan{width:100%}
.nw-chapter{border:1px solid var(--dsw-alias-border-l1);border-radius:10px;margin-bottom:8px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
.nw-chapter.open{border-color:var(--dsw-alias-border-l2)}
.nw-chapter-summary{display:flex;align-items:center;gap:8px;padding:9px 11px;cursor:pointer;user-select:none}
.nw-chapter-summary:hover{background:var(--dsw-alias-bg-layer-1)}
.nw-chapter-num{font-variant-numeric:tabular-nums;font-size:10px;color:var(--dsw-alias-label-secondary);min-width:20px}
.nw-chapter-title{flex:1;min-width:0;font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nw-chapter-body{padding:0 11px 11px;border-top:1px solid var(--dsw-alias-border-l1)}
.nw-pre{margin:8px 0 0;padding:8px;max-height:200px;overflow:auto;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:7px;font-size:10px;line-height:1.5;white-space:pre-wrap;word-break:break-word}
.nw-spinner{width:11px;height:11px;border:2px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-brand-primary);border-radius:50%;display:inline-block;animation:nw-spin .8s linear infinite}
@keyframes nw-spin{to{transform:rotate(360deg)}}
.nw-kv{display:flex;gap:6px;font-size:11px;line-height:1.7}
.nw-kv b{font-weight:600;color:var(--dsw-alias-label-secondary);min-width:34px}
`

    const CSS_DESIGN = `
.nw-root{font-size:12.5px;line-height:1.65}
.nw-header{padding:16px 16px 14px;background:linear-gradient(180deg,var(--dsw-alias-bg-layer-2) 0%,transparent 100%);position:relative}
.nw-header::after{content:"";position:absolute;left:16px;right:16px;bottom:0;height:1px;background:linear-gradient(90deg,var(--dsw-alias-brand-primary),transparent 62%);opacity:.55}
.nw-brand{display:flex;align-items:center;gap:10px}
.nw-mark{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex:0 0 auto;color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 32%,transparent)}
.nw-eyebrow{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);font-weight:650;line-height:1.4}
.nw-title{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:17px;font-weight:600;letter-spacing:.01em;line-height:1.35;margin-top:1px}
.nw-path{font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
.nw-next{display:flex;align-items:center;gap:6px;margin-top:10px;font-size:10.5px;color:var(--dsw-alias-label-secondary);flex-wrap:wrap}
.nw-next b{color:var(--dsw-alias-brand-primary);font-weight:650}
.nw-stepper{display:flex;align-items:flex-start;margin-top:16px;position:relative}
.nw-stepper::before{content:"";position:absolute;left:12%;right:12%;top:11px;height:1px;background:var(--dsw-alias-border-l1)}
.nw-step{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;background:none;border:none;padding:0;color:var(--dsw-alias-label-secondary);font:inherit;cursor:pointer;position:relative;z-index:1}
.nw-step-index{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:9px;font-weight:650;letter-spacing:.02em;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);transition:all .15s}
.nw-step-label{font-size:9.5px;letter-spacing:.02em;white-space:nowrap}
.nw-step:hover .nw-step-index{border-color:var(--dsw-alias-label-secondary)}
.nw-step.active .nw-step-index{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent)}
.nw-step.active .nw-step-label{color:var(--dsw-alias-label-primary)}
.nw-step.ok .nw-step-index{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary)}
.nw-step.ok.active .nw-step-index{color:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}
.nw-main{padding:18px 16px 28px}
.nw-intro{margin:2px 2px 16px}
.nw-intro .nw-display{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:20px;font-weight:600;line-height:1.35;margin:5px 0 0;letter-spacing:.005em}
.nw-desc{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:1.75;margin:7px 0 0;max-width:54ch}
.nw-card{background:var(--dsw-alias-bg-layer-2);border:none;border-radius:14px;padding:16px;margin-bottom:12px;box-shadow:0 1px 0 rgba(0,0,0,.02)}
.nw-card:hover{border:none}
.nw-h2{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:16px;font-weight:600;letter-spacing:.01em;margin:0 0 6px}
.nw-h3{font-size:12px;font-weight:650;margin:0 0 8px;letter-spacing:.01em}
.nw-muted{font-size:10.5px}
.nw-p{font-size:12px;line-height:1.8}
.nw-guide li{font-size:10.5px}
.nw-btn{min-height:32px;padding:5px 12px;border-radius:9px;border:1px solid transparent;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:11.5px}
.nw-btn:hover:not(:disabled){border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2)}
.nw-btn.primary{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 13%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 38%,transparent);color:var(--dsw-alias-brand-primary);font-weight:650}
.nw-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-brand-primary) 20%,transparent);border-color:var(--dsw-alias-brand-primary)}
.nw-btn.ghost{background:transparent}
.nw-btn.block{width:100%;min-height:36px;font-size:12px}
.nw-btn.icon{width:30px;background:transparent}
.nw-badge{border:none;background:var(--dsw-alias-bg-layer-1);padding:2px 8px;font-size:9.5px;letter-spacing:.02em}
.nw-badge.ok{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 13%,transparent);color:var(--dsw-alias-state-success-primary)}
.nw-badge.cur{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 13%,transparent);color:var(--dsw-alias-state-warn-primary)}
.nw-badge.bad{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 13%,transparent);color:var(--dsw-alias-state-error-primary)}
.nw-field{margin-top:12px}
.nw-label{font-size:9px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px}
.nw-input,.nw-textarea,.nw-select{height:34px;background:var(--dsw-alias-bg-layer-1);border:1px solid transparent;border-radius:8px;padding:6px 10px;font-size:11.5px}
.nw-textarea{height:auto;min-height:70px;line-height:1.65}
.nw-input:focus,.nw-textarea:focus,.nw-select:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
.nw-grid-2{gap:10px}
.nw-empty{padding:34px 18px;border:none;background:transparent}
.nw-empty-icon{width:46px;height:46px;border-radius:15px;margin:0 auto 12px;display:grid;place-items:center;color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 25%,transparent)}
.nw-empty-title{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:16px;font-weight:600;color:var(--dsw-alias-label-primary);margin-bottom:6px}
.nw-banner{border-radius:10px;padding:10px 12px;font-size:10.5px}
.nw-toast{border-radius:11px;padding:10px 13px;font-size:11px}
.nw-meta{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px}
.nw-meta span{font-size:9.5px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);border-radius:6px;padding:2px 7px}
.nw-logline{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:17px;font-weight:600;line-height:1.5;margin:6px 0 4px;letter-spacing:.005em}
.nw-premise{font-size:13px;line-height:1.65;margin:6px 0 4px;color:var(--dsw-alias-label-primary);white-space:pre-wrap}
.nw-card-title{font-size:13px;font-weight:650;line-height:1.4}
.nw-candidate{position:relative;transition:box-shadow .15s}
.nw-candidate.selected{box-shadow:inset 3px 0 0 var(--dsw-alias-brand-primary)}
.nw-template{display:flex;flex-direction:column;gap:4px;background:var(--dsw-alias-bg-layer-2);border:1px solid transparent;border-radius:12px;padding:13px 14px;margin-bottom:8px;transition:border-color .15s,background .15s}
.nw-template:hover{border-color:var(--dsw-alias-border-l2)}
.nw-template.current{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 40%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-layer-2))}
.nw-template-name{font-size:12px;font-weight:650}
.nw-timeline{position:relative;padding-left:18px}
.nw-timeline::before{content:"";position:absolute;left:6px;top:8px;bottom:8px;width:1px;background:var(--dsw-alias-border-l1)}
.nw-chapter{position:relative;background:transparent;border:none;border-radius:10px;margin-bottom:2px;overflow:visible}
.nw-chapter::before{content:"";position:absolute;left:-15px;top:17px;width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);z-index:1}
.nw-chapter.open::before{background:var(--dsw-alias-brand-primary);border-color:var(--dsw-alias-brand-primary)}
.nw-chapter-summary{padding:9px 10px;border-radius:9px}
.nw-chapter.open .nw-chapter-summary{background:var(--dsw-alias-bg-layer-2)}
.nw-chapter-title{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:13px;font-weight:600}
.nw-chapter-body{background:var(--dsw-alias-bg-layer-2);border-radius:12px;padding:14px;margin:4px 0 12px;border:none}
.nw-kv{font-size:10.5px;padding:3px 0}
.nw-manuscript{margin-top:12px;padding:16px 16px 8px;background:var(--dsw-alias-bg-layer-1);border-radius:11px;font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:14px;line-height:1.95;letter-spacing:.01em;color:var(--dsw-alias-label-primary)}
.nw-manuscript p{margin:0 0 .85em;text-indent:2em}
.nw-manuscript p:last-child{margin-bottom:0}
.nw-qa-item{font-size:10.5px;line-height:1.65;padding:2px 0}
.nw-qa-item.error{color:var(--dsw-alias-state-error-primary)}
.nw-qa-item.warn{color:var(--dsw-alias-state-warn-primary)}
.nw-diff{max-height:300px;overflow:auto;margin-top:10px;padding:8px;background:var(--dsw-alias-bg-layer-1);border-radius:9px;font-size:10.5px;line-height:1.6}
.nw-diff-line{padding:1px 6px;border-radius:4px;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
.nw-diff-line.add{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent);color:var(--dsw-alias-state-success-primary)}
.nw-diff-line.del{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent);color:var(--dsw-alias-state-error-primary)}
.nw-diff-line.same{color:var(--dsw-alias-label-secondary)}
.nw-modal-backdrop{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.46);backdrop-filter:blur(2px)}
.nw-modal{width:min(880px,calc(100vw - 32px));max-height:calc(100vh - 40px);overflow:auto;padding:16px;border-radius:14px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-overlay);box-shadow:0 20px 50px rgba(0,0,0,.4)}
.nw-diff-review{max-height:42vh}
.nw-hunks{display:flex;flex-direction:column;gap:8px;margin-top:8px;max-height:46vh;overflow:auto;padding-right:2px}
.nw-hunk{border:1px solid var(--dsw-alias-border-l1);border-radius:9px;overflow:hidden;background:var(--dsw-alias-bg-layer-1)}
.nw-hunk.rejected{opacity:.55}
.nw-hunk-head{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;font-size:11px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.nw-hunk-body{padding:5px 7px;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:10.5px;line-height:1.55;max-height:220px;overflow:auto}
.nw-manuscript p{cursor:text;border-radius:5px;padding:2px 5px;margin-left:-5px;margin-right:-5px}
.nw-manuscript p.selected{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
.nw-nextbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px;padding:12px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-2)}
.nw-nextbar .nw-eyebrow{margin:0 0 2px}
.nw-next-title{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:15px;line-height:1.3}
.nw-qa-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.nw-qa-details{margin-top:8px}
.nw-qa-summary-line{cursor:pointer;font-size:11px;color:var(--dsw-alias-label-secondary);padding:4px 0;list-style:none}
.nw-qa-summary-line::-webkit-details-marker{display:none}
.nw-task-dock{position:absolute;left:16px;bottom:16px;z-index:58;width:278px;display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:12px;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l2);box-shadow:0 14px 34px rgba(0,0,0,.3);backdrop-filter:blur(10px)}
.nw-task-dock.collapsed{width:auto;max-width:240px;padding:6px 8px 6px 10px}
.nw-task-dock.collapsed .nw-task-head{gap:4px}
.nw-task-dock.collapsed .nw-task-title{font-size:11px}
.nw-task-dock.collapsed .nw-task-head .nw-btn{min-height:22px;padding:2px 7px;font-size:10px}
.nw-task-head{display:flex;align-items:center;gap:6px}
.nw-task-title{flex:1;font-size:11.5px;font-weight:700;color:var(--dsw-alias-label-primary)}
.nw-task-list{display:flex;flex-direction:column;gap:6px}
.nw-task-row{display:flex;align-items:flex-start;gap:7px;padding:6px 0;border-top:1px solid var(--dsw-alias-border-l1)}
.nw-task-row:first-child{border-top:none;padding-top:2px}
.nw-task-main{min-width:0;flex:1}
.nw-task-label{font-size:11.5px;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nw-task-actions{display:flex;flex-direction:column;gap:2px;flex:0 0 auto}
.nw-task-actions .nw-btn{min-height:22px;padding:2px 7px;font-size:10px}
.nw-task-bar{height:2px;margin-top:5px;border-radius:2px;overflow:hidden;background:var(--dsw-alias-border-l1)}
.nw-task-bar span{display:block;width:35%;height:100%;border-radius:2px;background:var(--dsw-alias-brand-primary);animation:nw-task-slide 1.4s ease-in-out infinite}
@keyframes nw-task-slide{0%{transform:translateX(-120%)}100%{transform:translateX(320%)}}
@media (max-width:700px){.nw-task-dock{left:10px;right:auto;bottom:76px;width:auto;max-width:calc(100vw - 20px);max-height:40vh;overflow:auto}.nw-sel-float{bottom:96px}}
.nw-editor{max-width:100%;margin:0 auto;width:100%}
.nw-editor-textarea{width:100%;min-height:70vh;resize:vertical;font-family:"Iowan Old Style","Palatino Linotype","Songti SC","Noto Serif CJK SC",serif;font-size:15.5px;line-height:1.95;letter-spacing:.01em;padding:18px 20px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);outline:none}
.nw-editor-textarea:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent)}
.nw-more summary{cursor:pointer;list-style:none;display:inline-flex}
.nw-more summary::-webkit-details-marker{display:none}
.nw-qa-block{background:var(--dsw-alias-bg-layer-2);border-radius:10px;padding:10px 12px;min-width:0}
.nw-qa-label{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);font-weight:650;margin-bottom:2px}
.nw-qa-score{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:30px;line-height:1.05;color:var(--dsw-alias-label-primary)}
.nw-qa-score span{font-size:11px;color:var(--dsw-alias-label-secondary);margin-left:2px}
.nw-qa-metrics{font-size:10.5px;color:var(--dsw-alias-label-secondary);margin:2px 0 4px}
.nw-issue{display:flex;gap:6px;font-size:10.5px;line-height:1.55;padding:2px 0;color:var(--dsw-alias-label-secondary)}
.nw-issue-dot{width:5px;height:5px;border-radius:50%;margin-top:6px;flex:0 0 auto;background:var(--dsw-alias-state-warn-primary)}
.nw-issue-dot.error{background:var(--dsw-alias-state-error-primary)}
.nw-issue-dot.pass{background:var(--dsw-alias-state-success-primary)}
.nw-issue.clickable{cursor:pointer;border-radius:6px;padding:2px 4px;margin:0 -4px}
.nw-issue.clickable:hover{background:var(--dsw-alias-bg-layer-2)}
.nw-issue-jump{margin-left:auto;color:var(--dsw-alias-brand-primary);white-space:nowrap;font-size:10px}
.nw-manuscript p.nw-flash{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:4px;border-radius:4px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);transition:background .3s,outline-color .3s}
.nw-model-row{display:grid;grid-template-columns:120px minmax(0,1fr) 150px;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}
.nw-model-row:last-child{border-bottom:none}
.nw-model-head{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);padding-top:2px}
.nw-model-row-wrap{display:flex;flex-direction:column;gap:0}
.nw-model-group{margin-top:10px;margin-bottom:2px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--dsw-alias-label-secondary)}
.nw-model-effective{grid-column:1 / -1;font-size:10.5px;color:var(--dsw-alias-label-secondary);opacity:.7}
.nw-model-task{display:flex;gap:6px;align-items:center;font-size:11.5px;min-width:0}
@media (max-width:900px){.nw-model-row{grid-template-columns:1fr}}
.nw-filetree{width:300px;flex:0 0 300px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:8px;background:var(--dsw-alias-bg-layer-1);position:sticky;top:12px;max-height:70vh;overflow:auto}
.nw-filetree-head{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2px 2px 6px}
.nw-filetree-title{font-size:13px;font-weight:600;opacity:.85}
.nw-filetree-group{margin-bottom:6px}
.nw-filetree-vol-row{display:flex;align-items:center;gap:2px}
.nw-filetree-vol-row .nw-filetree-link{opacity:0;transition:opacity .12s}
.nw-filetree-vol-row:hover .nw-filetree-link,.nw-filetree-vol-row:focus-within .nw-filetree-link{opacity:1}
.nw-filetree-volume{font-size:12px;opacity:.8;padding:4px 6px;border:none;background:transparent;color:inherit;text-align:left;cursor:pointer;flex:1;min-width:0;border-radius:6px}
.nw-filetree-volume:hover{background:var(--dsw-alias-bg-layer-2)}
.nw-filetree-chapter{display:flex;align-items:center;gap:4px;padding:5px 6px;border-radius:7px;border-left:2px solid transparent;cursor:pointer}
.nw-filetree-chapter:hover{background:var(--dsw-alias-bg-layer-2)}
.nw-filetree-chapter:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-2px}
.nw-filetree-chapter:hover{background:var(--dsw-alias-bg-layer-2)}
.nw-filetree-open{display:flex;align-items:center;gap:7px;flex:1;min-width:0;color:inherit;padding:0}
.nw-filetree-num{flex:0 0 auto;font-size:10.5px;opacity:.5;font-variant-numeric:tabular-nums}
.nw-filetree-meta{flex:0 0 auto;font-size:10.5px;opacity:.45;white-space:nowrap}
.nw-filetree-meta.cur{opacity:.7}
.nw-filetree-move{opacity:0;transition:opacity .12s}
.nw-filetree-chapter:hover .nw-filetree-move,.nw-filetree-chapter:focus-within .nw-filetree-move{opacity:1}
.nw-filetree-meta.ok{opacity:.65;color:var(--dsw-alias-state-success-primary)}
.nw-filetree-name{flex:1;min-width:0;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nw-filetree-link{border:none;background:transparent;color:var(--dsw-alias-label-secondary);font-size:11px;cursor:pointer;padding:2px 5px;border-radius:5px}
.nw-filetree-link:hover{color:var(--dsw-alias-brand-primary)}
.nw-filetree + div .nw-list{display:none}
.nw-filetree-chapter.active{background:var(--dsw-alias-bg-layer-2);border-left-color:var(--dsw-alias-brand-primary);box-shadow:none}
.nw-filetree-open{border:none;background:transparent;color:inherit;text-align:left;cursor:pointer;padding:0}
.nw-filetree-open:hover{color:var(--dsw-alias-brand-primary)}
.nw-inspector-title{font-size:12px;font-weight:600;opacity:.75}
.nw-inspector-label{font-size:11px;opacity:.55;margin-top:6px}
.nw-inspector-row{display:flex;justify-content:space-between;gap:8px;font-size:12px;line-height:1.7}
.nw-inspector-embedded .nw-inspector-row>span:first-child{flex:0 0 auto;opacity:.6}
.nw-inspector-body{font-size:12px;line-height:1.6;opacity:.85;white-space:pre-wrap;word-break:break-word}
.nw-inspector-bar{height:4px;border-radius:2px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
.nw-inspector-bar-fill{height:100%;background:var(--dsw-alias-brand-primary)}
.nw-chapter-card{display:block;text-align:left;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);border-radius:14px;padding:14px;cursor:pointer;color:inherit;font:inherit;min-width:0}
.nw-chapter-card:hover{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1)}
.nw-chapter-card-title{font-family:"Iowan Old Style","Palatino Linotype","Songti SC","STSong",Georgia,serif;font-size:16px;line-height:1.35;margin:4px 0 6px}
.nw-clamp{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nw-table-wrap{overflow:auto;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-2)}
.nw-table{width:100%;border-collapse:collapse;font-size:11.5px}
.nw-table th{text-align:left;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);padding:9px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);white-space:nowrap}
.nw-table td{padding:9px 10px;border-bottom:1px solid var(--dsw-alias-border-l1);vertical-align:top;max-width:260px}
.nw-table tbody tr{cursor:pointer}
.nw-table tbody tr:hover{background:var(--dsw-alias-bg-layer-1)}
.nw-focus .nw-rail,.nw-focus .nw-inspector{display:none}
.nw-app.nw-inspector-closed .nw-inspector{display:none}
.nw-focus .nw-stage{padding:34px 46px}
.nw-focus .nw-stage-inner{width:100%;max-width:none}
.nw-hints{display:flex;flex-direction:column;gap:4px;margin:11px 0 0;padding:0;list-style:none;counter-reset:hint}
.nw-hints li{position:relative;padding-left:19px;font-size:10.5px;color:var(--dsw-alias-label-secondary);line-height:1.6;counter-increment:hint}
.nw-hints li::before{content:counter(hint);position:absolute;left:0;top:1px;width:13px;height:13px;border-radius:50%;display:grid;place-items:center;font-size:8px;font-weight:650;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1)}
.nw-card{box-shadow:inset 0 1px 0 rgba(255,255,255,.035),0 1px 0 rgba(0,0,0,.02)}
.nw-mark{width:34px;height:34px}
.nw-candidate .nw-actions .nw-btn.primary{width:auto;min-height:32px;padding-left:14px;padding-right:14px}
`

    const CSS_APP = `
.nw-app{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.nw-top{display:flex;align-items:center;gap:14px;padding:14px 22px;border-bottom:1px solid var(--dsw-alias-border-l1);background:linear-gradient(180deg,var(--dsw-alias-bg-layer-2),transparent);flex:0 0 auto;position:relative;z-index:45}
.nw-top .nw-title{font-size:18px}
.nw-top-actions{display:flex;align-items:center;gap:8px;margin-left:auto}
.nw-body{display:flex;flex:1;min-height:0}
.nw-rail{width:184px;flex:0 0 auto;border-right:1px solid var(--dsw-alias-border-l1);padding:16px 12px;overflow:auto;background:var(--dsw-alias-bg-layer-2)}
.nw-rail-title{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin:0 8px 10px;font-weight:650}
.nw-rail-step{display:flex;gap:8px;width:100%;padding:8px;margin-bottom:2px;border:none;border-radius:10px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;text-align:left;cursor:pointer;transition:background .15s,color .15s}
.nw-rail-step:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.nw-rail-step.active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
.nw-rail-num{width:22px;height:22px;border-radius:50%;flex:0 0 auto;display:grid;place-items:center;font-size:9px;font-weight:650;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);margin-top:1px}
.nw-rail-step.active .nw-rail-num{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary)}
.nw-rail-step.ok .nw-rail-num{border-color:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-state-success-primary)}
.nw-rail-label{font-size:12.5px;font-weight:600;line-height:1.4}
.nw-rail-desc{display:none}
.nw-rail-foot{margin-top:14px;padding:10px 8px;border-top:1px solid var(--dsw-alias-border-l1)}
.nw-stage{flex:1;min-width:0;overflow:auto;padding:20px 22px;scrollbar-width:thin}
.nw-stage-inner{width:100%;max-width:none;margin:0}
.nw-inspector{width:330px;flex:0 0 auto;position:relative;border-left:1px solid var(--dsw-alias-border-l1);display:flex;flex-direction:column;min-height:0;height:100%;align-self:stretch;max-height:none;overflow:hidden;background:var(--dsw-alias-bg-layer-2)}
.nw-insp-section{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}
.nw-insp-divider{height:1px;background:var(--dsw-alias-border-l1);margin:6px 0}
.nw-inspector-embedded{display:flex;flex-direction:column;gap:8px;font-size:12px}
.nw-inspector.nw-inspector-embedded{width:100% !important;min-width:0 !important;max-width:none !important;flex:1 1 auto !important;box-sizing:border-box;border:none;padding:0;position:static;max-height:none;overflow:visible;background:transparent;height:auto}
.nw-inspector-embedded .nw-input{width:100%;box-sizing:border-box}
.nw-inspector-embedded .nw-field{width:100%}
.nw-inspector-embedded .nw-textarea{width:100%}
.nw-inspector-embedded input.nw-input,
.nw-inspector-embedded textarea.nw-input{width:100% !important;max-width:none !important;min-width:0 !important;box-sizing:border-box}
.nw-inspector-embedded textarea.nw-input{min-height:34vh !important;height:34vh}
.nw-inspector-embedded > div{width:100%}
.nw-inspector-embedded .nw-field > *{width:100%}
.nw-insp-resizer{position:absolute;left:-4px;top:0;bottom:0;width:8px;cursor:col-resize;z-index:6;background:transparent}
.nw-insp-resizer:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,transparent)}
.nw-insp-tabs{display:flex;gap:2px;padding:10px 12px 0;border-bottom:1px solid var(--dsw-alias-border-l1);flex:0 0 auto}
.nw-insp-tab{padding:7px 10px;border:none;background:none;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap}
.nw-insp-tab.active{color:var(--dsw-alias-label-primary);border-bottom-color:var(--dsw-alias-brand-primary)}
.nw-insp-body{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;padding:12px;min-height:0;scrollbar-width:thin}
.nw-workbench{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-items:start}
.nw-list{display:flex;flex-direction:column;gap:3px;max-height:calc(100vh - 300px);overflow:auto;padding-right:4px;scrollbar-width:thin}
.nw-list-item{display:flex;align-items:center;gap:8px;padding:8px 9px;border:none;border-radius:9px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer;width:100%}
.nw-list-item:hover{background:var(--dsw-alias-bg-layer-2)}
.nw-list-item .nw-list-hover{opacity:0;flex:0 0 auto;font-size:10px;padding:2px 6px;border-radius:6px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-1);cursor:pointer;transition:opacity .12s ease}
.nw-list-item:hover .nw-list-hover,.nw-list-item.active .nw-list-hover{opacity:1}
.nw-list-item .nw-list-hover:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-brand-primary)}
.nw-page-btn{min-height:30px;padding:4px 12px;font-size:11.5px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.nw-page-btn:disabled{opacity:.4}
.nw-tabs{display:flex;gap:4px;align-items:center;overflow-x:auto;margin:0 0 8px;padding-bottom:2px;scrollbar-width:none}
.nw-tabs::-webkit-scrollbar{display:none}
.nw-tab{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-layer-1);font-size:11px;cursor:pointer;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.nw-tab.active{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2)}
.nw-tab-close{border:none;background:transparent;cursor:pointer;color:inherit;opacity:.5;padding:0 2px;font-size:12px}
.nw-tab-close:hover{opacity:1}
.nw-next b{display:inline-block;max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom}
.nw-filetree-head .nw-filetree-link{border:1px solid var(--dsw-alias-border-l1);border-radius:7px;padding:2px 8px;font-size:11px}
.nw-filetree-head .nw-filetree-link:hover{background:var(--dsw-alias-bg-layer-2)}
.nw-insp-body>.nw-card+.nw-card{margin-top:10px}
.nw-sticky-nav{gap:6px}
.nw-list-item.active{background:var(--dsw-alias-bg-layer-2);box-shadow:inset 2px 0 0 var(--dsw-alias-brand-primary)}
.nw-list-num{font-size:9px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;min-width:18px}
.nw-list-title{flex:1;min-width:0;font-size:11.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nw-pane{min-width:0}
.nw-pane-scroll{max-height:calc(100vh - 230px);overflow:auto;padding-right:6px;scrollbar-width:thin}
.nw-chapter-sticky{position:sticky;top:0;z-index:9;display:flex;flex-direction:column;gap:8px;padding:9px 10px;margin-bottom:10px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 6px 18px rgba(0,0,0,.12)}
.nw-sticky-head{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
.nw-sticky-title{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1 1 auto;max-width:420px}
.nw-sticky-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:600 13px/1.3 "Iowan Old Style","Palatino","Songti SC",Georgia,serif;color:var(--dsw-alias-label-primary)}
.nw-sticky-nav{display:flex;align-items:center;gap:4px;flex:0 0 auto}
.nw-sticky-actions{display:flex;align-items:center;gap:5px;flex-wrap:wrap;width:100%;min-width:0}
.nw-sticky-actions .nw-btn{min-height:29px;padding:4px 10px;font-size:11px;flex:0 0 auto}
.nw-sticky-actions-note{font-size:10px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.nw-sticky-sep{width:1px;height:18px;background:var(--dsw-alias-border-l1);margin:0 2px;flex:0 0 auto}
.nw-chapter-sticky .nw-more{position:relative}
.nw-sticky-more{position:absolute;right:0;top:calc(100% + 6px);z-index:30;display:flex;flex-direction:column;gap:4px;min-width:150px;padding:6px;border:1px solid var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-overlay);box-shadow:0 12px 30px rgba(0,0,0,.28)}
.nw-sticky-more .nw-btn{justify-content:flex-start;width:100%}
.nw-sticky-extra{border-top:1px dashed var(--dsw-alias-border-l1);padding-top:8px}
@media (max-width:900px){.nw-sticky-title{max-width:100%}.nw-sticky-head{flex-wrap:wrap}.nw-sticky-nav{margin-left:auto}.nw-sticky-actions .nw-btn{flex:0 0 auto}}
.nw-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}
.nw-cards .nw-card{margin-bottom:0;height:100%}
.nw-msg{font-size:11.5px;line-height:1.7;white-space:pre-wrap;word-break:break-word;padding:9px 11px;border-radius:10px;max-width:100%}
.nw-msg.user{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);align-self:flex-end}
.nw-msg.assistant{background:var(--dsw-alias-bg-layer-1)}
.nw-msg-role{font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin-bottom:3px}
.nw-msg-text{white-space:pre-wrap;word-break:break-word}
.nw-result{margin-top:9px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1)}
.nw-result-conclusion{font-weight:600;font-size:11.5px;line-height:1.55;margin-bottom:6px}
.nw-result-label{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-secondary);margin-top:5px}
.nw-result-item{font-size:11px;line-height:1.55;color:var(--dsw-alias-label-secondary);padding:1px 0}
.nw-result-actions{margin-top:8px;padding:8px;border:1px dashed var(--dsw-alias-brand-primary);border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,transparent)}
.nw-result-actions .nw-btn{margin-top:6px}
.nw-msg-actions{display:flex;gap:5px;flex-wrap:wrap;margin-top:9px}
.nw-msg-actions .nw-btn{height:26px;padding:0 9px;font-size:10.5px}
.nw-picker{max-width:760px;margin:7vh auto 0}
.nw-picker-card{background:var(--dsw-alias-bg-layer-2);border-radius:18px;padding:26px}
.nw-picker-row{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.nw-recent{display:flex;flex-direction:column;gap:4px;margin-top:10px}
.nw-recent button{text-align:left;border:none;background:var(--dsw-alias-bg-layer-1);border-radius:8px;padding:8px 10px;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nw-recent button:hover{color:var(--dsw-alias-label-primary)}
.nw-recent-row{display:flex;align-items:center;gap:6px}
.nw-recent-path{flex:1;min-width:0;text-align:left;border:none;background:var(--dsw-alias-bg-layer-1);border-radius:8px;padding:8px 10px;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nw-recent-path:hover{color:var(--dsw-alias-label-primary)}
.nw-recent-remove{width:26px;height:26px;border:none;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;font:inherit;font-size:13px;line-height:1;flex:0 0 auto}
.nw-recent-remove:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-state-error-primary)}
@media (max-width:1180px){.nw-inspector{display:none}.nw-workbench{grid-template-columns:250px minmax(0,1fr)}}
@media (max-width:860px){.nw-rail{display:none}.nw-stage{padding:18px}.nw-workbench{display:block}.nw-list{display:flex;overflow-x:auto;gap:6px;max-height:none;margin-bottom:12px;padding-bottom:4px;scrollbar-width:thin}.nw-list-item{flex:0 0 auto;min-width:170px}.nw-pane-scroll{max-height:none}}
@media (max-width:700px){.nw-path,.nw-top>.nw-muted{display:none}.nw-top{padding:10px 12px;gap:8px;flex-wrap:wrap}.nw-task-dock{max-height:46vh;overflow:auto}.nw-modal{padding:12px;border-radius:12px}.nw-sel-float{padding:6px 8px}.nw-sel-float .nw-btn{padding:4px 7px;font-size:11px}}

/* polish pass 1: density, hierarchy, responsiveness */
.nw-top{padding:12px 24px;gap:16px;backdrop-filter:blur(10px)}
.nw-title{font-size:20px;letter-spacing:-.01em}
.nw-rail{width:212px;padding:18px 10px}
.nw-rail-step{padding:11px 10px;border-radius:11px}
.nw-rail-label{font-size:12.5px}
.nw-rail-desc{font-size:9.5px;opacity:.82}
.nw-stage{padding:30px 36px 40px}
.nw-inspector{width:336px}
.nw-card{padding:16px 18px;border:1px solid var(--dsw-alias-border-l1);border-radius:16px;background:linear-gradient(180deg,var(--dsw-alias-bg-layer-2),color-mix(in srgb,var(--dsw-alias-bg-layer-2) 88%,var(--dsw-alias-bg-layer-1)));margin-bottom:14px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
.nw-card:hover{border-color:var(--dsw-alias-border-l2)}
.nw-h2{font-size:24px;letter-spacing:-.01em}
.nw-h3{font-size:13px}
.nw-label{font-size:10px}
.nw-field{margin-bottom:11px}
.nw-input,.nw-select,.nw-textarea{font-size:12px;min-height:34px;padding:7px 10px;border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 70%,var(--dsw-alias-bg-layer-1))}
.nw-textarea{min-height:76px;line-height:1.65}
.nw-btn{height:30px;padding:0 12px;font-size:11.5px;border-radius:8px;transition:transform .12s ease,background .12s ease,border-color .12s ease,color .12s ease}
.nw-btn:hover{transform:translateY(-.5px)}
.nw-btn:active{transform:translateY(0)}
.nw-actions{gap:7px;margin-top:10px}
.nw-list-item{padding:9px 10px;border-radius:10px}
.nw-list-title{font-size:12px}
.nw-pane-scroll{max-height:calc(100vh - 270px)}
.nw-manuscript{max-width:760px;font-size:14px;line-height:1.95;color:var(--dsw-alias-label-primary)}
.nw-reading{max-width:none;width:100%;margin:0}
.nw-manuscript p{text-indent:2em;text-align:justify;margin:0 0 .62em}
.nw-manuscript p:last-child{margin-bottom:0}
.nw-reader-tools{display:flex;align-items:center;justify-content:flex-end;gap:6px;margin:2px 0 6px;font-size:11px;flex-wrap:wrap}
.nw-premise-page{max-width:960px;margin:0 auto;width:100%}
.nw-draft-card{padding:18px 20px}
.nw-draft-card .nw-label{font-size:12.5px}
.nw-draft-card .nw-input,.nw-draft-card .nw-textarea{font-size:14px;line-height:1.7}
.nw-draft-card .nw-textarea{min-height:220px}
.nw-draft-input-row{display:flex;gap:8px;align-items:stretch;margin-top:6px}
.nw-draft-input-row .nw-input{flex:1;min-height:40px}
.nw-draft-send{flex:0 0 auto;min-width:104px}
.nw-draft-diff{margin-top:14px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);padding:14px 16px}
.nw-draft-diff-head{display:flex;align-items:baseline;gap:10px;margin-bottom:10px}
.nw-draft-diff-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:900px){.nw-draft-diff-cols{grid-template-columns:1fr}}
.nw-draft-diff-col{min-width:0;display:flex;flex-direction:column;gap:4px}
.nw-draft-diff-col>.nw-label{font-size:11.5px;opacity:.7}
.nw-draft-diff-text{margin:0;padding:12px 14px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);font-size:13.5px;line-height:1.85;max-height:280px;overflow:auto;white-space:pre-wrap;word-break:break-word}
.nw-draft-diff-text.after{border-color:var(--dsw-alias-brand-primary)}
.nw-draft-empty{color:var(--dsw-alias-label-tertiary);font-size:13px}
.nw-draft-versions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:14px}
.nw-draft-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:16px}
.nw-draft-actions .nw-btn.primary{min-width:132px}
.nw-context-row{display:flex;gap:10px;font-size:11.5px;line-height:1.7}
.nw-context-row>span:first-child{flex:0 0 84px;text-align:right;opacity:.6}
.nw-prop-diff{margin-top:8px;max-height:320px;overflow:auto;background:var(--dsw-alias-bg-layer-1);border-radius:9px;padding:8px 10px;font-size:12px;line-height:1.6}
.nw-prop-line{white-space:pre-wrap;word-break:break-word;padding:1px 0}
.nw-prop-line.add{color:var(--dsw-alias-state-success-primary)}
.nw-prop-line.del{color:var(--dsw-alias-state-error-primary);text-decoration:line-through}
.nw-reader-select{width:auto !important;min-width:64px;padding:2px 6px;font-size:11.5px;border-radius:7px}
.nw-reading .nw-manuscript{max-width:none}
.nw-manuscript p{margin:0 0 15px}
.nw-qa-block{padding:12px 14px}
.nw-qa-score{font-size:34px}
.nw-issue{font-size:11px;line-height:1.6}
.nw-cards{grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
.nw-chapter-card{padding:16px}
.nw-nextbar{padding:13px 16px;border-radius:14px;background:linear-gradient(180deg,var(--dsw-alias-bg-layer-2),var(--dsw-alias-bg-layer-1))}
.nw-toast{box-shadow:0 10px 30px rgba(0,0,0,.22);border-radius:12px}
.nw-mobile-steps{display:none;height:30px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:11.5px;padding:0 8px}
@media (max-width:1180px){
  .nw-app:not(.nw-inspector-open) .nw-inspector{display:none}
  .nw-app.nw-inspector-open .nw-inspector{display:flex;position:absolute;right:0;top:0;bottom:0;z-index:40;box-shadow:-18px 0 44px rgba(0,0,0,.28)}
  .nw-workbench{grid-template-columns:250px minmax(0,1fr)}
}
@media (max-width:1000px){.nw-next{display:none}}
@media (max-width:900px){.nw-mobile-steps{display:inline-flex;align-items:center}}

/* theme pass: 层次、氛围与焦点 */
.nw-app{background:
  radial-gradient(1200px 520px at 16% -12%,color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,transparent),transparent 62%),
  radial-gradient(900px 420px at 102% 0%,color-mix(in srgb,var(--dsw-alias-brand-primary) 4%,transparent),transparent 55%),
  var(--dsw-alias-bg-layer-1)}
.nw-top{border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,var(--dsw-alias-border-l1));background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-bg-layer-2) 90%,var(--dsw-alias-brand-primary) 10%),var(--dsw-alias-bg-layer-1) 82%);box-shadow:0 1px 0 rgba(255,255,255,.04),0 10px 28px rgba(0,0,0,.06)}
.nw-top .nw-title{font-size:21px;letter-spacing:-.015em}
.nw-top .nw-mark{background:linear-gradient(145deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent),color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,transparent));box-shadow:0 6px 18px color-mix(in srgb,var(--dsw-alias-brand-primary) 20%,transparent)}
.nw-btn.primary{background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 90%,#fff 10%),var(--dsw-alias-brand-primary));color:#fff;border-color:transparent;box-shadow:0 4px 14px color-mix(in srgb,var(--dsw-alias-brand-primary) 26%,transparent)}
.nw-btn.primary:hover:not(:disabled){filter:brightness(1.07);border-color:transparent;box-shadow:0 7px 20px color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,transparent)}
.nw-btn.primary:active:not(:disabled){filter:brightness(.96)}
.nw-card{transition:border-color .16s,box-shadow .16s,transform .16s}
.nw-card:hover{transform:translateY(-1px);box-shadow:0 10px 26px rgba(0,0,0,.10),inset 0 1px 0 rgba(255,255,255,.03)}
.nw-candidate{box-shadow:inset 3px 0 0 color-mix(in srgb,var(--dsw-alias-brand-primary) 38%,transparent)}
.nw-candidate.selected{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,var(--dsw-alias-bg-layer-2)),var(--dsw-alias-bg-layer-2));box-shadow:inset 3px 0 0 var(--dsw-alias-brand-primary),0 10px 26px rgba(0,0,0,.10)}
.nw-chapter-card{position:relative;overflow:hidden;transition:transform .16s,box-shadow .16s,border-color .16s}
.nw-chapter-card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--dsw-alias-brand-primary),transparent 85%);opacity:.6}
.nw-chapter-card:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,0,0,.12)}
.nw-chapter-num{font-family:"Iowan Old Style","Palatino Linotype",Georgia,serif;font-size:12px;letter-spacing:.06em;color:color-mix(in srgb,var(--dsw-alias-brand-primary) 70%,var(--dsw-alias-label-secondary))}
.nw-rail-step.active{background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1)),var(--dsw-alias-bg-layer-1));box-shadow:inset 3px 0 0 var(--dsw-alias-brand-primary)}
.nw-rail-step.active .nw-rail-num{background:linear-gradient(145deg,var(--dsw-alias-brand-primary),color-mix(in srgb,var(--dsw-alias-brand-primary) 68%,#000));color:#fff;border-color:transparent}
.nw-progress span{height:4px;border-radius:3px;transition:background .2s}
.nw-progress span.ok{box-shadow:0 0 8px color-mix(in srgb,var(--dsw-alias-state-success-primary) 35%,transparent)}
.nw-wordbar{display:flex;flex-direction:column;gap:4px;min-width:138px}
.nw-wordbar-label{display:flex;justify-content:space-between;gap:8px;font-size:10px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums;white-space:nowrap}
.nw-wordbar-track{height:5px;border-radius:3px;background:color-mix(in srgb,var(--dsw-alias-border-l1) 80%,transparent);overflow:hidden}
.nw-wordbar-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,var(--dsw-alias-brand-primary),color-mix(in srgb,var(--dsw-alias-state-success-primary) 78%,var(--dsw-alias-brand-primary)));transition:width .35s}
.nw-empty-icon{box-shadow:0 10px 30px color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent)}
.nw-manuscript{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-bg-layer-2) 82%,var(--dsw-alias-brand-primary) 5%),var(--dsw-alias-bg-layer-1));box-shadow:inset 0 1px 0 rgba(255,255,255,.03),0 1px 3px rgba(0,0,0,.04)}
.nw-main::-webkit-scrollbar,.nw-stage::-webkit-scrollbar,.nw-list::-webkit-scrollbar,.nw-pane-scroll::-webkit-scrollbar{width:8px;height:8px}
.nw-main::-webkit-scrollbar-thumb,.nw-stage::-webkit-scrollbar-thumb,.nw-list::-webkit-scrollbar-thumb,.nw-pane-scroll::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--dsw-alias-border-l2) 70%,transparent);border-radius:4px}
.nw-main::-webkit-scrollbar-thumb:hover,.nw-stage::-webkit-scrollbar-thumb:hover,.nw-list::-webkit-scrollbar-thumb:hover,.nw-pane-scroll::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--dsw-alias-label-secondary) 55%,transparent)}
.nw-main::-webkit-scrollbar-track,.nw-stage::-webkit-scrollbar-track,.nw-list::-webkit-scrollbar-track,.nw-pane-scroll::-webkit-scrollbar-track{background:transparent}
.nw-btn:focus-visible,.nw-step:focus-visible,.nw-rail-step:focus-visible,.nw-list-item:focus-visible,.nw-chapter-card:focus-visible{outline:2px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 60%,transparent);outline-offset:2px}
.nw-task-dock{background:color-mix(in srgb,var(--dsw-alias-bg-overlay) 88%,transparent);box-shadow:0 18px 44px rgba(0,0,0,.34)}
.nw-top-actions .nw-btn{border-radius:9px}
@media (max-width:1000px){.nw-wordbar{display:none}}

/* themes: paper / ink / wood / eink（覆盖 DSH 别名变量，整棵子树跟随） */
[data-theme="paper"]{
  --dsw-alias-bg-layer-1:#f3ead7;--dsw-alias-bg-layer-2:#fffaf0;--dsw-alias-bg-overlay:#fffdf7;
  --dsw-alias-label-primary:#3a2f24;--dsw-alias-label-secondary:#8a7860;
  --dsw-alias-border-l1:#e2d4b9;--dsw-alias-border-l2:#c9b691;
  --dsw-alias-brand-primary:#a0522d;--dsw-alias-state-success-primary:#5f7f52;
  --dsw-alias-state-warn-primary:#b07d2a;--dsw-alias-state-error-primary:#a33a2c;
  --dsw-alias-state-idle-primary:#c9b691;
}
[data-theme="ink"]{
  --dsw-alias-bg-layer-1:#14161c;--dsw-alias-bg-layer-2:#1b1e26;--dsw-alias-bg-overlay:#20242e;
  --dsw-alias-label-primary:#e8e3d8;--dsw-alias-label-secondary:#9a9384;
  --dsw-alias-border-l1:#2a2f3a;--dsw-alias-border-l2:#3a4150;
  --dsw-alias-brand-primary:#c9a15a;--dsw-alias-state-success-primary:#6f9f7a;
  --dsw-alias-state-warn-primary:#d0a04a;--dsw-alias-state-error-primary:#d06a5a;
  --dsw-alias-state-idle-primary:#3a4150;
}
[data-theme="wood"]{
  --dsw-alias-bg-layer-1:#2b1d12;--dsw-alias-bg-layer-2:#3a2718;--dsw-alias-bg-overlay:#43301f;
  --dsw-alias-label-primary:#f0e2c8;--dsw-alias-label-secondary:#b89c74;
  --dsw-alias-border-l1:#4a3320;--dsw-alias-border-l2:#6b4a2a;
  --dsw-alias-brand-primary:#d9a441;--dsw-alias-state-success-primary:#8fae6a;
  --dsw-alias-state-warn-primary:#d9a441;--dsw-alias-state-error-primary:#c96a4a;
  --dsw-alias-state-idle-primary:#5a4028;
}
.nw-app[data-theme="wood"]{
  background:
    radial-gradient(1100px 380px at 50% -8%,rgba(217,164,65,.16),transparent 62%),
    repeating-linear-gradient(91deg,rgba(0,0,0,.12) 0 2px,rgba(255,255,255,.025) 2px 6px),
    repeating-linear-gradient(179deg,rgba(0,0,0,.07) 0 3px,transparent 3px 12px),
    linear-gradient(180deg,#3b2918 0%,#2a1c11 55%,#1d120a 100%);
}
.nw-app[data-theme="wood"] .nw-top{background:linear-gradient(180deg,#4a3320,#2b1d12);border-bottom-color:#6b4a2a}
.nw-app[data-theme="wood"] .nw-rail,.nw-app[data-theme="wood"] .nw-inspector{background:linear-gradient(180deg,#33210f,#24160c)}
.nw-app[data-theme="wood"] .nw-card{background:linear-gradient(180deg,#4b3320,#3a2718);border-color:#6b4a2a;box-shadow:0 2px 0 rgba(0,0,0,.35),inset 0 1px 0 rgba(255,220,160,.08)}
.nw-app[data-theme="wood"] .nw-manuscript,.nw-app[data-theme="wood"] .nw-chapter-card,.nw-app[data-theme="wood"] .nw-stat-tile{background:linear-gradient(180deg,#4b3320,#3a2718);border-color:#6b4a2a}
[data-theme="eink"]{
  --dsw-alias-bg-layer-1:#e9e7e1;--dsw-alias-bg-layer-2:#f5f3ee;--dsw-alias-bg-overlay:#fbfaf7;
  --dsw-alias-label-primary:#2f2f2f;--dsw-alias-label-secondary:#7a776f;
  --dsw-alias-border-l1:#d3d0c8;--dsw-alias-border-l2:#b9b5ab;
  --dsw-alias-brand-primary:#4a5a6a;--dsw-alias-state-success-primary:#5f7f52;
  --dsw-alias-state-warn-primary:#a07a2a;--dsw-alias-state-error-primary:#9a4030;
  --dsw-alias-state-idle-primary:#c3c0b8;
}
.nw-theme{position:relative}
.nw-confirm-modal{width:min(400px,calc(100vw - 40px));max-height:calc(100vh - 60px);overflow:auto;padding:14px 16px 12px;border-radius:14px;display:flex;flex-direction:column;gap:10px}
.nw-confirm-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.nw-confirm-title{font-size:13px;font-weight:650;color:var(--dsw-alias-label-primary);letter-spacing:.01em}
.nw-confirm-close{border:none;background:none;color:var(--dsw-alias-label-secondary);font-size:16px;line-height:1;padding:2px 6px;border-radius:6px;cursor:pointer}
.nw-confirm-close:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.nw-confirm-body{font-size:12px;line-height:1.75;color:var(--dsw-alias-label-secondary);white-space:pre-line}
.nw-confirm-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:2px}
.nw-rel-graph{position:relative;margin-top:8px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.nw-rel-svg{width:100%;height:auto;display:block}
.nw-rel-edge{stroke:var(--dsw-alias-border-l2);stroke-width:1.4}
.nw-rel-edge.rival{stroke:var(--dsw-alias-state-error-primary);stroke-dasharray:4 3}
.nw-rel-edge.love{stroke:#c9748f;stroke-dasharray:2 3}
.nw-rel-edge-label{fill:var(--dsw-alias-label-secondary);font-size:10px;text-anchor:middle}
.nw-rel-node{cursor:pointer}
.nw-rel-node:hover .nw-rel-dot{stroke-width:2.5}
.nw-rel-node.dragging .nw-rel-dot{stroke-width:3;fill-opacity:.85}
.nw-rel-node:active{cursor:grabbing}
.nw-rel-dot{fill:var(--dsw-alias-bg-layer-2);stroke:var(--dsw-alias-border-l2);stroke-width:1.5}
.nw-rel-dot.lead{fill:var(--dsw-alias-brand-primary);stroke:var(--dsw-alias-brand-primary)}
.nw-rel-dot.heroine{fill:#c9748f;stroke:#c9748f}
.nw-rel-dot.rival{fill:var(--dsw-alias-state-error-primary);stroke:var(--dsw-alias-state-error-primary)}
.nw-rel-name{fill:var(--dsw-alias-label-primary);font-size:11px;text-anchor:middle;pointer-events:none}
.nw-graph-wrap{margin-top:8px}
.nw-graph-svg{width:100%;height:auto;display:block}
.nw-graph-link{stroke:var(--dsw-alias-border-l2);stroke-width:1.2}
.nw-graph-foreshadow{fill:none;stroke:var(--dsw-alias-state-warn-primary);stroke-dasharray:4 3;stroke-width:1.2}
.nw-graph-node{cursor:pointer}
.nw-graph-rect{fill:var(--dsw-alias-bg-layer-2);stroke:var(--dsw-alias-border-l2);stroke-width:1.2}
.nw-graph-rect.ok{stroke:var(--dsw-alias-state-success-primary)}
.nw-graph-no{fill:var(--dsw-alias-label-secondary);font-size:9px}
.nw-graph-title{fill:var(--dsw-alias-label-primary);font-size:11px;font-weight:600}
.nw-graph-goal{fill:var(--dsw-alias-label-secondary);font-size:9px}
.nw-theme-menu{min-width:176px}
.nw-theme-menu .nw-btn{justify-content:flex-start;width:100%}

/* 章节封面卡：大号章号 + 字数 + 微型进度 */
.nw-list-item{align-items:flex-start;gap:9px}
.nw-list-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.nw-list-main .nw-list-title{flex:none;display:block}
.nw-list-meta{font-size:9px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}
.nw-list-bar{flex:0 0 46px;height:3px;border-radius:2px;background:color-mix(in srgb,var(--dsw-alias-border-l1) 75%,transparent);overflow:hidden;align-self:center}
.nw-list-bar span{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,var(--dsw-alias-brand-primary),var(--dsw-alias-state-success-primary));transition:width .3s}
.nw-list-num{font-family:"Iowan Old Style","Palatino Linotype",Georgia,serif;font-size:13px;width:26px;text-align:center;letter-spacing:.02em}

/* 写作统计 */
.nw-stat-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:2px 0 14px}
.nw-stat-tile{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:10px 12px}
.nw-stat-value{font-family:"Iowan Old Style","Palatino Linotype",Georgia,serif;font-size:22px;font-weight:600;line-height:1.2;margin-top:2px}
.nw-stat-label{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--dsw-alias-label-secondary)}
.nw-stat-row{display:flex;align-items:flex-end;gap:18px;flex-wrap:wrap}
.nw-chart{flex:1;min-width:220px}
.nw-chart-bars{display:flex;align-items:flex-end;gap:4px;height:92px;padding-top:6px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.nw-chart-col{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px;min-width:0}
.nw-chart-fill{width:100%;max-width:16px;min-height:2px;border-radius:3px 3px 0 0;background:linear-gradient(180deg,var(--dsw-alias-brand-primary),color-mix(in srgb,var(--dsw-alias-brand-primary) 45%,transparent));transition:height .3s}
.nw-chart-label{font-size:8px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.nw-ring{width:76px;height:76px;flex:0 0 auto;color:var(--dsw-alias-brand-primary)}
@media (max-width:640px){.nw-stat-grid{grid-template-columns:1fr 1fr}.nw-chart-bars{height:70px}}
@media (max-width:640px){.nw-graph-wrap,.nw-rel-graph{overflow-x:auto}.nw-graph-svg{min-width:640px}.nw-rel-svg{min-width:560px}}
@media (max-width:640px){.nw-chapter-sticky{overflow-x:visible}.nw-sticky-actions{flex-wrap:wrap}}

/* 专注模式：纸面与翻页 */
.nw-focus .nw-top{background:transparent;border-bottom:none;box-shadow:none}
.nw-focus .nw-manuscript{font-size:15.5px;line-height:2.05;padding:28px 32px;border:1px solid var(--dsw-alias-border-l1);box-shadow:0 18px 50px rgba(0,0,0,.10)}
.nw-focus .nw-manuscript p{margin-bottom:1.05em}
@keyframes nw-page-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.nw-manuscript{animation:nw-page-in .22s ease-out}
`

    async function fetchState(sessionId) {
      const response = await fetch(`/novel-writer/state?sessionId=${encodeURIComponent(sessionId)}`, { cache: 'no-store' })
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '加载写作项目状态失败')
      return payload.data
    }

    async function runAction(sessionId, action, params = {}) {
      const response = await fetch('/novel-writer/action', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId, action, params }),
      })
      const payload = await response.json()
      if (!payload.ok) {
        const error = new Error(payload.error?.message ?? '操作失败')
        error.raw = payload.error?.raw ?? null
        error.code = payload.error?.code ?? null
        throw error
      }
      return payload.data
    }

    async function fetchChapter(sessionId, number) {
      const response = await fetch(
        `/novel-writer/chapter?sessionId=${encodeURIComponent(sessionId)}&number=${encodeURIComponent(number)}`,
        { cache: 'no-store' },
      )
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '读取章节失败')
      return payload.data
    }

    async function cancelRun(sessionId) {
      await fetch('/novel-writer/cancel', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })
    }

    const ROOT_KEY = 'dsh.novelWriter.projectRoot'
    const RECENT_KEY = 'dsh.novelWriter.recentRoots'
    const TAB_KEY = 'dsh.novelWriter.tab'
    
    function readStoredTab() {
      try {
        return localStorage.getItem(TAB_KEY) || null
      } catch {
        return null
      }
    }

    function readStoredRoot() {
      try {
        return localStorage.getItem(ROOT_KEY) || null
      } catch {
        return null
      }
    }

    /*
     * 生成前的「方向 / 额外要求」以前只存在组件 state 里：切 tab 组件卸载就清空，
     * 刷新/重开写作台更是直接丢。这里按项目根持久化，让同一项目下次打开时
     * 仍能看到上次写的要求，避免每次都要重填。
     */
    const INPUTS_KEY = 'dsh.novelWriter.inputs'

    function readStoredInput(root, key, fallback = '') {
      if (!root) return fallback
      try {
        const all = JSON.parse(localStorage.getItem(INPUTS_KEY) || '{}')
        const value = all?.[root]?.[key]
        return typeof value === 'string' ? value : fallback
      } catch {
        return fallback
      }
    }

    function storeInput(root, key, value) {
      if (!root) return
      try {
        const all = JSON.parse(localStorage.getItem(INPUTS_KEY) || '{}')
        const bucket = { ...(all?.[root] ?? {}) }
        if (value) bucket[key] = value
        else delete bucket[key]
        all[root] = bucket
        localStorage.setItem(INPUTS_KEY, JSON.stringify(all))
      } catch {
        // storage unavailable
      }
    }

    function usePersistedInput(root, key, fallback = '') {
      const [value, setValue] = useState(() => readStoredInput(root, key, fallback))
      useEffect(() => {
        setValue(readStoredInput(root, key, fallback))
      }, [root, key])
      const update = (next) => {
        setValue(next)
        storeInput(root, key, next)
      }
      return [value, update]
    }

    /* ------------------------------ 主题 ------------------------------ */

    const THEME_KEY = 'dsh.novelWriter.theme'
    const THEMES = [
      { id: 'default', name: '跟随 DSH' },
      { id: 'paper', name: '纸墨' },
      { id: 'ink', name: '墨夜' },
      { id: 'wood', name: '木纹' },
      { id: 'eink', name: '护眼灰' },
    ]

    function readStoredTheme() {
      try {
        const value = localStorage.getItem(THEME_KEY)
        return THEMES.some((item) => item.id === value) ? value : 'default'
      } catch {
        return 'default'
      }
    }

    function useTheme() {
      const [theme, setTheme] = useState(readStoredTheme)
      const update = (next) => {
        if (!THEMES.some((item) => item.id === next)) return
        setTheme(next)
        try {
          localStorage.setItem(THEME_KEY, next)
        } catch {
          // storage unavailable
        }
      }
      return [theme, update]
    }

    function ThemeMenu({ theme, onTheme }) {
      const current = THEMES.find((item) => item.id === theme) ?? THEMES[0]
      return h('details', { className: 'nw-more nw-theme' },
        h('summary', { className: 'nw-btn ghost', title: '切换写作台主题' },
          `主题 · ${current.name}`,
        ),
        h('div', { className: 'nw-sticky-more nw-theme-menu' },
          THEMES.map((item) =>
            h('button', {
              key: item.id,
              type: 'button',
              className: `nw-btn${item.id === theme ? ' primary' : ''}`,
              onClick: () => onTheme(item.id),
            }, item.name),
          ),
        ),
      )
    }

    function readRecentRoots() {
      try {
        const parsed = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
        return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string').slice(0, 6) : []
      } catch {
        return []
      }
    }

    function storeRecentRoots(roots) {
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(roots.filter(Boolean).slice(0, 6)))
      } catch {
        // storage unavailable
      }
    }

    function storeRoot(root) {
      try {
        localStorage.setItem(ROOT_KEY, root)
        const next = [root, ...readRecentRoots().filter((item) => item !== root)].slice(0, 6)
        storeRecentRoots(next)
      } catch {
        // storage unavailable
      }
    }

    async function fetchProjectState(projectRoot) {
      const response = await fetch(`/novel-writer/project-state?projectRoot=${encodeURIComponent(projectRoot)}`, { cache: 'no-store' })
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '加载写作项目失败')
      return payload.data
    }

    async function runProjectAction(projectRoot, action, params = {}) {
      const response = await fetch('/novel-writer/project-action', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ projectRoot, action, params }),
      })
      const payload = await response.json()
      if (!payload.ok) {
        const error = new Error(payload.error?.message ?? '操作失败')
        error.raw = payload.error?.raw ?? null
        error.code = payload.error?.code ?? null
        throw error
      }
      return payload.data
    }

    async function fetchProjectChapter(projectRoot, number) {
      const response = await fetch(
        `/novel-writer/project-chapter?projectRoot=${encodeURIComponent(projectRoot)}&number=${encodeURIComponent(number)}`,
        { cache: 'no-store' },
      )
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '读取章节失败')
      return payload.data
    }

    async function fetchProjectRevision(projectRoot, number, name) {
      const response = await fetch(
        `/novel-writer/project-revision?projectRoot=${encodeURIComponent(projectRoot)}&number=${encodeURIComponent(number)}&name=${encodeURIComponent(name)}`,
        { cache: 'no-store' },
      )
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '读取修订版本失败')
      return payload.data
    }

    async function fetchModelCatalog() {
      const response = await fetch('/novel-writer/models', { cache: 'no-store' })
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '读取模型列表失败')
      return payload.data
    }

    async function fetchModelInfo(provider, model) {
      const response = await fetch(
        `/novel-writer/model-info?provider=${encodeURIComponent(provider)}&model=${encodeURIComponent(model)}`,
        { cache: 'no-store' },
      )
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '读取模型信息失败')
      return payload.data
    }

    async function fetchWritingContext(projectRoot, number) {
      const response = await fetch(
        `/novel-writer/context?projectRoot=${encodeURIComponent(projectRoot)}&number=${encodeURIComponent(number)}`,
        { cache: 'no-store' },
      )
      const payload = await response.json()
      if (!payload.ok) throw new Error(payload.error?.message ?? '读取上下文失败')
      return payload.data
    }

    function diffLines(left, right) {
      const a = String(left ?? '').split('\n')
      const b = String(right ?? '').split('\n')
      if (a.length * b.length > 400000) {
        return a.map((line) => ({ type: 'del', text: line })).concat(b.map((line) => ({ type: 'add', text: line })))
      }
      const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0))
      for (let i = 1; i <= a.length; i += 1) {
        for (let j = 1; j <= b.length; j += 1) {
          dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
        }
      }
      const ops = []
      let i = a.length
      let j = b.length
      while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
          ops.push({ type: 'same', text: a[i - 1] })
          i -= 1
          j -= 1
        } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
          ops.push({ type: 'add', text: b[j - 1] })
          j -= 1
        } else {
          ops.push({ type: 'del', text: a[i - 1] })
          i -= 1
        }
      }
      return ops.reverse()
    }

    function applyDiffHunks(ops, rejected) {
      const lines = []
      for (const op of ops) {
        if (op.type === 'same') {
          lines.push(op.text)
          continue
        }
        const rejectedHunk = rejected.has(op.hunk)
        if (op.type === 'add' && !rejectedHunk) lines.push(op.text)
        if (op.type === 'del' && rejectedHunk) lines.push(op.text)
      }
      return lines.join('\n')
    }

    function buildDiffHunks(left, right) {
      const ops = diffLines(left, right)
      const hunks = []
      let current = null
      for (const op of ops) {
        op.hunk = null
        if (op.type === 'same') {
          current = null
          continue
        }
        if (!current) {
          current = { id: hunks.length, add: [], del: [] }
          hunks.push(current)
        }
        op.hunk = current.id
        if (op.type === 'add') current.add.push(op.text)
        else current.del.push(op.text)
      }
      return { ops, hunks }
    }

    async function postPremiseStream(projectRoot, payloadInput, onDelta, signal) {
      const response = await fetch('/novel-writer/premise-stream', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'text/event-stream' },
        body: JSON.stringify({ projectRoot, params: payloadInput }),
        signal,
      })
      const type = response.headers.get('content-type') ?? ''
      if (!response.ok || !type.includes('text/event-stream') || !response.body) {
        const payload = await response.json().catch(() => null)
        if (payload?.ok) return payload.data
        if (response.status === 404 || response.status === 405) {
          return runProjectAction(projectRoot, 'premise-candidates', payloadInput)
        }
        throw new Error(payload?.error?.message ?? '生成构思失败')
      }
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let raw = ''
      let result = null
      let streamError = null
      const consume = (block) => {
        let event = 'message'
        const dataLines = []
        for (const line of block.split(/\r?\n/)) {
          if (line.startsWith('event:')) event = line.slice(6).trim()
          else if (line.startsWith('data:')) dataLines.push(line.slice(5).trim())
        }
        if (dataLines.length === 0) return
        let data
        try {
          data = JSON.parse(dataLines.join('\n'))
        } catch {
          return
        }
        if (event === 'delta') {
          raw += String(data.text ?? '')
          onDelta?.(raw)
        } else if (event === 'done') {
          result = data.data ?? data
        } else if (event === 'error') {
          streamError = data.error ?? { message: '构思流中断' }
        }
      }
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        let boundary = buffer.indexOf('\n\n')
        while (boundary >= 0) {
          consume(buffer.slice(0, boundary))
          buffer = buffer.slice(boundary + 2)
          boundary = buffer.indexOf('\n\n')
        }
      }
      if (buffer.trim()) consume(buffer)
      if (streamError) throw new Error(streamError.message ?? '生成构思失败')
      if (!result) throw new Error('构思流意外结束')
      return result
    }

    function logClient(message, detail) {
      try {
        fetch('/novel-writer/client-log', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ message, detail }),
        }).catch(() => {})
      } catch {
        // best-effort
      }
    }

    function isTypingTarget(target) {
      if (!target) return false
      const tag = String(target.tagName ?? '').toLowerCase()
      return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable
    }

    let rightController = null

    /**
     * 前端并发粒度，必须与 index.js 的 runResource 保持一致：
     * 章节按章号、大纲/设定/构思/文风各一把锁；读操作与独立文件写操作不锁。
     */
    function resourceFromRules(action, params = {}, rules = null) {
      if (!rules || typeof action !== 'string') return null
      if (rules.batchActions?.includes(action)) return 'chapter:batch'
      if (rules.projectActions?.includes(action)) return 'project'
      if (rules.projectPrefixes?.some((prefix) => action.startsWith(prefix))) return 'project'
      for (const group of rules.readGroups ?? []) {
        if (!group.actions?.includes(action)) continue
        const number = Number(params?.number ?? params?.fromChapter)
        return Number.isFinite(number) && number > 0 ? `${group.resource}:${number}` : group.resource
      }
      if (rules.exact?.[action]) return rules.exact[action]
      for (const [prefix, resource] of rules.prefixes ?? []) {
        if (!action.startsWith(prefix)) continue
        if (prefix === 'chapter-') {
          const number = Number(params?.number ?? params?.fromChapter)
          return Number.isFinite(number) && number > 0 ? `chapter:${number}` : 'chapter'
        }
        return resource
      }
      return null
    }

    function actionResource(action, params = {}, rules = null) {
      if (typeof action !== 'string') return null
      if (rules) return resourceFromRules(action, params, rules)
      if (action === 'chapter-batch') return 'chapter:batch'
      if (action === 'import-manuscript') return 'chapter:batch'
      if (action === 'chapter-approve-all' || action === 'chapter-approve-volume' || action === 'chapter-approve-stale') return 'chapter:batch'
      if (action === 'clean-orphans' || action === 'chapters-delete-tail') return 'chapter:batch'
      if (action === 'style-samples-save' || action === 'style-import-template') return 'style'
      if (action === 'relations-save') return 'bible'
      if (action === 'character-card-import') return 'bible'
      // 只读检查：与写作并行（不占章节写锁），同类检查之间互斥以防重复触发。
      if (action === 'continuity-check' || action === 'continuity-audit' || action === 'continuity-mark') {
        const number = Number(params?.number)
        return Number.isFinite(number) && number > 0 ? `read:continuity:${number}` : 'read:continuity'
      }
      if (action === 'chapter-audit' || action === 'chapter-review') {
        const number = Number(params?.number)
        return Number.isFinite(number) && number > 0 ? `read:audit:${number}` : 'read:audit'
      }
      if (action === 'outline-audit') return 'read:audit:outline'
      if (action === 'chapter-move') return 'outline'
      if (action.startsWith('snapshot-')) return 'project'
      if (action.startsWith('restore-')) return 'project'
      if (action === 'summarize-missing') return 'summary:batch'
      if (action.startsWith('summarize-')) return 'summary'
      if (action.startsWith('volume-')) return 'outline'
      if (action.startsWith('chapter-')) {
        const number = Number(params?.number ?? params?.fromChapter)
        return Number.isFinite(number) && number > 0 ? `chapter:${number}` : 'chapter'
      }
      if (action.startsWith('outline-')) return 'outline'
      if (action.startsWith('bible-')) return 'bible'
      if (action.startsWith('premise-')) return 'premise'
      if (action.startsWith('style-')) return 'style'
      return null
    }

    // 与 index.js 的 locksConflict 一致：连续写章与任何单章操作互斥。
    function runningConflict(running, resource) {
      if (!resource) return false
      if (running[resource]) return true
      if (resource === 'chapter:batch') {
        return Object.keys(running).some((key) => key.startsWith('chapter:'))
      }
      if (resource.startsWith('chapter:')) return Boolean(running['chapter:batch'])
      return false
    }

    // 锁资源与占用者的可读标签（用于任务托盘与按钮提示）。
    const LOCK_RESOURCE_LABELS = {
      outline: '大纲',
      references: '资料与素材',
      bible: '设定',
      style: '文风',
      premise: '构思',
      project: '项目',
      'project:import': '导入项目',
      'project:export': '导出项目',
    }
    function lockResourceLabel(resource) {
      const value = String(resource ?? '')
      if (value.startsWith('chapter:')) {
        const id = value.slice('chapter:'.length)
        return id === 'batch' ? '批量章节' : `第 ${Number(id) || id} 章`
      }
      if (value === 'chapter') return '章节'
      if (LOCK_RESOURCE_LABELS[value]) return LOCK_RESOURCE_LABELS[value]
      if (value.startsWith('read:')) return '只读检查'
      if (value.startsWith('summary')) return '摘要'
      return value || '任务'
    }
    function lockOwnerLabel(owner) {
      const value = String(owner ?? '')
      if (value.startsWith('agent:')) return '写作助手'
      if (value.startsWith('ui:')) return '写作窗口'
      return value || '未知来源'
    }
    // 与 Host 一致：project/import/export 与任何资源互斥；chapter:batch 与 chapter:* 互斥。
    function locksConflictWith(resource, locks) {
      if (!resource || !Array.isArray(locks) || locks.length === 0) return false
      const projectLike = (value) => value === 'project' || value.startsWith('project:')
      for (const lock of locks) {
        const held = String(lock?.resource ?? '')
        if (!held) continue
        if (projectLike(resource) || projectLike(held)) return true
        if (resource === held) return true
        if (resource === 'chapter:batch' && held.startsWith('chapter:')) return true
        if (held === 'chapter:batch' && resource.startsWith('chapter:')) return true
      }
      return false
    }
    // 操作是否被 activeLocks（助手/其它窗口）占用；返回冲突资源或 null。
    function lockBlocking(action, params, state) {
      if (!state) return null
      const resource = actionResource(action, params, state.lockRules)
      if (!resource) return null
      const locks = Array.isArray(state.activeLocks) ? state.activeLocks : []
      return locksConflictWith(resource, locks) ? { resource, label: lockResourceLabel(resource) } : null
    }
    function lockBlockedMessage(action, params, state) {
      return lockBlocking(action, params, state) ? '写作助手正在处理该资源' : null
    }
    // 托盘可见的「其它来源」锁：过滤本窗口（ui:<root>），按 owner+resource 去重。
    function visibleLocks(stateLocks, liveLocks, root) {
      const seen = new Set()
      const list = []
      const merged = [...(Array.isArray(stateLocks) ? stateLocks : []), ...(Array.isArray(liveLocks) ? liveLocks : [])]
      for (const lock of merged) {
        if (!lock || !lock.resource) continue
        if (root && lock.owner === `ui:${root}`) continue
        const key = `${lock.owner ?? ''}|${lock.resource}`
        if (seen.has(key)) continue
        seen.add(key)
        list.push(lock)
      }
      return list
    }
    // /project-runs 返回兼容：旧数组 或 { runs, locks }。
    function parseRunsPayload(data) {
      const runs = Array.isArray(data) ? data : Array.isArray(data?.runs) ? data.runs : []
      const locks = Array.isArray(data?.locks) ? data.locks.filter((lock) => lock && lock.resource) : []
      return { runs, locks }
    }

    function continuityIssueKey(issue) {
      return `${issue?.code ?? ''}|${issue?.message ?? ''}|${issue?.chapter ?? ''}`
    }

    function isContinuityApplied(record, issue) {
      return Boolean(record?.applied?.[continuityIssueKey(issue)])
    }

    // 主题化确认弹窗，替代 window.confirm（后者会弹系统原生框，和面板主题不一致）。
    const confirmListeners = new Set()
    let confirmRequest = null
    function requestConfirm(options) {
      const opts = typeof options === 'string' ? { message: options } : (options ?? {})
      if (typeof document === 'undefined') return Promise.resolve(false)
      return new Promise((resolve) => {
        const {
          title = '确认',
          message = '',
          danger = false,
          confirmLabel = '确定',
          cancelLabel = '取消',
        } = opts
        const host = document.createElement('div')
        host.className = 'nw-confirm-host'
        // 弹窗挂在 body 上，不在 .nw-app 子树里：手动带上主题属性让变量生效。
        try {
          const theme = localStorage.getItem('dsh.novelWriter.theme') || ''
          if (theme && theme !== 'default') host.setAttribute('data-theme', theme)
        } catch {
          // localStorage unavailable
        }
        const backdrop = document.createElement('div')
        backdrop.className = 'nw-modal-backdrop'
        const modal = document.createElement('div')
        modal.className = 'nw-modal nw-confirm-modal'
        modal.setAttribute('role', 'dialog')
        modal.setAttribute('aria-modal', 'true')
        const head = document.createElement('div')
        head.className = 'nw-confirm-head'
        const titleNode = document.createElement('span')
        titleNode.className = 'nw-confirm-title'
        titleNode.textContent = title
        const close = document.createElement('button')
        close.type = 'button'
        close.className = 'nw-confirm-close'
        close.setAttribute('aria-label', '关闭')
        close.textContent = '×'
        head.append(titleNode, close)
        const body = document.createElement('div')
        body.className = 'nw-confirm-body'
        body.textContent = message
        const actions = document.createElement('div')
        actions.className = 'nw-confirm-actions'
        const cancel = document.createElement('button')
        cancel.type = 'button'
        cancel.className = 'nw-btn'
        cancel.textContent = cancelLabel
        const ok = document.createElement('button')
        ok.type = 'button'
        ok.className = `nw-btn ${danger ? 'danger' : 'primary'}`
        ok.textContent = confirmLabel
        actions.append(cancel, ok)
        modal.append(head, body, actions)
        backdrop.append(modal)
        host.append(backdrop)
        document.body.append(host)
        const onKey = (event) => {
          if (event.key === 'Escape') settle(false)
        }
        const cleanup = () => document.removeEventListener('keydown', onKey)
        const settle = (value) => {
          cleanup()
          host.remove()
          resolve(value)
        }
        document.addEventListener('keydown', onKey)
        backdrop.addEventListener('click', (event) => {
          if (event.target === backdrop) settle(false)
        })
        modal.addEventListener('click', (event) => event.stopPropagation())
        close.addEventListener('click', () => settle(false))
        cancel.addEventListener('click', () => settle(false))
        ok.addEventListener('click', () => settle(true))
      })
    }
    function settleConfirm(value) {
      if (!confirmRequest) return
      const { resolve } = confirmRequest
      confirmRequest = null
      for (const listener of confirmListeners) listener(null)
      resolve(value)
    }
    function ConfirmHost() {
      const [request, setRequest] = useState(null)
      useEffect(() => {
        const listener = (next) => setRequest(next)
        confirmListeners.add(listener)
        logClient('confirm-host-mounted', { listeners: confirmListeners.size })
        if (confirmRequest) setRequest(confirmRequest)
        return () => {
          confirmListeners.delete(listener)
          logClient('confirm-host-unmounted', { listeners: confirmListeners.size })
        }
      }, [])
      if (!request) return null
      const {
        title = '确认',
        message = '',
        danger = false,
        confirmLabel = '确定',
        cancelLabel = '取消',
      } = request.options
      return h('div', { className: 'nw-modal-backdrop', onClick: () => settleConfirm(false) },
        h('div', {
          className: 'nw-modal',
          role: 'dialog',
          'aria-modal': 'true',
          onClick: (event) => event.stopPropagation(),
        },
          h('div', { className: 'nw-eyebrow' }, title),
          h('p', { className: 'nw-muted', style: { margin: '6px 0 14px', whiteSpace: 'pre-line' } }, message),
          h('div', { className: 'nw-row', style: { justifyContent: 'flex-end' } },
            h('button', { type: 'button', className: 'nw-btn', onClick: () => settleConfirm(false) }, cancelLabel),
            h('button', { type: 'button', className: `nw-btn ${danger ? 'danger' : 'primary'}`, onClick: () => settleConfirm(true) }, confirmLabel),
          ),
        ),
      )
    }

    function BookIcon() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', 'aria-hidden': true, style: { display: 'block' } },
        h('path', { fill: 'currentColor', d: 'M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22V4.5Zm2.5-.5a.5.5 0 0 0-.5.5V19a4.5 4.5 0 0 1 1-.11h11V4H6.5Z' }))
    }

    function QuillIcon() {
      return h('svg', { width: 17, height: 17, viewBox: '0 0 24 24', 'aria-hidden': true, style: { display: 'block' } },
        h('path', { fill: 'currentColor', d: 'M20.5 3.5c-3.2.4-6.1 1.7-8.4 3.9-2.1 2-3.5 4.6-4.1 7.4l-1.9.6.9 1.9-2.6 2.6 1.4 1.4 2.6-2.6 1.9.9.6-1.9c2.8-.6 5.4-2 7.4-4.1 2.2-2.3 3.5-5.2 3.9-8.4l.2-1.9-1.9.2ZM8.9 14.1c.6-2.2 1.8-4.2 3.4-5.8 1.8-1.8 4.1-2.9 6.6-3.3-.4 2.5-1.5 4.8-3.3 6.6-1.6 1.6-3.6 2.8-5.8 3.4l-1-1Z' }))
    }

    function StepIntro({ eyebrow, title, desc, status, hints }) {
      return h('div', { className: 'nw-intro' },
        h('div', { className: 'nw-eyebrow' }, eyebrow),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
          h('h1', { className: 'nw-display' }, title),
          status ? h('span', { className: `nw-badge ${statusClass(status)}` }, displayStatus(status)) : null,
        ),
        desc ? h('p', { className: 'nw-desc' }, desc) : null,
        hints?.length
          ? h('ol', { className: 'nw-hints' }, hints.map((hint, index) => h('li', { key: index }, hint)))
          : null,
      )
    }

    function EmptyState({ title, desc, action }) {
      return h('div', { className: 'nw-empty' },
        h('div', { className: 'nw-empty-icon' }, h(BookIcon)),
        h('div', { className: 'nw-empty-title' }, title),
        h('div', { className: 'nw-muted' }, desc),
        action ? h('div', { className: 'nw-actions', style: { justifyContent: 'center' } }, action) : null,
      )
    }

    let layoutService = null
    let uiWorkspaceService = null
    let clientScope = null

    function resolveUiWorkspace() {
      if (!uiWorkspaceService && clientScope?.get) {
        try {
          uiWorkspaceService = clientScope.get('uiWorkspace') ?? null
        } catch {
          // service may not be mounted yet
        }
      }
      return uiWorkspaceService
    }

    /**
     * 从写作台打开一个绑定到项目目录的 DSH 会话，并发送讨论上下文。
     * 优先 sessions.create({cwd})，保证会话工作目录就是项目根目录（novel_* 工具才能读写正确项目）；
     * 客户端不支持时退回“打开空白会话 + 预填草稿”。
     */
    async function openWritingConversation({ prompt, projectRoot, send = true }) {
      const uiWorkspace = resolveUiWorkspace()
      let sessions = null
      let workspaces = null
      try {
        sessions = clientScope?.get?.('sessions') ?? null
        workspaces = clientScope?.get?.('workspaces') ?? null
      } catch {
        sessions = null
        workspaces = null
      }
      // 优先把会话归入“本书目录”对应的工作区，并在输入框预填讨论上下文（不自动发送）
      const normalizePath = (value) => String(value ?? '').replace(/[\\/]+$/, '').toLowerCase()
      const findWorkspaceId = async () => {
        let createError = null
        // 1) create 可能对已存在目录幂等返回；先试一次
        try {
          const view = await workspaces.create({ path: projectRoot })
          if (view?.id) return view.id
        } catch (error) {
          createError = error
        }
        // 2) 从已有会话反查同一目录的 workspaceId（DSH 没有按路径查工作区的 API）
        let scanned = 0
        try {
          const snapshot = sessions?.list?.getSnapshot?.()
          const byId = snapshot?.byId && typeof snapshot.byId === 'object' ? snapshot.byId : {}
          for (const summary of Object.values(byId)) {
            if (!summary || typeof summary !== 'object') continue
            scanned += 1
            const rawWorkspace = summary.workspace
            const workspaceId = summary.workspaceId ?? summary.workspaceID ?? summary.workspaceIdString ??
              (typeof rawWorkspace === 'string' ? rawWorkspace : rawWorkspace?.workspaceId ?? rawWorkspace?.id) ?? null
            if (!workspaceId) continue
            const roots = [
              summary.cwd,
              summary.root,
              summary.path,
              summary.worktreePath,
              summary.workspacePath,
              (typeof rawWorkspace === 'object' ? rawWorkspace?.path : null),
            ]
              .filter((value) => typeof value === 'string' && value)
              .map(normalizePath)
            if (roots.includes(normalizePath(projectRoot))) return workspaceId
          }
        } catch {
          // 反查失败继续
        }
        // 3) 从创建错误里提取可能的 workspace id（错误可能带 details）
        try {
          const text = `${String(createError?.message ?? '')} ${JSON.stringify(createError?.details ?? createError?.raw ?? '')}`
          const uuid = text.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i)
          if (uuid) return uuid[0]
        } catch {
          // ignore
        }
        logClient('openWritingConversation.workspace-lookup-failed', {
          projectRoot,
          createError: String(createError?.message ?? createError ?? ''),
          scanned,
        })
        return null
      }
      if (projectRoot && uiWorkspace?.startSession) {
        const workspaceId = await findWorkspaceId()
        if (workspaceId) {
          uiWorkspace.startSession(workspaceId, {
            prompt,
            agentPreset: 'novel-writer',
            whenDraftExists: 'replace',
          })
          return { copied: false, workspaceId }
        }
      }
      if (projectRoot && sessions?.create && uiWorkspace?.openSession) {
        const sessionId = await sessions.create({ cwd: projectRoot, agentPreset: 'novel-writer' })
        uiWorkspace.openSession(sessionId)
        if (send) {
          try {
            await sessions.using(sessionId, { source: 'controllerOperation' }, async (reference) => {
              await reference.binding.session.prompt([{ type: 'text', text: prompt }], 'queue')
            })
          } catch {
            // 会话已打开；即使首条消息发送失败，用户也能手动粘贴
          }
          return { copied: false }
        }
        // 不自动发送：把上下文放进剪贴板，由用户粘贴并确认发送
        try {
          await navigator.clipboard.writeText(prompt)
        } catch {
          // 剪贴板不可用时，用户可从对话里自行输入
        }
        return { copied: true }
      }
      if (!uiWorkspace?.startSession) throw new Error('当前 DSH 版本不支持打开会话')
      uiWorkspace.startSession(undefined, {
        prompt,
        agentPreset: 'novel-writer',
        whenDraftExists: 'append',
      })
      return { copied: false }
    }

    function RunDetailModal({ detail, onClose, setToast }) {
      if (!detail) return null
      return h('div', { className: 'nw-modal-backdrop', onClick: onClose },
        h('div', { className: 'nw-modal', onClick: (event) => event.stopPropagation() },
          h('div', { className: 'nw-row' },
            h('div', null,
              h('div', { className: 'nw-eyebrow' }, detail.kind ? kindLabel(detail.kind) : '运行记录'),
              h('div', { className: 'nw-muted' }, `${detail.runId} · ${detail.createdAt ?? ''}`),
            ),
            h('button', { type: 'button', className: 'nw-btn', onClick: onClose }, '关闭'),
          ),
          h('div', { className: 'nw-muted', style: { marginTop: '6px' } },
            `model=${detail.model?.model ?? '—'} · tokens=${detail.usage?.totalTokens ?? 0} · ${detail.durationMs ?? 0}ms${detail.finish?.kind ? ` · finish=${detail.finish.kind}` : ''}`),
          detail.fallback
            ? h('div', { className: 'nw-banner warn', style: { marginTop: '6px' } },
                `模型降级：${detail.fallback.from} → ${detail.fallback.to}；原因：${detail.fallback.reason ?? '—'}`)
            : null,
          detail.error
            ? h('div', { className: 'nw-banner warn', style: { marginTop: '6px' } },
                `调用失败：${detail.error}${detail.code ? `（${detail.code}）` : ''}`)
            : null,
          detail.parseError
            ? h('div', { className: 'nw-banner warn', style: { marginTop: '6px' } }, `JSON 解析失败：${detail.parseError}`)
            : null,
          detail.system
            ? h('div', null,
                h('div', { className: 'nw-result-label', style: { marginTop: '8px' } }, 'system'),
                h('pre', { className: 'nw-pre', style: { maxHeight: '180px' } }, detail.system),
                h('div', { className: 'nw-actions' },
                  h('button', {
                    type: 'button',
                    className: 'nw-btn ghost',
                    onClick: async () => {
                      try {
                        await navigator.clipboard.writeText(detail.system)
                        setToast('system 已复制')
                      } catch {
                        setToast('复制失败')
                      }
                    },
                  }, '复制 system'),
                ),
              )
            : null,
          (detail.messages ?? []).length
            ? h('div', null,
                h('div', { className: 'nw-result-label', style: { marginTop: '8px' } }, '输入'),
                detail.messages.map((message, index) => {
                  const text = (message.content ?? []).map((part) => part?.text ?? '').join('\n')
                  return h('pre', { key: index, className: 'nw-pre', style: { maxHeight: '160px' } }, `${message.role}:\n${text}`)
                }),
              )
            : null,
          detail.output
            ? h('div', null,
                h('div', { className: 'nw-result-label', style: { marginTop: '8px' } }, '输出'),
                h('pre', { className: 'nw-pre', style: { maxHeight: '240px' } }, detail.output),
              )
            : null,
          h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
            detail.output
              ? h('button', {
                  type: 'button',
                  className: 'nw-btn',
                  onClick: async () => {
                    try {
                      await navigator.clipboard.writeText(detail.output)
                      setToast('已复制输出')
                    } catch {
                      setToast('复制失败')
                    }
                  },
                }, '复制输出')
              : null,
          ),
        ),
      )
    }

    /*
     * 写作台 AI 页：内嵌官方 conversation.content（embedded）。
     * host /novel-writer/conversation 确保项目父会话在线，并返回 continuable 子代理地址；
     * 官方 composer 的发送/停止走 subagents.prompt / interruptByParent。
     */
    const CONVERSATION_CSS = `
      [data-deepnovel-ai] {
        height: 100%; min-height: 0; display: flex; flex-direction: column; --dsh-chat-content-width: 100%;
      }
      /* 权限下拉：子代理权限由父会话/预设决定，无需用户改。 */
      [data-deepnovel-ai] [data-slot="conversation.input.permission"] { display: none !important; }
      /* 附件“+”按钮：子代理不支持上传，官方 input 本身 disabled；整颗按钮隐藏。 */
      [data-deepnovel-ai] [data-slot="conversation.composer.bar"] button[aria-haspopup="listbox"] { display: none !important; }
      /* 输入框 placeholder：去掉 @ / 命令提示，换成写作助手文案。 */
      [data-deepnovel-ai] [data-composer-placeholder] { display: none !important; }
      [data-deepnovel-ai] [data-composer-input]:empty::before {
        content: '给写作助手发消息';
        color: var(--dsw-alias-label-tertiary, #8a8a8a);
        pointer-events: none;
      }
      /* 只屏蔽“在新对话中分支”：它会创建普通会话，破坏写作台的隐藏父/子结构。 */
      [data-deepnovel-ai] button[aria-label="在新对话中分支"],
      [data-deepnovel-ai] button[aria-label="Branch in new chat"] { display: none !important; }
      /* 输入框卡片贴合写作台主题层级色（跟随深浅主题；深色下比页面背景更亮一档）。 */
      [data-deepnovel-ai] [data-composer-card="true"] {
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 68%, var(--dsw-alias-bg-overlay) 32%);
        border: 1px solid var(--dsw-alias-border-l2);
      }
      /* 输入框下方统计带（轮次/缓存命中等）跟随主题，避免白色条带。 */
      [data-deepnovel-ai] [data-conversation-region="composer"],
      [data-deepnovel-ai] [data-composer-seat],
      [data-deepnovel-ai] [data-slot="conversation.composer.bar"],
      [data-deepnovel-ai] [data-slot="conversation.composer.dock"] {
        background: transparent !important;
      }
      .nw-conv-shell { display: flex; flex-direction: column; height: 100%; min-height: 0; }
      .nw-conv-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; border-bottom: 1px solid var(--dsw-alias-border-l1); flex: none; }
      .nw-conv-toolbar-left { display: flex; align-items: center; gap: 8px; min-width: 0; }
      .nw-conv-title { font-size: 12px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
      .nw-conv-model { font-size: 11px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .nw-conv-toolbar .nw-btn { height: 26px; padding: 0 10px; font-size: 12px; }
      .nw-conv-dialog { width: min(520px, calc(100vw - 40px)); }
      .nw-conv-hint { font-size: 12px; line-height: 1.65; color: var(--dsw-alias-label-secondary); margin-top: 6px; }
      .nw-conv-summary { width: 100%; min-height: 150px; margin-top: 8px; }
      .nw-conv-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
      .nw-conv-viewtabs { display: flex; gap: 4px; padding: 6px 10px 0; flex: none; }
      .nw-conv-viewtab { min-height: 24px; padding: 2px 10px; font-size: 11.5px; border: 1px solid transparent; border-radius: 8px 8px 0 0; background: none; color: var(--dsw-alias-label-secondary); cursor: pointer; }
      .nw-conv-viewtab:hover { color: var(--dsw-alias-label-primary); }
      .nw-conv-viewtab.active { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-border-l1); border-bottom-color: transparent; background: var(--dsw-alias-bg-layer-1); font-weight: 600; }
    `

    /*
     * 内嵌会话的视图切换：embedded 形态不渲染官方 Header（View 标签栏），
     * 点工具卡片的「查看」会切进轨迹视图后回不来。这里自己提供「对话/轨迹」
     * 两个 tab，把选中的 view 作为 owner props 传给官方会话体。
     */
    function DeskConversationViews(props) {
      const { renderSlot } = props ?? {}
      const [view, setView] = useState('chat')
      const tabs = [
        { id: 'chat', label: '对话' },
        { id: 'trajectory', label: '轨迹' },
      ]
      return h('div', { style: { display: 'flex', flexDirection: 'column' } },
        h('div', { className: 'nw-conv-viewtabs' },
          tabs.map((item) => h('button', {
            key: item.id,
            type: 'button',
            className: 'nw-conv-viewtab' + (view === item.id ? ' active' : ''),
            onClick: () => setView(item.id),
          }, item.label)),
        ),
        renderSlot('conversation.session', { view }),
      )
    }

    function DeskConversation(props) {
      const { SessionProvider, renderFactorySlot, projectRoot, run, setToast } = props ?? {}
      const [reference, setReference] = useState(null)
      const [error, setError] = useState('')
      const [preparing, setPreparing] = useState(false)
      const [modelInfo, setModelInfo] = useState(null)
      const [reloadKey, setReloadKey] = useState(0)
      const [dialog, setDialog] = useState(null)
      const [summary, setSummary] = useState('')
      const [summaryLoading, setSummaryLoading] = useState(false)
      const [actionBusy, setActionBusy] = useState(false)
      const [compactBusy, setCompactBusy] = useState(false)
      const [dialogError, setDialogError] = useState('')
      useEffect(() => {
        if (!projectRoot) {
          setReference(null)
          setError('')
          setPreparing(false)
          return undefined
        }
        let alive = true
        const controller = new AbortController()
        let ref = null
        setPreparing(true)
        setError('')
        setReference(null)
        ;(async () => {
          try {
            const response = await fetch('/novel-writer/conversation', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ projectRoot }),
              signal: controller.signal,
            })
            const payload = await response.json().catch(() => null)
            if (!response.ok || !payload?.ok) {
              throw new Error(payload?.error?.message ?? `HTTP ${response.status}`)
            }
            const { parentId, childId, mode } = payload.data
            setModelInfo(payload.data?.model ?? null)
            const sessions = clientScope?.get?.('sessions')
            if (!sessions) throw new Error('sessions service unavailable')
            ref = sessions.retain(
              { parentSessionId: parentId, childSessionId: childId, mode: mode ?? 'continuable' },
              { source: 'deepnovelDesk', signal: controller.signal },
            )
            if (!alive) {
              try { ref.release?.() } catch { /* ignore */ }
              return
            }
            setReference(ref)
            setPreparing(false)
            Promise.resolve(ref?.ready).catch((failure) => {
              if (alive) setError(String(failure?.message ?? failure))
            })
          } catch (failure) {
            if (!alive) return
            setPreparing(false)
            setError(String(failure?.message ?? failure))
          }
        })()
        return () => {
          alive = false
          controller.abort()
          try { ref?.release?.() } catch { /* ignore */ }
        }
      }, [projectRoot, reloadKey])
      const openNewDialog = () => {
        setDialogError('')
        setSummary('')
        setDialog('menu')
      }
      const closeDialog = () => {
        if (actionBusy || compactBusy) return
        setDialog(null)
        setDialogError('')
        setSummary('')
      }
      const openCompactDialog = () => {
        setDialogError('')
        setCompactBusy(false)
        setDialog('compact')
      }
      const requestCompact = async () => {
        if (!projectRoot || compactBusy) return
        setCompactBusy(true)
        setDialogError('')
        try {
          let payload = null
          if (run) {
            payload = await run('conversation-compact', {}, { silent: true, throwOnError: true })
          } else {
            const response = await fetch('/novel-writer/project-action', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ projectRoot, action: 'conversation-compact', params: {} }),
            })
            const data = await response.json().catch(() => null)
            if (!response.ok || !data?.ok) throw new Error(data?.error?.message ?? `HTTP ${response.status}`)
            payload = data.data
          }
          setDialog(null)
          setToast?.(typeof payload?.message === 'string' && payload.message ? payload.message : '已压缩上下文')
          setReloadKey((value) => value + 1)
        } catch (failure) {
          setDialogError(String(failure?.message ?? failure))
        } finally {
          setCompactBusy(false)
        }
      }
      const requestReset = async (carryover) => {
        if (!projectRoot) return
        setActionBusy(true)
        setDialogError('')
        try {
          const response = await fetch('/novel-writer/conversation/reset', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ projectRoot, carryover }),
          })
          const payload = await response.json().catch(() => null)
          if (!response.ok || !payload?.ok) {
            throw new Error(payload?.error?.message ?? `HTTP ${response.status}`)
          }
          setDialog(null)
          setSummary('')
          setReloadKey((value) => value + 1)
        } catch (failure) {
          setDialogError(String(failure?.message ?? failure))
        } finally {
          setActionBusy(false)
        }
      }
      const prepareSummary = async () => {
        if (!projectRoot) return
        setSummaryLoading(true)
        setDialogError('')
        try {
          const response = await fetch('/novel-writer/conversation/summary', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ projectRoot }),
          })
          const payload = await response.json().catch(() => null)
          if (!response.ok || !payload?.ok) {
            throw new Error(payload?.error?.message ?? `HTTP ${response.status}`)
          }
          setSummary(String(payload.data?.summary ?? ''))
          setDialog('summary')
        } catch (failure) {
          setDialogError(String(failure?.message ?? failure))
        } finally {
          setSummaryLoading(false)
        }
      }
      const toolbar = h('div', { className: 'nw-conv-toolbar' },
        h('div', { className: 'nw-conv-toolbar-left' },
          h('span', { className: 'nw-conv-title' }, '写作助手'),
          modelInfo
            ? h('span', { className: 'nw-conv-model' }, `${modelInfo.model}${modelInfo.reasoningEffort ? ' · ' + modelInfo.reasoningEffort : ''}`)
            : null,
        ),
        h('button', { type: 'button', className: 'nw-btn ghost', disabled: preparing || actionBusy, onClick: openCompactDialog }, '压缩上下文'),
        h('button', { type: 'button', className: 'nw-btn ghost', disabled: preparing || actionBusy, onClick: openNewDialog }, '新对话'),
      )
      const dialogView = dialog
        ? h('div', { className: 'nw-modal-backdrop', onClick: closeDialog },
            h('div', { className: 'nw-modal nw-conv-dialog', onClick: (event) => event.stopPropagation() },
              h('div', { className: 'nw-eyebrow' }, dialog === 'compact' ? '压缩上下文' : '开始新对话'),
              h('div', { className: 'nw-conv-hint' }, dialog === 'compact'
                ? '把较早的对话历史摘要成一段，保留最近原文；不会影响项目数据。会话正在生成时无法压缩。'
                : '重建会按当前默认模型创建新的对话子代理；旧对话历史不会带进新对话（旧记录仍保留在本地）。'),
              dialog === 'summary'
                ? h('textarea', {
                    className: 'nw-textarea nw-conv-summary',
                    value: summary,
                    onChange: (event) => setSummary(event.target.value),
                    placeholder: '这段摘要会作为新对话的延续上下文',
                  })
                : null,
              dialogError ? h('div', { className: 'nw-error' }, dialogError) : null,
              h('div', { className: 'nw-conv-actions' },
                h('button', { type: 'button', className: 'nw-btn ghost', disabled: actionBusy || compactBusy, onClick: closeDialog }, '取消'),
                dialog === 'compact'
                  ? h('button', { type: 'button', className: 'nw-btn primary', disabled: compactBusy, onClick: requestCompact }, compactBusy ? '压缩中…' : '开始压缩')
                  : dialog === 'menu'
                    ? [
                        h('button', { key: 'summary', type: 'button', className: 'nw-btn', disabled: actionBusy || summaryLoading, onClick: prepareSummary }, summaryLoading ? '生成摘要…' : '带上摘要…'),
                        h('button', { key: 'fresh', type: 'button', className: 'nw-btn primary', disabled: actionBusy, onClick: () => requestReset('') }, '从零开始'),
                      ]
                    : h('button', { type: 'button', className: 'nw-btn primary', disabled: actionBusy || !summary.trim(), onClick: () => requestReset(summary) }, '使用摘要并开始'),
              ),
            ),
          )
        : null
      if (!projectRoot) return h('div', { className: 'nw-empty' }, '先在项目页选择一个项目。')
      if (error) return h('div', { className: 'nw-empty' }, `写作助手不可用：${error}`)
      if (!SessionProvider || !renderFactorySlot) return h('div', { className: 'nw-empty' }, '写作助手组件不可用。')
      return h('div', { className: 'nw-conv-shell' },
        toolbar,
        dialogView,
        preparing && !reference
          ? h('div', { className: 'nw-empty' }, '正在准备写作助手…')
          : reference
            ? h(SessionProvider, { session: reference },
                h('div', { 'data-deepnovel-ai': '1', style: { flex: 1, minHeight: '420px', display: 'flex', flexDirection: 'column' } },
                  renderFactorySlot(
                    'conversation.content',
                    { variant: 'embedded', phase: 'active', hero: false },
                    { slots: { views: DeskConversationViews } },
                  ),
                ),
              )
            : h('div', { className: 'nw-empty' }, '正在加载对话…'),
      )
    }

    function DeskApp(props) {
      const [root, setRoot] = useState(readStoredRoot)
      const [state, setState] = useState(null)
      const [loading, setLoading] = useState(false)
      const [theme, setTheme] = useTheme()
      const [running, setRunning] = useState(() => readGlobalRunning())
      const runningRef = useRef(readGlobalRunning())
      useEffect(() => {
        const listener = (next) => setRunning(next)
        runningListeners.add(listener)
        setRunning(readGlobalRunning())
        return () => {
          runningListeners.delete(listener)
        }
      }, [])
      const [elapsed, setElapsed] = useState(0)
      const [clock, setClock] = useState(Date.now())
      const [taskOpen, setTaskOpen] = useState(false)
      const [runStages, setRunStages] = useState({})
      const [liveLocks, setLiveLocks] = useState([])
      const [recentTasks, setRecentTasks] = useState([])
      const [queued, setQueued] = useState([])
      const queuedRef = useRef([])
      const [error, setError] = useState(null)
      const [toast, setToast] = useState(null)
      // 手动/自动同步共用的按钮状态：idle | busy | done
      const [syncState, setSyncState] = useState('idle')
      const syncBusyRef = useRef(false)
      const lastAutoSyncToastRef = useRef(0)
      // 防止迟到的 project-state 响应覆盖更新的状态（保存后旧响应晚到会显示回旧值）。
      const loadSeqRef = useRef(0)
      const [runDetail, setRunDetail] = useState(null)
      const [runFilter, setRunFilter] = useState('all')
      const [tab, setTabState] = useState(() => readStoredTab() ?? 'project')
      const [focusChapter, setFocusChapter] = useState(null)
      const setTab = (id) => {
        setTabState(id)
        try {
          localStorage.setItem(TAB_KEY, id)
        } catch {
          // storage unavailable
        }
      }
      // 只锁当前页：切到大纲页时，章节页正在生成的草稿不会挡住大纲按钮。
      const busy = Object.keys(running).some((key) => running[key]?.tab === tab)
      const anyBusy = Object.keys(running).length > 0
      const [lastAction, setLastAction] = useState(null)
      const [focus, setFocus] = useState(false)
      const [inspWidth, setInspWidth] = useState(() => {
        try {
          const stored = Number(localStorage.getItem('dsh.novelWriter.inspWidth'))
          return Number.isFinite(stored) && stored >= 260 && stored <= 720 ? stored : 340
        } catch {
          return 340
        }
      })
      const inspWidthRef = useRef(inspWidth)
      useEffect(() => {
        inspWidthRef.current = inspWidth
      }, [inspWidth])
      const startInspResize = (event) => {
        event.preventDefault()
        const startX = event.clientX
        const startWidth = inspWidthRef.current
        const onMove = (moveEvent) => {
          const next = Math.min(720, Math.max(260, startWidth - (moveEvent.clientX - startX)))
          setInspWidth(next)
        }
        const onUp = () => {
          window.removeEventListener('mousemove', onMove)
          window.removeEventListener('mouseup', onUp)
          try {
            localStorage.setItem('dsh.novelWriter.inspWidth', String(inspWidthRef.current))
          } catch {
            // storage unavailable
          }
        }
        window.addEventListener('mousemove', onMove)
        window.addEventListener('mouseup', onUp)
      }
      const [inspectorOpen, setInspectorOpen] = useState(() =>
        typeof window === 'undefined' ? true : window.innerWidth > 1180,
      )
      const [catalog, setCatalog] = useState(null)
      const stageRef = useRef(null)

      useEffect(() => {
        stageRef.current?.scrollTo?.({ top: 0, behavior: 'smooth' })
      }, [tab])

      useEffect(() => {
        let alive = true
        fetchModelCatalog()
          .then((data) => { if (alive) setCatalog(data) })
          .catch(() => {})
        return () => { alive = false }
      }, [])

      useEffect(() => {
        if (!focus) return undefined
        const onKey = (event) => {
          if (event.key === 'Escape') setFocus(false)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [focus])

      const load = async (target = root) => {
        if (!target) return null
        const seq = ++loadSeqRef.current
        const data = await fetchProjectState(target)
        // 只接受最后一次发起的请求结果，避免旧快照覆盖新数据。
        if (seq !== loadSeqRef.current) return data
        setState(data)
        return data
      }

      /*
       * 手动刷新与自动刷新共用同一个入口：重新拉项目状态，并在顶部按钮上给出反馈。
       * 自动刷新只提示「同步了改动」且限频；手动刷新失败会明确报错。
       */
      const syncNow = async ({ manual = false } = {}) => {
        if (!root || syncBusyRef.current) return
        syncBusyRef.current = true
        setSyncState('busy')
        try {
          await load(root)
          setSyncState('done')
          if (manual) {
            setToast('已同步最新数据')
          } else if (Date.now() - lastAutoSyncToastRef.current > 12000) {
            lastAutoSyncToastRef.current = Date.now()
            setToast('已同步写作助手的改动')
          }
        } catch (failure) {
          setSyncState('idle')
          if (manual) setToast(`同步失败：${String(failure?.message ?? failure)}`)
        } finally {
          syncBusyRef.current = false
        }
      }

      useEffect(() => {
        if (syncState !== 'done') return undefined
        const timer = setTimeout(() => setSyncState('idle'), 1600)
        return () => clearTimeout(timer)
      }, [syncState])

      useEffect(() => {
        if (!root) {
          setState(null)
          return undefined
        }
        let alive = true
        setLoading(true)
        setError(null)
        fetchProjectState(root)
          .then((data) => {
            if (!alive) return
            setState(data)
            const stored = readStoredTab()
            setTab(
              stored && ['project', 'premise', 'style', 'bible', 'outline', 'chapters'].includes(stored)
                ? stored
                : defaultTab(data),
            )
          })
          .catch((err) => {
            if (alive) setError({ message: String(err?.message ?? err), raw: null })
          })
          .finally(() => {
            if (alive) setLoading(false)
          })
        return () => {
          alive = false
        }
      }, [root])

      useEffect(() => {
        if (!busy) {
          setElapsed(0)
          return undefined
        }
        const started = Date.now()
        const timer = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 1000)
        return () => clearInterval(timer)
      }, [busy])

      useEffect(() => {
        if (!anyBusy && liveLocks.length === 0) return undefined
        const timer = setInterval(() => setClock(Date.now()), 1000)
        return () => clearInterval(timer)
      }, [anyBusy, liveLocks.length])

      useEffect(() => {
        if (!root) {
          setRunStages({})
          setLiveLocks([])
          return undefined
        }
        let alive = true
        let inflight = false
        const poll = async () => {
          if (!alive || inflight) return
          if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
          inflight = true
          try {
            const response = await fetch(
              `/novel-writer/project-runs?projectRoot=${encodeURIComponent(root)}`,
              { cache: 'no-store' },
            )
            const payload = await response.json()
            if (!alive || !payload?.ok) return
            const { runs, locks } = parseRunsPayload(payload.data)
            const next = {}
            for (const item of runs) {
              if (item?.resource) next[item.resource] = item
            }
            setRunStages((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
            setLiveLocks((prev) => (JSON.stringify(prev) === JSON.stringify(locks) ? prev : locks))
            setState((prev) => {
              if (!prev) return prev
              const known = Array.isArray(prev.activeLocks) ? prev.activeLocks : []
              if (JSON.stringify(known) === JSON.stringify(locks)) return prev
              return { ...prev, activeLocks: locks }
            })
          } catch {
            // progress is best-effort
          } finally {
            inflight = false
          }
        }
        poll()
        const timer = setInterval(poll, 2000)
        return () => {
          alive = false
          clearInterval(timer)
        }
      }, [root])

      /*
       * 写作助手在对话里直接改文件，Host 不会给页面推送事件，所以轮询一个轻量指纹：
       * 发现大纲/卷/章节被改动就重载页面数据，省得用户切走再切回来。
       */
      useEffect(() => {
        if (!root) return undefined
        let alive = true
        let known = null
        let inflight = false
        const poll = async () => {
          if (!alive || inflight) return
          inflight = true
          try {
            const response = await fetch(
              `/novel-writer/project-signature?projectRoot=${encodeURIComponent(root)}`,
              { cache: 'no-store' },
            )
            const payload = await response.json().catch(() => null)
            const signature = payload?.ok ? payload.data?.signature ?? null : null
            if (!alive || !signature) return
            if (known === null) {
              known = signature
              return
            }
            if (known === signature) return
            known = signature
            await syncNow({ manual: false })
          } catch {
            // 轮询失败不影响写作台正常使用
          } finally {
            inflight = false
          }
        }
        // 后台标签页会被浏览器降频，切回前台时立刻补一次
        const onVisible = () => {
          if (document.visibilityState === 'visible') poll()
        }
        document.addEventListener('visibilitychange', onVisible)
        poll()
        const timer = setInterval(poll, 2500)
        return () => {
          alive = false
          clearInterval(timer)
          document.removeEventListener('visibilitychange', onVisible)
        }
      }, [root])

      useEffect(() => {
        if (!toast) return undefined
        const timer = setTimeout(() => setToast(null), 3200)
        return () => clearTimeout(timer)
      }, [toast])

      const enqueueTask = (action, params, options, resource) => {
        const exists = queuedRef.current.some(
          (item) => item.action === action && item.resource === resource && JSON.stringify(item.params) === JSON.stringify(params),
        )
        if (exists) {
          setToast('该动作已在排队')
          return
        }
        const entry = {
          id: `queue-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          action,
          params,
          options,
          resource,
          at: Date.now(),
        }
        queuedRef.current = [...queuedRef.current, entry]
        setQueued(queuedRef.current)
        setToast('已加入队列，当前任务完成后执行')
      }

      const cancelQueued = (id) => {
        queuedRef.current = queuedRef.current.filter((item) => item.id !== id)
        setQueued(queuedRef.current)
      }

      const drainQueue = () => {
        const index = queuedRef.current.findIndex((item) => !runningConflict(runningRef.current, item.resource))
        if (index < 0) return
        const [next] = queuedRef.current.splice(index, 1)
        queuedRef.current = [...queuedRef.current]
        setQueued(queuedRef.current)
        setTimeout(() => {
          run(next.action, next.params, next.options)
        }, 80)
      }

      const run = async (action, params = {}, options = {}) => {
        if (!root) return
        const resource = actionResource(action, params, state?.lockRules)
        if (resource && runningConflict(runningRef.current, resource)) {
          enqueueTask(action, params, options, resource)
          return
        }
        // 助手/其它窗口已占用的资源：不发请求，直接提示（按钮侧也会 disabled）。
        if (resource && locksConflictWith(resource, state?.activeLocks)) {
          setToast('写作助手正在处理该资源，请稍候再试')
          return
        }
        if (resource) {
          runningRef.current = {
            ...runningRef.current,
            [resource]: { action, tab: options.background ? 'background' : tab, startedAt: Date.now(), resource, params },
          }
          writeGlobalRunning(runningRef.current)
        }
        setError(null)
        setLastAction({ action, params, options })
        try {
          const result = await runProjectAction(root, action, params)
          setRecentTasks((prev) => [{ key: `${Date.now()}-${action}`, action, params, ok: true, at: Date.now() }, ...prev].slice(0, 6))
          await load()
          if (result?.paused) setToast('批量任务已暂停（当前章已完成）')
          if (options.next) setTab(options.next)
          if (options.toast) setToast(options.toast)
          if (!options.silent && !options.toast && result?.runId) setToast(`完成 · ${result.runId}`)
          return result
        } catch (err) {
          setRecentTasks((prev) => [{ key: `${Date.now()}-${action}`, action, params, ok: false, at: Date.now() }, ...prev].slice(0, 6))
          setError({ message: String(err?.message ?? err), raw: err?.raw ?? null, code: err?.code ?? null })
          try {
            await load()
          } catch {
            // keep original error
          }
          if (options.throwOnError) throw err
        } finally {
          if (resource) {
            const next = { ...runningRef.current }
            delete next[resource]
            runningRef.current = next
            writeGlobalRunning(next)
            setTimeout(drainQueue, 60)
          }
        }
      }

      const cancel = async () => {
        if (!root) return
        await fetch('/novel-writer/project-cancel', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ projectRoot: root }),
        }).catch(() => {})
        runningRef.current = {}
        writeGlobalRunning({})
        queuedRef.current = []
        setQueued([])
        setToast('已请求取消')
        setTimeout(() => load().catch(() => {}), 400)
      }

      const runIssueAction = (issueAction) => {
        const action = String(issueAction?.id ?? '')
        const params = issueAction?.params ?? {}
        if (action === 'repair') return run('outline-repair', {}, { toast: '已修复大纲问题' })
        if (action === 'audit') return run('outline-audit', {}, { toast: '已重新审核' })
        if (action === 'replan') return run('outline-generate', { ...params, regenerate: true }, { toast: '已按范围重生成章纲' }).then((result) => {
          const gaps = Array.isArray(result?.requirementGaps) ? result.requirementGaps.length : 0
          if (gaps > 0) setToast?.(`已重生成章纲；写作要求自检发现 ${gaps} 条未落实（见大纲审查）`)
          return result
        })
        if (action === 'expand') return run('chapter-draft', { number: params.number }, { toast: `已重新生成第 ${params.number} 章` })
        if (action === 'update-state') return run('chapter-state-update', { number: params.number }, { toast: `已更新第 ${params.number} 章人物状态` })
        if (action === 'dismiss') return run('outline-dismiss', { ...params }, { toast: '已忽略这些问题，重审不会再出现' })
        return null
      }

      const showIssuesModal = () => {
        const items = Array.isArray(state?.issues?.items) ? state.issues.items : []
        const host = document.createElement('div')
        const backdrop = document.createElement('div')
        backdrop.className = 'nw-modal-backdrop'
        const modal = document.createElement('div')
        modal.className = 'nw-modal'
        modal.setAttribute('role', 'dialog')
        modal.setAttribute('aria-modal', 'true')
        const head = document.createElement('div')
        head.className = 'nw-row'
        head.style.justifyContent = 'space-between'
        const title = document.createElement('div')
        title.className = 'nw-eyebrow'
        title.style.margin = '0'
        title.textContent = `待处理（${state?.issues?.count ?? items.length}）`
        const close = document.createElement('button')
        close.type = 'button'
        close.className = 'nw-btn ghost'
        close.textContent = '关闭'
        head.append(title, close)
        const list = document.createElement('div')
        list.style.display = 'grid'
        list.style.gap = '6px'
        for (const issue of items) {
          const row = document.createElement('div')
          row.className = 'nw-row'
          row.style.gap = '8px'
          row.style.alignItems = 'center'
          const text = document.createElement('span')
          text.className = 'nw-muted'
          text.style.flex = '1'
          text.style.minWidth = '0'
          text.textContent = `${issue.chapter ? `第${issue.chapter}章 · ` : ''}${issue.type}${issue.message ? `：${issue.message}` : ''}`
          row.append(text)
          const action = issue.actions?.[0]
          if (action) {
            const button = document.createElement('button')
            button.type = 'button'
            button.className = 'nw-btn'
            button.textContent = action.label
            button.addEventListener('click', () => {
              host.remove()
              runIssueAction(action)
            })
            row.append(button)
          }
          const dismissAction = issue.actions?.find((item) => item.id === 'dismiss')
          if (dismissAction) {
            const skip = document.createElement('button')
            skip.type = 'button'
            skip.className = 'nw-btn ghost'
            skip.textContent = '忽略'
            skip.addEventListener('click', () => {
              host.remove()
              runIssueAction(dismissAction)
            })
            row.append(skip)
          }
          list.append(row)
        }
        const cleanup = () => host.remove()
        close.addEventListener('click', cleanup)
        backdrop.addEventListener('click', (event) => {
          if (event.target === backdrop) cleanup()
        })
        modal.append(head, list)
        backdrop.append(modal)
        host.append(backdrop)
        document.body.append(host)
      }

      const cancelTask = async (resource) => {
        if (!root || !resource) return false
        try {
          const response = await fetch('/novel-writer/project-cancel', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ projectRoot: root, resource }),
          })
          const payload = await response.json()
          if (!payload.ok) throw new Error(payload.error?.message ?? '取消任务失败')
          const next = { ...runningRef.current }
          delete next[resource]
          runningRef.current = next
          writeGlobalRunning(next)
          setToast('已取消该任务')
          return true
        } catch (error) {
          setToast(String(error?.message ?? error))
          return false
        }
      }

      const retryTask = async (task) => {
        if (!task?.resource) return
        const ok = await cancelTask(task.resource)
        if (!ok) return
        setTimeout(() => {
          run(task.action, task.params, { toast: '已重新开始任务' })
        }, 700)
      }

      const pauseTask = async (resource) => {
        if (!root || !resource) return
        try {
          const response = await fetch('/novel-writer/project-pause', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ projectRoot: root, resource }),
          })
          const payload = await response.json()
          if (!payload.ok) throw new Error(payload.error?.message ?? '暂停失败')
          setToast('已请求暂停：当前章写完后停止')
        } catch (error) {
          setToast(String(error?.message ?? error))
        }
      }

      const pickProject = async () => {
        const service = resolveUiWorkspace()
        const fallback = () => {
          const manual = typeof window.prompt === 'function'
            ? window.prompt('目录选择器不可用，请输入项目绝对路径：', '')
            : null
          if (manual && manual.trim()) {
            storeRoot(manual.trim())
            setRoot(manual.trim())
            return true
          }
          return false
        }
        if (!service?.pickDirectory) {
          if (!fallback()) setToast('目录选择器不可用；可以手输路径，或刷新页面后重试')
          return
        }
        try {
          const picked = await service.pickDirectory()
          if (picked) {
            storeRoot(picked)
            setRoot(picked)
          }
        } catch (error) {
          if (!fallback()) setToast(`打开目录选择器失败：${String(error?.message ?? error)}`)
        }
      }

      if (!root) {
        return h(ProjectPicker, { onPick: pickProject, onManual: (path) => { storeRoot(path); setRoot(path) } })
      }

      const workflow = state?.workflow ?? { next: 'init', blockers: [] }
      const chapterRows = state?.chapters ?? []
      const allChaptersWritten = chapterRows.length > 0 && chapterRows.every((item) => item.hasDraft)
      const nextLabel = allChaptersWritten && workflow.next === 'draft'
        ? '全部章节已写完，继续修订或导出'
        : (NEXT_LABELS[workflow.next] ?? workflow.next)
      const stepStatusValue = (id) => stepStatus(state, id)
      const steps = [
        ['project', '项目', '项目与流程'],
        ['premise', '构思', '定故事核心'],
        ['style', '文风', '定文字质感'],
        ['bible', '设定', '角色与世界规则'],
        ['references', '资料与素材', '原作/前作/研究/灵感 + 素材库'],
        ['chapters', '章节', '章纲与正文'],
      ]

      const top = h('div', { className: 'nw-top' },
        h('div', { className: 'nw-mark' }, h(QuillIcon)),
        h('div', { style: { minWidth: 0, flex: 1 } },
          h('div', { className: 'nw-eyebrow' }, 'DeepNovel'),
          h('div', { className: 'nw-title' }, state?.project?.title ?? '写作台'),
          h('div', { className: 'nw-path' }, root),
        ),
        h('div', { className: 'nw-next', style: { margin: 0 } },
          h('span', null, '下一步：'),
          h('b', null, nextLabel),
        ),
        h('select', {
          className: 'nw-mobile-steps',
          value: tab === 'outline' ? 'chapters' : tab,
          onChange: (event) => setTab(event.target.value),
          'aria-label': '切换步骤',
        },
          steps.map(([id, label]) => h('option', { key: id, value: id }, label)),
        ),
        state?.stats
          ? (() => {
              const words = Number(state.stats.words) || 0
              const target = Number(state.stats.target) || 0
              const pct = target > 0 ? Math.min(100, Math.round((words / target) * 100)) : 0
              return h('div', { className: 'nw-wordbar', title: target > 0 ? `全书进度 ${pct}%` : '全书字数' },
                h('div', { className: 'nw-wordbar-label' },
                  h('span', null, `${words} 字`),
                  target > 0
                    ? h('span', null, `${pct}%`)
                    : h('span', null, `定稿 ${state.stats.approved ?? 0} 章`),
                ),
                h('div', { className: 'nw-wordbar-track' },
                  h('div', { className: 'nw-wordbar-fill', style: { width: target > 0 ? `${pct}%` : '0%' } }),
                ),
              )
            })()
          : null,
        h('div', { className: 'nw-top-actions' },
          h('button', {
            type: 'button',
            className: 'nw-btn ghost',
            disabled: !root,
            title: '打开绑定当前项目的对话，并把讨论上下文放进输入框（不自动发送）',
            onClick: async () => {
              const parts = [
                `讨论项目${state?.project?.title ? `《${state.project.title}》` : ''}`,
                `项目根目录：${root}`,
              ]
              if (focusChapter) parts.push(`当前章节：第 ${focusChapter} 章`)
              parts.push('请先调用 novel_state 读取项目现状再回答；要改正文或章卡请用提案，等我确认后再落盘。')
              try {
                const result = await openWritingConversation({ prompt: parts.join('\n'), projectRoot: root, send: false })
                setToast?.(result?.copied ? '已打开对话，讨论上下文已复制，粘贴到输入框后发送' : '已打开本书目录的对话，上下文已预填，确认后发送')
              } catch (error) {
                setToast?.(`打开对话失败：${String(error?.message ?? error)}`)
              }
            },
          }, '在对话中讨论'),
          h(ThemeMenu, { theme, onTheme: setTheme }),
          h('button', { type: 'button', className: 'nw-btn ghost', title: '显示/隐藏右侧面板', onClick: () => setInspectorOpen((value) => !value) }, inspectorOpen ? '收起面板' : '面板'),
          h('button', { type: 'button', className: 'nw-btn ghost', title: '专注模式（Esc 退出）', onClick: () => setFocus((value) => !value) }, focus ? '退出专注' : '专注'),
          busy
            ? h('button', { type: 'button', className: 'nw-btn danger', onClick: cancel }, h('span', { className: 'nw-spinner' }), `${elapsed}s`)
            : h('button', {
                type: 'button',
                className: 'nw-btn ghost icon',
                title: syncState === 'busy' ? '正在同步…' : '刷新项目数据（写作助手的改动会自动同步）',
                disabled: syncState === 'busy',
                onClick: () => syncNow({ manual: true }),
              }, syncState === 'busy' ? '…' : syncState === 'done' ? '✓' : '↻'),
          anyBusy || queued.length
            ? h('button', { type: 'button', className: 'nw-btn ghost', title: '查看并行任务', onClick: () => setTaskOpen((value) => !value) }, `任务 ${Object.keys(running).length + queued.length}`)
            : null,
          h('button', { type: 'button', className: 'nw-btn', onClick: () => setRoot(null) }, '切换项目'),
        ),
      )

      const rail = h('div', { className: 'nw-rail' },
        h('div', { className: 'nw-rail-title' }, '创作流程'),
        steps.map(([id, label, desc], index) => {
          const status = stepStatusValue(id)
          const active = id === 'chapters' ? (tab === 'chapters' || tab === 'outline') : tab === id
          return h('button', {
            key: id,
            type: 'button',
            className: `nw-rail-step${active ? ' active' : ''}${status === 'confirmed' ? ' ok' : ''}`,
            onClick: () => setTab(id),
          },
            h('span', { className: 'nw-rail-num' }, status === 'confirmed' ? '✓' : String(index + 1).padStart(2, '0')),
            h('span', { style: { minWidth: 0 } },
              h('div', { className: 'nw-rail-label' }, label),
              h('div', { className: 'nw-rail-desc' }, desc),
            ),
          )
        }),
        h('div', { className: 'nw-rail-foot' },
          h('div', { className: 'nw-muted', style: { wordBreak: 'break-all', marginBottom: '8px' } }, root),
          h('button', { type: 'button', className: 'nw-btn', style: { width: '100%' }, onClick: () => setRoot(null) }, '切换项目'),
        ),
      )

      const content = loading
        ? h('div', { className: 'nw-empty' }, '加载中…')
        : !state
          ? h('div', { className: 'nw-empty' }, '暂无状态')
          : !state.initialized
            ? h(InitView, { state, run, busy })
            : tab === 'project'
              ? h(ProjectView, { state, run, busy, catalog, goTo: setTab, setToast, setFocusChapter })
              : tab === 'premise'
                ? h(PremiseView, { state, run, busy, goTo: setTab, setToast })
                : tab === 'style'
                  ? h(StyleView, { state, run, busy, setToast })
                  : tab === 'bible'
                    ? h(BibleView, {
                        state, run, busy, setToast,
                        onOpenOutline: (number) => { setFocusChapter(number); setTab('chapters') },
                      })
                    : tab === 'references'
                      ? h(ReferencesView, { root, setToast, state, run, busy })
                    : tab === 'outline' || tab === 'chapters'
                      ? h(ChapterWorkspace, {
                          state, root, run, busy, running, setToast,
                          focusChapter,
                          mode: 'chapters',
                          setTab,
                          runIssueAction,
                          showIssuesModal,
                          openChapter: (number) => { setFocusChapter(number); setTab('chapters') },
                          openOutline: (number) => { setFocusChapter(number); setTab('chapters') },
                          onSelectChapter: setFocusChapter,
                        })
                      : null

      const nextTab =
        workflow.next === 'draft' || workflow.next === 'outline'
          ? 'chapters'
          : workflow.next === 'init'
            ? 'project'
            : workflow.next
      const nextBar = state?.initialized
        ? h('div', { className: 'nw-nextbar' },
            h('div', { style: { minWidth: 0 } },
              h('div', { className: 'nw-eyebrow' }, '下一步'),
              h('div', { className: 'nw-next-title' }, nextLabel),
              (workflow.blockers ?? []).length
                ? h('div', { className: 'nw-muted' }, workflow.blockers.join(' · '))
                : null,
            ),
            h('button', {
              type: 'button',
              className: 'nw-btn primary',
              disabled: tab === nextTab,
              onClick: () => setTab(nextTab),
            }, tab === nextTab ? '已在本步' : `前往「${STEP_LABELS[nextTab] ?? nextTab}」`),
          )
        : null

      const flowInspector = h('div', null,
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '下一步'),
          h('div', { className: 'nw-p', style: { fontWeight: 600 } }, nextLabel),
          (workflow.blockers ?? []).length
            ? h('div', { className: 'nw-muted', style: { marginTop: '4px', color: 'var(--dsw-alias-state-warn-primary)' } }, workflow.blockers.join(' · '))
            : h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, '流程已就绪。'),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '阶段'),
          steps.slice(1).map(([id, label]) =>
            h('div', { key: id, className: 'nw-row', style: { padding: '4px 0' } },
              h('span', { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
                h('span', { className: `nw-dot ${statusClass(stepStatusValue(id))}` }),
                h('span', { className: 'nw-muted' }, label),
              ),
              h('span', { className: 'nw-muted' }, displayStatus(stepStatusValue(id)) || '—'),
            ),
          ),
        ),
        error
          ? h('div', { className: 'nw-card' },
              h('div', { className: 'nw-row' },
                h('h3', { className: 'nw-h3', style: { color: 'var(--dsw-alias-state-error-primary)' } }, '操作失败'),
                lastAction ? h('button', { type: 'button', className: 'nw-btn', onClick: () => run(lastAction.action, lastAction.params, lastAction.options) }, '重试') : null,
              ),
              h('div', { className: 'nw-muted' }, error.message),
              error.code ? h('div', { className: 'nw-muted' }, `code: ${error.code}`) : null,
              error.raw ? h('details', null,
                h('summary', { className: 'nw-muted', style: { cursor: 'pointer', marginTop: '4px' } }, '查看原始输出'),
                h('pre', { className: 'nw-pre' }, error.raw),
              ) : null,
            )
          : null,
        recentTasks.length
          ? h('div', { className: 'nw-card' },
              h('div', { className: 'nw-row' }, h('h3', { className: 'nw-h3' }, '最近任务')),
              recentTasks.map((task) =>
                h('div', { key: task.key, className: 'nw-row', style: { padding: '4px 0', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
                  h('div', { style: { minWidth: 0 } },
                    h('div', { style: { fontSize: '11px' } }, taskLabel(task.action, task.params)),
                    h('div', { className: 'nw-muted' }, `${new Date(task.at).toLocaleTimeString()} · ${task.ok ? '完成' : '失败'}`),
                  ),
                  h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => run(task.action, task.params, { toast: '已重试' }) }, '重试'),
                ),
              ),
            )
          : null,
        h('div', { className: 'nw-card' },
          h('details', null,
            h('summary', { className: 'nw-muted', style: { cursor: 'pointer' } }, `最近运行（${state?.recentRuns?.length ?? 0}）`),
            (() => {
              const runs = (state?.recentRuns ?? []).filter(
                (item) => runFilter === 'all' || String(item.kind ?? '').includes(runFilter),
              )
              return h('div', null,
                h('div', { className: 'nw-actions', style: { marginTop: '6px' } },
                  h('select', {
                    className: 'nw-select',
                    value: runFilter,
                    onChange: (event) => setRunFilter(event.target.value),
                  }, [
                    ['all', '全部'],
                    ['outline', '大纲'],
                    ['chapter', '章节'],
                    ['style', '文风'],
                    ['bible', '设定'],
                    ['premise', '构思'],
                    ['deconstruct', '拆书'],
                  ].map(([id, label]) => h('option', { key: id, value: id }, label))),
                  h('span', { className: 'nw-muted', style: { alignSelf: 'center' } }, `${runs.length} 条`),
                  h('button', {
                    type: 'button',
                    className: 'nw-btn ghost',
                    disabled: busy,
                    onClick: async () => {
                      const preview = await run('runs-clear', { keep: 20, dryRun: true }, { silent: true })
                      if (!preview) return
                      if (!preview.remove) {
                        setToast('没有需要清理的记录')
                        return
                      }
                      if (!(await requestConfirm({
                        title: '清理运行记录',
                        message: `将删除 ${preview.remove} 条旧记录（共 ${preview.total} 条，保留最近 20 条），删除后无法恢复。`,
                        danger: true,
                      }))) return
                      run('runs-clear', { keep: 20 }, { toast: '运行记录已清理' })
                    },
                  }, '清理旧记录'),
                ),
                runs.length === 0
                  ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '没有匹配的记录。')
                  : runs.map((item) =>
                      h('div', { key: item.runId, style: { padding: '4px 0', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
                        h('div', { className: 'nw-row' },
                          h('div', { style: { fontSize: '11px', flex: 1 }, title: item.kind ?? '' }, `${item.kind ? kindLabel(item.kind) : item.runId}${item.number ? ` · 第 ${item.number} 章` : ''}`),
                          h('button', {
                            type: 'button',
                            className: 'nw-btn ghost',
                            onClick: async () => {
                              const detail = await run('run-detail', { runId: item.runId }, { silent: true })
                              if (detail) setRunDetail(detail)
                            },
                          }, '查看'),
                        ),
                        h('div', { className: 'nw-muted' }, `${item.usage?.totalTokens ?? 0} tokens${item.parseError ? ' · JSON 修复失败' : ''}${item.createdAt ? ` · ${String(item.createdAt).slice(5, 16).replace('T', ' ')}` : ''}`),
                      ),
                    ),
              )
            })(),
          ),
        ),
        runDetail ? h(RunDetailModal, { detail: runDetail, onClose: () => setRunDetail(null), setToast }) : null,
      )

      const inspector = h('div', { className: 'nw-inspector', style: { width: `${inspWidth}px` } },
        h('div', { className: 'nw-insp-resizer', onMouseDown: startInspResize, title: '拖动调整面板宽度' }),
        h('div', { className: 'nw-insp-body' },
          (tab === 'outline' || tab === 'chapters')
            ? h('div', { className: 'nw-insp-section' },
                h(ChapterInspector, { state, focusChapter, embedded: true, run, root, setToast }),
                h('div', { className: 'nw-insp-divider' }),
              )
            : null,
          flowInspector,
        ),
      )

      const taskEntries = Object.entries(running)
      const queuedEntries = queued
      const otherLocks = visibleLocks(state?.activeLocks, liveLocks, root)
      const taskDock = taskEntries.length || queuedEntries.length || otherLocks.length
        ? h('div', { className: `nw-task-dock${taskOpen ? ' open' : ' collapsed'}` },
            h('div', { className: 'nw-task-head' },
              h('div', { className: 'nw-task-title' }, `运行中 ${taskEntries.length}${otherLocks.length ? ` · 助手 ${otherLocks.length}` : ''}${queuedEntries.length ? ` · 排队 ${queuedEntries.length}` : ''}`),
              h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => setTaskOpen((value) => !value) }, taskOpen ? '收起' : '展开'),
              taskEntries.length || queuedEntries.length || otherLocks.length
                ? h('button', { type: 'button', className: 'nw-btn danger', onClick: cancel }, '全部取消')
                : null,
            ),
            taskOpen
              ? h('div', { className: 'nw-task-list' },
                  taskEntries.map(([resource, task]) =>
                    h('div', { key: resource, className: 'nw-task-row' },
                      h('span', { className: 'nw-spinner' }),
                      h('div', { className: 'nw-task-main' },
                        h('div', { className: 'nw-task-label' }, taskLabel(task.action, task.params)),
                        h('div', { className: 'nw-muted' }, `${task.tab === 'background' ? '后台 · ' : ''}${STAGE_LABELS[runStages[resource]?.stage] ?? runStages[resource]?.stage ?? STEP_LABELS[task.tab] ?? '处理中'} · ${Math.max(0, Math.floor((clock - (task.startedAt ?? clock)) / 1000))}s`),
                        h('div', { className: 'nw-task-bar' }, h('span')),
                      ),
                      h('div', { className: 'nw-task-actions' },
                        resource === 'chapter:batch' ? h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => pauseTask(resource) }, '暂停') : null,
                        h('button', { type: 'button', className: 'nw-btn ghost', disabled: !task.action, onClick: () => retryTask(task) }, '重试'),
                        h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => cancelTask(resource) }, '取消'),
                      ),
                    ),
                  ),
                  queuedEntries.map((task) =>
                    h('div', { key: task.id, className: 'nw-task-row' },
                      h('span', { className: 'nw-badge cur' }, '排队'),
                      h('div', { className: 'nw-task-main' },
                        h('div', { className: 'nw-task-label' }, taskLabel(task.action, task.params)),
                        h('div', { className: 'nw-muted' }, '等待当前同资源任务完成'),
                      ),
                      h('div', { className: 'nw-task-actions' },
                        h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => cancelQueued(task.id) }, '移除'),
                      ),
                    ),
                  ),
                  otherLocks.map((lock) => {
                    const parsedStart = Number.isFinite(Number(lock.startedAt))
                      ? Number(lock.startedAt)
                      : (Date.parse(String(lock.startedAt ?? '')) || clock)
                    return h('div', { key: `lock-${lock.owner ?? ''}-${lock.resource}`, className: 'nw-task-row', title: '由写作助手发起' },
                      h('span', { className: 'nw-spinner' }),
                      h('div', { className: 'nw-task-main' },
                        h('div', { className: 'nw-task-label' }, `${lockOwnerLabel(lock.owner)} · ${lockResourceLabel(lock.resource)}`),
                        h('div', { className: 'nw-muted' }, `占用中 · ${Math.max(0, Math.floor((clock - parsedStart) / 1000))}s · 助手任务`),
                      ),
                      h('div', { className: 'nw-task-actions' },
                        h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => cancelTask(lock.resource) }, '取消'),
                      ),
                    )
                  }),
                  h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, '同资源任务自动排队；不同章节/阶段可并行。'),
                )
              : null,
          )
        : null

      return h('div', { className: `nw-app${focus ? ' nw-focus' : ''}${inspectorOpen ? ' nw-inspector-open' : ' nw-inspector-closed'}`, 'data-theme': theme },
        top,
        h('div', { className: 'nw-body' },
          rail,
          h('div', { className: 'nw-stage', ref: stageRef }, h('div', { className: 'nw-stage-inner' }, content, nextBar)),
          inspector,
        ),
        taskDock,
        toast ? h('div', { className: 'nw-toast' }, toast) : null,
      )
    }

    function ProjectPicker({ onPick, onManual }) {
      const [path, setPath] = useState('')
      const [recent, setRecent] = useState(readRecentRoots)
      const removeRecent = (target) => {
        const next = recent.filter((item) => item !== target)
        setRecent(next)
        storeRecentRoots(next)
      }
      const clearRecent = () => {
        setRecent([])
        storeRecentRoots([])
      }
      return h('div', { className: 'nw-app' },
        h(ConfirmHost),
        h('div', { className: 'nw-top' },
          h('div', { className: 'nw-mark' }, h(QuillIcon)),
          h('div', null,
            h('div', { className: 'nw-eyebrow' }, 'DeepNovel'),
            h('div', { className: 'nw-title' }, '写作台'),
          ),
        ),
        h('div', { className: 'nw-stage' },
          h('div', { className: 'nw-picker' },
            h('div', { className: 'nw-picker-card' },
              h('div', { className: 'nw-eyebrow' }, '打开项目'),
              h('h1', { className: 'nw-display', style: { fontSize: '26px', marginTop: '6px' } }, '从一个目录开始写作'),
              h('p', { className: 'nw-desc' }, '写作台独立于会话：选择一个空目录或已有故事项目目录，初始化或打开已有 story/ 项目即可开始。'),
              h('div', { className: 'nw-picker-row' },
                h('button', { type: 'button', className: 'nw-btn primary', onClick: onPick }, '选择项目目录'),
              ),
              h('div', { className: 'nw-field' },
                h('label', { className: 'nw-label' }, '或直接输入绝对路径'),
                h('div', { style: { display: 'flex', gap: '8px' } },
                  h('input', {
                    className: 'nw-input',
                    value: path,
                    placeholder: '例如：D:\\Novels\\my-book',
                    onChange: (event) => setPath(event.target.value),
                  }),
                  h('button', { type: 'button', className: 'nw-btn', disabled: !path.trim(), onClick: () => onManual(path.trim()) }, '打开'),
                ),
                h('div', { className: 'nw-muted', style: { marginTop: '5px' } }, '请选择小说项目目录，不要使用插件仓库目录。'),
              ),
              recent.length
                ? h('div', { className: 'nw-recent' },
                    h('div', { className: 'nw-row' },
                      h('div', { className: 'nw-label', style: { margin: 0 } }, '最近项目'),
                      h('button', { type: 'button', className: 'nw-btn ghost', onClick: clearRecent }, '清空'),
                    ),
                    recent.map((item) =>
                      h('div', { key: item, className: 'nw-recent-row' },
                        h('button', { type: 'button', className: 'nw-recent-path', onClick: () => onManual(item), title: item }, item),
                        h('button', { type: 'button', className: 'nw-recent-remove', title: '从最近项目移除', onClick: () => removeRecent(item) }, '×'),
                      ),
                    ),
                  )
                : null,
            ),
          ),
        ),
      )
    }

    function PowerPanel({ state, power, run, busy }) {
      const [system, setSystem] = useState(power?.system ?? { name: '武道境界', summary: '', tiers: [] })
      const [characters, setCharacters] = useState(power?.characters ?? [])
      const [changes, setChanges] = useState(power?.chapterChanges ?? {})
      const [chapterNo, setChapterNo] = useState(state?.chapters?.[0]?.number ?? 1)
      useEffect(() => {
        setSystem(power?.system ?? { name: '武道境界', summary: '', tiers: [] })
        setCharacters(power?.characters ?? [])
        setChanges(power?.chapterChanges ?? {})
      }, [power?.updatedAt])
      const tiers = system.tiers ?? []
      const updateTier = (index, key, value) => {
        const next = tiers.map((tier, itemIndex) => itemIndex === index ? { ...tier, [key]: value } : tier)
        setSystem((prev) => ({ ...prev, tiers: next }))
      }
      const addTier = () => setSystem((prev) => ({
        ...prev,
        tiers: [...(prev.tiers ?? []), { id: `tier-${Date.now()}`, name: '新层级', order: (prev.tiers ?? []).length, description: '' }],
      }))
      const removeTier = (index) => setSystem((prev) => ({ ...prev, tiers: (prev.tiers ?? []).filter((_, itemIndex) => itemIndex !== index) }))
      const updateCharacter = (index, key, value) => {
        const next = characters.map((character, itemIndex) => itemIndex === index ? { ...character, [key]: value } : character)
        setCharacters(next)
      }
      const addCharacter = () => setCharacters((prev) => [...prev, {
        id: `P#${String(prev.length + 1).padStart(2, '0')}`,
        name: '新角色',
        tierId: tiers[0]?.id ?? '',
        tierName: tiers[0]?.name ?? '',
        stage: '',
        abilities: [],
        notes: '',
      }])
      const removeCharacter = (index) => setCharacters((prev) => prev.filter((_, itemIndex) => itemIndex !== index))
      const selectedChanges = changes[String(chapterNo)] ?? []
      const save = () => run('power-save', {
        power: {
          system,
          characters: characters.map((character) => {
            const tierName = tiers.find((tier) => tier.id === character.tierId)?.name ?? character.tierName ?? ''
            return {
              ...character,
              tierName,
              current: `${tierName}${character.stage ?? ''}`.trim(),
            }
          }),
          chapterChanges: changes,
        },
      }, { toast: '能力体系已保存' })
      return h('div', { className: 'nw-card' },
        h('div', { className: 'nw-row' },
          h('div', null,
            h('div', { className: 'nw-eyebrow' }, '能力体系'),
            h('h3', { className: 'nw-h3' }, system.name || '武道境界'),
          ),
          h('span', { className: `nw-badge ${power?.status === 'confirmed' ? 'ok' : ''}` }, power?.status === 'confirmed' ? '已确认' : '待确认'),
        ),
        h('p', { className: 'nw-muted' }, '这一页是战斗力的基准：层级定义、角色当前层级，以及每一章发生的能力变化。写正文和审校都会读取它；不要让角色无铺垫跨级。'),
        h('div', { className: 'nw-grid-2' },
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '体系名称'),
            h('input', { className: 'nw-input', value: system.name ?? '', disabled: busy, onChange: (event) => setSystem((prev) => ({ ...prev, name: event.target.value })) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '一句话规则'),
            h('input', { className: 'nw-input', value: system.summary ?? '', disabled: busy, placeholder: '例如：一流才可真气外放', onChange: (event) => setSystem((prev) => ({ ...prev, summary: event.target.value })) }),
          ),
        ),
        h('div', { className: 'nw-eyebrow', style: { marginTop: '8px' } }, '层级'),
        h('div', { className: 'nw-cards' },
          tiers.map((tier, index) => h('div', { key: tier.id ?? index, className: 'nw-card', style: { background: 'var(--dsw-alias-bg-layer-1)' } },
            h('div', { className: 'nw-row' },
              h('span', { className: 'nw-muted' }, `第 ${index + 1} 层`),
              h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => removeTier(index) }, '删除'),
            ),
            h('div', { className: 'nw-grid-2' },
              h('input', { className: 'nw-input', value: tier.name ?? '', disabled: busy, placeholder: '层级名', onChange: (event) => updateTier(index, 'name', event.target.value) }),
              h('input', { className: 'nw-input', value: tier.description ?? '', disabled: busy, placeholder: '能做什么 / 不能做什么', onChange: (event) => updateTier(index, 'description', event.target.value) }),
            ),
          )),
        ),
        h('div', { className: 'nw-actions' }, h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: addTier }, '+ 层级')),
        h('div', { className: 'nw-eyebrow', style: { marginTop: '10px' } }, '角色当前能力'),
        h('div', { className: 'nw-cards' },
          characters.map((character, index) => h('div', { key: character.id ?? index, className: 'nw-card', style: { background: 'var(--dsw-alias-bg-layer-1)' } },
            h('div', { className: 'nw-row' },
              h('input', { className: 'nw-input', style: { flex: '1 1 140px' }, value: character.name ?? '', disabled: busy, placeholder: '角色名', onChange: (event) => updateCharacter(index, 'name', event.target.value) }),
              h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => removeCharacter(index) }, '删除'),
            ),
            h('div', { className: 'nw-grid-2' },
              h('select', { className: 'nw-input', value: character.tierId ?? '', disabled: busy, onChange: (event) => updateCharacter(index, 'tierId', event.target.value) },
                tiers.map((tier) => h('option', { key: tier.id, value: tier.id }, tier.name)),
              ),
              h('input', { className: 'nw-input', value: character.stage ?? '', disabled: busy, placeholder: '细分：初成 / 中段 / 巅峰', onChange: (event) => updateCharacter(index, 'stage', event.target.value) }),
            ),
            h('input', { className: 'nw-input', value: (character.abilities ?? []).join('、'), disabled: busy, placeholder: '已有能力（用、分隔）', onChange: (event) => updateCharacter(index, 'abilities', event.target.value.split(/[、,，]/).map((item) => item.trim()).filter(Boolean)) }),
            h('textarea', { className: 'nw-textarea', value: character.notes ?? '', disabled: busy, placeholder: '限制、成长方向', onChange: (event) => updateCharacter(index, 'notes', event.target.value) }),
          )),
        ),
        h('div', { className: 'nw-actions' }, h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: addCharacter }, '+ 角色')),
        h('div', { className: 'nw-eyebrow', style: { marginTop: '12px' } }, '按章能力变化'),
        h('div', { className: 'nw-row' },
          h('select', { className: 'nw-input', style: { maxWidth: '240px' }, value: chapterNo, disabled: busy, onChange: (event) => setChapterNo(Number(event.target.value)) },
            (state?.chapters ?? []).map((chapter) => h('option', { key: chapter.number, value: chapter.number }, `第 ${chapter.number} 章 ${chapter.title || ''}`)),
          ),
          h('span', { className: 'nw-muted' }, '每行一条：角色：旧层级→新层级；原因/影响'),
        ),
        h('textarea', {
          className: 'nw-textarea',
          style: { minHeight: '110px' },
          value: selectedChanges.join('\n'),
          disabled: busy,
          placeholder: '例：陆迟：二流初成→二流巅峰；拳理贯通，非跨级',
          onChange: (event) => setChanges((prev) => ({ ...prev, [String(chapterNo)]: event.target.value.split('\n').map((item) => item.trim()).filter(Boolean) })),
        }),
        h('div', { className: 'nw-actions' },
          h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: save }, '保存能力体系'),
          h('button', { type: 'button', className: 'nw-btn', disabled: busy, title: '根据已确认构思与设定重新建立层级和角色当前层级', onClick: () => run('power-generate', {}, { toast: '能力体系已重新生成' }) }, '重新生成能力体系'),
        ),
      )
    }

    function BibleView({ state, run, busy, onOpenOutline, setToast }) {
      const lockMsg = (action, params) => lockBlockedMessage(action, params, state)
      const bible = state.bible ?? {
        status: 'missing',
        characters: [],
        locations: [],
        rules: [],
        factions: [],
        items: [],
      }
      const categories = [
        ['characters', '角色'],
        ['locations', '地点'],
        ['rules', '规则'],
        ['factions', '势力'],
        ['items', '物品'],
      ]
      const structureViews = [
        ['relations', '关系'],
        ['power', '能力'],
        ['foreshadow', '伏笔'],
      ]
      const power = state.power ?? null
      const library = Array.isArray(state.characterLibrary?.characters) ? state.characterLibrary.characters : []
      const [category, setCategory] = useState('characters')
      const [instruction, setInstruction] = usePersistedInput(state?.cwd, 'bibleInstruction')
      const [importOpen, setImportOpen] = useState(false)
      const [importText, setImportText] = useState('')
      const [importOverwrite, setImportOverwrite] = useState(false)
      const entries = bible[category] ?? []
      const foreshadowCount = (state.outline?.volumes ?? []).reduce(
        (sum, volume) => sum + (volume.chapters ?? []).reduce(
          (inner, chapter) => inner + (chapter.foreshadow?.plant?.length ?? 0) + (chapter.foreshadow?.payoff?.length ?? 0),
          0,
        ),
        0,
      )
      return h('div', null,
        h(StepIntro, {
          eyebrow: '04 / 设定',
          title: '角色与世界的规则',
          status: bible.status,
          desc: '把角色、地点和世界规则写成可执行的条目；确认后，草稿与修订会带着相关设定生成。',
          hints: ['生成一版设定，或手动添加', '按角色/地点/规则检查并修改', '确认设定，进入大纲'],
        }),
        h('div', { className: 'nw-card' },
          h('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' } },
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || Boolean(lockMsg('bible-generate', { scope: 'all' })), title: lockMsg('bible-generate', { scope: 'all' }) ?? undefined, onClick: () => run('bible-generate', { scope: 'all', instruction: instruction || undefined }, { toast: '设定已生成' }) }, busy ? '生成中…' : '生成全部设定'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || Boolean(lockMsg('bible-generate', { scope: 'characters' })), title: lockMsg('bible-generate', { scope: 'characters' }) ?? undefined, onClick: () => run('bible-generate', { scope: 'characters', instruction: instruction || undefined }, { toast: '角色已生成' }) }, '只生成角色'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || Boolean(lockMsg('bible-generate', { scope: 'world' })), title: lockMsg('bible-generate', { scope: 'world' }) ?? undefined, onClick: () => run('bible-generate', { scope: 'world', instruction: instruction || undefined }, { toast: '世界设定已生成' }) }, '只生成世界'),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy || Boolean(lockMsg('bible-supplement', { fromOutline: true })),
              title: '从章纲提取未登记的角色/地点/势力等，由 AI 生成完整设定条目，确认后写入',
              onClick: async () => {
                const result = await run('bible-supplement', { fromOutline: true }, { silent: true })
                const groups = [['characters', '角色'], ['locations', '地点'], ['factions', '势力'], ['rules', '规则'], ['items', '物品']]
                const entries = groups.flatMap(([cat, label]) => (result?.[cat] ?? []).map((item) => ({ category: cat, label, item })))
                if (entries.length === 0) {
                  setToast?.('章纲里没有发现需要补充的设定条目')
                  return
                }
                const ok = await requestConfirm({
                  title: '补充设定（AI 生成）',
                  message: `将补充 ${entries.length} 条设定：\n${entries.map(({ label, item }) => `${item.name}（${label}）`).join('\n')}\n\n写入后设定会转为待确认。`,
                  confirmLabel: '写入设定',
                })
                if (!ok) return
                for (const { category, item } of entries) {
                  const fields = { name: item.name, description: item.description ?? '' }
                  if (category === 'characters') {
                    fields.role = item.role ?? ''
                    fields.traits = Array.isArray(item.traits) ? item.traits : []
                    fields.goal = item.goal ?? ''
                  }
                  await run('bible-update', { category, fields }, { silent: true }).catch(() => {})
                }
                setToast?.(`已补充 ${entries.length} 条设定；请检查后重新确认设定`)
              },
            }, '补充缺失（AI 生成）'),
            h('input', { className: 'nw-input', style: { flex: '1 1 240px', minWidth: '200px' }, value: instruction, placeholder: '生成要求（可留空）', disabled: busy, onChange: (event) => setInstruction(event.target.value) }),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || bible.characters.length === 0 || Boolean(lockMsg('bible-commit', {})), title: lockMsg('bible-commit', {}) ?? undefined, onClick: () => run('bible-commit', {}, { next: 'outline', toast: '设定已确认，下一步：大纲' }) }, '确认设定'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => setImportOpen(true) }, '导入角色卡'),
            bible.status === 'confirmed' ? h('span', { className: 'nw-badge ok' }, '已确认') : null,
          ),
          h('div', { className: 'nw-muted', style: { marginTop: '8px' } },
            `角色 ${bible.characters.length} · 地点 ${bible.locations.length} · 规则 ${bible.rules.length} · 势力 ${bible.factions.length} · 物品 ${bible.items.length} · 能力 ${power?.characters?.length ?? 0}`,
          ),
        ),
        h('div', { className: 'nw-bible-tabs' },
          h('div', { className: 'nw-bible-tab-row' },
            categories.map(([id, label]) =>
              h('button', {
                key: id,
                type: 'button',
                className: `nw-btn${category === id ? ' primary' : ''}`,
                onClick: () => setCategory(id),
              }, `${label}（${(bible[id] ?? []).length}）`),
            ),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy || category === 'power' || category === 'relations' || category === 'foreshadow',
              onClick: () => run('bible-update', { category, fields: { name: '新条目', description: '' } }, { toast: '已添加条目；设定转为待确认，请完善后重新确认设定' }),
            }, '+ 新增条目'),
          ),
          h('div', { className: 'nw-bible-tab-row secondary' },
            h('span', { className: 'nw-section-title' }, '结构视图'),
            structureViews.map(([id, label]) =>
              h('button', {
                key: id,
                type: 'button',
                className: `nw-btn${category === id ? ' primary' : ''}`,
                onClick: () => setCategory(id),
              }, `${label}（${id === 'power' ? (power?.characters?.length ?? 0) : id === 'relations' ? (state.relations?.relations?.length ?? 0) : foreshadowCount}）`),
            ),
            h('span', { className: 'nw-muted', style: { fontSize: '11px' } }, '关系 / 能力 / 伏笔是只读结构视图'),
          ),
        ),
        category === 'relations'
          ? h(BibleRelationsGraph, { state, run, busy, setToast })
          : category === 'foreshadow'
            ? h(ForeshadowTimeline, { state, onOpenOutline })
            : category === 'power'
              ? h(PowerPanel, { state, power, run, busy })
              : entries.length === 0
                ? h(EmptyState, { title: '这一类还没有条目', desc: '可以点「生成设定」，或手动新增一条。' })
                : h('div', { className: 'nw-cards' },
                    entries.map((entry) =>
                      h(BibleEntryCard, {
                        key: entry.id,
                        entry,
                        category,
                        run,
                        busy,
                        setToast,
                      }),
                    ),
                  ),
        category === 'characters'
          ? h('div', { className: 'nw-card', style: { marginTop: '12px' } },
              h('div', { className: 'nw-row' },
                h('h3', { className: 'nw-h3' }, '角色库'),
                h('span', { className: 'nw-muted' }, `${library.length} 个角色`),
                h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => run('library-characters', {}, { toast: '角色库已刷新' }) }, '刷新'),
              ),
              h('p', { className: 'nw-muted' }, '跨项目保存的角色卡；导入会把角色合并进本项目的设定，不会删除已有角色。'),
              library.length === 0
                ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '还没有跨项目角色，先把角色卡存入库')
                : h('div', { style: { marginTop: '6px' } },
                    library.map((item) => {
                      const sourceTitle = item?.source?.projectTitle
                      const createdDate = typeof item?.createdAt === 'string' ? item.createdAt.slice(0, 10) : ''
                      return h('div', { key: item?.id ?? `${item?.name ?? 'character'}-${createdDate}`, className: 'nw-row', style: { padding: '6px 0', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
                        h('div', { style: { minWidth: 0, flex: 1 } },
                          h('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } },
                            h('span', { style: { fontSize: '12px', fontWeight: 600 } }, item?.name ?? item?.id ?? '未命名'),
                            item?.role ? h('span', { className: 'nw-badge' }, item.role) : null,
                          ),
                          h('div', { className: 'nw-muted' },
                            [sourceTitle ? `来自「${sourceTitle}」` : '', createdDate].filter(Boolean).join(' · ') || '—'),
                        ),
                        h('button', {
                          type: 'button',
                          className: 'nw-btn',
                          disabled: busy || !item?.id,
                          onClick: async () => {
                            const result = await run('library-character-import', { id: item.id }, { silent: true })
                            if (!result) return
                            setToast?.(result.merged ? `已合并「${item.name ?? item.id}」` : `已导入「${item.name ?? item.id}」`)
                          },
                        }, '导入'),
                        h('button', {
                          type: 'button',
                          className: 'nw-btn danger',
                          disabled: busy || !item?.id,
                          onClick: async () => {
                            if (!(await requestConfirm({ title: '从角色库删除', message: `从角色库删除「${item?.name ?? item?.id}」？已导入到本项目的设定不会受影响。`, danger: true }))) return
                            run('library-character-delete', { id: item.id }, { toast: '已从角色库删除' })
                          },
                        }, '删除'),
                      )
                    }),
                  ),
            )
          : null,
        importOpen
          ? h('div', { className: 'nw-modal-backdrop', onClick: () => setImportOpen(false) },
              h('div', { className: 'nw-modal', onClick: (event) => event.stopPropagation() },
                h('div', { className: 'nw-eyebrow' }, '导入角色卡'),
                h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, '粘贴从其他项目「导出卡片」得到的 JSON；同名角色需要勾选覆盖。'),
                h('textarea', {
                  className: 'nw-textarea',
                  style: { minHeight: '160px', marginTop: '8px' },
                  value: importText,
                  placeholder: '{"name":"...","role":"女主","description":"...","relations":[]}',
                  onChange: (event) => setImportText(event.target.value),
                }),
                h('label', { className: 'nw-muted', style: { display: 'flex', gap: '6px', alignItems: 'center', marginTop: '6px' } },
                  h('input', { type: 'checkbox', checked: importOverwrite, onChange: (event) => setImportOverwrite(event.target.checked) }),
                  '覆盖同名角色',
                ),
                h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'nw-btn', onClick: () => setImportOpen(false) }, '取消'),
                  h('button', {
                    type: 'button',
                    className: 'nw-btn primary',
                    disabled: busy || !importText.trim(),
                    onClick: async () => {
                      let card = null
                      try {
                        card = JSON.parse(importText)
                      } catch {
                        setToast('JSON 解析失败，请检查格式')
                        return
                      }
                      const result = await run('character-card-import', { card, overwrite: importOverwrite }, { toast: '角色卡已导入' })
                      if (result) {
                        setImportOpen(false)
                        setImportText('')
                      }
                    },
                  }, '导入'),
                ),
              ),
            )
          : null,
      )
    }

    const RELATION_TYPES = ['师徒', '同门', '兄妹', '父女', '母子', '主仆', '夫妻', '情人', '敌对', '盟友', '债主', '上下级', '旧识']

    const REL_EXPORT_CSS = '.nw-rel-dot{stroke:#999;stroke-width:1.5}.nw-rel-dot.lead{fill:#b8860b;stroke:#b8860b}.nw-rel-dot.heroine{fill:#c9748f;stroke:#c9748f}.nw-rel-dot.rival{fill:#c0392b;stroke:#c0392b}.nw-rel-edge{stroke:#bbb;stroke-width:1.4}.nw-rel-edge.rival{stroke:#c0392b;stroke-dasharray:4 3}.nw-rel-edge.love{stroke:#c9748f;stroke-dasharray:2 3}.nw-rel-edge-label{fill:#777;font-size:10px;text-anchor:middle}.nw-rel-name{fill:#333;font-size:11px;text-anchor:middle;pointer-events:none}'
    const GRAPH_EXPORT_CSS = '.nw-graph-link{stroke:#bbb;stroke-width:1.2}.nw-graph-foreshadow{fill:none;stroke:#b8860b;stroke-dasharray:4 3;stroke-width:1.2}.nw-graph-rect{fill:#f5f1e8;stroke:#bbb;stroke-width:1.2}.nw-graph-rect.ok{stroke:#5f7f52}.nw-graph-no{fill:#777;font-size:9px}.nw-graph-title{fill:#333;font-size:11px;font-weight:600}.nw-graph-goal{fill:#888;font-size:9px}'

    function exportSvgMarkup(svg, css) {
      if (!svg) return ''
      const clone = svg.cloneNode(true)
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      const style = document.createElementNS('http://www.w3.org/2000/svg', 'style')
      style.textContent = css
      clone.insertBefore(style, clone.firstChild)
      return clone.outerHTML
    }

    function BibleRelationsGraph({ state, run, busy, setToast }) {
      const lockMsg = (action, params) => lockBlockedMessage(action, params, state)
      const bible = state.bible ?? { characters: [] }
      const relations = state.relations?.relations ?? []
      const characters = (bible.characters ?? []).filter((item) => item.name)
      const [selectedName, setSelectedName] = useState(characters[0]?.name ?? null)
      const [form, setForm] = useState({
        from: characters[0]?.name ?? '',
        to: characters[1]?.name ?? '',
        type: '旧识',
        note: '',
      })
      const volumes = state.outline?.volumes ?? []
      const chapterNumbers = (name) => {
        const hits = []
        for (const volume of volumes) {
          for (const chapter of volume.chapters ?? []) {
            if ((chapter.cast ?? []).includes(name)) hits.push(chapter.number)
          }
        }
        return hits
      }
      const roleClass = (role) => (role === '主角' ? 'lead' : role === '女主' ? 'heroine' : role === '对手' ? 'rival' : 'side')
      const width = 760
      const height = 520
      const cx = width / 2
      const cy = height / 2
      const lead = characters.find((character) => character.role === '主角') ?? characters[0]
      const others = characters.filter((character) => character.name !== lead?.name)
      const positions = new Map()
      if (lead) positions.set(lead.name, { x: cx, y: cy })
      others.forEach((character, index) => {
        const angle = (Math.PI * 2 * index) / Math.max(1, others.length) - Math.PI / 2
        const radius = 190
        positions.set(character.name, { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius })
      })
      const selected = characters.find((character) => character.name === selectedName) ?? null
      const selectedRelations = relations.filter((relation) => relation.from === selectedName || relation.to === selectedName)
      const [localPositions, setLocalPositions] = useState(() => ({ ...(state.relations?.positions ?? {}) }))
      const [draggingName, setDraggingName] = useState(null)
      const positionsRef = useRef(localPositions)
      const dragRef = useRef(null)
      const svgRef = useRef(null)
      useEffect(() => {
        setLocalPositions({ ...(state.relations?.positions ?? {}) })
      }, [state.relations?.updatedAt])
      useEffect(() => {
        positionsRef.current = localPositions
      }, [localPositions])
      const nodePos = (name) => localPositions[name] ?? positions.get(name)
      const save = (next) => run('relations-save', { relations: next, positions: localPositions }, { toast: '关系已保存' })
      const onPointerDown = (event, name) => {
        const svg = svgRef.current
        const origin = nodePos(name)
        if (!svg || !origin) return
        event.stopPropagation()
        setDraggingName(name)
        dragRef.current = {
          name,
          startX: event.clientX,
          startY: event.clientY,
          origX: origin.x,
          origY: origin.y,
          rect: svg.getBoundingClientRect(),
        }
        try {
          svg.setPointerCapture(event.pointerId)
        } catch {
          // pointer capture may fail in some environments
        }
      }
      const onPointerMove = (event) => {
        const drag = dragRef.current
        if (!drag) return
        const scaleX = width / drag.rect.width
        const scaleY = height / drag.rect.height
        const x = Math.max(24, Math.min(width - 24, drag.origX + (event.clientX - drag.startX) * scaleX))
        const y = Math.max(24, Math.min(height - 24, drag.origY + (event.clientY - drag.startY) * scaleY))
        setLocalPositions((prev) => ({ ...prev, [drag.name]: { x, y } }))
      }
      const onPointerUp = () => {
        if (!dragRef.current) return
        dragRef.current = null
        setDraggingName(null)
        run('relations-save', { relations, positions: positionsRef.current }, { toast: '布局已保存' })
      }
      const resetLayout = () => {
        setLocalPositions({})
        positionsRef.current = {}
        run('relations-save', { relations, positions: {} }, { toast: '已恢复自动布局' })
      }
      const downloadSvg = () => {
        const svg = svgRef.current
        if (!svg) return
        try {
          const blob = new Blob([exportSvgMarkup(svg, REL_EXPORT_CSS)], { type: 'image/svg+xml' })
          const url = URL.createObjectURL(blob)
          const anchor = document.createElement('a')
          anchor.href = url
          anchor.download = '人物关系.svg'
          anchor.click()
          URL.revokeObjectURL(url)
          setToast?.('已导出 SVG')
        } catch {
          setToast?.('导出失败')
        }
      }
      const [watermark, setWatermark] = useState(() => {
        try {
          return localStorage.getItem('dsh.novelWriter.watermark') !== 'off'
        } catch {
          return true
        }
      })
      const toggleWatermark = () => {
        const next = !watermark
        setWatermark(next)
        try {
          localStorage.setItem('dsh.novelWriter.watermark', next ? 'on' : 'off')
        } catch {
          // ignore storage failures
        }
      }
      const downloadPng = async (transparent = false) => {
        const svg = svgRef.current
        if (!svg) return
        try {
          const markup = exportSvgMarkup(svg, REL_EXPORT_CSS)
          const svgBlob = new Blob([markup], { type: 'image/svg+xml' })
          const url = URL.createObjectURL(svgBlob)
          const image = new Image()
          await new Promise((resolve, reject) => {
            image.onload = resolve
            image.onerror = reject
            image.src = url
          })
          const scale = 2
          const canvas = document.createElement('canvas')
          canvas.width = width * scale
          canvas.height = height * scale
          const context = canvas.getContext('2d')
          if (!transparent) {
            context.fillStyle = '#ffffff'
            context.fillRect(0, 0, canvas.width, canvas.height)
          }
          context.drawImage(image, 0, 0, width, height, 0, 0, canvas.width, canvas.height)
          if (watermark) {
            context.fillStyle = '#666666'
            context.font = `${14 * scale}px sans-serif`
            context.textAlign = 'right'
            context.fillText(
              `${state?.project?.title ?? ''} · ${new Date().toLocaleDateString('sv-SE')}`,
              canvas.width - 12 * scale,
              canvas.height - 10 * scale,
            )
          }
          URL.revokeObjectURL(url)
          canvas.toBlob((png) => {
            if (!png) return
            const link = document.createElement('a')
            link.href = URL.createObjectURL(png)
            link.download = '人物关系.png'
            link.click()
          }, 'image/png')
          setToast?.('已导出 PNG')
        } catch {
          setToast?.('导出失败（浏览器不支持图片导出）')
        }
      }
      const addRelation = () => {
        if (!form.from || !form.to || !form.type || form.from === form.to) return
        save([...relations, { ...form }])
      }
      const removeRelation = (target) =>
        save(relations.filter((relation) => !(relation.from === target.from && relation.to === target.to && relation.type === target.type)))
      return h('div', null,
        h('div', { className: 'nw-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '人物关系'),
            h('span', { className: 'nw-muted' }, `${characters.length} 人 · ${relations.length} 条关系`),
            h('button', { type: 'button', className: 'nw-btn ghost', style: { marginLeft: 'auto' }, disabled: busy || Boolean(lockMsg('relations-save', {})), title: lockMsg('relations-save', {}) ?? undefined, onClick: resetLayout }, '重置布局'),
            h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: downloadSvg }, '导出 SVG'),
            h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: downloadPng }, '导出 PNG'),
            h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => downloadPng(true) }, '导出 PNG（透明）'),
            h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: toggleWatermark }, watermark ? '水印：开' : '水印：关'),
          ),
          h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, '拖动节点调整布局，点节点查看角色卡；布局会保存。'),
          h('div', { className: 'nw-rel-graph' },
            h('svg', {
              ref: svgRef,
              viewBox: `0 0 ${width} ${height}`,
              className: 'nw-rel-svg',
              onPointerMove,
              onPointerUp,
              onPointerLeave: onPointerUp,
            },
              relations.map((relation, index) => {
                const a = nodePos(relation.from)
                const b = nodePos(relation.to)
                if (!a || !b) return null
                return h('g', { key: `edge-${index}` },
                  h('line', {
                    x1: a.x,
                    y1: a.y,
                    x2: b.x,
                    y2: b.y,
                    className: `nw-rel-edge ${relation.type === '敌对' ? 'rival' : relation.type === '情人' ? 'love' : ''}`,
                  }),
                  h('text', { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 4, className: 'nw-rel-edge-label' }, relation.type),
                )
              }),
              characters.map((character) => {
                const p = nodePos(character.name)
                if (!p) return null
                return h('g', {
                  key: `node-${character.name}`,
                  className: `nw-rel-node${draggingName === character.name ? ' dragging' : ''}`,
                  onPointerDown: (event) => onPointerDown(event, character.name),
                  onClick: () => setSelectedName(character.name),
                },
                  h('title', null, `${character.name}${character.role ? `（${character.role}）` : ''}`),
                  h('circle', {
                    cx: p.x,
                    cy: p.y,
                    r: selectedName === character.name ? 22 : 18,
                    className: `nw-rel-dot ${roleClass(character.role)}`,
                  }),
                  h('text', { x: p.x, y: p.y + 34, className: 'nw-rel-name' }, character.name),
                )
              }),
            ),
          ),
        ),
        h('div', { className: 'nw-card', style: { marginTop: '10px' } },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, selected ? `角色：${selected.name}` : '角色'),
            selected ? h('span', { className: 'nw-badge' }, selected.role ?? '') : null,
          ),
          selected
            ? h('div', null,
                h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, selected.description ?? ''),
                h('div', { className: 'nw-muted', style: { marginTop: '4px' } },
                  `出场章节：${chapterNumbers(selected.name).join('、') || '暂无'}`),
                h('div', { className: 'nw-result-label', style: { marginTop: '8px' } }, '关系'),
                selectedRelations.length
                  ? selectedRelations.map((relation, index) =>
                      h('div', { key: `rel-${index}`, className: 'nw-result-item' },
                        `· ${relation.from} → ${relation.to}（${relation.type}）${relation.note ? `：${relation.note}` : ''}`,
                        h('button', {
                          type: 'button',
                          className: 'nw-btn ghost',
                          style: { marginLeft: '6px' },
                          disabled: busy,
                          onClick: () => removeRelation(relation),
                        }, '删除'),
                      ),
                    )
                  : h('div', { className: 'nw-muted' }, '还没有关系。'),
              )
            : h('div', { className: 'nw-muted' }, '先在「角色」里添加人物。'),
          h('div', { className: 'nw-actions', style: { marginTop: '8px' } },
            h('select', {
              className: 'nw-input',
              value: form.from,
              onChange: (event) => setForm({ ...form, from: event.target.value }),
            }, characters.map((character) => h('option', { key: character.name, value: character.name }, character.name))),
            h('span', { className: 'nw-muted' }, '—'),
            h('select', {
              className: 'nw-input',
              value: form.type,
              onChange: (event) => setForm({ ...form, type: event.target.value }),
            }, RELATION_TYPES.map((type) => h('option', { key: type, value: type }, type))),
            h('span', { className: 'nw-muted' }, '→'),
            h('select', {
              className: 'nw-input',
              value: form.to,
              onChange: (event) => setForm({ ...form, to: event.target.value }),
            }, characters.map((character) => h('option', { key: character.name, value: character.name }, character.name))),
            h('input', {
              className: 'nw-input',
              style: { flex: '1 1 160px' },
              placeholder: '备注（可留空）',
              value: form.note,
              onChange: (event) => setForm({ ...form, note: event.target.value }),
            }),
            h('button', {
              type: 'button',
              className: 'nw-btn primary',
              disabled: busy || !form.from || !form.to || form.from === form.to || Boolean(lockMsg('relations-save', {})),
              title: lockMsg('relations-save', {}) ?? undefined,
              onClick: addRelation,
            }, '添加关系'),
          ),
          h('div', { className: 'nw-muted', style: { marginTop: '6px' } },
            '关系保存在 story/bible/relations.json；点击节点查看角色卡与出场章节。'),
        ),
      )
    }

    function ForeshadowTimeline({ state, onOpenOutline }) {
      const chapters = (state.outline?.volumes ?? []).flatMap((volume) => volume.chapters ?? [])
      const entries = []
      for (const chapter of chapters) {
        for (const text of chapter.foreshadow?.plant ?? []) {
          entries.push({ kind: 'plant', chapter: Number(chapter.number), text: String(text) })
        }
        for (const text of chapter.foreshadow?.payoff ?? []) {
          entries.push({ kind: 'payoff', chapter: Number(chapter.number), text: String(text) })
        }
      }
      const plants = entries.filter((entry) => entry.kind === 'plant').sort((a, b) => a.chapter - b.chapter)
      const payoffs = entries.filter((entry) => entry.kind === 'payoff').sort((a, b) => a.chapter - b.chapter)
      const paid = new Map()
      for (const payoff of payoffs) {
        for (const plant of plants) {
          if (plant.chapter >= payoff.chapter) continue
          const key = `${plant.chapter}|${plant.text}`
          if (paid.has(key)) continue
          const probe = plant.text.slice(0, Math.min(10, plant.text.length))
          if (probe && payoff.text.includes(probe)) paid.set(key, payoff.chapter)
        }
      }
      const pending = plants.filter((plant) => !paid.has(`${plant.chapter}|${plant.text}`))
      return h('div', null,
        h('div', { className: 'nw-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '伏笔时间线'),
            h('span', { className: `nw-badge ${pending.length ? 'cur' : 'ok'}` }, pending.length ? `未回收 ${pending.length}` : '全部回收'),
          ),
          h('div', { className: 'nw-muted', style: { marginTop: '4px' } },
            `共 ${plants.length} 条伏笔 · ${payoffs.length} 条回收；按章号排列，点章号跳到大纲。`),
          plants.length === 0
            ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '章纲里还没有伏笔。')
            : h('div', { style: { marginTop: '6px' } },
                plants.map((plant, index) => {
                  const paidAt = paid.get(`${plant.chapter}|${plant.text}`)
                  return h('div', { key: `plant-${index}`, className: 'nw-issue' },
                    h('span', { className: `nw-issue-dot ${paidAt ? 'pass' : 'warn'}` }),
                    h('button', { type: 'button', className: 'nw-issue-jump', onClick: () => onOpenOutline?.(plant.chapter) }, `第 ${plant.chapter} 章`),
                    h('span', { style: { flex: 1 } }, plant.text),
                    h('span', { className: 'nw-muted' }, paidAt ? `第 ${paidAt} 章回收` : '未回收'),
                  )
                }),
              ),
        ),
        payoffs.length
          ? h('div', { className: 'nw-card', style: { marginTop: '10px' } },
              h('h3', { className: 'nw-h3' }, '回收记录'),
              payoffs.map((payoff, index) =>
                h('div', { key: `payoff-${index}`, className: 'nw-issue' },
                  h('span', { className: 'nw-issue-dot pass' }),
                  h('button', { type: 'button', className: 'nw-issue-jump', onClick: () => onOpenOutline?.(payoff.chapter) }, `第 ${payoff.chapter} 章`),
                  h('span', { style: { flex: 1 } }, payoff.text),
                ),
              ),
            )
          : null,
      )
    }

    function BibleEntryCard({ entry, category, run, busy, setToast }) {
      const [fields, setFields] = useState({
        name: entry.name ?? '',
        role: entry.role ?? '',
        description: entry.description ?? '',
        traits: Array.isArray(entry.traits) ? entry.traits.join('、') : '',
        goal: entry.goal ?? '',
        importance: entry.meta?.importance ?? '配角',
        status: entry.meta?.status ?? '未登场',
      })
      useEffect(() => {
        setFields({
          name: entry.name ?? '',
          role: entry.role ?? '',
          description: entry.description ?? '',
          traits: Array.isArray(entry.traits) ? entry.traits.join('、') : '',
          goal: entry.goal ?? '',
          importance: entry.meta?.importance ?? '配角',
          status: entry.meta?.status ?? '未登场',
        })
      }, [entry.id, entry.name, entry.role, entry.description, entry.traits?.join('、'), entry.goal, entry.meta?.importance, entry.meta?.status])
      const dirty =
        fields.name !== (entry.name ?? '') ||
        fields.role !== (entry.role ?? '') ||
        fields.description !== (entry.description ?? '') ||
        fields.traits !== (Array.isArray(entry.traits) ? entry.traits.join('、') : '') ||
        fields.goal !== (entry.goal ?? '') ||
        (category === 'characters' && (fields.importance !== (entry.meta?.importance ?? '配角') || fields.status !== (entry.meta?.status ?? '未登场')))
      const update = (key, value) => setFields((prev) => ({ ...prev, [key]: value }))
      const save = () => {
        const traits = fields.traits.split(/[、,，]/).map((item) => item.trim()).filter(Boolean)
        run('bible-update', {
          category,
          id: entry.id,
          fields: {
            name: fields.name,
            role: fields.role,
            description: fields.description,
            ...(category === 'characters'
              ? {
                  traits,
                  goal: fields.goal,
                  meta: {
                    ...(entry.meta ?? {}),
                    importance: fields.importance,
                    status: fields.status,
                  },
                }
              : {}),
          },
        }, { toast: '设定已保存' })
      }
      const supplement = async () => {
        const kindOf = { characters: 'character', locations: 'location', factions: 'faction', rules: 'rule', items: 'item' }
        const targetName = fields.name || entry.name
        if (!targetName) {
          setToast?.('先填名称，再让 AI 补全')
          return
        }
        const result = await run('bible-supplement', { items: [{ name: targetName, kind: kindOf[category] ?? 'character' }] }, { silent: true })
        const list = result?.[category] ?? []
        const generated = list.find((item) => item.name === targetName) ?? list[0]
        if (!generated) {
          setToast?.('没有生成可补充的内容，可稍后重试')
          return
        }
        setFields((prev) => ({
          ...prev,
          name: generated.name || prev.name,
          role: generated.role ?? prev.role,
          description: generated.description || prev.description,
          traits: Array.isArray(generated.traits) ? generated.traits.join('、') : prev.traits,
          goal: generated.goal ?? prev.goal,
        }))
        setToast?.('已生成补全内容，请检查后保存')
      }
      return h('div', { className: 'nw-card' },
        h('div', { className: 'nw-row' },
          h('div', { className: 'nw-eyebrow' }, entry.id ?? '新条目'),
        ),
        h('div', { className: 'nw-field' },
          h('label', { className: 'nw-label' }, '名称'),
          h('input', { className: 'nw-input', value: fields.name, disabled: busy, onChange: (event) => update('name', event.target.value) }),
        ),
        category === 'characters'
          ? h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '定位 / 身份'),
              h('input', { className: 'nw-input', value: fields.role, disabled: busy, placeholder: '主角 / 对手 / 配角', onChange: (event) => update('role', event.target.value) }),
            )
          : null,
        category === 'characters'
          ? h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '性格标签（顿号分隔）'),
              h('input', { className: 'nw-input', value: fields.traits, disabled: busy, placeholder: '懒散、嘴甜、心软手狠', onChange: (event) => update('traits', event.target.value) }),
            )
          : null,
        category === 'characters'
          ? h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '目标'),
              h('input', { className: 'nw-input', value: fields.goal, disabled: busy, placeholder: '他想要什么', onChange: (event) => update('goal', event.target.value) }),
            )
          : null,
        category === 'characters'
          ? h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' } },
              h('div', { className: 'nw-field', style: { margin: 0 } },
                h('label', { className: 'nw-label' }, '重要度'),
                h('select', { className: 'nw-input', value: fields.importance, disabled: busy, onChange: (event) => update('importance', event.target.value) },
                  ['主角', '核心', '配角', '龙套'].map((value) => h('option', { key: value, value }, value)),
                ),
              ),
              h('div', { className: 'nw-field', style: { margin: 0 } },
                h('label', { className: 'nw-label' }, '状态'),
                h('select', { className: 'nw-input', value: fields.status, disabled: busy, onChange: (event) => update('status', event.target.value) },
                  ['未登场', '活跃', '退场'].map((value) => h('option', { key: value, value }, value)),
                ),
              ),
            )
          : null,
        h('div', { className: 'nw-field' },
          h('label', { className: 'nw-label' }, '描述 / 约束'),
          h('textarea', { className: 'nw-textarea', value: fields.description, disabled: busy, onChange: (event) => update('description', event.target.value) }),
        ),
        h('div', { className: 'nw-actions' },
          h('button', {
            type: 'button',
            className: 'nw-btn primary',
            disabled: busy || !dirty,
            onClick: save,
          }, '保存'),
          category === 'characters'
            ? h('button', {
                type: 'button',
                className: 'nw-btn',
                disabled: busy,
                onClick: async () => {
                  const result = await run('character-card-export', { name: fields.name || entry.name }, { silent: true })
                  if (!result?.json) return
                  try {
                    await navigator.clipboard.writeText(result.json)
                    setToast?.('角色卡已复制到剪贴板')
                  } catch {
                    setToast?.('复制失败，请手动选择文本')
                  }
                },
              }, '导出卡片')
            : null,
          category === 'characters'
            ? h('button', {
                type: 'button',
                className: 'nw-btn ghost',
                disabled: busy || !(fields.name || entry.name),
                onClick: () => run('library-character-save', { name: fields.name || entry.name }, { toast: '已存入角色库' }),
              }, '存入库')
            : null,
          h('button', {
            type: 'button',
            className: 'nw-btn',
            disabled: busy || !(fields.name || entry.name),
            title: '让 AI 按构思/设定/章纲生成该条目缺失的内容，填入表单，确认后再保存',
            onClick: supplement,
          }, 'AI 补全'),
          h('button', {
            type: 'button',
            className: 'nw-btn danger',
            disabled: busy,
            onClick: async () => {
              if (!(await requestConfirm({
                title: '删除设定',
                message: `删除「${entry.name || entry.id}」？相关人物关系与同名的术语/称呼事实会一起清理。`,
                danger: true,
              }))) return
              run('bible-delete', { category, id: entry.id, cleanup: true }, { toast: '条目已删除，相关关系与术语已清理' })
            },
          }, '删除'),
        ),
      )
    }

    function VolumeDialog({ mode, value = {}, onCancel, onSubmit }) {
      const [title, setTitle] = useState(value.title ?? '')
      const [goal, setGoal] = useState(value.goal ?? '')
      const [targetChapters, setTargetChapters] = useState(String(value.targetChapters ?? 12))
      return h('div', { className: 'nw-modal-backdrop', onClick: onCancel },
        h('div', { className: 'nw-modal', style: { width: 'min(460px, 94vw)' }, onClick: (event) => event.stopPropagation() },
          h('h3', { className: 'nw-h3' }, mode === 'create' ? '新建卷' : '卷设置'),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '卷标题'),
            h('input', { className: 'nw-input', autoFocus: true, value: title, onChange: (event) => setTitle(event.target.value) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '本卷目标'),
            h('textarea', {
              className: 'nw-input',
              rows: 4,
              value: goal,
              style: { resize: 'vertical', fontFamily: 'inherit' },
              onChange: (event) => setGoal(event.target.value),
            }),
            h('div', { className: 'nw-muted', style: { fontSize: '11px', marginTop: '4px' } }, '目标会进入后续章纲与正文的上下文。'),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '目标章数'),
            h('input', { className: 'nw-input', type: 'number', min: 1, value: targetChapters, onChange: (event) => setTargetChapters(event.target.value) }),
          ),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn', onClick: onCancel }, '取消'),
            h('button', {
              type: 'button',
              className: 'nw-btn primary',
              onClick: () => onSubmit?.({ title, goal, targetChapters: Number(targetChapters) || 12 }),
            }, '保存'),
          ),
        ),
      )
    }

    function PromptDialog({ title, label, value = '', multiline = false, hint = '', confirmLabel = '确定', onCancel, onSubmit }) {
      const [text, setText] = useState(value)
      const field = multiline
        ? h('textarea', {
            className: 'nw-input',
            rows: 5,
            value: text,
            autoFocus: true,
            style: { resize: 'vertical', fontFamily: 'inherit' },
            onChange: (event) => setText(event.target.value),
          })
        : h('input', {
            className: 'nw-input',
            value: text,
            autoFocus: true,
            onChange: (event) => setText(event.target.value),
            onKeyDown: (event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                onSubmit?.(text)
              }
            },
          })
      return h('div', { className: 'nw-modal-backdrop', onClick: onCancel },
        h('div', { className: 'nw-modal', style: { width: 'min(420px, 92vw)' }, onClick: (event) => event.stopPropagation() },
          h('h3', { className: 'nw-h3' }, title),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, label),
            field,
            hint ? h('div', { className: 'nw-muted', style: { fontSize: '11px', marginTop: '4px' } }, hint) : null,
          ),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn', onClick: onCancel }, '取消'),
            h('button', { type: 'button', className: 'nw-btn primary', onClick: () => onSubmit?.(text) }, confirmLabel),
          ),
        ),
      )
    }

    function ChapterInspector({ state, focusChapter, embedded, run, root, setToast }) {
      const [cardEdit, setCardEdit] = useState(null)
      const number = Number(focusChapter)
      const valid = Number.isFinite(number) && number > 0
      const chapter = (() => {
        if (!valid) return null
        for (const volume of state?.outline?.volumes ?? []) {
          for (const item of volume.chapters ?? []) {
            if (Number(item.number) === number) return { ...item, volumeTitle: volume.title }
          }
        }
        return null
      })()

      useEffect(() => {
        if (!valid) {
          setCardEdit(null)
          return
        }
        const current = (() => {
          for (const volume of state?.outline?.volumes ?? []) {
            for (const item of volume.chapters ?? []) {
              if (Number(item.number) === number) return item
            }
          }
          return null
        })()
        setCardEdit(current
          ? { title: current.title ?? '', wordBudget: String(current.wordBudget ?? ''), synopsis: current.synopsis ?? '' }
          : null)
        // 依赖章卡字段本身：保存章卡提案只会刷新 state 引用而字段不变，
        // 此时不能重置编辑内容（否则点保存就会还原）；字段真正变化（提案被接受/助手改动）才同步。
      }, [number, valid, chapter?.title, chapter?.wordBudget, chapter?.synopsis])

      const shellClass = embedded ? 'nw-inspector-embedded' : 'nw-inspector'
      if (!valid || !chapter) {
        return h('div', { className: shellClass },
          h('div', { className: 'nw-inspector-title' }, '章卡'),
          h('div', { className: 'nw-muted', style: { padding: '6px 4px', fontSize: '12px' } }, '在左侧目录选择一章。'),
        )
      }

      const plant = Array.isArray(chapter.plant) ? chapter.plant : []
      const payoff = Array.isArray(chapter.payoff) ? chapter.payoff : []
      const dirty = Boolean(cardEdit) && (
        cardEdit.title !== (chapter.title ?? '')
        || String(cardEdit.wordBudget ?? '') !== String(chapter.wordBudget ?? '')
        || cardEdit.synopsis !== (chapter.synopsis ?? '')
      )

      return h('div', { className: shellClass },
        h('div', { className: 'nw-inspector-title' }, `第 ${number} 章 · ${chapter.volumeTitle ?? '未命名卷'}`),
        (state?.outlineAudit?.issues?.length ?? 0) > 0
          ? h('div', { style: { marginTop: '4px' } },
              h('div', { className: 'nw-inspector-label', style: { marginTop: 0 } }, '结构问题'),
              h('div', { className: 'nw-muted', style: { fontSize: '11px', marginBottom: '4px' } }, '结构问题不会自动处理，确认后再重规划'),
              (state.outlineAudit.issues ?? []).slice(0, 3).map((issue, index) =>
                h('div', { key: index, className: 'nw-muted', style: { fontSize: '11px', lineHeight: '1.6' } },
                  `${issue.type ?? '问题'}：${issue.message ?? issue.advice ?? ''}`),
              ),
              state.outlineAudit?.replan?.length
                ? h('div', { className: 'nw-muted', style: { fontSize: '11px', marginTop: '4px' } }, `建议重规划：第 ${state.outlineAudit.replan.map((item) => item.number ?? item).join('、')} 章`)
                : null,
            )
          : null,
        cardEdit
          ? h('div', { style: { display: 'grid', gap: '8px', marginTop: '4px' } },
              h('div', { className: 'nw-field', style: { margin: 0 } },
                h('label', { className: 'nw-label' }, '标题'),
                h('input', { className: 'nw-input', value: cardEdit.title, onChange: (event) => setCardEdit((value) => ({ ...value, title: event.target.value })) }),
              ),
              h('div', { className: 'nw-field', style: { margin: 0 } },
                h('label', { className: 'nw-label' }, '目标字数（下限）'),
                h('input', { className: 'nw-input', type: 'number', value: cardEdit.wordBudget, onChange: (event) => setCardEdit((value) => ({ ...value, wordBudget: event.target.value })) }),
              ),
              h('div', { className: 'nw-field', style: { margin: 0 } },
                h('label', { className: 'nw-label' }, '章卡要点'),
                h('textarea', {
                  className: 'nw-input',
                  value: cardEdit.synopsis,
                  style: { resize: 'vertical', fontFamily: 'inherit' },
                  onChange: (event) => setCardEdit((value) => ({ ...value, synopsis: event.target.value })),
                }),
              ),
              h('div', { className: 'nw-actions' },
                h('button', {
                  type: 'button',
                  className: 'nw-btn primary',
                  disabled: !run || !dirty,
                  title: dirty ? '保存前先经审阅确认，不直接落盘' : '还没有改动',
                  onClick: async () => {
                    const result = await run?.('propose-chapter-card', {
                      number: chapter.number,
                      fields: {
                        title: cardEdit.title.trim(),
                        wordBudget: Number(cardEdit.wordBudget) || null,
                        synopsis: cardEdit.synopsis,
                      },
                      source: 'ui',
                    }, { silent: true })
                    if (result?.status === 'proposed') {
                      setToast?.('已生成章卡提案，请在「待审阅改动」里确认')
                      try {
                        window.dispatchEvent(new Event('deepnovel:proposals-changed'))
                      } catch {
                        // 事件派发失败不影响提案本身
                      }
                    } else if (result?.status === 'unchanged') setToast?.('章卡没有改动')
                  },
                }, '保存章卡（待审阅）'),
                h('span', { className: 'nw-muted', style: { fontSize: '11px' } }, chapter.status === 'confirmed' ? '已确认' : '待确认'),
              ),
              plant.length || payoff.length
                ? h('div', { className: 'nw-inspector-row' }, h('span', null, '伏笔'), h('span', null, `埋 ${plant.length} · 收 ${payoff.length}`))
                : null,
            )
          : null,
      )
    }

    function ChapterWorkspace({ state, root, run, busy, running, setToast, focusChapter, mode, setTab, openChapter, openOutline, onSelectChapter, runIssueAction, showIssuesModal }) {
      const [collapsedVolumes, setCollapsedVolumes] = useState({})
      const [volumeDialog, setVolumeDialog] = useState(null)
      const [moveChapter, setMoveChapter] = useState(null)
      const submitVolumeDialog = (fields = {}) => {
        const title = String(fields.title ?? '').trim()
        if (!title) return
        const dialog = volumeDialog
        setVolumeDialog(null)
        if (!dialog) return
        const payload = { title, goal: fields.goal ?? '', targetChapters: Number(fields.targetChapters) || 0 }
        if (dialog.kind === 'create') run('volume-create', payload, { toast: '已新建卷' })
        else run('volume-update', { volumeId: dialog.volumeId, ...payload }, { toast: '卷设置已保存' })
      }
      const tree = (() => {
        const volumes = state?.outline?.volumes ?? []
        const total = volumes.reduce((sum, volume) => sum + (volume.chapters?.length ?? 0), 0)
        if (total === 0) return null
        const stats = new Map((state?.chapters ?? []).map((item) => [Number(item.number), item]))
        const chapterRow = (chapter) => {
          const stat = stats.get(Number(chapter.number))
          const words = Number(stat?.wordCount ?? 0) || 0
          const stateText = stat?.hasFinal ? '已同步' : stat?.hasDraft ? '有正文' : '未写'
          return h('div', {
            key: chapter.id ?? chapter.number,
            className: `nw-filetree-chapter${Number(focusChapter) === Number(chapter.number) ? ' active' : ''}`,
            title: `${chapter.title ?? ''} · ${stateText}${words ? ` · ${words} 字` : ''}`,
            role: 'button',
            tabIndex: 0,
            onClick: () => openChapter?.(chapter.number),
            onKeyDown: (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                openChapter?.(chapter.number)
              }
            },
          },
            h('span', { className: 'nw-filetree-open' },
              h('span', { className: 'nw-filetree-num' }, String(chapter.number).padStart(2, '0')),
              h('span', { className: 'nw-filetree-name' }, chapter.title ?? '未命名'),
            ),
            h('span', { className: `nw-filetree-meta${stat?.hasFinal ? ' ok' : stat?.hasDraft ? ' cur' : ''}` },
              words ? `${words} 字` : '未写',
              stat?.hasFinal ? ' · 已同步' : ''),
            h('button', {
              type: 'button',
              className: 'nw-filetree-link nw-filetree-move',
              title: '移动章节到其他卷',
              onClick: (event) => { event.stopPropagation(); setMoveChapter({ number: chapter.number, title: chapter.title ?? '' }) },
            }, '⇄'),
          )
        }
        const volumeGroup = (volume) => {
          const collapsed = collapsedVolumes[volume.id] === true
          const chapters = volume.chapters ?? []
          return h('div', { key: volume.id, className: 'nw-filetree-group' },
            h('div', { className: 'nw-filetree-vol-row' },
              h('button', {
                type: 'button',
                className: 'nw-filetree-volume',
                onClick: () => setCollapsedVolumes((current) => ({ ...current, [volume.id]: !collapsed })),
              }, `${collapsed ? '▸' : '▾'} ${volume.title || '未命名卷'} · ${(volume.chapters ?? []).length}`),
              h('button', {
                type: 'button',
                className: 'nw-filetree-link',
                title: '重命名卷',
                onClick: () => setVolumeDialog({ kind: 'edit', volumeId: volume.id, value: { title: volume.title || '', goal: volume.goal || '', targetChapters: volume.targetChapters ?? 12 } }),
              }, '✎'),
              h('button', {
                type: 'button',
                className: 'nw-filetree-link',
                title: '删除卷',
                onClick: async () => {
                  const chapterCount = (volume.chapters ?? []).length
                  if (!(await requestConfirm({
                    title: '删除卷',
                    message: chapterCount > 0
                      ? `删除「${volume.title || '未命名卷'}」及其 ${chapterCount} 章？正文、修订、摘要与状态会一起删除，无法恢复（会先创建项目快照）。`
                      : `删除「${volume.title || '未命名卷'}」？`,
                    danger: true,
                    confirmLabel: '删除',
                  }))) return
                  run('volume-delete', { volumeId: volume.id, cascade: chapterCount > 0 }, { toast: '已删除卷' })
                },
              }, '×'),
            ),
            collapsed ? null : chapters.map(chapterRow),
          )
        }
        return h('div', { className: 'nw-filetree' },
          h('div', { className: 'nw-filetree-head' },
            h('span', { className: 'nw-filetree-title' }, '目录'),
            h('button', {
              type: 'button',
              className: 'nw-filetree-link',
              title: '新建卷',
              onClick: () => setVolumeDialog({ kind: 'create', value: { title: `第 ${volumes.length + 1} 卷`, goal: '', targetChapters: 12 } }),
            }, '＋卷'),
          ),
          volumes.map(volumeGroup),
        )
      })()
      return h('div', null,
        h(StepIntro, {
          eyebrow: '04 / 章节',
          title: '逐章写作与审阅',
          status: (state.stage?.chapters ?? 0) > 0 ? 'confirmed' : 'candidate',
          desc: '左侧目录选章，正文在中间阅读，章卡在右侧面板直接编辑。',
        }),
        h('div', { style: { display: 'flex', gap: '12px', alignItems: 'flex-start' } },
        tree,
        h('div', { style: { flex: 1, minWidth: 0 } },
          h(ChaptersWorkbench, {
            state, root, run, busy, running, setToast, focusChapter,
            onSelectChapter,
            runIssueAction,
            showIssuesModal,
            onOpenOutline: (number) => openOutline?.(number),
            onEditVolumeGoal: (volume) => setVolumeDialog({ kind: 'edit', volumeId: volume.id, value: { title: volume.title || '', goal: volume.goal || '', targetChapters: volume.targetChapters ?? 12 } }),
          }),
        ),
        ),
        moveChapter
          ? h('div', { className: 'nw-modal-backdrop', onClick: () => setMoveChapter(null) },
              h('div', { className: 'nw-modal', style: { width: 'min(420px, 92vw)' }, onClick: (event) => event.stopPropagation() },
                h('h3', { className: 'nw-h3' }, `移动第 ${moveChapter.number} 章「${moveChapter.title || '未命名'}」`),
                h('div', { className: 'nw-muted', style: { marginBottom: '6px' } }, '选择目标卷：'),
                h('div', { style: { display: 'grid', gap: '6px' } },
                  (state?.outline?.volumes ?? []).map((volume) => h('button', {
                    key: volume.id,
                    type: 'button',
                    className: 'nw-btn',
                    style: { justifyContent: 'flex-start' },
                    onClick: () => {
                      run('chapter-move', { number: moveChapter.number, volumeId: volume.id }, { toast: `已移动到「${volume.title || '未命名卷'}」` })
                      setMoveChapter(null)
                    },
                  }, `${volume.title || '未命名卷'}（${(volume.chapters ?? []).length} 章）`)),
                ),
                h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'nw-btn', onClick: () => setMoveChapter(null) }, '取消'),
                ),
              ),
            )
          : null,
        volumeDialog
          ? h(VolumeDialog, {
              mode: volumeDialog.kind,
              value: volumeDialog.value ?? {},
              onCancel: () => setVolumeDialog(null),
              onSubmit: (fields) => submitVolumeDialog(fields),
            })
          : null,
      )
    }

    function PrewriteButton({ number, root, act, busy }) {
      const [open, setOpen] = useState(false)
      const [fields, setFields] = useState([
        { key: 'viewpoint', label: '本章视角' },
        { key: 'scene', label: '开场场景' },
        { key: 'goal', label: '本章推进' },
        { key: 'hook', label: '章末钩子' },
        { key: 'avoid', label: '本章禁忌' },
      ])
      const [values, setValues] = useState({})
      const [working, setWorking] = useState(false)
      const openDialog = async () => {
        setOpen(true)
        try {
          const data = await runProjectAction(root, 'skills-list', {})
          const flow = (data?.skills ?? []).find((item) => item.name === 'flow-draft')
          if (Array.isArray(flow?.elements) && flow.elements.length) {
            setFields(flow.elements.map((item) => ({ key: item.key, label: item.label })))
          }
        } catch {
          // 读取失败用默认清单
        }
      }
      const submit = async () => {
        const parts = fields
          .map((field) => [field.label, String(values[field.key] ?? '').trim()])
          .filter(([, value]) => value)
          .map(([label, value]) => `${label}：${value}`)
        const instruction = parts.length ? `【本章口径】\n${parts.join('\n')}` : undefined
        setWorking(true)
        try {
          await act('chapter-draft', { number, instruction })
          setOpen(false)
          setValues({})
        } finally {
          setWorking(false)
        }
      }
      return h('span', { style: { display: 'inline-flex' } },
        h('button', {
          type: 'button',
          className: 'nw-btn',
          disabled: busy,
          title: '开写前按 flow-draft 的口径问清本章：视角、场景、推进、钩子、禁忌',
          onClick: openDialog,
        }, '开写前检查'),
        open
          ? h('div', { className: 'nw-modal-backdrop', onClick: () => setOpen(false) },
              h('div', { className: 'nw-modal', style: { width: 'min(560px, 94vw)' }, onClick: (event) => event.stopPropagation() },
                h('h3', { className: 'nw-h3' }, `第 ${number} 章 · 开写前口径`),
                h('p', { className: 'nw-muted' }, '填了的口径会作为本章硬约束传给生成；留空则不限制。'),
                fields.map((field) => h('div', { key: field.key, className: 'nw-field' },
                  h('label', { className: 'nw-label' }, field.label),
                  h('input', {
                    className: 'nw-input',
                    value: values[field.key] ?? '',
                    disabled: working,
                    onChange: (event) => setValues((prev) => ({ ...prev, [field.key]: event.target.value })),
                  }),
                )),
                h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'nw-btn', disabled: working, onClick: () => setOpen(false) }, '取消'),
                  h('button', { type: 'button', className: 'nw-btn primary', disabled: working, onClick: submit }, working ? '生成中…' : '按此口径生成'),
                ),
              ),
            )
          : null,
      )
    }

function ChaptersWorkbench({ state, root, run, busy, running, setToast, focusChapter, onOpenOutline, onSelectChapter, runIssueAction, showIssuesModal, onEditVolumeGoal }) {
      const lockMsg = (action, params) => lockBlockedMessage(action, params, state)
      const resourceRunning = (resource) => Boolean(resource && running && running[resource])
      const chapterBusy = (number) => resourceRunning(`chapter:${Number(number)}`)
      const outlineBusy = resourceRunning('outline')
      const bibleNames = (kind) => {
        const bible = state?.bible ?? {}
        const list = kind === 'location' ? (bible.locations ?? []) : kind === 'faction' ? (bible.factions ?? []) : (bible.characters ?? [])
        return new Set(list.map((item) => String(item?.name ?? '')))
      }
      const offerBibleSupplement = async (result) => {
        const items = Array.isArray(result?.cast?.newNamedKinds) ? result.cast.newNamedKinds : []
        const unknown = items.filter((item) => item?.name && !bibleNames(item.kind).has(item.name))
        if (unknown.length === 0) return
        const generated = await run('bible-supplement', {
          items: unknown.map((item) => ({ name: item.name, kind: item.kind || 'character' })),
        }, { silent: true }).catch(() => null)
        const groups = [['characters', '角色'], ['locations', '地点'], ['factions', '势力'], ['rules', '规则'], ['items', '物品']]
        const entries = groups.flatMap(([category, label]) => (generated?.[category] ?? []).map((item) => ({ category, label, item })))
        if (entries.length === 0) {
          setToast?.('章纲出现未登记名字，但未能生成补充内容')
          return
        }
        const ok = await requestConfirm({
          title: '补充设定（AI 生成）',
          message: `章纲出现未登记的名字，已生成以下设定：\n${entries.map(({ label, item }) => `${item.name}（${label}）`).join('\n')}\n\n写入设定？写入后设定会转为待确认。`,
          confirmLabel: '写入设定',
        })
        if (!ok) return
        for (const { category, item } of entries) {
          const fields = { name: item.name, description: item.description ?? '' }
          if (category === 'characters') {
            fields.role = item.role ?? ''
            fields.traits = Array.isArray(item.traits) ? item.traits : []
            fields.goal = item.goal ?? ''
          }
          await run('bible-update', { category, fields }, { silent: true }).catch(() => {})
        }
        setToast?.(`已补充 ${entries.length} 条设定；请检查后重新确认设定`)
      }
      const allChapters = state.chapters ?? []
      const volumes = state.volumes ?? []
      const [volumeFilter, setVolumeFilter] = useState('all')
      const [runDetail, setRunDetail] = useState(null)
      const [proposals, setProposals] = useState([])
      const [openProposal, setOpenProposal] = useState(null)
      const reloadProposals = async () => {
        try {
          const data = await run('proposals-list', {}, { silent: true })
          setProposals(Array.isArray(data?.proposals) ? data.proposals : [])
        } catch {
          setProposals([])
        }
      }
      useEffect(() => { reloadProposals() }, [root, state?.chapters?.length])
      // 章卡提案/助手写入提案变化时刷新待审阅列表
      useEffect(() => {
        const handler = () => { reloadProposals() }
        window.addEventListener('deepnovel:proposals-changed', handler)
        return () => window.removeEventListener('deepnovel:proposals-changed', handler)
      }, [root])
      const chapters = volumeFilter === 'all'
        ? allChapters
        : allChapters.filter((item) => item.volumeId === volumeFilter)
      const storedChapter = (() => {
        try {
          return Number(localStorage.getItem('dsh.novelWriter.chapter')) || null
        } catch {
          return null
        }
      })()
      const [selected, setSelected] = useState(() => {
        if (Number.isFinite(focusChapter) && chapters.some((item) => Number(item.number) === Number(focusChapter))) {
          return focusChapter
        }
        return chapters.some((item) => Number(item.number) === storedChapter)
          ? storedChapter
          : chapters[0]?.number ?? null
      })
      const [tabs, setTabs] = useState(() => (Number.isFinite(Number(selected)) ? [Number(selected)] : []))
      useEffect(() => {
        const value = Number(selected)
        if (!Number.isFinite(value)) return
        setTabs((prev) => (prev.includes(value) ? prev : [...prev, value].slice(-8)))
      }, [selected])
      const closeTab = (target) => {
        setTabs((prev) => {
          const next = prev.filter((item) => Number(item) !== Number(target))
          if (Number(selected) === Number(target) && next.length > 0) setSelected(next[next.length - 1])
          return next
        })
      }
      const listRef = useRef(null)
      const workbenchRef = useRef(null)
      useEffect(() => {
        const list = listRef.current
        if (!list) return
        const active = list.querySelector('.nw-list-item.active')
        if (!active) return
        const target = active.offsetTop - (list.clientHeight - active.clientHeight) / 2
        list.scrollTop = Math.max(0, target)
      }, [selected, volumeFilter])
      useEffect(() => {
        if (chapters.length > 0 && !chapters.some((item) => Number(item.number) === Number(selected))) {
          setSelected(chapters[0].number)
        }
      }, [volumeFilter, chapters.length, chapters.map((item) => item.number).join(',')])
      useEffect(() => {
        if (selected == null) return
        try {
          localStorage.setItem('dsh.novelWriter.chapter', String(selected))
        } catch {
          // storage unavailable
        }
      }, [selected])
      const selectedRef = useRef(selected)
      useEffect(() => {
        selectedRef.current = selected
      }, [selected])
      useEffect(() => {
        if (!Number.isFinite(focusChapter)) return
        setSelected(focusChapter)
        const frame = requestAnimationFrame(() => {
          workbenchRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
        })
        return () => cancelAnimationFrame(frame)
      }, [focusChapter])
      useEffect(() => {
        if (Number.isFinite(selected)) onSelectChapter?.(selected)
      }, [selected])
      const [detail, setDetail] = useState(null)
      const [detailLoading, setDetailLoading] = useState(false)
      const [detailError, setDetailError] = useState(null)
      const [instruction, setInstruction] = usePersistedInput(state?.cwd, `chapterInstruction:${selected ?? 0}`)
      const [revisionDetail, setRevisionDetail] = useState(null)
      const [revisionLoading, setRevisionLoading] = useState(false)
      const [contextPreview, setContextPreview] = useState(null)
      const [contextLoading, setContextLoading] = useState(false)
      const [editing, setEditing] = useState(false)
      const [polishMode, setPolishMode] = useState('润色')
      const [draftText, setDraftText] = useState('')
      const [reader, setReader] = useState(() => {
        try {
          const raw = JSON.parse(localStorage.getItem('dsh.novelWriter.reader') || 'null')
          return raw && typeof raw === 'object' ? raw : {}
        } catch {
          return {}
        }
      })
      useEffect(() => {
        try {
          localStorage.setItem('dsh.novelWriter.reader', JSON.stringify(reader))
        } catch {
          // 存储不可用时忽略
        }
      }, [reader])
      const readerFontSize = ({ s: 14, m: 15.5, l: 17.5, xl: 19.5 })[reader.size || 'm']
      const readerFontFamily = reader.font === 'sans'
        ? 'system-ui,"Microsoft YaHei",sans-serif'
        : '"Iowan Old Style","Palatino Linotype","Songti SC","Noto Serif CJK SC",serif'
      const readerLineHeight = ({ tight: 1.7, normal: 1.95, loose: 2.25 })[reader.lh || 'normal']
      const readerStyle = { fontSize: `${readerFontSize}px`, fontFamily: readerFontFamily, lineHeight: readerLineHeight }

      const [deslopOpen, setDeslopOpen] = useState(false)
      const [deslopLoading, setDeslopLoading] = useState(false)
      const [deslopPreview, setDeslopPreview] = useState(null)
      const [deslopApplying, setDeslopApplying] = useState(false)
      const [deslopError, setDeslopError] = useState('')
      const [continuity, setContinuity] = useState(null)
      const [continuitySelected, setContinuitySelected] = useState([])
      const paneRef = useRef(null)
      const scrollPositions = useRef({})

      useEffect(() => {
        setRevisionDetail(null)
        setContextPreview(null)
        setEditing(false)
        setDeslopOpen(false)
        setDeslopPreview(null)
        setDeslopLoading(false)
        setDeslopApplying(false)
        setDeslopError('')
      }, [selected])

      useEffect(() => {
        if (chapters.length === 0) return
        if (selected == null || !chapters.some((item) => Number(item.number) === Number(selected))) {
          setSelected(chapters[0].number)
        }
      }, [chapters.length, chapters.map((item) => item.number).join(',')])

      useEffect(() => {
        if (selected == null) return undefined
        let alive = true
        setDetailLoading(true)
        setDetailError(null)
        fetchProjectChapter(root, selected)
          .then((data) => { if (alive) setDetail(data) })
          .catch((error) => { if (alive) { setDetailError(String(error?.message ?? error)); setDetail(null) } })
          .finally(() => { if (alive) setDetailLoading(false) })
        return () => { alive = false }
      }, [root, selected])

      useEffect(() => {
        const pane = paneRef.current
        if (!pane) return undefined
        const key = `${root}:${selected}`
        const top = scrollPositions.current[key] ?? 0
        const frame = requestAnimationFrame(() => {
          pane.scrollTop = top
        })
        return () => cancelAnimationFrame(frame)
      }, [selected, detail?.number])

      useEffect(() => {
        const stored = detail?.continuity ?? null
        if (!stored) {
          setContinuity(null)
          setContinuitySelected([])
          return
        }
        setContinuity({ ...stored })
        setContinuitySelected(
          (stored.issues ?? [])
            .map((issue, index) => (issue.level !== 'note' && !isContinuityApplied(stored, issue) ? index : -1))
            .filter((index) => index >= 0),
        )
      }, [detail?.continuity?.checkedAt, selected])


      const act = async (action, params) => {
        const result = await run(action, params)
        if (selected != null) {
          try {
            const fresh = await fetchProjectChapter(root, selected)
            setDetail(fresh)
            // 生成/修订类动作会覆盖草稿：同步编辑框，否则会停留在旧文本
            if (['chapter-draft', 'chapter-revise', 'chapter-restore', 'chapter-save-text', 'chapter-approve', 'chapter-revise-apply'].includes(action)) {
              setDraftText(fresh?.draft ?? fresh?.final ?? '')
              setEditing(false)
            }
          } catch {
            // state error is shown by the parent
          }
        }
        return result
      }

      const current = chapters.find((item) => Number(item.number) === Number(selected))
      const qa = detail?.qa
      const powerChanges = state.power?.chapterChanges?.[String(selected)] ?? []
      const styleQa = detail?.styleQa
      const text = detail?.draft ?? detail?.final
      const hasDraft = Boolean(detail?.draft)
      const hasFinal = Boolean(detail?.final)
      const needsReview = detail?.meta?.status === 'needs-review'
      const remainingIssues = detail?.meta?.remainingIssues ?? []
      const automation = state.project?.automation ?? {}
      const autoFixOn = Boolean(automation.autoFix ?? state.project?.autoFix)
      const fixRounds = automation.fixRounds ?? 2
      const batchCount = Math.max(1, Math.min(10, Number(automation.batchCount ?? 3) || 3))
      const stylePassScore = automation.stylePassScore ?? 60
      const draftModelConfig = state.project?.models?.draft
      const modelDefaults = state.modelDefaults ?? {}
      const effectiveDraft = state.effectiveModels?.draft
      const proseModelLabel = effectiveDraft
        ? `${effectiveDraft.provider} / ${effectiveDraft.model}`
        : draftModelConfig?.provider
          ? `${draftModelConfig.provider} / ${draftModelConfig.model}`
          : modelDefaults.provider
            ? `${modelDefaults.provider} / ${modelDefaults.model}`
            : 'DSH 当前默认'
      const proseEffort = effectiveDraft?.reasoningEffort ?? draftModelConfig?.reasoningEffort ?? modelDefaults.reasoningEffort ?? ''
      const proseHighEffort = ['medium', 'high', 'max', 'xhigh'].includes(String(proseEffort))
      const nextChapter = chapters.find((item) => Number(item.number) === Number(selected) + 1)
      const previousChapter = chapters.find((item) => Number(item.number) === Number(selected) - 1)
      const paragraphs = text ? text.split(/\n+/).filter((paragraph) => paragraph.trim()) : []
      const batchStart = chapters.find((item) => !item.hasDraft)?.number
      const batchChapter = chapters.find((item) => Number(item.number) === Number(batchStart))
      const batchReady = batchChapter?.outlineStatus === 'confirmed'

      const jumpToParagraph = (paragraph) => {
        const index = Number(paragraph)
        if (!Number.isFinite(index)) return
        const target = paneRef.current?.querySelector(`[data-para="${index}"]`)
        if (!target) return
        target.scrollIntoView({ block: 'center', behavior: 'smooth' })
        target.classList.add('nw-flash')
        setTimeout(() => target.classList.remove('nw-flash'), 1600)
      }

      const openDeslop = () => {
        setDeslopOpen(true)
        setDeslopPreview(null)
        setDeslopError('')
      }
      const flavorText = (value) => {
        if (!value) return '—'
        if (typeof value === 'string') return value
        return [value.level, value.score != null ? String(value.score) : ''].filter(Boolean).join(' · ') || '—'
      }
      const closeDeslop = () => {
        if (deslopApplying) return
        setDeslopOpen(false)
        setDeslopPreview(null)
        setDeslopError('')
      }
      const refreshChapterDetail = async () => {
        if (selected == null) return
        try {
          setDetail(await fetchProjectChapter(root, selected))
        } catch {
          // 保留旧详情，由父级错误提示
        }
      }
      const previewDeslop = async () => {
        if (selected == null || deslopLoading) return
        setDeslopLoading(true)
        setDeslopError('')
        try {
          const result = await run('chapter-deslop', { number: selected, dryRun: true }, { silent: true, throwOnError: true })
          if (result) setDeslopPreview(result)
        } catch (error) {
          setDeslopError(String(error?.message ?? error))
        } finally {
          setDeslopLoading(false)
        }
      }
      const applyDeslop = async () => {
        if (selected == null || deslopApplying) return
        setDeslopApplying(true)
        setDeslopError('')
        try {
          const result = await run('chapter-deslop', { number: selected }, { silent: true, throwOnError: true })
          const changed = Number(result?.changed ?? (Array.isArray(result?.changes) ? result.changes.length : 0)) || 0
          setDeslopOpen(false)
          setDeslopPreview(null)
          setToast?.(`已改写 ${changed} 处`)
          await refreshChapterDetail()
        } catch (error) {
          setDeslopError(String(error?.message ?? error))
        } finally {
          setDeslopApplying(false)
        }
      }

      const startEditing = () => {
        setDraftText(detail?.draft ?? detail?.final ?? '')
        setEditing(true)
      }

      const renderIssue = (issue, index) => {
        const paragraph = issue?.paragraph != null && Number.isFinite(Number(issue.paragraph)) ? Number(issue.paragraph) : null
        return h('div', {
          key: index,
          className: `nw-issue${paragraph != null ? ' clickable' : ''}`,
          title: paragraph != null ? '点击定位到对应段落' : undefined,
          onClick: paragraph != null ? () => jumpToParagraph(paragraph) : undefined,
        },
          h('span', { className: `nw-issue-dot ${issue.level}` }),
          h('span', { style: { flex: 1 } }, issue.message),
          paragraph != null ? h('span', { className: 'nw-issue-jump' }, `第 ${paragraph + 1} 段`) : null,
        )
      }

      useEffect(() => {
        const onKeyDown = (event) => {
          if (isTypingTarget(event.target)) return
            if (event.altKey && event.key === 'ArrowLeft' && previousChapter) {
            event.preventDefault()
            setSelected(previousChapter.number)
            return
          }
          if (event.altKey && event.key === 'ArrowRight' && nextChapter) {
            event.preventDefault()
            setSelected(nextChapter.number)
            return
          }
          if (event.ctrlKey || event.metaKey || event.altKey) return
          const key = String(event.key).toLowerCase()
          if (key === 'e' && hasDraft && !busy && !editing) {
            event.preventDefault()
            startEditing()
          } else if (key === 'a' && !busy) {
            event.preventDefault()
            runAudit()
          }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
      }, [selected, previousChapter?.number, nextChapter?.number, hasDraft, busy, editing])

      const saveManual = async () => {
        if (!draftText.trim()) return
        const result = await act('chapter-save-text', { number: selected, text: draftText })
        if (result) {
          setEditing(false)
          setToast('已保存；改动较大时点「更新摘要/状态」重新生成摘要')
        }
      }

      const batchWrite = async () => {
        if (!batchStart) return
        const result = await run('chapter-batch', { count: batchCount, fromChapter: batchStart }, { silent: true })
        if (!result?.results) return
        const ok = result.results.filter((item) => item.ok)
        const skipped = result.results.filter((item) => item.skipped)
        if (ok.length > 0) {
          setSelected(ok[0].number)
          setToast(`已生成 ${ok.map((item) => `第 ${item.number} 章`).join('、')}，请逐章审阅`)
        } else if (skipped.length > 0) {
          setToast('所选章节已有草稿，未重复生成')
        } else if (result.results.some((item) => item.cancelled)) {
          setToast('已取消')
        } else {
          setToast('没有生成新章节，请检查章纲是否已确认')
        }
      }

      const autoFixQa = async () => {
        const requestNumber = selected
        const result = await run('chapter-autofix', { number: requestNumber }, { silent: true })
        if (result) {
          const score = result.bestStyleScore ?? result.styleQa?.score ?? null
          const remaining = result.remainingIssues?.length ?? 0
          if (result.passed) {
            setToast(`修复通过${score != null ? `（风格分 ${score}）` : ''}`)
          } else if (result.keptBest) {
            setToast(`已保留最佳版本${score != null ? `（风格分 ${score}）` : ''}；仍有 ${remaining} 条提示，可手动处理`)
          } else {
            setToast(`修复完成，仍有 ${remaining} 条提示；可查看剩余问题或手动修改`)
          }
        }
        if (Number(selectedRef.current) !== Number(requestNumber)) return
        try {
          setDetail(await fetchProjectChapter(root, requestNumber))
        } catch {
          // parent error state covers failures
        }
      }

      const polishChapter = async (mode) => {
        if (!hasDraft) return
        const currentWords = Number(detail?.wordCount ?? 0) || 0
        const instructions = {
          润色: '只润色文字：保持情节、人物、事件顺序与对白内容不变，改善句式、词汇、节奏与画面感；不新增情节、不改事实。',
          扩写: `扩写到约 ${Math.max(1200, Math.round(currentWords * 1.3))} 字：保留现有情节与对白，补充场景、动作、感官细节；不新增事件。`,
          缩写: `压缩到约 ${Math.max(800, Math.round(currentWords * 0.7))} 字：保留关键情节与对白，删减重复、过场与冗余描写。`,
        }
        const result = await act('chapter-revise', { number: selected, instruction: instructions[mode] })
        if (result) setToast(`已${mode}（${result.wordCount ?? '—'} 字）`)
      }

      const runAudit = async () => {
        await act('chapter-audit', { number: selected })
      }

      const runCombinedReview = async () => {
        const requestNumber = selected
        const result = await run('chapter-review', { number: requestNumber }, { silent: true })
        if (!result || Number(selectedRef.current) !== Number(requestNumber)) return
        try {
          setDetail(await fetchProjectChapter(root, requestNumber))
        } catch {
          // parent error state covers failures
        }
        if (result.continuity) {
          setContinuity({ ...result.continuity, ai: true })
          setContinuitySelected(
            (result.continuity.issues ?? [])
              .map((issue, index) => (issue.level !== 'note' && !isContinuityApplied(result.continuity, issue) ? index : -1))
              .filter((index) => index >= 0),
          )
        }
      }

      const runContinuity = async (ai = false) => {
        const requestNumber = selected
        const result = await run(ai ? 'continuity-audit' : 'continuity-check', { number: requestNumber }, { silent: true })
        if (!result || Number(selectedRef.current) !== Number(requestNumber)) return
        setContinuity({ ...result, ai })
        setContinuitySelected(
          (result.issues ?? [])
            .map((issue, index) => (issue.level !== 'note' && !isContinuityApplied(result, issue) ? index : -1))
            .filter((index) => index >= 0),
        )
      }

      const generateSummary = async () => {
        const requestNumber = selected
        const result = await run('summarize-chapter', { number: requestNumber }, { silent: true })
        if (!result || Number(selectedRef.current) !== Number(requestNumber)) return
        setDetail((prev) => (prev ? { ...prev, summary: result } : prev))
      }

      const continuityAllIssues = continuity?.issues ?? []
      const continuitySelectable = continuityAllIssues
        .map((issue, index) => ({ issue, index }))
        .filter((item) => item.issue.level !== 'note')
      const continuitySelectedIssues = continuitySelectable
        .filter((item) => continuitySelected.includes(item.index))
        .map((item) => item.issue)

      const toggleContinuityIssue = (index) => {
        setContinuitySelected((prev) => (
          prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
        ))
      }

      const selectAllContinuity = () => setContinuitySelected(continuitySelectable.map((item) => item.index))
      const clearContinuitySelection = () => setContinuitySelected([])

      const fillContinuityInstruction = () => {
        if (continuitySelectedIssues.length === 0) {
          setToast('请先勾选要修订的问题')
          return
        }
        const lines = continuitySelectedIssues.map(
          (issue, index) => `${index + 1}. ${issue.message}${issue.advice ? `（建议：${issue.advice}）` : ''}`,
        )
        setInstruction((prev) => (prev.trim() ? `${prev}\n${lines.join('\n')}` : lines.join('\n')))
        setToast('已把选中项填入「本章/修订要求」输入框')
      }

      const reviseByContinuity = async () => {
        const issues = continuitySelectedIssues
        if (issues.length === 0) {
          setToast('请先勾选要修订的问题')
          return
        }
        if (!(await requestConfirm({ title: '按连续性意见修订', message: `将只按勾选的 ${issues.length} 条连续性问题修订本章，并生成新的修订版本（可回滚）。继续？`, confirmLabel: '修订' }))) return
        const instruction = [
          '请按以下连续性问题修订本章，保持文风、人设与已有情节事实：',
          ...issues.map((issue, index) => `${index + 1}. ${issue.message}${issue.advice ? `（建议：${issue.advice}）` : ''}`),
        ].join('\n')
        const keys = issues.map(continuityIssueKey)
        const result = await act('chapter-revise', { number: selected, instruction })
        if (!result) return
        const revision = result.revisionPath ?? result.path ?? null
        await run('continuity-mark', { number: selected, issues: keys, revision }, { silent: true }).catch(() => {})
        const applied = { ...(continuity?.applied ?? {}) }
        for (const key of keys) applied[key] = { at: new Date().toISOString(), revision }
        setContinuity((prev) => (prev ? { ...prev, applied } : prev))
        setContinuitySelected([])
        setToast(`已按 ${issues.length} 条意见修订；这些条目已标记为“已执行”`)
      }

      const loadContext = async () => {
        const requestNumber = selected
        setContextLoading(true)
        try {
          const preview = await fetchWritingContext(root, requestNumber)
          if (Number(selectedRef.current) === Number(requestNumber)) setContextPreview(preview)
        } catch (error) {
          setDetailError(String(error?.message ?? error))
        } finally {
          setContextLoading(false)
        }
      }

      const loadRevision = async (name) => {
        const requestNumber = selected
        setRevisionLoading(true)
        try {
          const revision = await fetchProjectRevision(root, requestNumber, name)
          if (Number(selectedRef.current) === Number(requestNumber)) setRevisionDetail(revision)
        } catch (error) {
          setDetailError(String(error?.message ?? error))
        } finally {
          setRevisionLoading(false)
        }
      }

      const writeNext = async () => {
        if (!nextChapter) return
        await run('chapter-draft', { number: nextChapter.number })
        setSelected(nextChapter.number)
      }

      const allOutlineChapters = (state.outline?.volumes ?? []).flatMap((volume) => volume.chapters ?? [])
      const foreshadowPlants = allOutlineChapters.flatMap((chapter) =>
        (chapter.foreshadow?.plant ?? []).map((text) => ({ chapter: Number(chapter.number), text: String(text) })),
      )
      const foreshadowPending = foreshadowPlants.filter((plant) =>
        !allOutlineChapters.some((chapter) =>
          Number(chapter.number) > plant.chapter &&
          (chapter.foreshadow?.payoff ?? []).some((text) => String(text).includes(plant.text.slice(0, Math.min(10, plant.text.length)))),
        ),
      )
      const missingPrereq = [
        state?.premise?.status !== 'confirmed' ? '构思未确认' : null,
        state?.style?.status !== 'confirmed' ? '文风未确认' : null,
        state?.bible?.status !== 'confirmed' ? '设定未确认' : null,
      ].filter(Boolean)
      const chapterRuns = (state.recentRuns ?? [])
        .filter((run) => Number(run.number) === Number(selected))
        .slice(0, 3)

      return h('div', null,
        (() => {
          const numbers = chapters.map((item) => Number(item.number)).filter((number) => Number.isFinite(number)).sort((a, b) => a - b)
          const first = numbers[0]
          const last = numbers[numbers.length - 1]
          const volumeId = volumeFilter !== 'all' ? volumeFilter : undefined
          const confirmChapter = async () => {
            if (!(await requestConfirm({ title: '确认本章章纲', message: `确认第 ${selected} 章章纲？`, confirmLabel: '确认' }))) return
            run('outline-commit', { fromChapter: selected, toChapter: selected }, { toast: `第 ${selected} 章章纲已确认` })
          }
          const activeVolume = volumes.find((volume) => volume.id === volumeFilter) ?? null
          return h('div', { className: 'nw-actions', style: { marginBottom: '8px', flexWrap: 'wrap' } },
            volumes.length > 1
              ? h('select', {
                  className: 'nw-input',
                  style: { width: '150px' },
                  value: volumeFilter,
                  title: '按卷筛选与操作',
                  onChange: (event) => setVolumeFilter(event.target.value),
                },
                  h('option', { value: 'all' }, `全部卷 · ${allChapters.length} 章`),
                  volumes.map((volume) => h('option', { key: volume.id, value: volume.id }, volume.title || '未命名卷')),
                )
              : null,
            activeVolume
              ? h('button', {
                  type: 'button',
                  className: 'nw-btn',
                  disabled: busy,
                  title: '编辑本卷目标（卷设置的一部分）',
                  onClick: () => onEditVolumeGoal?.(activeVolume),
                }, '卷设置')
              : null,
            activeVolume
              ? h('button', {
                  type: 'button',
                  className: 'nw-btn',
                  disabled: busy,
                  title: '按构思与上一卷末态生成本卷目标候选',
                  onClick: async () => {
                    const planned = await run('volume-plan', { volumeId: activeVolume.id }, { silent: true })
                    if (!planned?.candidates?.length) {
                      setToast('卷目标生成失败，可稍后重试或手动填写')
                      return
                    }
                    await run('volume-select', { volumeId: activeVolume.id, index: 0, candidates: planned.candidates }, { toast: `已生成卷目标：${planned.candidates[0].goal}` })
                  },
                }, '生成卷设定')
              : null,
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: outlineBusy || Boolean(lockMsg('outline-generate', { count: 3 })),
              title: '在现有章纲之后再生成 3 章',
              onClick: async () => {
                const result = await run('outline-generate', { count: 3, volumeId }, { silent: true })
                const gaps = Array.isArray(result?.requirementGaps) ? result.requirementGaps.length : 0
                setToast?.(gaps > 0 ? `已生成后 3 章章纲；写作要求自检发现 ${gaps} 条未落实（见大纲审查）` : '已生成后 3 章章纲')
                await offerBibleSupplement(result)
              },
            }, '生成后 3 章章纲'),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: outlineBusy || !Number.isFinite(Number(selected)) || Boolean(lockMsg('outline-generate', { fromChapter: selected, toChapter: selected })),
              title: '按现有要求重写本章章纲（会覆盖并重置为待确认）',
              onClick: async () => {
                const result = await run('outline-generate', { fromChapter: selected, toChapter: selected, regenerate: true, volumeId }, { silent: true })
                const gaps = Array.isArray(result?.requirementGaps) ? result.requirementGaps.length : 0
                setToast?.(gaps > 0 ? `第 ${selected} 章章纲已重写；写作要求自检发现 ${gaps} 条未落实（见大纲审查）` : `第 ${selected} 章章纲已重写`)
                await offerBibleSupplement(result)
              },
            }, '重生成本章章纲'),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy || Boolean(lockMsg('outline-audit', {})),
              title: '按当前设定与写作要求重新审核章纲（设定或要求变更后建议先重审）',
              onClick: () => run('outline-audit', {}, { toast: '已重审章纲，结果见大纲审查' }),
            }, '重审章纲'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: confirmChapter }, '确认本章章纲'),
            (state?.outlineAudit?.issues?.length ?? 0) > 0
              ? h('button', { type: 'button', className: 'nw-btn', disabled: busy, title: `大纲体检发现 ${state.outlineAudit.issues.length} 个问题`, onClick: () => run('outline-repair', {}, { toast: '已修复大纲问题' }) }, `修复大纲（${state.outlineAudit.issues.length}）`)
              : null,
            h('div', { style: { width: '1px', height: '20px', background: 'var(--dsw-alias-border-l1)', margin: '0 4px' } }),
          )
        })(),
        (state?.issues?.items?.length ?? 0) > 0
          ? h('div', { className: 'nw-card', style: { marginBottom: '8px', padding: '8px 12px' } },
              h('div', { className: 'nw-row' },
                h('span', null, `待处理（${state.issues.items.length}）`),
                h('span', { className: 'nw-muted' }, '规则 / 风格 / 连续性问题'),
                h('button', { type: 'button', className: 'nw-btn ghost', style: { marginLeft: 'auto' }, onClick: () => showIssuesModal?.() }, '查看全部'),
              ),
            )
          : null,
        proposals.length
          ? h('div', { className: 'nw-card', style: { marginBottom: '8px', padding: '10px 12px' } },
              h('div', { className: 'nw-row' },
                h('h3', { className: 'nw-h3', style: { margin: 0 } }, `待审阅改动（${proposals.length}）`),
                h('span', { className: 'nw-muted' }, '助手生成的写入不会直接落盘，接受后才保存'),
                h('button', { type: 'button', className: 'nw-btn ghost', style: { marginLeft: 'auto' }, onClick: reloadProposals }, '刷新'),
              ),
              proposals.map((proposal) => {
                const expanded = openProposal === proposal.id
                const before = proposal.kind === 'chapter-text' ? String(proposal.before ?? '') : JSON.stringify(proposal.before, null, 2)
                const after = proposal.kind === 'chapter-text' ? String(proposal.after ?? '') : JSON.stringify(proposal.after, null, 2)
                const oldParts = before.split(/\n+/).map((line) => line.trim()).filter(Boolean)
                const newParts = after.split(/\n+/).map((line) => line.trim()).filter(Boolean)
                const newSet = new Set(newParts)
                const oldSet = new Set(oldParts)
                const removed = oldParts.filter((line) => !newSet.has(line))
                const added = newParts.filter((line) => !oldSet.has(line))
                return h('div', { key: proposal.id, style: { borderTop: '1px dashed var(--dsw-alias-border-l1)', marginTop: '8px', paddingTop: '8px' } },
                  h('div', { className: 'nw-row' },
                    h('span', null, `${proposal.kind === 'chapter-text' ? '正文' : '章卡'} · 第 ${proposal.number} 章 · ${proposal.title ?? ''}`),
                    h('span', { className: 'nw-muted' }, `+${added.length} 段 / -${removed.length} 段`),
                    h('div', { className: 'nw-actions', style: { marginLeft: 'auto' } },
                      h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => setOpenProposal(expanded ? null : proposal.id) }, expanded ? '收起' : '查看 diff'),
                      h('button', {
                        type: 'button',
                        className: 'nw-btn',
                        onClick: async () => {
                          const result = await run('proposal-reject', { id: proposal.id }, { toast: '已拒绝对话' })
                          if (result) { setOpenProposal(null); reloadProposals() }
                        },
                      }, '拒绝'),
                      h('button', {
                        type: 'button',
                        className: 'nw-btn primary',
                        onClick: async () => {
                          const result = await run('proposal-apply', { id: proposal.id }, { silent: true })
                          if (result?.conflict) {
                            setToast('正文已被改动，提案未应用；请让助手基于最新正文重新生成')
                            return
                          }
                          if (result?.applied) {
                            setToast('已接受并写入')
                            // 章卡提案接受后刷新当前章详情，避免章卡仍显示旧值
                            if (proposal.kind === 'chapter-card' && Number.isFinite(Number(selected))) {
                              try {
                                setDetail(await fetchProjectChapter(root, selected))
                              } catch {
                                // 详情刷新失败不影响写入结果
                              }
                            }
                          }
                          setOpenProposal(null)
                          reloadProposals()
                        },
                      }, '接受'),
                    ),
                  ),
                  expanded
                    ? h('div', { className: 'nw-prop-diff' },
                        removed.map((line, index) => h('div', { key: `r${index}`, className: 'nw-prop-line del' }, `- ${line}`)),
                        added.map((line, index) => h('div', { key: `a${index}`, className: 'nw-prop-line add' }, `+ ${line}`)),
                      )
                    : null,
                )
              }),
            )
          : null,
        (() => {
          const current = (state?.issues?.items ?? []).filter((issue) => Number(issue.chapter) === Number(selected) && (issue.source === 'chapter' || issue.source === 'state'))
          if (current.length === 0) return null
          const issue = current[0]
          const action = issue.actions?.[0]
          return h('div', { className: 'nw-card', style: { marginBottom: '8px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
            h('span', { className: 'nw-muted', style: { flex: 1, minWidth: 0 } }, `${issue.type}：${issue.message}`),
            action ? h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => runIssueAction(action) }, action.label) : null,
          )
        })(),
        chapters.length === 0
          ? h(EmptyState, { title: '还没有可写的章节', desc: '先在大纲里生成并确认章纲。' })
          : h('div', null,
        h('div', { className: 'nw-tabs' },
          tabs.map((numberValue) => h('div', {
            key: numberValue,
            className: `nw-tab${Number(selected) === Number(numberValue) ? ' active' : ''}`,
            onClick: () => setSelected(numberValue),
          },
            h('span', null, `第 ${numberValue} 章`),
            h('button', {
              type: 'button',
              className: 'nw-tab-close',
              title: '关闭标签',
              onClick: (event) => { event.stopPropagation(); closeTab(numberValue) },
            }, '×'),
          )),
        ),
        h('div', { className: 'nw-workbench', ref: workbenchRef },
              h('div', { className: 'nw-list', ref: listRef },
                volumes.length > 1
                  ? h('div', { style: { marginBottom: '8px' } },
                      h('select', {
                        className: 'nw-input',
                        style: { marginBottom: '4px' },
                        value: volumeFilter,
                        onChange: (event) => setVolumeFilter(event.target.value),
                        'aria-label': '按卷筛选',
                      },
                        h('option', { value: 'all' }, `全部卷 · ${allChapters.length} 章`),
                        volumes.map((volume) => h('option', { key: volume.id, value: volume.id }, `${volume.title} · ${Number(volume.chapterCount ?? volume.chapters) || 0} 章`)),
                      ),
                      volumeFilter !== 'all'
                        ? h('button', {
                            type: 'button',
                            className: 'nw-btn',
                            disabled: busy,
                            onClick: async () => {
                              const pending = chapters.filter((item) => item.hasDraft && !item.hasFinal)
                              if (pending.length === 0) return
                              if (!(await requestConfirm({
                                title: '定稿本卷',
                                message: `将本卷 ${pending.length} 章草稿采纳为定稿（会生成摘要）？`,
                                confirmLabel: '定稿',
                              }))) return
                              run('chapter-approve-volume', { volumeId: volumeFilter }, { toast: '本卷草稿已定稿' })
                            },
                          }, `定稿本卷草稿（${chapters.filter((item) => item.hasDraft && !item.hasFinal).length}）`)
                        : null,
                      volumeFilter !== 'all' && chapters.some((item) => !item.hasDraft)
                        ? h('button', {
                            type: 'button',
                            className: 'nw-btn',
                            style: { marginTop: '4px' },
                            disabled: busy,
                            onClick: async () => {
                              const pending = chapters.filter((item) => !item.hasDraft)
                              if (pending.length === 0) return
                              const outlineVolume = (state.outline?.volumes ?? []).find((volume) => volume.id === volumeFilter)
                              const pendingNumbers = new Set(pending.map((item) => Number(item.number)))
                              const blocked = (outlineVolume?.chapters ?? []).filter(
                                (chapter) => pendingNumbers.has(Number(chapter.number)) && chapter.status !== 'confirmed',
                              )
                              if (blocked.length) {
                                setToast(`第 ${blocked.slice(0, 5).map((chapter) => chapter.number).join('、')} 章章纲未确认，请先在大纲确认`)
                                return
                              }
                              const count = Math.min(pending.length, 10)
                              if (!(await requestConfirm({
                                title: '写本卷剩余章',
                                message: `从第 ${pending[0].number} 章开始，本轮最多生成 ${count} 章？需要这些章纲已确认。`,
                                confirmLabel: '开始写',
                              }))) return
                              run('chapter-batch', {
                                fromChapter: pending[0].number,
                                chapterCount: count,
                              }, { toast: '本卷续写已开始' })
                            },
                          }, `写本卷剩余（${chapters.filter((item) => !item.hasDraft).length}）`)
                        : null,
                    )
                  : null,
                chapters.map((item) => {
                  const targetWords = Number(state.style?.fields?.chapterWords ?? item.wordBudget ?? 0) || 0
                  const words = Number(item.wordCount) || 0
                  const pct = targetWords > 0 ? Math.min(100, Math.round((words / targetWords) * 100)) : 0
                  const statusLabel = item.status === 'needs-review' ? '待人工' : item.status === 'manual' ? '手动编辑' : item.hasFinal ? '定稿' : item.hasDraft ? '草稿' : '待写'
                  return h('button', {
                    key: item.number,
                    type: 'button',
                    className: `nw-list-item${Number(selected) === Number(item.number) ? ' active' : ''}`,
                    onClick: () => setSelected(item.number),
                  },
                    h('span', { className: 'nw-list-num' }, String(item.number).padStart(2, '0')),
                    h('span', { className: 'nw-list-main' },
                      h('span', { className: 'nw-list-title' }, `${volumeFilter === 'all' && item.volumeTitle ? `${item.volumeTitle} · ` : ''}${item.title}`),
                      h('span', { className: 'nw-list-meta' },
                        `${words > 0 ? `${words} 字` : '未写'} · ${statusLabel}`
                        + `${item.qaStatus === 'fail' ? ' · 规则未过' : ''}`
                        + `${item.styleScore != null ? ` · 风格 ${item.styleScore}` : ''}`),
                    ),
                    h('span', { className: 'nw-list-bar', title: targetWords > 0 ? `目标 ${targetWords} 字 · ${pct}%` : '' },
                      h('span', { style: { width: `${pct}%` } }),
                    ),
                    h('span', {
                      className: 'nw-list-hover',
                      role: 'button',
                      title: '在大纲中查看本章',
                      onClick: (event) => {
                        event.stopPropagation()
                        onOpenOutline?.(item.number)
                      },
                    }, '纲'),
                  )
                }),
              ),
              h('div', {
                key: `pane-${selected}`,
                className: 'nw-pane nw-pane-scroll',
                ref: paneRef,
                onScroll: (event) => {
                  scrollPositions.current[`${root}:${selected}`] = event.currentTarget.scrollTop
                },
              },
                h('div', { className: 'nw-chapter-sticky' },
                  h('div', { className: 'nw-sticky-head' },
                    h('div', { className: 'nw-sticky-title' },
                      h('span', { className: 'nw-eyebrow', style: { display: 'block' } }, `第 ${selected ?? '—'} 章`),
                      h('span', { className: 'nw-sticky-name' }, detail?.chapter?.title ?? current?.title ?? ''),
                      h('span', { className: 'nw-muted', style: { fontSize: '11px' } },
                        `${Number(detail?.wordCount ?? 0) || 0} 字`,
                        Number(current?.wordBudget) > 0 ? ` · 目标 ${current.wordBudget}` : '',
                        detail?.revisions?.length ? ` · 修订 ${detail.revisions.length}` : '',
                      ),
                      detail?.meta?.finalStale && hasFinal
                        ? h('span', { className: 'nw-badge bad', style: { marginTop: '3px' } }, '摘要/状态待更新')
                        : null,
                    ),
                    h('div', { className: 'nw-sticky-nav' },
                      h('button', {
                        type: 'button',
                        className: 'nw-btn nw-page-btn',
                        title: previousChapter ? `上一章：${previousChapter.title ?? ''}（Alt+←）` : '已经是第一章',
                        disabled: !previousChapter,
                        onClick: () => previousChapter && setSelected(previousChapter.number),
                      }, '← 上一章'),
                      h('button', {
                        type: 'button',
                        className: 'nw-btn nw-page-btn',
                        title: nextChapter ? `下一章：${nextChapter.title ?? ''}（Alt+→）` : '已经是最后一章',
                        disabled: !nextChapter,
                        onClick: () => nextChapter && setSelected(nextChapter.number),
                      }, '下一章 →'),
                    ),
                  ),
                  h('div', { className: 'nw-sticky-actions' },
                    hasDraft ? h('button', { type: 'button', className: 'nw-btn', disabled: busy || editing, title: '编辑正文（E）', onClick: startEditing }, editing ? '编辑中' : '编辑') : null,
                    hasDraft ? h('span', { className: 'nw-sticky-sep' }) : null,
                    hasDraft ? h('button', { type: 'button', className: 'nw-btn', disabled: busy || !instruction.trim() || Boolean(lockMsg('chapter-revise', { number: selected })), title: lockMsg('chapter-revise', { number: selected }) ?? '按下方要求修订本章；润色/扩写/缩写也写在这里', onClick: async () => {
                      const result = await act('chapter-propose-revision', { number: selected, instruction }, { silent: true })
                      if (result?.id) {
                        setToast('修订已生成，请在「待审阅改动」里确认')
                        reloadProposals()
                      }
                    } }, '修订') : null,
                    hasDraft ? h('button', { type: 'button', className: 'nw-btn', disabled: busy, title: '一次跑规则质检、风格检测与 AI 连续性检查', onClick: runCombinedReview }, '审校') : null,
                    hasDraft ? h('button', { type: 'button', className: 'nw-btn', disabled: busy || Boolean(lockMsg('chapter-autofix', { number: selected })), title: lockMsg('chapter-autofix', { number: selected }) ?? undefined, onClick: autoFixQa }, `修复 ${fixRounds} 轮`) : null,
                    hasDraft ? h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy || Boolean(lockMsg('chapter-deslop', { number: selected })), title: lockMsg('chapter-deslop', { number: selected }) ?? '只改表达不改剧情，先预览改写结果', onClick: openDeslop }, '去 AI 味') : null,
                    hasDraft ? h('span', { className: 'nw-sticky-sep' }) : null,
                    hasDraft ? h('button', {
                      type: 'button',
                      className: 'nw-btn',
                      disabled: busy || Boolean(lockMsg('chapter-approve', { number: selected })),
                      title: lockMsg('chapter-approve', { number: selected }) ?? '按当前正文重新生成摘要与状态（编辑后建议点一次）',
                      onClick: () => act('chapter-approve', { number: selected }),
                    }, '更新摘要/状态') : null,
                    h(PrewriteButton, { number: selected, root, act, busy: chapterBusy(selected) }),
                    h('button', {
                      type: 'button',
                      className: hasDraft ? 'nw-btn' : 'nw-btn primary',
                      disabled: chapterBusy(selected) || detailLoading || detail?.chapter?.status !== 'confirmed' || Boolean(lockMsg('chapter-draft', { number: selected })),
                      title: (lockMsg('chapter-draft', { number: selected }) ?? (detail?.chapter?.status !== 'confirmed' ? '本章章纲尚未确认' : (hasDraft ? '按当前章纲重新生成草稿' : '生成本章草稿'))) + (missingPrereq.length ? `；前置未完成：${missingPrereq.join('、')}（仍可生成，但上下文会更弱）` : ''),
                      onClick: async () => {
                        const result = await act('chapter-draft', { number: selected, instruction: instruction || undefined })
                        if (result) await act('chapter-approve', { number: selected })
                      },
                    }, busy ? '生成中…' : (hasDraft ? '重新生成' : '生成正文')),
                    ),
                  h('div', { className: 'nw-sticky-actions nw-sticky-extra' },
                        h('button', { type: 'button', className: 'nw-btn', disabled: contextLoading, onClick: loadContext }, contextLoading ? '读取…' : '上下文'),
                        h('span', { className: 'nw-sticky-sep' }),
                        hasDraft && nextChapter ? h('button', { type: 'button', className: 'nw-btn', disabled: busy || Boolean(lockMsg('chapter-draft', { number: nextChapter.number })), title: lockMsg('chapter-draft', { number: nextChapter.number }) ?? undefined, onClick: writeNext }, `生成下一章（第 ${nextChapter.number} 章）`) : null,
                        batchStart ? h('button', { type: 'button', className: 'nw-btn', disabled: busy || !batchReady, title: batchReady ? `从第 ${batchStart} 章连续生成 ${batchCount} 章` : `第 ${batchStart} 章章纲尚未确认，请先在章节页确认`, onClick: batchWrite }, `连续写 ${batchCount} 章`) : null,
                        h('span', { className: 'nw-sticky-sep' }),
                        h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => paneRef.current?.scrollTo({ top: 0, behavior: 'smooth' }) }, '回到顶部'),
                        h('button', {
                          type: 'button',
                          className: 'nw-btn ghost',
                          onClick: async () => {
                            const text = detail?.draft || detail?.final || ''
                            if (!text) return
                            try {
                              await navigator.clipboard.writeText(text)
                              setToast('正文已复制')
                            } catch {
                              setToast('复制失败')
                            }
                          },
                        }, '复制正文'),
                        (() => {
                          const lastNumber = allChapters.reduce((max, item) => Math.max(max, Number(item.number) || 0), 0)
                          return Number(selected) === lastNumber && lastNumber > 0
                            ? h('button', {
                                type: 'button',
                                className: 'nw-btn danger',
                                disabled: busy || Boolean(lockMsg('chapters-delete-tail', {})),
                                title: lockMsg('chapters-delete-tail', {}) ?? undefined,
                                onClick: async () => {
                                  const preview = await run('chapters-delete-tail', { count: 1, dryRun: true }, { silent: true })
                                  if (!preview) return
                                  if (!(await requestConfirm({
                                    title: '删除本章',
                                    message: `将删除第 ${preview.from} 章（最后一章）的大纲，并同时删除它的正文、定稿、修订、摘要与状态快照，无法恢复。`,
                                    danger: true,
                                    confirmLabel: '删除',
                                  }))) return
                                  run('chapters-delete-tail', { count: 1 }, { toast: `已删除第 ${preview.from} 章` })
                                },
                              }, '删除本章（最后一章）')
                            : null
                        })(),
                  ),
                ),
                detail && detail.chapter?.status !== 'confirmed'
                  ? h('div', { className: 'nw-banner warn', style: { marginBottom: '10px' } },
                      h('span', { style: { flex: 1 } }, '本章章纲尚未确认，生成或重新生成草稿前需要先确认章纲。'),
                      h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || Boolean(lockMsg('outline-commit', { fromChapter: selected, toChapter: selected })), title: lockMsg('outline-commit', { fromChapter: selected, toChapter: selected }) ?? undefined, onClick: () => act('outline-commit', { fromChapter: selected, toChapter: selected }, { toast: '已确认本章章纲' }) }, '确认本章章纲'),
                    )
                  : null,
                deslopOpen
                  ? h('div', { className: 'nw-modal-backdrop', onClick: closeDeslop },
                      h('div', { className: 'nw-modal', style: { maxWidth: '760px' }, onClick: (event) => event.stopPropagation() },
                        h('div', { className: 'nw-row' },
                          h('h3', { className: 'nw-h3', style: { margin: 0 } }, `第 ${selected ?? '—'} 章 · 去 AI 味`),
                          deslopPreview ? h('span', { className: 'nw-muted' }, `${deslopPreview.wordCount ?? 0} 字`) : null,
                        ),
                        h('p', { className: 'nw-muted' }, '只改表达不改剧情，先预览改写结果；确认后再写入正文。'),
                        deslopPreview
                          ? h('div', null,
                              (deslopPreview.changes ?? []).length
                                ? h('div', { style: { marginTop: '6px' } },
                                    h('div', { className: 'nw-eyebrow' }, `改写 ${deslopPreview.changes.length} 处`),
                                    deslopPreview.changes.slice(0, 10).map((change, index) => h('div', { key: index, className: 'nw-issue' },
                                      h('span', { className: 'nw-issue-dot' }),
                                      h('span', null, `${change?.from ?? change?.before ?? ''} → ${change?.to ?? change?.after ?? ''}${change?.reason ? `（${change.reason}）` : ''}`),
                                    )),
                                  )
                                : h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '没有需要改写的片段。'),
                              h('div', { className: 'nw-muted', style: { marginTop: '6px' } },
                                `AI 味：${flavorText(deslopPreview.beforeAiFlavor)} → ${flavorText(deslopPreview.afterAiFlavor)}`),
                              h('textarea', {
                                className: 'nw-textarea',
                                readOnly: true,
                                style: { minHeight: '220px', maxHeight: '46vh', marginTop: '6px' },
                                value: deslopPreview.text ?? '',
                              }),
                            )
                          : null,
                        deslopError ? h('div', { className: 'nw-error', style: { marginTop: '6px' } }, deslopError) : null,
                        h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                          h('button', { type: 'button', className: 'nw-btn', disabled: deslopApplying || deslopLoading, onClick: closeDeslop }, '取消'),
                          deslopPreview
                            ? h('button', { type: 'button', className: 'nw-btn primary', disabled: deslopApplying, onClick: applyDeslop }, deslopApplying ? '应用中…' : '应用改写')
                            : h('button', { type: 'button', className: 'nw-btn primary', disabled: deslopLoading, onClick: previewDeslop }, deslopLoading ? '预览中…' : '预览'),
                        ),
                      ),
                    )
                  : null,
                h('div', { className: 'nw-card' },
                  h('div', { className: 'nw-field' },
                    h('label', { className: 'nw-label' }, '本章/修订要求（可留空）'),
                    h('textarea', { className: 'nw-textarea', value: instruction, disabled: busy, placeholder: '例如：润色文字 / 扩写到 3000 字 / 缩写到 1500 字 / 开头更冷硬 / 加强章末钩子', onChange: (event) => setInstruction(event.target.value) }),
                    instruction.trim()
                      ? h('div', { className: 'nw-actions', style: { marginTop: '4px' } },
                          h('button', {
                            type: 'button',
                            className: 'nw-btn ghost',
                            onClick: async () => {
                              try {
                                await navigator.clipboard.writeText(instruction)
                                setToast('修订要求已复制')
                              } catch {
                                setToast('复制失败')
                              }
                            },
                          }, '复制修订要求'),
                        )
                      : null,
                    h('div', { className: 'nw-muted', style: { marginTop: '4px', color: proseHighEffort ? 'var(--dsw-alias-state-warn-primary)' : undefined } },
                      `正文模型：${proseModelLabel} · 思考：${effortLabel(proseEffort) || '自动（低）'}${proseHighEffort ? ' · 建议改为关闭/低' : ''}`,
                    ),
                  ),
                  contextPreview
                    ? h('div', { className: 'nw-card', style: { marginTop: '10px', background: 'var(--dsw-alias-bg-layer-1)' } },
                        h('div', { className: 'nw-row' },
                          h('h3', { className: 'nw-h3' }, '本章上下文'),
                          h('span', { className: 'nw-muted' }, `约 ${contextPreview.context.meta?.estimatedTokens ?? 0} tokens · ${contextPreview.context.meta?.chars ?? 0} 字符`),
                          h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => setContextPreview(null) }, '关闭'),
                        ),
                        h('div', { className: 'nw-muted' },
                          `角色 ${contextPreview.context.meta?.counts?.characters ?? 0} · 规则 ${contextPreview.context.meta?.counts?.rules ?? 0} · 最近 ${contextPreview.context.meta?.counts?.recent ?? 0} 章 · 摘要 ${contextPreview.context.meta?.counts?.summaryHistory ?? 0} 条 · 相关摘要 ${contextPreview.context.meta?.counts?.relevantSummaries ?? 0} 条 · 上章结尾 ${contextPreview.context.meta?.counts?.previousTailChars ?? 0} 字 · 未回收伏笔 ${contextPreview.context.meta?.counts?.foreshadowing ?? 0} 条`,
                        ),
                        contextPreview.context.meta?.truncated
                          ? h('div', { className: 'nw-banner warn', style: { marginTop: '6px' } }, '上下文超出字符预算，已按优先级裁剪低价值条目。')
                          : null,
                        (() => {
                          const ctx = contextPreview.context ?? {}
                          const bible = ctx.bible ?? {}
                          const names = (list) => (Array.isArray(list) ? list.map((item) => item?.name).filter(Boolean).join('、') : '')
                          const rows = []
                          const row = (label, value) => rows.push(h('div', { key: label, className: 'nw-context-row' },
                            h('span', { className: 'nw-muted' }, label),
                            h('span', null, String(value)),
                          ))
                          if (ctx.premise?.title) row('故事', `${ctx.premise.title}${ctx.premise.protagonist ? ` · 主角 ${ctx.premise.protagonist}` : ''}`)
                          if (bible.characters?.length) row('角色', names(bible.characters))
                          if (bible.locations?.length) row('地点', names(bible.locations))
                          if (bible.rules?.length) row('规则', `${bible.rules.length} 条`)
                          if (bible.factions?.length) row('势力', names(bible.factions))
                          if (bible.items?.length) row('物品', names(bible.items))
                          if (ctx.relations?.length) row('关系', ctx.relations.map((item) => `${item.from}-${item.to}（${item.type}）`).join('、'))
                          if (ctx.summaryHistory?.length) row('最近摘要', ctx.summaryHistory.map((item) => `第 ${item.number ?? '?'} 章`).join('、'))
                          if (ctx.relevantSummaries?.length) row('相关摘要', `${ctx.relevantSummaries.length} 条`)
                          if (ctx.foreshadowing?.length) row('未回收伏笔', `${ctx.foreshadowing.length} 条`)
                          if (ctx.foreshadowingDue?.length) row('本章要回收', String(ctx.foreshadowingDue.join('；')).slice(0, 200))
                          if (ctx.timeline?.length) row('时间线', `${ctx.timeline.length} 条`)
                          if (ctx.references?.length) row('资料', ctx.references.map((item) => item.title).filter(Boolean).join('、'))
                          if (ctx.continuity?.previousTail) row('上一章结尾', `${String(ctx.continuity.previousTail).length} 字`)
                          if (ctx.notes?.length) row('作者备注', `${ctx.notes.length} 条`)
                          return rows.length > 0
                            ? h('div', { style: { marginTop: '8px', display: 'grid', gap: '4px' } }, rows)
                            : h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '上下文为空')
                        })(),
                        h('div', { className: 'nw-actions', style: { marginTop: '6px' } },
                          h('button', {
                            type: 'button',
                            className: 'nw-btn ghost',
                            onClick: async () => {
                              try {
                                await navigator.clipboard.writeText(JSON.stringify(contextPreview.context, null, 2))
                                setToast('上下文 JSON 已复制')
                              } catch {
                                setToast('复制失败')
                              }
                            },
                          }, '复制上下文 JSON'),
                        ),
                      )
                    : null,
                  needsReview
                    ? h('div', { className: 'nw-banner warn', style: { marginTop: '10px' } },
                        `${detail?.meta?.keptBest ? '已保留质检分数最高的版本；' : ''}自动修复后仍有 ${remainingIssues.length} 条问题，建议再点「多轮修复」继续，或手动改选中的段落。`,
                      )
                    : null,
                  h('div', { className: 'nw-card nw-qa-card', style: { marginTop: '12px', marginBottom: 0, background: 'var(--dsw-alias-bg-layer-1)' } },
                    h('div', { className: 'nw-row', style: { alignItems: 'flex-start' } },
                      h('div', null,
                        h('div', { className: 'nw-eyebrow' }, '质检'),
                        h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } },
                          h('span', { className: `nw-badge ${qa ? (qa.status === 'pass' ? 'ok' : qa.status === 'warn' ? 'cur' : 'bad') : ''}` }, qa ? `质检 ${displayStatus(qa.status)}` : '质检未检测'),
                          h('span', { className: `nw-badge ${styleQa ? (styleQa.status === 'pass' ? 'ok' : styleQa.status === 'warn' ? 'cur' : 'bad') : ''}` }, styleQa ? `AI ${styleQa.score ?? '—'}` : 'AI 未检测'),
                          needsReview ? h('span', { className: 'nw-badge bad' }, '待人工') : null,
                          h('span', { className: 'nw-muted' }, `${qa?.metrics?.chars ?? (text ? text.replace(/\s+/g, '').length : 0)} 字`),
                        ),
                      ),
                    ),
                    h('div', { className: 'nw-muted', style: { marginTop: '6px' } },
                      `自动执行：${autoFixOn ? '开' : '关'} · 多轮修复 ${fixRounds} 轮 · 通过线 ${stylePassScore} 分（在项目设置里调整）`,
                    ),
                    h('details', { className: 'nw-qa-details' },
                      h('summary', { className: 'nw-qa-summary-line' },
                        `查看质检详情 · ${(qa?.issues?.length ?? 0) + (styleQa?.issues?.length ?? 0)} 条问题`,
                      ),
                      h('div', { className: 'nw-qa-grid' },
                      h('div', { className: 'nw-qa-block' },
                        h('div', { className: 'nw-qa-label' }, '规则质检'),
                        qa
                          ? h('div', { className: 'nw-qa-metrics' }, `${qa.metrics?.chars ?? 0} 字 · ${qa.metrics?.paragraphs ?? 0} 段 · 目标 ${qa.metrics?.targetWords ?? 0}`)
                          : h('div', { className: 'nw-muted' }, '还没有检测。'),
                        (qa?.issues ?? []).slice(0, 8).map((issue, index) => renderIssue(issue, index)),
                      ),
                      h('div', { className: 'nw-qa-block' },
                        h('div', { className: 'nw-qa-label' }, 'AI 风格'),
                        styleQa
                          ? h('div', { className: 'nw-qa-score' }, String(styleQa.score ?? '—'), h('span', null, '/100'))
                          : h('div', { className: 'nw-muted' }, '还没有检测。'),
                        styleQa?.summary ? h('div', { className: 'nw-muted', style: { marginTop: '2px' } }, styleQa.summary) : null,
                        styleQa?.llmError
                          ? h('div', { className: 'nw-muted', style: { marginTop: '2px', color: 'var(--dsw-alias-state-warn-primary)' } }, `LLM 审稿失败：${styleQa.llmError}`)
                          : null,
                        styleQa?.aiFlavor
                          ? h('div', { style: { marginTop: '4px' } },
                              h('div', { className: 'nw-qa-label' }, `AI 味：${styleQa.aiFlavor.level ?? '—'} · ${styleQa.aiFlavor.score ?? '—'}/100`),
                              (Array.isArray(styleQa.aiFlavor.markers) ? styleQa.aiFlavor.markers : []).slice(0, 5).map((marker, index) =>
                                h('div', { key: index, className: 'nw-issue' },
                                  h('span', { className: 'nw-issue-dot' }),
                                  h('span', null, `${marker?.type ?? '标记'} · ${marker?.quote ?? ''}${marker?.word ? `（${marker.word}）` : ''}`),
                                ),
                              ),
                            )
                          : null,
                        (styleQa?.issues ?? []).slice(0, 8).map((issue, index) => renderIssue(issue, index)),
                      ),
                    ),
                  ),
                ),
                  h('div', { className: 'nw-card', style: { marginTop: '12px', marginBottom: 0 } },
                    h('div', { className: 'nw-row' },
                      h('h3', { className: 'nw-h3' }, '能力变化'),
                      h('span', { className: 'nw-muted' }, `${powerChanges.length} 条`),
                    ),
                    powerChanges.length
                      ? h('div', { style: { marginTop: '4px' } },
                          powerChanges.map((change, index) => h('div', { key: index, className: 'nw-issue' }, h('span', null, change))),
                        )
                      : h('div', { className: 'nw-muted' }, '本章未登记能力变化。可在「设定 → 能力 → 按章能力变化」里补。'),
                  ),
                  ((detail?.chapter?.foreshadow?.payoff ?? []).length > 0 || foreshadowPending.length > 0)
                    ? h('div', { className: 'nw-card', style: { marginTop: '12px', marginBottom: 0 } },
                        h('div', { className: 'nw-row' },
                          h('h3', { className: 'nw-h3' }, '伏笔提醒'),
                          h('span', { className: 'nw-muted' }, `未回收 ${foreshadowPending.length} 条`),
                        ),
                        (detail?.chapter?.foreshadow?.payoff ?? []).length
                          ? h('div', { className: 'nw-issue' },
                              h('span', { className: 'nw-issue-dot pass' }),
                              h('span', { style: { flex: 1 } }, `本章应回收：${(detail.chapter.foreshadow.payoff ?? []).join('；')}`),
                            )
                          : null,
                        foreshadowPending.length
                          ? h('div', { style: { marginTop: '4px' } },
                              foreshadowPending.slice(-8).map((item, index) =>
                                h('div', { key: index, className: 'nw-issue' },
                                  h('span', { className: 'nw-issue-dot warn' }),
                                  h('button', { type: 'button', className: 'nw-issue-jump', onClick: () => onOpenOutline?.(item.chapter) }, `第 ${item.chapter} 章`),
                                  h('span', { style: { flex: 1 } }, item.text),
                                ),
                              ),
                            )
                          : null,
                      )
                    : null,
                  h('div', { className: 'nw-card', style: { marginTop: '12px', marginBottom: 0 } },
                    h('div', { className: 'nw-row' },
                      h('h3', { className: 'nw-h3' }, '连续性与摘要'),
                      continuity
                        ? h('span', { className: `nw-badge ${continuity.status === 'pass' ? 'ok' : continuity.status === 'warn' ? 'cur' : 'bad'}` },
                            continuity.ai ? `AI 检查 ${continuity.status === 'pass' ? '通过' : '有问题'}` : `本地检查 ${continuity.status === 'pass' ? '通过' : '注意'}`,
                          )
                        : null,
                    ),
                    h('p', { className: 'nw-muted' },
                      detail?.summary?.summary ?? detail?.meta?.summary ?? '还没有本章摘要；定稿时会自动生成，也可以现在补。',
                    ),
                    h('div', { className: 'nw-actions' },
                      h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: generateSummary }, detail?.summary?.summary ? '重新生成摘要' : '生成摘要'),
                      h('span', { className: 'nw-muted', style: { alignSelf: 'center' } }, '规则、风格与连续性统一走顶部「审校」'),
                    ),
                    continuitySelectable.length > 0
                      ? h('div', null,
                          h('div', { className: 'nw-actions', style: { marginTop: '6px' } },
                            h('span', { className: 'nw-muted', style: { alignSelf: 'center' } }, `已勾选 ${continuitySelectedIssues.length} / ${continuitySelectable.length} 条`),
                            h('button', { type: 'button', className: 'nw-btn ghost', onClick: selectAllContinuity }, '全选'),
                            h('button', { type: 'button', className: 'nw-btn ghost', onClick: clearContinuitySelection }, '清空'),
                            h('button', {
                              type: 'button',
                              className: 'nw-btn primary',
                              disabled: busy || !hasDraft || continuitySelectedIssues.length === 0,
                              title: '只按勾选的条目修订，生成可回滚的新版本',
                              onClick: reviseByContinuity,
                            }, `按勾选的 ${continuitySelectedIssues.length} 条修订`),
                            h('button', {
                              type: 'button',
                              className: 'nw-btn',
                              disabled: busy || continuitySelectedIssues.length === 0,
                              title: '把勾选条目追加到「本章/修订要求」输入框，可先编辑再修订',
                              onClick: fillContinuityInstruction,
                            }, '填入修订要求'),
                          ),
                          h('details', { className: 'nw-qa-details' },
                            h('summary', { className: 'nw-qa-summary-line' }, '查看将发送的修订要求（未勾选的不含）'),
                            continuitySelectedIssues.length
                              ? h('pre', { className: 'nw-pre' }, continuitySelectedIssues.map((issue, index) => `${index + 1}. ${issue.message}${issue.advice ? `（建议：${issue.advice}）` : ''}`).join('\n'))
                              : h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, '还没有勾选问题。'),
                          ),
                        )
                      : null,
                    continuity
                      ? h('div', { style: { marginTop: '8px' } },
                          continuity.issues?.length
                            ? continuity.issues.slice(0, 12).map((issue, index) =>
                                h('div', { key: index, className: 'nw-issue' },
                                  issue.level !== 'note'
                                    ? h('input', {
                                        type: 'checkbox',
                                        checked: continuitySelected.includes(index),
                                        title: '勾选后才会纳入本次修订',
                                        onChange: () => toggleContinuityIssue(index),
                                      })
                                    : h('span', { style: { width: '13px' } }),
                                  h('span', { className: `nw-issue-dot ${issue.level === 'error' ? 'error' : issue.level === 'note' ? 'pass' : 'warn'}` }),
                                  h('span', { style: { flex: 1 } },
                                    issue.message,
                                    issue.advice ? h('span', { className: 'nw-muted' }, ` · 建议：${issue.advice}`) : null,
                                  ),
                                  isContinuityApplied(continuity, issue)
                                    ? h('span', { className: 'nw-badge ok', title: '已按此条修订过' }, '已执行')
                                    : null,
                                  issue.chapter ? h('button', {
                                    type: 'button',
                                    className: 'nw-issue-jump',
                                    onClick: () => setSelected(issue.chapter),
                                  }, `第 ${issue.chapter} 章`) : null,
                                ),
                              )
                            : h('div', { className: 'nw-muted' }, '没有发现明显的连续性问题。'),
                        )
                      : null,
                  ),

                  chapterRuns.length
                    ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } },
                        '本章最近运行：',
                        chapterRuns.map((run) =>
                          h('button', {
                            key: run.runId,
                            type: 'button',
                            className: 'nw-btn ghost',
                            style: { marginLeft: '4px' },
                            onClick: async () => {
                              const detail = await run('run-detail', { runId: run.runId }, { silent: true })
                              if (detail) setRunDetail(detail)
                            },
                          }, `${kindLabel(run.kind)}${run.createdAt ? ` ${String(run.createdAt).slice(11, 16)}` : ''}`),
                        ),
                      )
                    : null,
                  runDetail ? h(RunDetailModal, { detail: runDetail, onClose: () => setRunDetail(null), setToast }) : null,
                  (detail?.revisions ?? []).length
                    ? h('div', { className: 'nw-card', style: { marginTop: '12px', marginBottom: 0, background: 'var(--dsw-alias-bg-layer-1)' } },
                        h('div', { className: 'nw-row' },
                          h('h3', { className: 'nw-h3' }, '修订历史'),
                          h('span', { className: 'nw-muted' }, `${detail.revisions.length} 个版本`),
                        ),
                        h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' } },
                          detail.revisions.slice(0, 10).map((name) =>
                            h('button', {
                              key: name,
                              type: 'button',
                              className: `nw-btn${revisionDetail?.name === name ? ' primary' : ''}`,
                              disabled: revisionLoading,
                              onClick: () => loadRevision(name),
                            }, name.replace(/\.md$/, '').replace(/^[a-z]+-/, '')),
                          ),
                        ),
                        revisionLoading ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '读取版本…') : null,
                        h('div', { className: 'nw-actions', style: { marginTop: '6px' } },
                          h('button', {
                            type: 'button',
                            className: 'nw-btn ghost',
                            disabled: busy,
                            onClick: async () => {
                              const preview = await run('chapter-clear-revisions', { number: selected, keep: 5, dryRun: true }, { silent: true })
                              if (!preview) return
                              if (!preview.remove) {
                                setToast('没有需要清理的旧版本')
                                return
                              }
                              if (!(await requestConfirm({
                                title: '清理旧版本',
                                message: `将删除 ${preview.remove} 个旧版本（共 ${preview.total} 个，保留最近 5 个），删除后无法恢复。`,
                                danger: true,
                                confirmLabel: '清理',
                              }))) return
                              run('chapter-clear-revisions', { number: selected, keep: 5 }, { toast: '已清理旧版本' })
                            },
                          }, '清理旧版本（保留 5）'),
                        ),
                        revisionDetail
                          ? h('div', null,
                              h('div', { className: 'nw-row', style: { marginTop: '8px' } },
                                h('span', { className: 'nw-muted' }, `对比：${revisionDetail.name}`),
                                h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => act('chapter-restore', { number: selected, name: revisionDetail.name }) }, '恢复这个版本'),
                              ),
                              h('div', { className: 'nw-diff' },
                                diffLines(revisionDetail.text, revisionDetail.current).map((op, index) =>
                                  h('div', { key: index, className: `nw-diff-line ${op.type}` }, `${op.type === 'add' ? '+ ' : op.type === 'del' ? '- ' : '  '}${op.text}`),
                                ),
                              ),
                            )
                          : null,
                      )
                    : null,
                  detailLoading
                    ? h('div', { className: 'nw-empty' }, '读取章节…')
                    : detailError
                      ? h('div', { className: 'nw-banner warn', style: { marginTop: '12px' } }, detailError)
                      : editing
                        ? h('div', { className: 'nw-editor' },
                            h('div', { className: 'nw-row', style: { marginTop: '6px' } },
                              h('h3', { className: 'nw-h3' }, '手动编辑正文'),
                              h('span', { className: 'nw-muted' }, `${draftText.replace(/\s+/g, '').length} 字`),
                            ),
                            h('div', { className: 'nw-actions' },
                              h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || !draftText.trim(), onClick: saveManual }, '保存正文'),
                              h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => setEditing(false) }, '取消'),
                              h('span', { className: 'nw-muted', style: { alignSelf: 'center' } }, 'Ctrl/Cmd+S 保存；会归档旧稿并清空旧质检'),
                            ),
                            h('textarea', {
                              className: 'nw-editor-textarea',
                              style: readerStyle,
                              value: draftText,
                              onChange: (event) => setDraftText(event.target.value),
                              onKeyDown: (event) => {
                                if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
                                  event.preventDefault()
                                  saveManual()
                                }
                              },
                            }),
                          )
                        : text
                          ? h('div', { className: 'nw-reading' },
                            h('div', { className: 'nw-reader-tools' },
                              h('span', { className: 'nw-muted' }, '字号'),
                              h('select', {
                                className: 'nw-input nw-reader-select',
                                value: reader.size || 'm',
                                onChange: (event) => setReader((value) => ({ ...value, size: event.target.value })),
                              },
                                [['s', '小'], ['m', '中'], ['l', '大'], ['xl', '特大']].map(([value, label]) => h('option', { key: value, value }, label)),
                              ),
                              h('span', { className: 'nw-muted' }, '字体'),
                              h('select', {
                                className: 'nw-input nw-reader-select',
                                value: reader.font || 'serif',
                                onChange: (event) => setReader((value) => ({ ...value, font: event.target.value })),
                              },
                                [['serif', '衬线'], ['sans', '黑体']].map(([value, label]) => h('option', { key: value, value }, label)),
                              ),
                              h('span', { className: 'nw-muted' }, '行高'),
                              h('select', {
                                className: 'nw-input nw-reader-select',
                                value: reader.lh || 'normal',
                                onChange: (event) => setReader((value) => ({ ...value, lh: event.target.value })),
                              },
                                [['tight', '紧凑'], ['normal', '标准'], ['loose', '宽松']].map(([value, label]) => h('option', { key: value, value }, label)),
                              ),
                            ),
                            h('div', { className: 'nw-manuscript', style: readerStyle },
                              paragraphs.map((paragraph, index) =>
                                h('p', { key: index, 'data-para': index }, paragraph),
                              ),
                            ),
                          )
                        : h('div', { className: 'nw-empty', style: { marginTop: '12px' } }, '还没有正文。点上面的「生成本章草稿」。'),
                ),
              ),
            )),
      )
    }

    function WritingButton(props) {
      const sessionId = props?.sessionId
      const [visible, setVisible] = useState(false)
      useEffect(() => {
        let alive = true
        if (!sessionId) { setVisible(false); return undefined }
        fetchState(sessionId)
          .then((state) => { if (alive) setVisible(Boolean(state.initialized || state.preset === 'novel-writer')) })
          .catch(() => { if (alive) setVisible(false) })
        return () => { alive = false }
      }, [sessionId])
      if (!sessionId || !visible) return null
      return h('button', {
        type: 'button',
        className: 'nw-btn',
        title: '在右侧打开写作台',
        onClick: () => { if (rightController) rightController.openTab(TAB_KIND) },
      }, h(BookIcon), '写作台')
    }

    const STEP_LABELS = { project: '项目', premise: '构思', style: '文风', bible: '设定', outline: '大纲', chapters: '章节' }
    // 文风模板分组顺序：服务端模板对象带 group 字段（用户模板为「自定义」），前端只负责排序与展示。
    const STYLE_GROUP_ORDER = ['古风', '网文', '通用', '现代', '科幻', '自定义']
    const styleGroupRank = (group) => {
      const index = STYLE_GROUP_ORDER.indexOf(String(group ?? ''))
      return index < 0 ? STYLE_GROUP_ORDER.length : index
    }
    const STYLE_SENTENCE_LABELS = { short: '短句为主', mixed: '长短混合', long: '长句为主' }
    const STYLE_PARAGRAPH_LABELS = { short: '短段', medium: '中等段落', long: '长段' }

    const KIND_LABELS = {
      'premise.candidates': '构思候选',
      'inspiration.generate': '灵感',
      'deconstruct.analyze': '拆书',
      'deconstruct.structure': '拆书·结构',
      'deconstruct.characters': '拆书·人物设定',
      'deconstruct.technique': '拆书·技法',
      'bible.generate': '生成设定',
      'bible.generate.missing': '补全设定',
      'chapter.style-audit': '风格审稿',
      'chapter.qa-fix': '质检修复',
      'chapter.draft': '生成草稿',
      'chapter.manual': '手动编辑',
      'chapter.summary': '章节摘要',
      'chapter.continuity': '连续性检查',
      'outline.audit': '大纲审查',
      'outline.repair': '大纲修复',
      'model.empty': '空响应',
      'model.fallback': '模型降级',
      'model.error': '模型错误',
    }
    const kindLabel = (kind) => KIND_LABELS[kind] ?? kind ?? '—'

    const TASK_ACTION_LABELS = {
      'chapter-draft': '生成草稿',
      'chapter-revise': '按意见修订',
      'chapter-rewrite-preview': '生成重写预览',
      'chapter-fix': '单轮修复',
      'chapter-autofix': '多轮修复',
      'chapter-audit': '规则质检',
      'chapter-review': '统一审校',
      'chapter-style-audit': '风格审稿',
      'chapter-approve': '定稿',
      'summarize-chapter': '生成摘要',
      'summarize-missing': '补全摘要',
      'continuity-check': '连续性检查',
      'continuity-audit': 'AI 连续性检查',
      'volume-create': '新建卷',
      'volume-update': '更新卷',
      'volume-delete': '删除卷',
      'chapter-move': '移动章节',
      'snapshot-create': '创建项目快照',
      'restore-snapshot': '恢复项目快照',
      'chapter-batch': '连续写章',
      'chapter-restore': '恢复版本',
      'chapter-save-text': '保存正文',
      'outline-generate': '生成章纲',
      'outline-regenerate': '重生成章纲',
      'outline-commit': '确认章纲',
      'outline-audit': '大纲审查',
      'outline-repair': '大纲修复',
      'premise-chat-save': '保存构思对话',
      'premise-restore-batch': '恢复候选批次',
      'bible-generate': '生成设定',
      'bible-commit': '确认设定',
      'premise-candidates': '生成构思',
      'premise-commit': '确认构思',
      'style-apply': '套用文风',
      'style-commit': '确认文风',
      'export-manuscript': '导出',
      'import-manuscript': '导入',
    }

    function taskLabel(action, params = {}) {
      const number = Number(params?.number ?? params?.fromChapter)
      const label = TASK_ACTION_LABELS[action] ?? action
      return Number.isFinite(number) && number > 0 ? `第 ${number} 章 · ${label}` : label
    }

    function flattenOutline(outline) {
      return (outline?.volumes ?? []).flatMap((volume) =>
        (volume.chapters ?? []).map((chapter) => ({
          ...chapter,
          volumeId: chapter.volumeId ?? volume.id,
          volumeTitle: volume.title,
        })),
      )
    }

    const STAGE_LABELS = {
      queued: '排队',
      start: '启动',
      context: '组装上下文',
      generating: '生成',
      writing: '生成正文',
      preview: '生成预览',
      saving: '写入',
      qa: '规则质检',
      auditing: '风格审稿',
      summary: '生成摘要',
      fixing: '修复',
      done: '完成',
    }
    const NEXT_LABELS = { init: '初始化项目', premise: '确认构思', style: '确认文风', bible: '确认设定', outline: '生成并确认章纲', draft: '生成章节草稿（下一步）' }
    const MODEL_TASKS = [
      { id: 'premise', label: '构思', group: '创作前段' },
      { id: 'bible', label: '设定', group: '创作前段' },
      { id: 'outline', label: '章纲', group: '创作前段' },
      { id: 'draft', label: '正文草稿', prose: true, group: '正文' },
      { id: 'revise', label: '正文修订', prose: true, group: '正文' },
      { id: 'fix', label: '质检修复', prose: true, group: '正文' },
      { id: 'audit', label: '风格审稿', group: '质检与连续性' },
      { id: 'summary', label: '章节摘要', group: '质检与连续性' },
      { id: 'continuity', label: '连续性检查', group: '质检与连续性' },
    ]

    const STATUS_LABELS = {
      confirmed: '已确认',
      candidate: '待确认',
      missing: '未设置',
      approved: '已定稿',
      revised: '已修订',
      'needs-review': '待人工',
      manual: '手动编辑',
      drafted: '草稿',
      draft: '草稿',
      planned: '待写',
      pass: '通过',
      warn: '注意',
      fail: '未通过',
      running: '进行中',
      pending: '待处理',
    }

    function displayStatus(status) {
      if (status === undefined || status === null || status === '') return ''
      return STATUS_LABELS[String(status)] ?? String(status)
    }

    const EFFORT_LABELS = { off: '关闭', low: '低', medium: '中', high: '高', max: '最高', xhigh: '极高' }

    function effortLabel(effort) {
      if (effort === undefined || effort === null || effort === '') return ''
      return EFFORT_LABELS[String(effort)] ?? String(effort)
    }

    function statusClass(status) {
      if (status === 'confirmed') return 'ok'
      if (status === 'candidate') return 'cur'
      if (status === 'stale') return 'bad'
      return ''
    }

    function stepStatus(state, id) {
      if (!state) return ''
      if (id === 'project') return state.initialized ? 'confirmed' : 'candidate'
      if (!state.initialized) return ''
      if (id === 'premise') return state.stage?.premise ?? ''
      if (id === 'style') return state.stage?.style ?? ''
      if (id === 'bible') return state.stage?.bible ?? ''
      if (id === 'outline') return state.stage?.outline === 'confirmed' ? 'confirmed' : 'candidate'
      if (id === 'chapters') return (state.stage?.chapters ?? 0) > 0 ? 'confirmed' : ''
      return ''
    }

    function defaultTab(state) {
      if (!state?.initialized) return 'project'
      const next = state.workflow?.next
      if (next === 'premise') return 'premise'
      if (next === 'style') return 'style'
      if (next === 'bible') return 'bible'
      if (next === 'outline') return 'outline'
      if (next === 'draft') return 'chapters'
      return 'project'
    }

    function InitView({ state, run, busy }) {
      return h('div', null,
        h(StepIntro, {
          eyebrow: 'Start',
          title: '建立你的写作项目',
          desc: '把当前目录变成一个可长期维护的小说项目：构思、文风、章纲和后续草稿都会有自己的位置。',
        }),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '初始化将创建'),
          h('p', { className: 'nw-p' }, '初始化会创建 story/ 目录与项目标识，之后每一步都会成为可回到的固定流程。'),
          h('div', { className: 'nw-muted', style: { wordBreak: 'break-all' } }, state.cwd),
          h('ul', { className: 'nw-guide' },
            h('li', null, '将创建：项目标识、构思、文风契约、章纲、设定索引、状态快照'),
            h('li', null, '已存在的文件不会被覆盖；可以重复执行'),
            h('li', null, '初始化后，写作台会记住这个工作区'),
          ),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn primary block', disabled: busy, onClick: () => run('init', {}, { toast: '写作项目已初始化' }) },
              busy ? '初始化中…' : '初始化写作项目'),
          ),
        ),
      )
    }

    const PROMPT_PROSE_TASKS = ['draft', 'revise', 'fix']

    function normalizePromptDraft(config) {
      const source = config && typeof config === 'object' ? config : {}
      return {
        enabled: Boolean(source.enabled),
        position: source.position === 'prefix' ? 'prefix' : 'suffix',
        tasks: Array.isArray(source.tasks) ? source.tasks : [...PROMPT_PROSE_TASKS],
        text: typeof source.text === 'string' ? source.text : '',
      }
    }

    function SystemPromptsEditor({ state, run, busy, setToast, inline }) {
      const catalog = state.promptCatalog?.prompts ?? []
      const GROUP_LABELS = {
        premise: '构思',
        bible: '设定',
        outline: '大纲',
        chapter: '正文',
        review: '审校',
        craft: '技法',
        data: '数据',
        other: '其他',
        style: '文风',
      }
      const GROUP_ORDER = ['premise', 'bible', 'outline', 'chapter', 'review', 'craft', 'data', 'other', 'style']
      const groupOf = (entry) => String(entry?.group ?? entry?.category ?? 'other')
      const availableGroups = GROUP_ORDER.filter((group) => catalog.some((entry) => groupOf(entry) === group))
      const unknownGroups = [...new Set(catalog.map((entry) => groupOf(entry)).filter((group) => !GROUP_ORDER.includes(group)))]
      const [groupFilter, setGroupFilter] = useState('all')
      const [preview, setPreview] = useState(null)
      const [refPreview, setRefPreview] = useState(null)
      const visibleCatalog = groupFilter === 'all' ? catalog : catalog.filter((entry) => groupOf(entry) === groupFilter)
      const togglePreview = async (entry) => {
        if (!entry?.key) return
        if (preview?.key === entry.key) {
          setPreview(null)
          return
        }
        setPreview({ key: entry.key, loading: true, data: null, error: '', tab: 'current' })
        try {
          const data = await run('prompt-preview', { key: entry.key }, { silent: true })
          if (!data) {
            setPreview({ key: entry.key, loading: false, data: null, error: '读取预览失败', tab: 'current' })
            setToast?.('读取预览失败')
            return
          }
          setPreview({ key: entry.key, loading: false, data, error: '', tab: 'current' })
        } catch (error) {
          setPreview({ key: entry.key, loading: false, data: null, error: String(error?.message ?? error), tab: 'current' })
        }
      }
      const [values, setValues] = useState({})
      const [importOpen, setImportOpen] = useState(false)
      const [importText, setImportText] = useState('')
      useEffect(() => {
        const next = {}
        for (const entry of catalog) next[entry.key] = entry.content ?? ''
        setValues(next)
      }, [catalog.map((entry) => `${entry.key}:${entry.hash}`).join(',')])
      const exportPrompts = async () => {
        const data = await run('prompt-catalog-export', {}, { silent: true })
        if (!data) return
        try {
          await navigator.clipboard.writeText(JSON.stringify(data, null, 2))
          setToast?.('提示词包已复制到剪贴板')
        } catch {
          setToast?.('复制失败，可从运行日志查看导出内容')
        }
      }
      const importPrompts = async () => {
        let data = null
        try {
          data = JSON.parse(importText)
        } catch {
          setToast?.('导入失败：不是有效 JSON')
          return
        }
        const result = await run('prompt-catalog-import', { data }, { toast: '提示词包已导入' })
        if (result) {
          setImportOpen(false)
          setImportText('')
        }
      }
      return h('div', inline ? null : { className: 'nw-card' },
        h('div', { className: 'nw-row' },
          h('h3', { className: 'nw-h3' }, '提示词模板'),
          h('div', { className: 'nw-actions', style: { margin: 0 } },
            h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: exportPrompts }, '导出提示词包'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => setImportOpen(true) }, '导入提示词包'),
          ),
        ),
        h('p', { className: 'nw-muted' }, '每个模板显示默认/已覆盖状态；可预览、单独保存或恢复默认。留空恢复内置默认。'),
        catalog.length === 0
          ? h('p', { className: 'nw-muted' }, '当前没有可用的提示词目录，刷新项目状态后再试。')
          : h('div', null,
              h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' } },
                [['all', '全部']]
                  .concat(availableGroups.map((group) => [group, GROUP_LABELS[group] ?? group]))
                  .concat(unknownGroups.map((group) => [group, group]))
                  .map(([value, label]) =>
                    h('button', {
                      key: value,
                      type: 'button',
                      className: groupFilter === value ? 'nw-btn primary' : 'nw-btn ghost',
                      onClick: () => setGroupFilter(value),
                    }, label),
                  ),
              ),
              visibleCatalog.length === 0
                ? h('p', { className: 'nw-muted' }, '该分类下没有模板。')
                : visibleCatalog.map((entry) =>
              h('details', { key: entry.key, className: 'nw-card', style: { marginTop: '8px' }, open: entry.customized },
                h('summary', { className: 'nw-qa-summary-line' },
                  `${entry.label} · ${entry.category}`,
                  entry.customized ? h('span', { className: 'nw-badge ok', style: { marginLeft: '6px' } }, '已覆盖') : null,
                  entry.defaultUpdated ? h('span', { className: 'nw-badge cur', style: { marginLeft: '6px' } }, '默认已更新') : null,
                  Number.isFinite(Number(entry.revision)) ? h('span', { className: 'nw-badge', style: { marginLeft: '6px' } }, `v${entry.revision}`) : null,
                ),
                h('p', { className: 'nw-muted', style: { marginTop: '6px' } }, entry.description ?? ''),
                entry.defaultUpdated
                  ? h('div', { className: 'nw-banner warn', style: { marginTop: '6px', alignItems: 'center' } },
                      h('span', { style: { flex: 1 } },
                        `内置默认已更新${Number.isFinite(Number(entry.revision)) ? `（当前 v${entry.revision}）` : ''}，你保存的版本基于${Number.isFinite(Number(entry.baseRevision)) ? ` v${entry.baseRevision}` : '旧版'}；可继续用你的版本，或改用新版默认。`),
                      h('button', {
                        type: 'button',
                        className: 'nw-btn',
                        disabled: busy,
                        onClick: () => run('system-prompt-reset', { key: entry.key }, { toast: '已改用新版默认' }),
                      }, '改用新版默认'),
                    )
                  : null,
                h('textarea', {
                  className: 'nw-textarea',
                  style: { minHeight: '110px', marginTop: '6px' },
                  value: values[entry.key] ?? '',
                  disabled: busy,
                  placeholder: '留空使用内置默认',
                  onChange: (event) => setValues((prev) => ({ ...prev, [entry.key]: event.target.value })),
                }),
                h('div', { className: 'nw-actions' },
                  h('button', {
                    type: 'button',
                    className: 'nw-btn primary',
                    disabled: busy,
                    onClick: () => run('prompt-catalog-save', { key: entry.key, content: values[entry.key] ?? '' }, { toast: `${entry.label}已保存` }),
                  }, '保存这条'),
                  h('button', {
                    type: 'button',
                    className: 'nw-btn',
                    disabled: busy || !entry.customized,
                    onClick: () => run('prompt-catalog-reset', { key: entry.key }, { toast: `${entry.label}已恢复默认` }),
                  }, '恢复默认'),
                  h('button', {
                    type: 'button',
                    className: 'nw-btn ghost',
                    disabled: busy,
                    onClick: () => togglePreview(entry),
                  }, preview?.key === entry.key ? '收起预览' : '预览'),
                ),
                preview?.key === entry.key
                  ? h('div', { style: { marginTop: '6px', border: '1px solid var(--dsw-alias-border-l1)', borderRadius: '8px', padding: '8px' } },
                      preview.loading
                        ? h('div', { className: 'nw-muted' }, '读取预览中…')
                        : preview.error
                          ? h('div', { className: 'nw-error' }, preview.error)
                          : h('div', null,
                              h('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' } },
                                h('span', { className: preview.data?.customized ? 'nw-badge ok' : 'nw-badge' }, preview.data?.customized ? '已覆盖' : '默认'),
                                Number.isFinite(Number(preview.data?.revision)) ? h('span', { className: 'nw-badge' }, `v${preview.data.revision}`) : null,
                                preview.data?.customized && Number.isFinite(Number(preview.data?.baseRevision))
                                  ? h('span', { className: 'nw-muted' }, `基于 v${preview.data.baseRevision}`)
                                  : null,
                              ),
                              preview.data?.customized
                                ? h('div', { className: 'nw-actions', style: { marginTop: '4px' } },
                                    h('button', { type: 'button', className: preview.tab === 'default' ? 'nw-btn primary' : 'nw-btn ghost', onClick: () => setPreview((prev) => (prev ? { ...prev, tab: 'default' } : prev)) }, '默认版本'),
                                    h('button', { type: 'button', className: preview.tab === 'current' ? 'nw-btn primary' : 'nw-btn ghost', onClick: () => setPreview((prev) => (prev ? { ...prev, tab: 'current' } : prev)) }, '当前版本'),
                                  )
                                : null,
                              h('pre', { className: 'nw-pre', style: { maxHeight: '260px', overflow: 'auto', whiteSpace: 'pre-wrap', marginTop: '4px' } },
                                preview.tab === 'default' ? (preview.data?.defaultText ?? '') : (preview.data?.currentText ?? '')),
                              Array.isArray(preview.data?.variables) && preview.data.variables.length
                                ? h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, `占位符：${preview.data.variables.map((item) => `{{${item}}}`).join('、')}`)
                                : null,
                              preview.data?.variablesHint ? h('div', { className: 'nw-muted', style: { marginTop: '2px' } }, preview.data.variablesHint) : null,
                            ),
                    )
                  : null,
                entry.customized
                  ? h('details', { style: { marginTop: '6px' } },
                      h('summary', { className: 'nw-qa-summary-line' }, '查看内置默认'),
                      h('pre', { className: 'nw-pre', style: { maxHeight: '180px', overflow: 'auto' } }, entry.default),
                    )
                  : null,
              ),
                ),
            ),
        importOpen
          ? h('div', { className: 'nw-modal-backdrop', onClick: () => setImportOpen(false) },
              h('div', { className: 'nw-modal', onClick: (event) => event.stopPropagation() },
                h('div', { className: 'nw-eyebrow' }, '导入提示词包'),
                h('p', { className: 'nw-muted' }, '粘贴导出的 JSON；只导入已知模板 key，未知 key 会忽略。'),
                h('textarea', {
                  className: 'nw-textarea',
                  style: { minHeight: '220px', marginTop: '8px' },
                  value: importText,
                  onChange: (event) => setImportText(event.target.value),
                }),
                h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'nw-btn', onClick: () => setImportOpen(false) }, '取消'),
                  h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || !importText.trim(), onClick: importPrompts }, '导入'),
                ),
              ),
            )
          : null,
      )
    }

    function StructureStats({ state }) {
      const chapters = state.chapters ?? []
      const volumes = state.outline?.volumes ?? []
      const castCount = new Map()
      const plants = []
      const payoffs = []
      for (const volume of volumes) {
        for (const chapter of volume.chapters ?? []) {
          for (const name of chapter.cast ?? []) castCount.set(name, (castCount.get(name) ?? 0) + 1)
          for (const text of chapter.foreshadow?.plant ?? []) plants.push({ chapter: Number(chapter.number), text: String(text) })
          for (const text of chapter.foreshadow?.payoff ?? []) payoffs.push({ chapter: Number(chapter.number), text: String(text) })
        }
      }
      const topCast = [...castCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)
      const paid = plants.filter((plant) =>
        payoffs.some((payoff) => payoff.chapter > plant.chapter && payoff.text.includes(plant.text.slice(0, Math.min(10, plant.text.length)))),
      )
      const rate = plants.length ? Math.round((paid.length / plants.length) * 100) : 0
      const volumeStats = volumes.map((volume) => {
        const numbers = new Set((volume.chapters ?? []).map((chapter) => Number(chapter.number)))
        const words = chapters
          .filter((chapter) => numbers.has(Number(chapter.number)))
          .reduce((sum, chapter) => sum + (Number(chapter.wordCount) || 0), 0)
        return { title: volume.title, count: numbers.size, words }
      })
      return h('div', { className: 'nw-card' },
        h('h3', { className: 'nw-h3' }, '结构统计'),
        h('div', { className: 'nw-muted', style: { marginTop: '4px' } },
          `伏笔回收率 ${rate}%（${paid.length}/${plants.length}）`),
        h('div', { className: 'nw-muted', style: { marginTop: '4px' } },
          volumeStats.length
            ? volumeStats.map((item) => `${item.title || '未命名卷'}：${item.count} 章 / ${item.words} 字`).join('；')
            : '还没有卷'),
        h('div', { style: { marginTop: '6px' } },
          h('div', { className: 'nw-result-label' }, '出场 Top'),
          topCast.length
            ? topCast.map(([name, count]) => h('div', { key: name, className: 'nw-result-item' }, `· ${name}：${count} 章`))
            : h('div', { className: 'nw-muted' }, '还没有章纲。'),
        ),
      )
    }

    function HealthCheck({ state, goTo, run, busy }) {
      const bible = state.bible ?? {}
      const chapters = (state.outline?.volumes ?? []).flatMap((volume) => volume.chapters ?? [])
      const chapterStats = state.chapters ?? []
      const relations = state.relations?.relations ?? []
      const names = new Set((bible.characters ?? []).map((character) => character.name))
      const issues = []
      const unconfirmed = chapters.filter((chapter) => chapter.status !== 'confirmed')
      if (unconfirmed.length) {
        issues.push({
          level: 'warn',
          message: `${unconfirmed.length} 章章纲未确认（第 ${unconfirmed.slice(0, 8).map((chapter) => chapter.number).join('、')} 章）`,
          tab: 'outline',
        })
      }
      const missingFields = chapters.filter((chapter) =>
        ['goal', 'conflict', 'turn', 'outcome', 'hook'].some((key) => !String(chapter[key] ?? '').trim()),
      )
      if (missingFields.length) {
        issues.push({ level: 'warn', message: `${missingFields.length} 章章纲缺必填字段（goal/conflict/turn/outcome/hook）`, tab: 'outline' })
      }
      const drafted = chapterStats.filter((item) => item.hasDraft && !item.hasFinal)
      const staleFinals = chapterStats.filter((item) => item.hasFinal && item.finalStale)
      if (staleFinals.length) {
        issues.push({
          level: 'note',
          message: `${staleFinals.length} 章定稿落后于草稿（定稿待更新）`,
          tab: 'chapters',
        })
      }
      if (drafted.length) {
        issues.push({ level: 'note', message: `${drafted.length} 章有草稿未定稿`, tab: 'chapters' })
      }
      const badRelations = relations.filter((relation) => !names.has(relation.from) || !names.has(relation.to))
      if (badRelations.length) {
        issues.push({ level: 'warn', message: `${badRelations.length} 条关系引用了不存在的角色`, tab: 'bible' })
      }
      const overWords = chapterStats.filter((item) => {
        const chapter = chapters.find((entry) => Number(entry.number) === Number(item.number))
        const target = Number(chapter?.wordBudget ?? 0)
        return target > 0 && Number(item.wordCount) > target * 1.45
      })
      if (overWords.length) {
        issues.push({ level: 'note', message: `${overWords.length} 章字数超目标 45%`, tab: 'chapters' })
      }
      const noSummary = chapterStats.filter((item) => item.hasDraft && !String(item.summary ?? '').trim())
      if (noSummary.length) {
        issues.push({ level: 'note', message: `${noSummary.length} 章有草稿但没有摘要`, tab: 'chapters' })
      }
      const latest = chapters.reduce((max, chapter) => Math.max(max, Number(chapter.number) || 0), 0)
      const plants = []
      const payoffs = []
      for (const chapter of chapters) {
        for (const text of chapter.foreshadow?.plant ?? []) plants.push({ chapter: Number(chapter.number), text: String(text) })
        for (const text of chapter.foreshadow?.payoff ?? []) payoffs.push({ chapter: Number(chapter.number), text: String(text) })
      }
      const staleForeshadow = plants.filter((plant) =>
        !payoffs.some((payoff) => payoff.chapter > plant.chapter && payoff.text.includes(plant.text.slice(0, Math.min(10, plant.text.length)))) &&
        latest - plant.chapter > 8,
      )
      if (staleForeshadow.length) {
        issues.push({
          level: 'warn',
          message: `${staleForeshadow.length} 条伏笔超过 8 章未回收（第 ${[...new Set(staleForeshadow.map((plant) => plant.chapter))].slice(0, 8).join('、')} 章埋设）`,
          tab: 'bible',
        })
      }
      issues.sort((a, b) => (a.level === 'warn' ? 0 : 1) - (b.level === 'warn' ? 0 : 1))
      const displayIssues = Array.isArray(state.health?.issues) ? state.health.issues : issues
      const healthError = state.health?.error ?? null
      const orphansIssue = displayIssues.find((issue) => issue.key === 'orphans') ?? null
      return h('div', { className: 'nw-card' },
        h('div', { className: 'nw-row' },
          h('h3', { className: 'nw-h3' }, '数据健康'),
          h('span', { className: `nw-badge ${displayIssues.some((issue) => issue.level === 'warn') ? 'cur' : 'ok'}` },
            displayIssues.length ? `${displayIssues.length} 项` : '正常'),
        ),
        healthError
          ? h('div', { className: 'nw-banner warn', style: { marginTop: '6px' } }, `健康检查失败：${healthError}`)
          : null,
        displayIssues.length
          ? h('div', { style: { marginTop: '6px' } },
              displayIssues.map((issue, index) =>
                h('div', { key: index, className: 'nw-issue' },
                  h('span', { className: `nw-issue-dot ${issue.level === 'warn' ? 'warn' : 'pass'}` }),
                  h('span', { style: { flex: 1 } }, issue.message),
                  h('button', { type: 'button', className: 'nw-issue-jump', onClick: () => goTo?.(issue.tab) }, '去处理'),
                ),
              ),
            )
          : h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '没有发现明显问题。'),
        noSummary.length
          ? h('div', { className: 'nw-actions', style: { marginTop: '6px', flexWrap: 'wrap', rowGap: '6px' } },
              h('button', {
                type: 'button',
                className: 'nw-btn',
                disabled: busy,
                onClick: () => run('summarize-missing', {}, { toast: '已补全缺失摘要' }),
              }, `补全缺失摘要（${noSummary.length}）`),
            )
          : null,
        drafted.length
          ? h('div', { className: 'nw-actions', style: { marginTop: '6px', flexWrap: 'wrap', rowGap: '6px' } },
              h('button', {
                type: 'button',
                className: 'nw-btn',
                disabled: busy,
                onClick: async () => {
                  if (!(await requestConfirm({
                    title: '批量定稿',
                    message: `将 ${drafted.length} 章草稿采纳为定稿（会逐章生成摘要，可能较慢）？`,
                    confirmLabel: '开始定稿',
                  }))) return
                  run('chapter-approve-all', {}, { toast: '已批量定稿' })
                },
              }, `批量定稿（${drafted.length}）`),
            )
          : null,
        badRelations.length
          ? h('div', { className: 'nw-actions', style: { marginTop: '6px', flexWrap: 'wrap', rowGap: '6px' } },
              h('button', {
                type: 'button',
                className: 'nw-btn danger',
                disabled: busy,
                onClick: async () => {
                  if (!(await requestConfirm({
                    title: '清理坏关系',
                    message: `删除 ${badRelations.length} 条引用不存在角色的关系？`,
                    danger: true,
                  }))) return
                  const clean = relations.filter((relation) => names.has(relation.from) && names.has(relation.to))
                  run('relations-save', {
                    relations: clean,
                    positions: state.relations?.positions ?? {},
                  }, { toast: '已清理坏关系' })
                },
              }, `清理坏关系（${badRelations.length}）`),
            )
          : null,
        staleFinals.length
          ? h('div', { className: 'nw-actions', style: { marginTop: '6px', flexWrap: 'wrap', rowGap: '6px' } },
              h('button', {
                type: 'button',
                className: 'nw-btn',
                disabled: busy,
                onClick: async () => {
                  if (!(await requestConfirm({
                    title: '刷新过期定稿',
                    message: `第 ${staleFinals.slice(0, 8).map((item) => item.number).join('、')} 章定稿落后于草稿，重新采纳为定稿？`,
                    confirmLabel: '刷新',
                  }))) return
                  run('chapter-approve-stale', {}, { toast: '已刷新过期定稿' })
                },
              }, `刷新过期定稿（${staleFinals.length}）`),
            )
          : null,
        orphansIssue
          ? h('div', { className: 'nw-actions', style: { marginTop: '6px', flexWrap: 'wrap', rowGap: '6px' } },
              h('button', {
                type: 'button',
                className: 'nw-btn danger',
                disabled: busy,
                onClick: async () => {
                  if (!(await requestConfirm({
                    title: '清理孤立文件',
                    message: `删除 ${orphansIssue.count} 个孤立章节目录/状态文件？`,
                    danger: true,
                  }))) return
                  run('clean-orphans', {}, { toast: '孤立文件已清理' })
                },
              }, `清理孤立文件（${orphansIssue.count}）`),
            )
          : null,
        state.health?.generatedAt
          ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, `检查于 ${String(state.health.generatedAt).slice(11, 16)}`)
          : null,
        unconfirmed.length
          ? h('div', { className: 'nw-actions', style: { marginTop: '6px', flexWrap: 'wrap', rowGap: '6px' } },
              h('button', {
                type: 'button',
                className: 'nw-btn',
                disabled: busy,
                onClick: async () => {
                  if (!(await requestConfirm({
                    title: '确认章纲',
                    message: `确认全部 ${unconfirmed.length} 章待确认章纲？`,
                    confirmLabel: '确认',
                  }))) return
                  run('outline-commit', {}, { toast: '章纲已确认' })
                },
              }, `确认全部章纲（${unconfirmed.length}）`),
            )
          : null,
      )
    }

    /*
     * 写作技法库：Host 在生成正文/修订时按任务与指令自动挑 1–2 张卡片注入；
     * 这里只做卡片浏览、预览与自动注入开关，不触发注入。
     */
    /*
     * 技法卡片正文分节：行首【标题】为分节，其余行归入当前节。
     * 没有分节标题（用户自定义卡片）时回退整段文本。
     */
    function parseCraftBody(body) {
      const text = String(body ?? '').replace(/\r\n?/g, '\n')
      if (!text.trim()) return { sections: [], fallback: '' }
      const headingPattern = /^\s*【([^】]+)】\s*(.*)$/
      const sections = []
      let current = null
      for (const line of text.split('\n')) {
        const match = headingPattern.exec(line)
        if (match) {
          if (current) sections.push(current)
          current = { title: match[1].trim(), lines: [] }
          if (match[2].trim()) current.lines.push(match[2].trim())
          continue
        }
        if (current) current.lines.push(line)
      }
      if (current) sections.push(current)
      if (sections.length === 0) return { sections: [], fallback: text.trim() }
      return {
        sections: sections
          .map((section) => ({ title: section.title, text: section.lines.join('\n').trim() }))
          .filter((section) => section.title || section.text),
        fallback: '',
      }
    }
    function craftSectionKind(title) {
      const value = String(title ?? '')
      if (value.includes('反例') || value.includes('不要这样写')) return 'counter'
      if (value.includes('自检')) return 'selfcheck'
      if (value.includes('适用')) return 'fit'
      return 'normal'
    }
    function craftFitSummary(body, limit = 60) {
      const parsed = parseCraftBody(body)
      const fit = parsed.sections.find((section) => craftSectionKind(section.title) === 'fit')
      const text = String(fit?.text ?? '').replace(/\s+/g, ' ').trim()
      if (!text) return ''
      return text.length > limit ? `${text.slice(0, limit)}…` : text
    }
    function renderCraftBody(body) {
      const parsed = parseCraftBody(body)
      if (parsed.sections.length === 0) {
        return parsed.fallback
          ? h('pre', { className: 'nw-pre', style: { maxHeight: '240px', overflow: 'auto', whiteSpace: 'pre-wrap', margin: 0 } }, parsed.fallback)
          : null
      }
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '320px', overflow: 'auto' } },
        parsed.sections.map((section, index) => {
          const kind = craftSectionKind(section.title)
          if (kind === 'counter') {
            return h('div', {
              key: index,
              style: {
                background: 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent)',
                border: '1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent)',
                borderRadius: '8px',
                padding: '6px 8px',
              },
            },
              h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' } },
                h('span', { className: 'nw-label', style: { margin: 0, color: 'var(--dsw-alias-state-error-primary)' } }, section.title),
                h('span', { className: 'nw-badge bad' }, '不要这样写'),
              ),
              section.text ? h('div', { className: 'nw-muted', style: { whiteSpace: 'pre-wrap' } }, section.text) : null,
            )
          }
          if (kind === 'selfcheck') {
            return h('div', { key: index },
              h('div', { className: 'nw-label', style: { margin: 0 } }, section.title),
              section.text ? h('div', { className: 'nw-muted', style: { whiteSpace: 'pre-wrap', fontStyle: 'italic' } }, section.text) : null,
            )
          }
          if (kind === 'fit') {
            return h('div', { key: index },
              h('div', { className: 'nw-label', style: { margin: 0 } }, section.title),
              section.text ? h('div', { style: { whiteSpace: 'pre-wrap' } }, section.text) : null,
            )
          }
          return h('div', { key: index },
            h('div', { className: 'nw-label', style: { margin: 0 } }, section.title),
            section.text ? h('div', { style: { whiteSpace: 'pre-wrap' } }, section.text) : null,
          )
        }),
      )
    }

    /*
     * 技能库：内置技法（随插件提供、只能开关）+ 导入技能（可删除、同名覆盖内置）。
     * 预览沿用技法卡片分节渲染（反例警示 / 自检斜体 / 无分节回退整段）。
     */
    function SkillsLibraryCard({ state, run, busy, setToast, inline }) {
      const [skills, setSkills] = useState(() => (Array.isArray(state.skills) ? state.skills : []))
      const [loading, setLoading] = useState(false)
      const [preview, setPreview] = useState(null)
      const [importOpen, setImportOpen] = useState(false)
      const [importPath, setImportPath] = useState('')
      const [importError, setImportError] = useState('')
      const [importing, setImporting] = useState(false)
      const [importScope, setImportScope] = useState('project')
      const [refPreview, setRefPreview] = useState(null)
      const refreshSkills = async (showToast = false) => {
        setLoading(true)
        try {
          const data = await run('skills-list', {}, { silent: true })
          const list = Array.isArray(data?.skills) ? data.skills : Array.isArray(data) ? data : null
          if (list) setSkills(list)
          if (showToast) setToast?.('技能库已刷新')
        } catch {
          // 读取失败保留旧列表
        } finally {
          setLoading(false)
        }
      }
      useEffect(() => {
        refreshSkills(false)
      }, [])
      const toggleSkill = (skill) => {
        if (!skill?.name || skill.source !== 'builtin') return
        const enabled = skill.enabled === false
        setSkills((prev) => prev.map((item) => (item?.name === skill.name ? { ...item, enabled } : item)))
        run('skill-toggle', { name: skill.name, enabled }, { toast: enabled ? '已启用技能' : '已停用技能' })
      }
      const removeSkill = async (skill) => {
        if (!skill?.name || !skill.canDelete) return
        const scope = scopeOf(skill)
        if (!(await requestConfirm({ title: '删除技能', message: `删除${scopeLabel(scope)}技能「${skill.name}」？删除后 AI 不会再读取它。`, danger: true, confirmLabel: '删除' }))) return
        try {
          await run('skill-delete', { name: skill.name, scope }, { silent: true, throwOnError: true })
          setToast?.('技能已删除')
          await refreshSkills(false)
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        }
      }
      const readSkill = async (skill) => {
        if (!skill?.name) return
        const scope = scopeOf(skill)
        const key = `${scope}:${skill.name}`
        if (preview?.key === key) {
          setPreview(null)
          return
        }
        setPreview({ key, loading: true, body: '', error: null })
        const data = await run('skill-read', { name: skill.name, scope }, { silent: true })
        if (!data) {
          setPreview({ key, loading: false, body: '', error: '读取失败' })
          setToast?.('读取技能失败')
          return
        }
        const body = typeof data === 'string' ? data : String(data.body ?? data.content ?? '')
        setPreview({ key, loading: false, body, error: null })
      }
      const openImport = () => {
        setImportOpen(true)
        setImportError('')
        setImportPath('')
      }
      const closeImport = () => {
        if (importing) return
        setImportOpen(false)
        setImportError('')
      }
      const doImport = async () => {
        const path = importPath.trim()
        if (!path || importing) return
        setImporting(true)
        setImportError('')
        try {
          await run('skill-import', { path, scope: importScope }, { silent: true, throwOnError: true })
          setImportOpen(false)
          setImportPath('')
          setToast?.(`技能已导入（${importScope === 'global' ? '全局' : '项目'}）`)
          await refreshSkills(false)
        } catch (error) {
          setImportError(String(error?.message ?? error))
        } finally {
          setImporting(false)
        }
      }
      const scopeOf = (skill) => {
        const scope = String(skill?.scope ?? '')
        if (scope === 'builtin' || scope === 'project' || scope === 'global') return scope
        return skill?.source === 'builtin' ? 'builtin' : 'project'
      }
      const scopeLabel = (scope) => (scope === 'global' ? '全局' : scope === 'builtin' ? '内置' : '项目')
      const scopeBadge = (skill) => {
        const scope = scopeOf(skill)
        return h('span', { className: scope === 'builtin' ? 'nw-badge' : 'nw-badge ok' }, scopeLabel(scope))
      }
      return h('div', inline ? null : { className: 'nw-card' },
        h('div', { className: 'nw-row' },
          h('h3', { className: 'nw-h3' }, '技能库'),
          h('span', { className: 'nw-muted' }, `${skills.length} 个技能`),
          h('div', { className: 'nw-actions', style: { margin: 0 } },
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || importing, onClick: openImport }, '导入技能'),
            h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy || loading, onClick: () => refreshSkills(true) }, loading ? '刷新中…' : '刷新'),
          ),
        ),
        h('p', { className: 'nw-muted' }, '内置技法随插件提供，只能开关；项目/全局导入技能可删除；助手只加载内置 + 项目/全局导入技能，不加载 DSH 公共技能。'),
        skills.length === 0
          ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, loading ? '正在读取技能库…' : '还没有技能。')
          : h('div', { style: { marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' } },
              skills.map((skill) => {
                const tags = Array.isArray(skill?.tags) ? skill.tags.map((tag) => String(tag ?? '')).filter(Boolean).slice(0, 4) : []
                const expanded = preview?.key === `${scopeOf(skill)}:${skill?.name}`
                return h('div', { key: skill?.name, className: 'nw-field', style: { margin: 0, padding: '8px 10px', border: '1px solid var(--dsw-alias-border-l1)', borderRadius: '10px' } },
                  h('div', { className: 'nw-row' },
                    h('div', { style: { minWidth: 0, display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' } },
                      h('span', { style: { fontSize: '12px', fontWeight: 600 } }, skill?.name ?? '未命名技能'),
                      scopeBadge(skill),
                      skill?.overridesBuiltin ? h('span', { key: 'override', className: 'nw-badge cur' }, '覆盖内置') : null,
                      tags.map((tag) => h('span', { key: tag, className: 'nw-badge' }, tag)),
                      Array.isArray(skill?.references) && skill.references.length
                        ? h('span', { key: 'refs', className: 'nw-badge cur' }, `资料 ${skill.references.length}`)
                        : null,
                    ),
                    h('div', { className: 'nw-actions', style: { margin: 0 } },
                      skill?.source === 'builtin'
                        ? h('label', { style: { display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }, title: '内置技法只能开关' },
                            h('input', { type: 'checkbox', checked: skill.enabled !== false, disabled: busy, onChange: () => toggleSkill(skill) }),
                            h('span', { className: 'nw-muted' }, skill.enabled === false ? '已停用' : '启用'))
                        : null,
                      h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => readSkill(skill) }, expanded ? '收起' : '预览'),
                      skill?.canDelete && scopeOf(skill) !== 'builtin'
                        ? h('button', { type: 'button', className: 'nw-btn danger', disabled: busy, onClick: () => removeSkill(skill) }, '删除')
                        : null,
                    ),
                  ),
                  skill?.description ? h('div', { className: 'nw-muted', style: { marginTop: '2px' } }, skill.description) : null,
                  Array.isArray(skill?.references) && skill.references.length
                    ? h('div', { style: { marginTop: '4px', display: 'flex', gap: '4px', flexWrap: 'wrap', alignItems: 'center' } },
                        h('span', { className: 'nw-muted', style: { fontSize: '11px' } }, '深入资料：'),
                        skill.references.map((item) => h('button', {
                          key: item.name,
                          type: 'button',
                          className: 'nw-btn ghost',
                          style: { fontSize: '11px' },
                          disabled: busy,
                          onClick: async () => {
                            setRefPreview({ skill: skill.name, name: item.name, title: item.title || item.name, loading: true, content: '' })
                            try {
                              const data = await run('skill-reference', { skill: skill.name, name: item.name }, { silent: true })
                              setRefPreview({ skill: skill.name, name: item.name, title: item.title || item.name, loading: false, content: String(data?.content ?? '') })
                            } catch (error) {
                              setRefPreview({ skill: skill.name, name: item.name, title: item.title || item.name, loading: false, content: String(error?.message ?? error) })
                            }
                          },
                        }, item.title || item.name)),
                      )
                    : null,
                  refPreview && refPreview.skill === skill?.name
                    ? h('div', { style: { marginTop: '6px', borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: '6px' } },
                        h('div', { className: 'nw-row' },
                          h('span', { className: 'nw-eyebrow' }, `资料：${refPreview.title}`),
                          h('button', { type: 'button', className: 'nw-btn ghost', style: { marginLeft: 'auto' }, onClick: () => setRefPreview(null) }, '关闭'),
                        ),
                        refPreview.loading
                          ? h('div', { className: 'nw-muted' }, '读取中…')
                          : h('pre', { className: 'nw-pre', style: { maxHeight: '320px', whiteSpace: 'pre-wrap' } }, refPreview.content),
                      )
                    : null,
                  expanded
                    ? h('div', { style: { marginTop: '6px' } },
                        preview?.loading
                          ? h('div', { className: 'nw-muted' }, '读取中…')
                          : String(preview?.body ?? '').trim()
                            ? renderCraftBody(preview.body)
                            : h('div', { className: 'nw-muted' }, preview?.error ?? '这个技能没有正文内容'),
                      )
                    : null,
                )
              }),
            ),
        importOpen
          ? h('div', { className: 'nw-modal-backdrop', onClick: closeImport },
              h('div', { className: 'nw-modal', onClick: (event) => event.stopPropagation() },
                h('div', { className: 'nw-eyebrow' }, '导入技能'),
                h('p', { className: 'nw-muted' }, '输入本地技能路径（目录包或单个 .md 文件）。同名覆盖内置/低优先级技能时会先备份。'),
                h('div', { style: { marginTop: '6px', display: 'flex', gap: '12px', flexWrap: 'wrap' } },
                  [['project', '项目（仅当前项目）'], ['global', '全局（所有写作项目可用）']].map(([value, label]) =>
                    h('label', { key: value, style: { display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' } },
                      h('input', {
                        type: 'radio',
                        name: 'skill-import-scope',
                        checked: importScope === value,
                        disabled: importing,
                        onChange: () => setImportScope(value),
                      }),
                      h('span', { className: 'nw-label', style: { margin: 0 } }, label),
                    ),
                  ),
                ),
                h('div', { className: 'nw-muted', style: { marginTop: '2px' } }, importScope === 'global'
                  ? '写入：DSH_HOME/novel-writer/library/skills/（所有写作项目可用）'
                  : '写入：项目 .dsh/skills/（仅当前项目可用）'),
                h('input', {
                  className: 'nw-input',
                  style: { marginTop: '6px' },
                  value: importPath,
                  disabled: importing,
                  placeholder: '例如：D:/skills/my-technique.md 或 D:/skills/my-pack',
                  onChange: (event) => setImportPath(event.target.value),
                  onKeyDown: (event) => {
                    if (event.key === 'Enter' && importPath.trim() && !importing) doImport()
                  },
                }),
                importError ? h('div', { className: 'nw-error', style: { marginTop: '6px' } }, importError) : null,
                h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'nw-btn', disabled: importing, onClick: closeImport }, '取消'),
                  h('button', { type: 'button', className: 'nw-btn primary', disabled: importing || !importPath.trim(), onClick: doImport }, importing ? '导入中…' : '确认导入'),
                ),
              ),
            )
          : null,
      )
    }

    /*
     * 「提示词与技能」统一入口：流程提示词（每个任务必定使用，可覆盖/有版本）
     * 与技能（可选参考，AI 按需读取）合并为一张卡、双 tab，数据模型仍相互独立。
     */
    function PromptAndSkillsCard({ state, run, busy, setToast }) {
      const [tab, setTab] = useState('prompts')
      return h('div', { className: 'nw-card' },
        h('div', { className: 'nw-row' },
          h('h3', { className: 'nw-h3' }, '提示词与技能'),
          h('div', { className: 'nw-actions', style: { margin: 0 } },
            h('button', {
              type: 'button',
              className: tab === 'prompts' ? 'nw-btn primary' : 'nw-btn ghost',
              onClick: () => setTab('prompts'),
            }, '流程提示词'),
            h('button', {
              type: 'button',
              className: tab === 'skills' ? 'nw-btn primary' : 'nw-btn ghost',
              onClick: () => setTab('skills'),
            }, '技能库'),
          ),
        ),
        h('p', { className: 'nw-muted' }, '流程提示词：每个写作任务必定使用，可覆盖、有版本。技能：可选参考，AI 按需读取并自行判断是否适合本章；内置技能随插件提供、只能开关，导入技能可删除。'),
        h('div', { style: { marginTop: '6px' } },
          tab === 'prompts'
            ? h(SystemPromptsEditor, { state, run, busy, setToast, inline: true })
            : h(SkillsLibraryCard, { state, run, busy, setToast, inline: true }),
        ),
      )
    }

    /*
     * 素材库：参考片段 / 资料 / 桥段 / 引用；助手通过查询读取，不会自动注入提示词。
     */
    function MaterialsLibraryCard({ state, run, busy, setToast }) {
      const [materials, setMaterials] = useState(() => (Array.isArray(state.materials) ? state.materials : []))
      const [loading, setLoading] = useState(false)
      const [expandedId, setExpandedId] = useState(null)
      const [dialogOpen, setDialogOpen] = useState(false)
      const [editing, setEditing] = useState(null)
      const [form, setForm] = useState({ title: '', kind: '片段', content: '', tags: '' })
      const [saving, setSaving] = useState(false)
      const [dialogError, setDialogError] = useState('')
      const [selectedIds, setSelectedIds] = useState([])
      const toggleSelected = (id) => setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
      const refreshMaterials = async (showToast = false) => {
        setLoading(true)
        try {
          const data = await run('materials-list', {}, { silent: true })
          const list = Array.isArray(data?.materials) ? data.materials : Array.isArray(data) ? data : null
          if (list) setMaterials(list)
          if (showToast) setToast?.('素材库已刷新')
        } catch {
          // 读取失败保留旧列表
        } finally {
          setLoading(false)
        }
      }
      useEffect(() => {
        refreshMaterials(false)
      }, [])
      const openCreate = () => {
        setEditing(null)
        setForm({ title: '', kind: '片段', content: '', tags: '' })
        setDialogError('')
        setDialogOpen(true)
      }
      const openEdit = (item) => {
        setEditing({ id: item?.id })
        setForm({
          title: item?.title ?? '',
          kind: item?.kind ?? '片段',
          content: item?.content ?? '',
          tags: Array.isArray(item?.tags) ? item.tags.join('，') : String(item?.tags ?? ''),
        })
        setDialogError('')
        setDialogOpen(true)
      }
      const closeDialog = () => {
        if (saving) return
        setDialogOpen(false)
        setDialogError('')
      }
      const saveMaterial = async () => {
        if (saving) return
        const content = form.content.trim()
        if (!content) {
          setDialogError('内容不能为空')
          return
        }
        setSaving(true)
        setDialogError('')
        try {
          const payload = { content, kind: form.kind || '片段' }
          if (form.title.trim()) payload.title = form.title.trim()
          const tags = form.tags.split(/[，,]/).map((item) => item.trim()).filter(Boolean).slice(0, 10)
          if (tags.length) payload.tags = tags
          if (editing?.id) payload.id = editing.id
          await run('material-save', payload, { silent: true, throwOnError: true })
          setDialogOpen(false)
          setToast?.(editing?.id ? '素材已更新' : '素材已保存')
          await refreshMaterials(false)
        } catch (error) {
          setDialogError(String(error?.message ?? error))
        } finally {
          setSaving(false)
        }
      }
      const removeMaterial = async (item) => {
        if (!item?.id) return
        if (!(await requestConfirm({ title: '删除素材', message: `删除素材「${item.title || item.id}」？删除后无法恢复。`, danger: true, confirmLabel: '删除' }))) return
        try {
          await run('material-delete', { id: item.id }, { silent: true, throwOnError: true })
          setToast?.('素材已删除')
          if (expandedId === item.id) setExpandedId(null)
          await refreshMaterials(false)
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        }
      }
      const removeSelected = async () => {
        if (selectedIds.length === 0) return
        if (!(await requestConfirm({
          title: '批量删除素材',
          message: `删除选中的 ${selectedIds.length} 条素材？删除后无法恢复。`,
          danger: true,
          confirmLabel: '删除',
        }))) return
        try {
          await run('material-delete-batch', { ids: selectedIds }, { silent: true, throwOnError: true })
          setSelectedIds([])
          setExpandedId(null)
          setToast?.(`已删除 ${selectedIds.length} 条素材`)
          await refreshMaterials(false)
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        }
      }
      const summaryOf = (content) => {
        const text = String(content ?? '').replace(/\s+/g, ' ').trim()
        return text.length > 120 ? `${text.slice(0, 120)}…` : text
      }
      const formatDate = (value) => {
        const text = String(value ?? '')
        return text.length >= 10 ? text.slice(0, 10) : ''
      }
      return h('div', { className: 'nw-card' },
        h('div', { className: 'nw-row' },
          h('h3', { className: 'nw-h3' }, '素材库'),
          h('span', { className: 'nw-muted' }, `${materials.length} 条素材`),
          h('div', { className: 'nw-actions', style: { margin: 0 } },
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || saving, onClick: openCreate }, '新增素材'),
            h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy || loading, onClick: () => refreshMaterials(true) }, loading ? '刷新中…' : '刷新'),
          ),
        ),
        h('p', { className: 'nw-muted' }, '助手可通过查询读取素材；素材不会自动注入提示词。'),
        materials.length > 0
          ? h('div', { className: 'nw-row', style: { margin: '4px 0 6px', gap: '6px' } },
              h('label', { style: { display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', cursor: 'pointer' } },
                h('input', {
                  type: 'checkbox',
                  checked: selectedIds.length === materials.length && materials.length > 0,
                  onChange: (event) => setSelectedIds(event.target.checked ? materials.map((item) => item.id) : []),
                }),
                '全选',
              ),
              h('button', {
                type: 'button',
                className: 'nw-btn danger',
                style: { marginLeft: 'auto', fontSize: '11px' },
                disabled: busy || selectedIds.length === 0,
                onClick: removeSelected,
              }, `删除选中（${selectedIds.length}）`),
            )
          : null,
        materials.length === 0
          ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, loading ? '正在读取素材库…' : '还没有素材。可以存参考片段、资料、桥段或引用。')
          : h('div', { style: { marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' } },
              materials.map((item) => {
                const expanded = expandedId === item?.id
                const tags = Array.isArray(item?.tags) ? item.tags.map((tag) => String(tag ?? '')).filter(Boolean).slice(0, 10) : []
                const date = formatDate(item?.updatedAt ?? item?.createdAt)
                return h('div', { key: item?.id ?? item?.title, className: 'nw-field', style: { margin: 0, padding: '8px 10px', border: '1px solid var(--dsw-alias-border-l1)', borderRadius: '10px' } },
                  h('div', { className: 'nw-row' },
                    h('div', { style: { minWidth: 0, display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' } },
                      h('span', { style: { fontSize: '12px', fontWeight: 600, cursor: 'pointer' }, title: '点击展开/收起全文', onClick: () => setExpandedId(expanded ? null : item?.id) }, item?.title || '未命名素材'),
                      h('span', { className: 'nw-badge' }, item?.kind ?? '其他'),
                      tags.map((tag) => h('span', { key: tag, className: 'nw-badge' }, tag)),
                    ),
                    h('div', { className: 'nw-actions', style: { margin: 0 } },
                      h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => setExpandedId(expanded ? null : item?.id) }, expanded ? '收起' : '展开'),
                      h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => openEdit(item) }, '编辑'),
                      h('button', { type: 'button', className: 'nw-btn danger', disabled: busy, onClick: () => removeMaterial(item) }, '删除'),
                    ),
                  ),
                  expanded
                    ? h('pre', { className: 'nw-pre', style: { maxHeight: '260px', overflow: 'auto', whiteSpace: 'pre-wrap', marginTop: '4px' } }, item?.content ?? '')
                    : h('div', { className: 'nw-muted', style: { marginTop: '2px', whiteSpace: 'pre-wrap' } }, summaryOf(item?.content)),
                  date ? h('div', { className: 'nw-muted', style: { marginTop: '2px' } }, `更新：${date}`) : null,
                )
              }),
            ),
        dialogOpen
          ? h('div', { className: 'nw-modal-backdrop', onClick: closeDialog },
              h('div', { className: 'nw-modal', onClick: (event) => event.stopPropagation() },
                h('div', { className: 'nw-eyebrow' }, editing?.id ? '编辑素材' : '新增素材'),
                h('div', { className: 'nw-field', style: { marginTop: '6px' } },
                  h('label', { className: 'nw-label' }, '标题（可留空，空则取内容首行）'),
                  h('input', {
                    className: 'nw-input',
                    value: form.title,
                    disabled: saving,
                    maxLength: 120,
                    onChange: (event) => setForm((prev) => ({ ...prev, title: event.target.value })),
                  }),
                ),
                h('div', { className: 'nw-field' },
                  h('label', { className: 'nw-label' }, '类型'),
                  h('select', {
                    className: 'nw-select',
                    value: form.kind,
                    disabled: saving,
                    onChange: (event) => setForm((prev) => ({ ...prev, kind: event.target.value })),
                  },
                    ['片段', '资料', '桥段', '引用', '其他'].map((kind) => h('option', { key: kind, value: kind }, kind)),
                  ),
                ),
                h('div', { className: 'nw-field' },
                  h('label', { className: 'nw-label' }, '内容'),
                  h('textarea', {
                    className: 'nw-textarea',
                    style: { minHeight: '140px' },
                    value: form.content,
                    disabled: saving,
                    placeholder: '粘贴参考片段、资料、桥段或引用',
                    onChange: (event) => setForm((prev) => ({ ...prev, content: event.target.value })),
                  }),
                ),
                h('div', { className: 'nw-field' },
                  h('label', { className: 'nw-label' }, '标签（逗号分隔，最多 10 个）'),
                  h('input', {
                    className: 'nw-input',
                    value: form.tags,
                    disabled: saving,
                    onChange: (event) => setForm((prev) => ({ ...prev, tags: event.target.value })),
                  }),
                ),
                dialogError ? h('div', { className: 'nw-error', style: { marginTop: '6px' } }, dialogError) : null,
                h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'nw-btn', disabled: saving, onClick: closeDialog }, '取消'),
                  h('button', { type: 'button', className: 'nw-btn primary', disabled: saving || !form.content.trim(), onClick: saveMaterial }, saving ? '保存中…' : editing?.id ? '保存修改' : '保存素材'),
                ),
              ),
            )
          : null,
      )
    }

    function ReferencesView({ root, setToast, state, run, busy: pageBusy }) {
      const [libTab, setLibTab] = useState('references')
      const [query, setQuery] = useState('')
      const [kindFilter, setKindFilter] = useState('all')
      const [selectedIds, setSelectedIds] = useState([])
      const toggleSelected = (id) => setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
      const [data, setData] = useState(null)
      const [loading, setLoading] = useState(false)
      const [busy, setBusy] = useState(false)
      const [selectedId, setSelectedId] = useState(null)
      const [form, setForm] = useState({ title: '', kind: 'research', tags: '', note: '', content: '' })

      const load = async () => {
        if (!root) return
        setLoading(true)
        try {
          const response = await fetch(`/novel-writer/references?projectRoot=${encodeURIComponent(root)}`, { cache: 'no-store' })
          const body = await response.json()
          if (!body?.ok) throw new Error(body?.error?.message ?? '加载失败')
          setData(body.data)
        } catch (error) {
          setToast?.(`资料库加载失败：${String(error?.message ?? error)}`)
        } finally {
          setLoading(false)
        }
      }

      useEffect(() => { load() }, [root])

      const select = (item) => {
        setSelectedId(item?.id ?? null)
        setForm({
          title: item?.title ?? '',
          kind: item?.kind ?? 'research',
          tags: (item?.tags ?? []).join('，'),
          note: item?.note ?? '',
          content: item?.content ?? '',
        })
      }

      const startNew = () => {
        setSelectedId(null)
        setForm({ title: '', kind: 'research', tags: '', note: '', content: '' })
      }

      const save = async () => {
        if (!root) return
        if (!form.title.trim()) { setToast?.('先填标题'); return }
        setBusy(true)
        try {
          const input = {
            ...(selectedId ? { id: selectedId } : {}),
            title: form.title.trim(),
            kind: form.kind,
            tags: form.tags.split(/[,，\s]+/).map((tag) => tag.trim()).filter(Boolean),
            note: form.note,
            content: form.content,
          }
          const response = await fetch('/novel-writer/reference', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ projectRoot: root, op: 'save', input }),
          })
          const body = await response.json()
          if (!body?.ok) throw new Error(body?.error?.message ?? '保存失败')
          setSelectedId(body.data.id)
          setToast?.('资料已保存')
          await load()
        } catch (error) {
          setToast?.(`保存失败：${String(error?.message ?? error)}`)
        } finally {
          setBusy(false)
        }
      }

      const removeSelected = async () => {
        if (!root || selectedIds.length === 0) return
        if (!(await requestConfirm({
          title: '批量删除资料',
          message: `删除选中的 ${selectedIds.length} 条资料？`,
          danger: true,
          confirmLabel: '删除',
        }))) return
        setBusy(true)
        try {
          const response = await fetch('/novel-writer/reference', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ projectRoot: root, op: 'delete-many', ids: selectedIds }),
          })
          const body = await response.json()
          if (!body?.ok) throw new Error(body?.error?.message ?? '批量删除失败')
          setSelectedIds([])
          setSelectedId(null)
          await load()
          setToast?.(`已删除 ${selectedIds.length} 条资料`)
        } catch (error) {
          setToast?.(`批量删除失败：${String(error?.message ?? error)}`)
        } finally {
          setBusy(false)
        }
      }

      const remove = async () => {
        if (!root || !selectedId) return
        if (!(await requestConfirm({ title: '删除资料', message: '删除这条资料？', danger: true, confirmLabel: '删除' }))) return
        setBusy(true)
        try {
          const response = await fetch('/novel-writer/reference', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ projectRoot: root, op: 'delete', id: selectedId }),
          })
          const body = await response.json()
          if (!body?.ok) throw new Error(body?.error?.message ?? '删除失败')
          startNew()
          await load()
          setToast?.('已删除')
        } catch (error) {
          setToast?.(`删除失败：${String(error?.message ?? error)}`)
        } finally {
          setBusy(false)
        }
      }

      const sources = data?.sources ?? []
      const keyword = String(query ?? '').trim().toLowerCase()
      const byKind = kindFilter === 'all' ? sources : sources.filter((item) => item.kind === kindFilter)
      const visibleSources = keyword
        ? byKind.filter((item) => [item.title, item.note, ...(Array.isArray(item.tags) ? item.tags : [])]
            .filter(Boolean)
            .some((text) => String(text).toLowerCase().includes(keyword)))
        : byKind
      const kinds = data?.kinds ?? []
      const currentKind = kinds.find((item) => item.kind === form.kind)

      const tabsRow = h('div', { className: 'nw-actions', style: { marginBottom: '8px' } },
        h('button', {
          type: 'button',
          className: libTab === 'references' ? 'nw-btn primary' : 'nw-btn',
          onClick: () => setLibTab('references'),
        }, '资料库'),
        h('button', {
          type: 'button',
          className: libTab === 'materials' ? 'nw-btn primary' : 'nw-btn',
          onClick: () => setLibTab('materials'),
        }, '素材库'),
        h('button', {
          type: 'button',
          className: libTab === 'deconstruct' ? 'nw-btn primary' : 'nw-btn',
          onClick: () => setLibTab('deconstruct'),
        }, '拆书'),
      )

      if (libTab === 'materials') {
        return h('div', null, tabsRow, h(MaterialsLibraryCard, { state, run, busy: pageBusy, setToast }))
      }

      if (libTab === 'deconstruct') {
        const saveAnalysisAsReference = async (analysis, title) => {
          if (!root) throw new Error('没有当前项目')
          const content = [
            analysis.summary ? `## 概述\n${analysis.summary}` : '',
            Array.isArray(analysis.hooks) && analysis.hooks.length ? `## 可复用钩子\n${analysis.hooks.map((item) => `- ${item}`).join('\n')}` : '',
            Array.isArray(analysis.characters) && analysis.characters.length ? `## 人物\n${analysis.characters.map((item) => `- ${item}`).join('\n')}` : '',
          ].filter(Boolean).join('\n\n')
          const response = await fetch('/novel-writer/reference', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              projectRoot: root,
              op: 'save',
              input: {
                title: `拆书：${title || analysis.summary?.slice(0, 20) || '未命名'}`,
                kind: 'idea',
                tags: ['拆书'],
                note: '来自拆书工具的分析结论',
                content: content || JSON.stringify(analysis).slice(0, 8000),
              },
            }),
          })
          const body = await response.json()
          if (!body?.ok) throw new Error(body?.error?.message ?? '保存失败')
          await load()
        }
        return h('div', null, tabsRow,
          h('div', { className: 'nw-card' },
            h('h3', { className: 'nw-h3' }, '拆书'),
            h('p', { className: 'nw-muted' }, '分析一本已有小说，提炼结构、人物与可复用钩子。结果可以存为灵感资料，供构思时参考；拆书本身不等于本书设定。'),
          ),
          h(DeconstructPanel, { state, run, busy: pageBusy, setToast, onSaveReference: saveAnalysisAsReference }),
        )
      }

      return h('div', { className: 'nw-stack' },
        tabsRow,
        h('div', { className: 'nw-section' },
          h('div', { className: 'nw-row' },
            h('div', null,
              h('div', { className: 'nw-eyebrow' }, '资料库'),
              h('div', { className: 'nw-muted' }, '原作、你的前作、研究资料与灵感。类型决定 AI 引用方式：原作只借世界观，前作学文风，资料只作事实参考，灵感可自由发挥。'),
            ),
            h('div', { className: 'nw-actions' },
              h('button', { type: 'button', className: 'nw-btn', disabled: loading, onClick: load }, loading ? '刷新中…' : '刷新'),
              h('button', { type: 'button', className: 'nw-btn primary', onClick: startNew }, '新增资料'),
            ),
          ),
        ),
        h('div', { style: { display: 'flex', gap: '12px', alignItems: 'flex-start' } },
          h('div', { className: 'nw-filetree', style: { width: '240px', flex: '0 0 240px' } },
            h('div', { className: 'nw-filetree-title' }, `资料（${visibleSources.length}/${sources.length}）`),
            h('select', {
              className: 'nw-input',
              style: { margin: '0 0 6px', width: '100%' },
              value: kindFilter,
              onChange: (event) => setKindFilter(event.target.value),
            },
              h('option', { value: 'all' }, `全部类型（${sources.length}）`),
              kinds.map((kind) => h('option', { key: kind.kind, value: kind.kind }, `${kind.label}（${sources.filter((item) => item.kind === kind.kind).length}）`)),
            ),
            h('input', {
              className: 'nw-input',
              style: { margin: '0 0 6px', width: '100%' },
              value: query,
              placeholder: '搜索标题、标签、备注',
              onChange: (event) => setQuery(event.target.value),
            }),
            h('div', { className: 'nw-row', style: { margin: '0 0 6px', gap: '6px' } },
              h('label', { style: { display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', cursor: 'pointer' } },
                h('input', {
                  type: 'checkbox',
                  checked: visibleSources.length > 0 && visibleSources.every((item) => selectedIds.includes(item.id)),
                  onChange: (event) => setSelectedIds(event.target.checked ? visibleSources.map((item) => item.id) : []),
                }),
                '全选',
              ),
              h('button', {
                type: 'button',
                className: 'nw-btn danger',
                style: { marginLeft: 'auto', fontSize: '11px' },
                disabled: busy || selectedIds.length === 0,
                onClick: removeSelected,
              }, `删除选中（${selectedIds.length}）`),
            ),
            visibleSources.length === 0
              ? h('div', { className: 'nw-muted', style: { fontSize: '12px', padding: '4px 6px' } }, sources.length === 0 ? '还没有资料。' : '没有匹配的资料。')
              : visibleSources.map((item) => h('div', {
                  key: item.id,
                  className: `nw-filetree-chapter${selectedId === item.id ? ' active' : ''}`,
                  style: { cursor: 'pointer' },
                  onClick: () => select(item),
                },
                  h('input', {
                    type: 'checkbox',
                    checked: selectedIds.includes(item.id),
                    onClick: (event) => event.stopPropagation(),
                    onChange: () => toggleSelected(item.id),
                  }),
                  h('span', { className: 'nw-filetree-name' }, item.title),
                  h('span', { className: 'nw-muted', style: { fontSize: '10px' } }, kinds.find((kind) => kind.kind === item.kind)?.label ?? item.kind),
                )),
          ),
          h('div', { className: 'nw-card', style: { flex: 1, minWidth: 0 } },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '标题'),
              h('input', { className: 'nw-input', value: form.title, onChange: (event) => setForm((value) => ({ ...value, title: event.target.value })) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '类型'),
              h('select', { className: 'nw-input', value: form.kind, onChange: (event) => setForm((value) => ({ ...value, kind: event.target.value })) },
                kinds.map((kind) => h('option', { key: kind.kind, value: kind.kind }, kind.label)),
              ),
              currentKind ? h('div', { className: 'nw-muted', style: { fontSize: '12px', marginTop: '4px' } }, currentKind.description) : null,
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '标签（逗号分隔）'),
              h('input', { className: 'nw-input', value: form.tags, onChange: (event) => setForm((value) => ({ ...value, tags: event.target.value })) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '备注'),
              h('input', { className: 'nw-input', value: form.note, onChange: (event) => setForm((value) => ({ ...value, note: event.target.value })) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '内容（Markdown）'),
              h('textarea', {
                className: 'nw-input',
                rows: 12,
                value: form.content,
                onChange: (event) => setForm((value) => ({ ...value, content: event.target.value })),
                style: { resize: 'vertical', fontFamily: 'inherit' },
              }),
            ),
            h('div', { className: 'nw-actions' },
              h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: save }, busy ? '保存中…' : '保存'),
              selectedId ? h('button', { type: 'button', className: 'nw-btn danger', disabled: busy, onClick: remove }, '删除') : null,
            ),
          ),
        ),
      )
    }

    function ProjectView({ state, run, busy, catalog, goTo, setToast, setFocusChapter }) {
      const [pluginLogs, setPluginLogs] = useState(null)
      const [pluginLogsBusy, setPluginLogsBusy] = useState(false)
      const loadPluginLogs = async () => {
        setPluginLogsBusy(true)
        try {
          const data = await run('plugin-logs', { limit: 30 }, { silent: true })
          setPluginLogs(Array.isArray(data?.entries) ? data.entries : [])
        } catch (error) {
          setToast?.(`读取错误日志失败：${String(error?.message ?? error)}`)
        } finally {
          setPluginLogsBusy(false)
        }
      }
      const [title, setTitle] = useState(state.project?.title ?? '')
      const [writingNotes, setWritingNotes] = useState(state.project?.writingNotes ?? '')
      const [writingTasks, setWritingTasks] = useState(state.project?.writingNotesTasks ?? [])
      const [notesDirty, setNotesDirty] = useState(false)
      const [learnOpen, setLearnOpen] = useState(false)
      const [learnScope, setLearnScope] = useState('3')
      const [learnNumber, setLearnNumber] = useState('')
      const [learnBusy, setLearnBusy] = useState(false)
      const [learnError, setLearnError] = useState('')
      const [learnResult, setLearnResult] = useState(null)
      const [learnSelected, setLearnSelected] = useState({})
      const openLearn = () => {
        setLearnOpen(true)
        setLearnScope('3')
        setLearnNumber('')
        setLearnError('')
        setLearnResult(null)
        setLearnSelected({})
      }
      const closeLearn = () => {
        if (learnBusy) return
        setLearnOpen(false)
        setLearnError('')
      }
      const runRevisionLearn = async () => {
        if (learnBusy) return
        setLearnBusy(true)
        setLearnError('')
        try {
          const params = { count: Number(learnScope) || 3 }
          const trimmed = String(learnNumber ?? '').trim()
          const number = Number(trimmed)
          if (trimmed && Number.isFinite(number) && number > 0) params.number = number
          const data = await run('revision-learn', params, { silent: true, throwOnError: true })
          if (!data) throw new Error('分析失败')
          const preferences = Array.isArray(data.preferences) ? data.preferences : []
          const selected = {}
          preferences.forEach((item, index) => {
            selected[index] = true
          })
          setLearnResult({ ...data, preferences })
          setLearnSelected(selected)
        } catch (error) {
          setLearnError(String(error?.message ?? error))
        } finally {
          setLearnBusy(false)
        }
      }
      const applyRevisionLearn = async () => {
        if (learnBusy) return
        const preferences = Array.isArray(learnResult?.preferences) ? learnResult.preferences : []
        const picked = preferences.filter((item, index) => learnSelected[index])
        if (picked.length === 0) {
          setLearnError('请至少勾选一条偏好')
          return
        }
        setLearnBusy(true)
        setLearnError('')
        try {
          const addition = picked.map((item) => `- [${item?.dimension ?? '偏好'}] ${item?.rule ?? ''}`.trim()).join('\n')
          const base = String(writingNotes ?? '').replace(/\s+$/, '')
          const nextNotes = base ? `${base}\n${addition}` : addition
          await run('project-update', { fields: { writingNotes: nextNotes, writingNotesTasks: writingTasks } }, { silent: true, throwOnError: true })
          setWritingNotes(nextNotes)
          setNotesDirty(false)
          setToast?.(`已追加 ${picked.length} 条写作偏好`)
          setLearnOpen(false)
          setLearnResult(null)
        } catch (error) {
          setLearnError(String(error?.message ?? error))
        } finally {
          setLearnBusy(false)
        }
      }
      const [automation, setAutomation] = useState(state.project?.automation ?? {})
      const [models, setModels] = useState(state.project?.models ?? {})
      const [contextConfig, setContextConfig] = useState(state.project?.context ?? {})
      const [exportPath, setExportPath] = useState(null)
      const [dataExportPath, setDataExportPath] = useState(null)
      const [fileImportOpen, setFileImportOpen] = useState(false)
      const [fileImportPath, setFileImportPath] = useState('')
      const [fileImportError, setFileImportError] = useState(null)
      const [fileImportBusy, setFileImportBusy] = useState(false)
      const [fileImportBackupPath, setFileImportBackupPath] = useState(null)
      const [searchQuery, setSearchQuery] = useState('')
      const [searchResults, setSearchResults] = useState(null)
      const [searching, setSearching] = useState(false)
      const [showUninit, setShowUninit] = useState(false)
      const [uninitBusy, setUninitBusy] = useState(false)
      const [manualCopied, setManualCopied] = useState(false)
      const [promptScope, setPromptScope] = useState('project')
      const [promptDraft, setPromptDraft] = useState(() => normalizePromptDraft(state?.promptInjection?.project))
      useEffect(() => {
        setTitle(state.project?.title ?? '')
        setAutomation(state.project?.automation ?? {})
        setModels(state.project?.models ?? {})
        setContextConfig(state.project?.context ?? {})
      }, [state.project?.updatedAt])
      useEffect(() => {
        setPromptDraft(normalizePromptDraft(state?.promptInjection?.[promptScope]))
      }, [state?.promptInjection, promptScope])
      const switchPromptScope = (scope) => {
        setPromptScope(scope)
        setPromptDraft(normalizePromptDraft(state?.promptInjection?.[scope]))
      }
      const updatePrompt = (patch) => setPromptDraft((prev) => ({ ...prev, ...patch }))
      const savePrompt = async () => {
        const result = await run(
          'prompt-save',
          { scope: promptScope, config: promptDraft },
          { toast: promptScope === 'global' ? '全局提示词注入已保存' : '项目提示词注入已保存' },
        )
        if (result) setPromptDraft(normalizePromptDraft(result))
      }
      const updateAutomation = (key, value) => setAutomation((prev) => ({ ...prev, [key]: value }))
      const updateContext = (key, value) => setContextConfig((prev) => ({ ...prev, [key]: value }))
      const modelDefaults = catalog?.defaultSelection ?? state.modelDefaults ?? {}
      const defaultModelLabel = modelDefaults.provider ? `${modelDefaults.provider} / ${modelDefaults.model}` : 'DSH 当前默认'
      const modelOptions = catalog
        ? catalog.providers.flatMap((provider) =>
            (catalog.models?.[provider.id] ?? []).map((model) => ({
              key: `${provider.id}::${model.id}`,
              label: `${provider.name} / ${model.name || model.id}`,
              provider: provider.id,
              model: model.id,
              reasoning: model.reasoning ?? null,
            })),
          )
        : []
      const findModel = (provider, model) =>
        catalog?.models?.[provider]?.find((item) => item.id === model) ?? null
      const taskModel = (taskId) => {
        const config = models[taskId]
        const provider = config?.provider || modelDefaults.provider
        const model = config?.model || modelDefaults.model
        return {
          config,
          provider,
          model,
          info: findModel(provider, model),
          inherited: !config?.provider || !config?.model,
        }
      }
      const updateModel = (taskId, key) => {
        setModels((prev) => {
          const next = { ...prev }
          if (!key) {
            delete next[taskId]
            return next
          }
          const [provider, model] = key.split('::')
          next[taskId] = { provider, model }
          return next
        })
      }
      const updateReasoning = (taskId, effort) => {
        setModels((prev) => {
          if (!prev[taskId]?.provider) return prev
          return { ...prev, [taskId]: { ...prev[taskId], reasoningEffort: effort } }
        })
      }
      const draftTask = taskModel('draft')
      const effectiveDraft = state.effectiveModels?.draft
      const draftEffort = effectiveDraft?.reasoningEffort ?? draftTask.config?.reasoningEffort ?? modelDefaults.reasoningEffort ?? ''
      const highProse = ['medium', 'high', 'max', 'xhigh'].includes(String(draftEffort))
      const formatBytes = (bytes) => {
        const value = Number(bytes)
        if (!Number.isFinite(value) || value < 0) return '—'
        if (value < 1024) return `${value} B`
        if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`
        return `${(value / 1024 / 1024).toFixed(1)} MB`
      }
      const openFileImport = () => {
        setFileImportOpen(true)
        setFileImportError(null)
      }
      const doImportFileProject = async () => {
        const path = fileImportPath.trim()
        if (!path) return
        setFileImportBusy(true)
        setFileImportError(null)
        try {
          const result = await run('import-file-project', { path }, { silent: true, throwOnError: true })
          const counts = result?.counts && typeof result.counts === 'object' ? result.counts : {}
          const chapterCount = Number(counts.chapters ?? counts.chapterCount ?? counts.units ?? 0) || 0
          const backupPath = typeof result?.backupPath === 'string' ? result.backupPath : null
          setFileImportOpen(false)
          setFileImportPath('')
          setFileImportBackupPath(backupPath)
          setToast?.(`已导入：${chapterCount} 章`)
        } catch (error) {
          setFileImportError(String(error?.message ?? error ?? '导入失败'))
        } finally {
          setFileImportBusy(false)
        }
      }
      const runSearch = async () => {
        if (!searchQuery.trim()) return
        setSearching(true)
        try {
          const result = await run('search-project', { query: searchQuery }, { silent: true })
          setSearchResults(result ?? { query: searchQuery, results: [] })
        } finally {
          setSearching(false)
        }
      }
      const SEARCH_TYPE_LABELS = { chapter: '章节', outline: '章纲', bible: '设定', summary: '摘要' }
      const searchTypeOf = (result) => String(result?.type ?? result?.source ?? '')
      const markSearchSnippet = (value) => {
        const source = String(value ?? '')
        if (!source) return null
        const parts = source.split(']]').flatMap((chunk) => chunk.split('[['))
        return parts.map((part, index) => (index % 2 === 1
          ? h('span', {
              key: index,
              style: {
                background: 'color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent)',
                color: 'var(--dsw-alias-brand-primary)',
                borderRadius: '3px',
                padding: '0 2px',
              },
            }, part)
          : part))
      }
      const openSearchResult = (result) => {
        if (!goTo) return
        const type = searchTypeOf(result)
        const number = Number(result?.number)
        if (type === 'chapter' || type === 'summary') {
          if (Number.isFinite(number) && number > 0) {
            try {
              localStorage.setItem('dsh.novelWriter.chapter', String(number))
            } catch {
              // storage unavailable
            }
            setFocusChapter?.(number)
          }
          goTo('chapters')
          return
        }
        if (type === 'outline') {
          if (Number.isFinite(number) && number > 0) setFocusChapter?.(number)
          goTo('outline')
          return
        }
        if (type === 'bible') {
          goTo('bible')
        }
      }
      const manualUninitText = [
        '手动解除初始化：',
        '1. 先备份整个项目，至少把 story/ 与 .dsh-writing/ 复制到项目目录之外。',
        '2. 关闭写作台里正在运行的任务。',
        '3. 删除项目内的 story/ 和 .dsh-writing/；只删这两个，不要删项目目录、exports/ 或其它文件。',
        '4. 重新进入写作台，会显示未初始化。',
      ].join('\n')
      const autoUninitialize = async () => {
        if (!(await requestConfirm({ title: '解除初始化', message: '自动解除会把 story/ 和 .dsh-writing/ 移到项目内的 .deepnovel-backup/<时间>/，不会直接删除；但写作台会回到未初始化。继续？', danger: true, confirmLabel: '继续' }))) return
        if (!(await requestConfirm({ title: '再次确认', message: '确定解除当前项目的初始化？重要项目请先自行备份。', danger: true, confirmLabel: '确定解除' }))) return
        setUninitBusy(true)
        try {
          const result = await run('uninitialize-project', {}, { silent: true })
          if (result?.backupPath) {
            window.alert(`已解除初始化。\n原数据移动到了项目内：${result.backupPath}\n如需彻底删除，请手动删除该备份目录。`)
          }
        } finally {
          setUninitBusy(false)
        }
      }
      const copyUninitManual = async () => {
        try {
          await navigator.clipboard.writeText(manualUninitText)
          setManualCopied(true)
          setTimeout(() => setManualCopied(false), 2000)
        } catch {
          // clipboard unavailable; user can select text manually
        }
      }
      const restoreSnapshot = async (name) => {
        if (!(await requestConfirm({ title: '恢复快照', message: `恢复快照「${name}」会先用当前 story/.dsh-writing 创建 pre-restore 备份，再覆盖当前数据。继续？`, danger: true, confirmLabel: '恢复' }))) return
        if (!(await requestConfirm({ title: '再次确认', message: '恢复后请刷新页面检查内容。', confirmLabel: '确定恢复' }))) return
        await run('restore-snapshot', { name }, { toast: '快照已恢复' })
      }
      const stage = state.stage ?? {}
      const rows = [
        ['构思', stage.premise, 'premise'],
        ['文风', stage.style, 'style'],
        ['设定', stage.bible, 'bible'],
        ['章纲', `${stage.outlineChapters ?? 0} 章 · ${stage.confirmedOutlineChapters ?? 0} 已确认`, 'outline'],
        ['草稿', `${stage.chapters ?? 0} 章`, 'chapters'],
      ]
      return h('div', null,
        h('div', { className: 'nw-muted', style: { margin: '18px 0 2px', fontWeight: 600, letterSpacing: '0.04em' } }, '项目'),
        h(StepIntro, { eyebrow: '01 / 项目', title: '项目与流程', desc: '所有创作步骤都围绕这个项目展开。你可以随时回到这里查看进度或修改标题。', hints: ['确认项目标题', '按顺序完成构思 → 文风 → 大纲 → 章节'] }),
        h('div', { className: 'nw-section-head first' },
          h('div', { className: 'nw-section-title' }, '项目与创作'),
          h('div', { className: 'nw-section-hint' }, '项目信息、目标、统计、进度与快照'),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '项目设置'),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '项目标题'),
            h('input', { className: 'nw-input', value: title, disabled: busy, onChange: (event) => setTitle(event.target.value) }),
          ),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || !title.trim(), onClick: () => run('project-update', { fields: { title } }, { toast: '项目标题已保存' }) }, '保存标题'),
          ),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '自动化与目标'),
          h('p', { className: 'nw-muted' }, '自动检测/修复会影响生成耗时与模型消耗；通过线用于判定 AI 风格是否合格。'),
          h('div', { className: 'nw-grid-2' },
            h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' } },
              h('input', { type: 'checkbox', checked: Boolean(automation.autoAudit), disabled: busy, onChange: (e) => updateAutomation('autoAudit', e.target.checked) }),
              h('span', { className: 'nw-label', style: { margin: 0 } }, '生成后自动跑 AI 风格检测'),
            ),
            h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' } },
              h('input', { type: 'checkbox', checked: Boolean(automation.autoFix), disabled: busy, onChange: (e) => updateAutomation('autoFix', e.target.checked) }),
              h('span', { className: 'nw-label', style: { margin: 0 } }, '生成后自动修复（含检测）'),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '多轮修复轮数'),
              h('input', { className: 'nw-input', type: 'number', min: '1', max: '3', value: automation.fixRounds ?? 2, disabled: busy, onChange: (e) => updateAutomation('fixRounds', Number(e.target.value) || 1) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, 'AI 风格通过线（0–100）'),
              h('input', { className: 'nw-input', type: 'number', min: '0', max: '100', value: automation.stylePassScore ?? 60, disabled: busy, onChange: (e) => updateAutomation('stylePassScore', Number(e.target.value) || 0) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '连续写章默认数量'),
              h('input', { className: 'nw-input', type: 'number', min: '1', max: '10', value: automation.batchCount ?? 3, disabled: busy, onChange: (e) => updateAutomation('batchCount', Number(e.target.value) || 1) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '每卷参考章数（不强制分卷）'),
              h('input', { className: 'nw-input', type: 'number', min: '3', max: '30', value: automation.volumeChapters ?? 10, disabled: busy, onChange: (e) => updateAutomation('volumeChapters', Number(e.target.value) || 10) }),
            ),
            h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' } },
              h('input', { type: 'checkbox', checked: automation.autoNextVolume !== false, disabled: busy, onChange: (e) => updateAutomation('autoNextVolume', e.target.checked) }),
              h('span', { className: 'nw-label', style: { margin: 0 } }, '本卷满后自动开启下一卷'),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '全书目标字数（0=不设）'),
              h('input', { className: 'nw-input', type: 'number', min: '0', value: automation.targetWords ?? 0, disabled: busy, onChange: (e) => updateAutomation('targetWords', Number(e.target.value) || 0) }),
            ),
          ),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: () => run('project-update', { fields: { automation } }, { toast: '自动化设置已保存' }) }, '保存自动化设置'),
          ),
        ),
        h('div', { className: 'nw-muted', style: { margin: '18px 0 2px', fontWeight: 600, letterSpacing: '0.04em' } }, '概览'),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '写作统计'),
          (() => {
            const events = state.writing?.events ?? []
            const byDate = new Map()
            for (const event of events) {
              const date = event?.date
              if (!date) continue
              byDate.set(date, (byDate.get(date) ?? 0) + (Number(event.words) || 0))
            }
            const days = []
            for (let offset = 13; offset >= 0; offset -= 1) {
              const date = new Date()
              date.setDate(date.getDate() - offset)
              const key = date.toLocaleDateString('sv-SE')
              days.push({ key, label: `${date.getMonth() + 1}/${date.getDate()}`, words: byDate.get(key) ?? 0 })
            }
            const maxWords = Math.max(1, ...days.map((day) => day.words))
            const chapters = state.chapters ?? []
            const approved = chapters.filter((item) => item.hasFinal).length
            const ratio = chapters.length > 0 ? approved / chapters.length : 0
            const ring = 2 * Math.PI * 15.5
            return h('div', null,
              h('div', { className: 'nw-stat-grid' },
                h('div', { className: 'nw-stat-tile' },
                  h('div', { className: 'nw-stat-label' }, '今日字数'),
                  h('div', { className: 'nw-stat-value' }, String(state.writing?.todayWords ?? 0)),
                ),
                h('div', { className: 'nw-stat-tile' },
                  h('div', { className: 'nw-stat-label' }, '连续天数'),
                  h('div', { className: 'nw-stat-value' }, `${state.writing?.streakDays ?? 0} 天`),
                ),
                h('div', { className: 'nw-stat-tile' },
                  h('div', { className: 'nw-stat-label' }, '定稿 / 总章'),
                  h('div', { className: 'nw-stat-value' }, `${approved} / ${chapters.length}`),
                ),
              ),
              h('div', { className: 'nw-stat-row' },
                h('svg', { className: 'nw-ring', viewBox: '0 0 36 36', role: 'img', 'aria-label': `定稿完成度 ${Math.round(ratio * 100)}%` },
                  h('circle', { cx: 18, cy: 18, r: 15.5, fill: 'none', stroke: 'var(--dsw-alias-border-l1)', strokeWidth: 4 }),
                  h('circle', { cx: 18, cy: 18, r: 15.5, fill: 'none', stroke: 'var(--dsw-alias-brand-primary)', strokeWidth: 4, strokeLinecap: 'round', strokeDasharray: `${ratio * ring} ${ring}`, transform: 'rotate(-90 18 18)' }),
                  h('text', { x: 18, y: 21, textAnchor: 'middle', fontSize: 9, fill: 'currentColor' }, `${Math.round(ratio * 100)}%`),
                ),
                h('div', { className: 'nw-chart' },
                  h('div', { className: 'nw-chart-bars' },
                    days.map((day) =>
                      h('div', { key: day.key, className: 'nw-chart-col', title: `${day.label}：${day.words} 字` },
                        h('div', { className: 'nw-chart-fill', style: { height: `${day.words > 0 ? Math.max(4, Math.round((day.words / maxWords) * 100)) : 2}%` } }),
                        h('span', { className: 'nw-chart-label' }, day.label),
                      ),
                    ),
                  ),
                  h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '近 14 天每日字数（含生成与手改）'),
                ),
              ),
            )
          })(),
        ),
        h(StructureStats, { state }),
        h(HealthCheck, { state, goTo, run, busy }),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '进度与导出'),
          h('div', { className: 'nw-muted' },
            `${state.stats?.words ?? 0} 字${state.stats?.target ? ` / 目标 ${state.stats.target}` : ''} · ${state.stats?.approved ?? 0} 章定稿 · 今日 ${state.writing?.todayWords ?? 0} 字 · 连续 ${state.writing?.streakDays ?? 0} 天`,
          ),
          h('div', { className: 'nw-actions', style: { flexWrap: 'wrap', rowGap: '6px' } },
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy,
              onClick: async () => {
                const result = await run('export-manuscript', { format: 'md' }, { silent: true })
                if (result?.path) setExportPath(result.path)
              },
            }, '导出 Markdown'),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy,
              onClick: async () => {
                const result = await run('export-manuscript', { format: 'html' }, { silent: true })
                if (result?.path) setExportPath(result.path)
              },
            }, '导出 HTML（可打印 PDF）'),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy,
              onClick: async () => {
                const result = await run('export-manuscript', { format: 'epub' }, { silent: true })
                if (result?.path) setExportPath(result.path)
              },
            }, '导出 EPUB'),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy,
              onClick: async () => {
                const result = await run('export-manuscript', { format: 'docx' }, { silent: true })
                if (result?.path) setExportPath(result.path)
              },
            }, '导出 DOCX'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => run('summarize-missing', {}, { toast: '缺失摘要已补全' }) }, '补全缺失摘要'),
            exportPath ? h('span', { className: 'nw-muted', style: { wordBreak: 'break-all' } }, `已导出：${exportPath}`) : null,
          ),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '导入已有书稿'),
          h('p', { className: 'nw-muted' }, '选择一个包含 .md / .txt 章节文件的目录，批量导入为已定稿章节。当前项目已有章节时不会执行。'),
          h('div', { className: 'nw-actions', style: { flexWrap: 'wrap', rowGap: '6px' } },
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy,
              onClick: async () => {
                const service = resolveUiWorkspace()
                let dir = null
                if (service?.pickDirectory) {
                  try {
                    dir = await service.pickDirectory()
                  } catch {
                    dir = null
                  }
                }
                if (!dir && typeof window.prompt === 'function') {
                  dir = window.prompt('目录选择器不可用，请输入包含 .md/.txt 的绝对路径：', '')
                }
                if (!dir) return
                if (!(await requestConfirm({ title: '导入手稿', message: `从「${dir}」导入所有 .md/.txt？`, confirmLabel: '导入' }))) return
                run('import-manuscript', { sourcePath: dir }, { toast: '导入完成' })
              },
            }, '选择目录并导入'),
          ),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '当前阶段'),
          rows.map(([label, value, id]) =>
            h('div', { key: id, className: 'nw-row', style: { padding: '5px 0', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
              h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px' } },
                h('span', { className: `nw-dot ${statusClass(stepStatus(state, id))}` }),
                h('span', null, label),
              ),
              h('span', { className: 'nw-muted' }, displayStatus(value) || '—'),
            ),
          ),
        ),
        state.overview
          ? h('div', { className: 'nw-card' },
              h('h3', { className: 'nw-h3' }, '故事状态'),
              h('div', { className: 'nw-muted' },
                `时间线 ${state.overview.timeline?.length ?? 0} 章 · 未回收伏笔 ${state.overview.openForeshadowing?.length ?? 0} 条 · 已定稿 ${state.overview.stateChapters?.length ?? 0} 章`,
              ),
              h('div', { className: 'nw-field' },
                h('div', { className: 'nw-label' }, '时间线'),
                (state.overview.timeline ?? []).slice(-8).map((item) =>
                  h('div', { key: item.number, className: 'nw-kv' },
                    h('b', null, String(item.number)),
                    h('span', null, `${item.time || '—'} · ${item.place || '—'} · ${item.title || '未命名'}`),
                  ),
                ),
              ),
              h('div', { className: 'nw-field' },
                h('div', { className: 'nw-label' }, '未回收伏笔'),
                (state.overview.openForeshadowing ?? []).length
                  ? state.overview.openForeshadowing.slice(0, 10).map((item) =>
                      h('div', { key: item.id, className: 'nw-muted' }, `第 ${item.plantedAt} 章 · ${item.text}`),
                    )
                  : h('div', { className: 'nw-muted' }, '没有未回收伏笔。'),
              ),
            )
          : null,
        state.characterIndex?.length
          ? h('div', { className: 'nw-card' },
              h('div', { className: 'nw-row' },
                h('h3', { className: 'nw-h3' }, '角色索引'),
                h('span', { className: 'nw-muted' }, `${state.characterIndex.length} 个角色`),
              ),
              h('div', { className: 'nw-chip-list' },
                state.characterIndex.slice(0, 16).map((item) =>
                  h('div', { key: item.name, className: 'nw-chip', title: `出场：${item.chapters.join('、') || '未出场'}` },
                    h('span', null, item.name),
                    item.lastChapter ? h('span', { className: 'nw-muted' }, `第 ${item.lastChapter} 章`) : null,
                    item.inBible ? null : h('span', { className: 'nw-badge bad' }, '未入设定'),
                  ),
                ),
              ),
            )
          : null,
        h('div', { className: 'nw-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '项目快照'),
            h('span', { className: 'nw-muted' }, `${state.snapshots?.length ?? 0} 个`),
          ),
          h('p', { className: 'nw-muted' }, '快照把 story/ 与 .dsh-writing/ 复制到项目内 .deepnovel-snapshots/；恢复前会自动备份当前数据。'),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: () => run('snapshot-create', {}, { toast: '快照已创建' }) }, '创建快照'),
          ),
          (state.snapshots ?? []).length
            ? h('div', { style: { marginTop: '8px' } },
                state.snapshots.slice(0, 6).map((snapshot) =>
                  h('div', { key: snapshot.name, className: 'nw-kv' },
                    h('span', { className: 'nw-muted' }, snapshot.name),
                    h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => restoreSnapshot(snapshot.name) }, '恢复'),
                  ),
                ),
              )
            : h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '还没有快照。'),
        ),
        h('div', { className: 'nw-muted', style: { margin: '18px 0 2px', fontWeight: 600, letterSpacing: '0.04em' } }, '写作配置'),
        h('div', { className: 'nw-section-head' },
          h('div', { className: 'nw-section-title' }, '写作要求与素材'),
          h('div', { className: 'nw-section-hint' }, '共享写作要求、技能、素材与资料'),
        ),
        h('div', { className: 'nw-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '写作要求（共享）'),
            notesDirty ? h('span', { className: 'nw-badge', style: { marginLeft: '8px' } }, '未保存') : null,
            h('div', { className: 'nw-actions', style: { margin: 0 } },
              h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy || learnBusy, onClick: openLearn }, '从修订学习'),
            ),
          ),
          h('p', { className: 'nw-muted' }, '这里的要求会自动注入设定/大纲/正文生成，不需要复制到生成框；修改后点保存（未保存时显示提示，失焦会自动保存）。'),
          h('div', { className: 'nw-field' },
            h('textarea', {
              className: 'nw-textarea',
              style: { minHeight: '90px' },
              value: writingNotes,
              placeholder: '例：女性角色要立体；避免套路化爽点；控制节奏',
              onChange: (event) => {
                setWritingNotes(event.target.value)
                setNotesDirty(true)
              },
              onBlur: () => {
                if (!notesDirty) return
                void run('project-update', { fields: { writingNotes, writingNotesTasks: writingTasks } }, { toast: '写作要求已保存' })
                  .then(() => setNotesDirty(false))
                  .catch(() => setToast?.('写作要求保存失败'))
              },
            }),
          ),
          h('div', { className: 'nw-actions' },
            h('button', {
              type: 'button',
              className: 'nw-btn primary',
              disabled: busy,
              onClick: () => {
                void run('project-update', { fields: { writingNotes, writingNotesTasks: writingTasks } }, { toast: '写作要求已保存' })
                setNotesDirty(false)
              },
            }, '保存写作要求'),
          ),
          h('div', { className: 'nw-actions', style: { marginTop: '4px' } },
            [['bible', '设定'], ['outline', '大纲'], ['draft', '草稿'], ['revise', '修订（含修复/扩写/去AI味）']].map(([stage, label]) =>
              h('label', { key: stage, style: { display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' } },
                h('input', {
                  type: 'checkbox',
                  checked: writingTasks.includes(stage),
                  onChange: (event) => {
                    const nextTasks = event.target.checked ? [...writingTasks, stage] : writingTasks.filter((item) => item !== stage)
                    setWritingTasks(nextTasks)
                    void run('project-update', { fields: { writingNotes, writingNotesTasks: nextTasks } }, { silent: true })
                      .then(() => setNotesDirty(false))
                      .catch(() => setToast?.('写作要求保存失败'))
                  },
                }),
                label,
              ),
            ),
          ),
          h('div', { className: 'nw-muted', style: { marginTop: '4px' } },
            '不勾选 = 全部阶段生效；勾选后只在这些阶段生效（保存后下一次生成生效）。'),
          h('div', { className: 'nw-actions', style: { marginTop: '4px' } },
            h('button', {
              type: 'button',
              className: 'nw-btn ghost',
              onClick: () => {
                setWritingTasks([])
                void run('project-update', { fields: { writingNotes, writingNotesTasks: [] } }, { silent: true })
                  .then(() => setNotesDirty(false))
                  .catch(() => setToast?.('写作要求保存失败'))
              },
            }, '全部阶段'),
            h('button', {
              type: 'button',
              className: 'nw-btn ghost',
              onClick: () => {
                const nextTasks = ['draft', 'revise']
                setWritingTasks(nextTasks)
                void run('project-update', { fields: { writingNotes, writingNotesTasks: nextTasks } }, { silent: true })
                  .then(() => setNotesDirty(false))
                  .catch(() => setToast?.('写作要求保存失败'))
              },
            }, '仅正文'),
            h('button', {
              type: 'button',
              className: 'nw-btn ghost',
              onClick: () => {
                const nextTasks = ['outline', 'draft', 'revise']
                setWritingTasks(nextTasks)
                void run('project-update', { fields: { writingNotes, writingNotesTasks: nextTasks } }, { silent: true })
                  .then(() => setNotesDirty(false))
                  .catch(() => setToast?.('写作要求保存失败'))
              },
            }, '大纲+正文'),
          ),
          h('div', { className: 'nw-muted', style: { marginTop: '4px' } },
            '已生效于：设定生成、大纲生成、章节草稿、章节修订（保存后下一次生成生效）'),
          learnOpen
            ? h('div', { className: 'nw-modal-backdrop', onClick: closeLearn },
                h('div', { className: 'nw-modal', style: { maxWidth: '720px' }, onClick: (event) => event.stopPropagation() },
                  h('h3', { className: 'nw-h3', style: { margin: 0 } }, '从修订学习'),
                  h('p', { className: 'nw-muted' }, '分析草稿→定稿的修改，提炼稳定的写作偏好；只写入你勾选的条目，不会自动改写正文。'),
                  learnResult
                    ? h('div', null,
                        h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, learnResult.summary ?? ''),
                        h('div', { className: 'nw-muted', style: { marginTop: '2px' } },
                          `分析了 ${Number(learnResult.stats?.chapters ?? 0)} 章，新增 ${Number(learnResult.stats?.addedChars ?? 0)} 字，删除 ${Number(learnResult.stats?.removedChars ?? 0)} 字`),
                        (learnResult.preferences ?? []).length === 0
                          ? h('div', { className: 'nw-muted', style: { marginTop: '6px' } }, '这次修改没有提炼出稳定偏好')
                          : h('div', { style: { marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '8px' } },
                              (learnResult.preferences ?? []).map((item, index) =>
                                h('label', { key: index, style: { display: 'block', padding: '6px 8px', border: '1px solid var(--dsw-alias-border-l1)', borderRadius: '8px', cursor: 'pointer' } },
                                  h('div', { style: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' } },
                                    h('input', {
                                      type: 'checkbox',
                                      checked: Boolean(learnSelected[index]),
                                      disabled: learnBusy,
                                      onChange: (event) => setLearnSelected((prev) => ({ ...prev, [index]: event.target.checked })),
                                    }),
                                    h('span', { className: 'nw-badge' }, item?.dimension ?? '偏好'),
                                    h('strong', { style: { fontSize: '12px' } }, item?.observation ?? ''),
                                  ),
                                  item?.evidence ? h('div', { className: 'nw-muted', style: { marginTop: '2px' } }, item.evidence) : null,
                                  item?.rule ? h('div', { style: { marginTop: '2px', fontSize: '12px' } }, `规则：${item.rule}`) : null,
                                ),
                              ),
                            ),
                        (learnResult.chapters ?? []).length
                          ? h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, `涉及章节：${learnResult.chapters.map((item) => `第${item?.number}章`).join('、')}`)
                          : null,
                      )
                    : h('div', { style: { marginTop: '6px' } },
                        h('div', { className: 'nw-label' }, '范围'),
                        h('div', { style: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '4px' } },
                          [['3', '最近 3 章'], ['5', '最近 5 章'], ['6', '最近 6 章']].map(([value, label]) =>
                            h('label', { key: value, style: { display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' } },
                              h('input', {
                                type: 'radio',
                                name: 'revision-learn-scope',
                                checked: learnScope === value,
                                disabled: learnBusy,
                                onChange: () => setLearnScope(value),
                              }),
                              h('span', { className: 'nw-muted' }, label),
                            ),
                          ),
                        ),
                        h('div', { className: 'nw-field', style: { marginTop: '6px' } },
                          h('label', { className: 'nw-label' }, '指定章号（可选，留空按范围）'),
                          h('input', {
                            className: 'nw-input',
                            type: 'number',
                            min: '1',
                            value: learnNumber,
                            disabled: learnBusy,
                            placeholder: '例如 12',
                            onChange: (event) => setLearnNumber(event.target.value),
                          }),
                        ),
                      ),
                  learnError ? h('div', { className: 'nw-error', style: { marginTop: '6px' } }, learnError) : null,
                  h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                    h('button', { type: 'button', className: 'nw-btn', disabled: learnBusy, onClick: closeLearn }, '取消'),
                    learnResult
                      ? h('button', { type: 'button', className: 'nw-btn primary', disabled: learnBusy || !Object.values(learnSelected).some(Boolean), onClick: applyRevisionLearn }, learnBusy ? '追加中…' : '追加到写作要求')
                      : h('button', { type: 'button', className: 'nw-btn primary', disabled: learnBusy, onClick: runRevisionLearn }, learnBusy ? '分析中…' : '开始分析'),
                  ),
                ),
              )
            : null,
        ),
        h(PromptAndSkillsCard, { state, run, busy, setToast }),
        h('div', { className: 'nw-section-head' },
          h('div', { className: 'nw-section-title' }, '数据与存储'),
          h('div', { className: 'nw-section-hint' }, '存储状态与导入导出'),
        ),
        state.dataLayer
          ? h('div', { className: 'nw-card' },
              h('div', { className: 'nw-row' },
                h('h3', { className: 'nw-h3' }, '数据层'),
                h('span', { className: 'nw-muted' }, String(state.dataLayer.engine ?? 'SQLite')),
                h('button', { type: 'button', className: 'nw-btn ghost', disabled: busy, onClick: () => run('data-status', {}, { toast: '数据层状态已刷新' }) }, '刷新'),
              ),
              h('p', { className: 'nw-muted' },
                `${formatBytes(state.dataLayer.storyBytes ?? 0)} · 章节 ${Number(state.dataLayer.chapters) || 0} · 可检索条目 ${Number(state.dataLayer.ftsRows) || 0} · 文件存储`),
              dataExportPath
                ? h('div', { className: 'nw-muted', style: { marginTop: '4px', wordBreak: 'break-all' } }, `已导出：${dataExportPath}`)
                : null,
              fileImportBackupPath
                ? h('div', { className: 'nw-muted', style: { marginTop: '4px', wordBreak: 'break-all' } }, `上次导入备份：${fileImportBackupPath}`)
                : null,
              h('div', { className: 'nw-actions' },
                h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => run('reindex', {}, { toast: '索引已重建' }) }, '重建检索索引'),
                h('button', {
                  type: 'button',
                  className: 'nw-btn',
                  disabled: busy,
                  onClick: async () => {
                    const result = await run('export-file-project', {}, { silent: true })
                    if (!result) return
                    const target = typeof result === 'string' ? result : (result.path ?? result.exportPath ?? result.targetPath ?? result.target)
                    setDataExportPath(typeof target === 'string' ? target : null)
                    setToast?.('已导出到 exports/')
                  },
                }, '导出纯文件项目'),
                h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: openFileImport }, '导入纯文件项目'),
              ),
              fileImportOpen
                ? h('div', { className: 'nw-modal-backdrop', onClick: () => { if (!fileImportBusy) setFileImportOpen(false) } },
                    h('div', { className: 'nw-modal', onClick: (event) => event.stopPropagation() },
                      h('div', { className: 'nw-eyebrow' }, '导入纯文件项目'),
                      h('p', { className: 'nw-muted' }, '输入纯文件项目目录（绝对路径，形如 exports/file-project-<stamp>/，内含 story/）。会用该目录的 story/ 覆盖当前项目（先自动备份）。'),
                      h('input', {
                        className: 'nw-input',
                        style: { marginTop: '6px' },
                        value: fileImportPath,
                        disabled: fileImportBusy,
                        placeholder: '例如：D:/book/exports/file-project-20261030',
                        onChange: (event) => setFileImportPath(event.target.value),
                        onKeyDown: (event) => {
                          if (event.key === 'Enter' && fileImportPath.trim() && !fileImportBusy) doImportFileProject()
                        },
                      }),
                      fileImportError
                        ? h('div', { className: 'nw-banner warn', style: { marginTop: '6px' } }, fileImportError)
                        : null,
                      h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                        h('button', { type: 'button', className: 'nw-btn', disabled: fileImportBusy, onClick: () => setFileImportOpen(false) }, '取消'),
                        h('button', { type: 'button', className: 'nw-btn primary', disabled: fileImportBusy || !fileImportPath.trim(), onClick: doImportFileProject }, fileImportBusy ? '导入中…' : '确认导入'),
                      ),
                    ),
                  )
                : null,
            )
          : null,
        h('div', { className: 'nw-section-head' },
          h('div', { className: 'nw-section-title' }, '模型与上下文'),
          h('div', { className: 'nw-section-hint' }, '任务模型、上下文预算与提示词注入'),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '模型分配'),
          h('p', { className: 'nw-muted' }, '对话模型（DSH 会话当前模型）只负责理解需求与调用工具；真正的生成与审校走下面按任务指定的模型。留空即继承默认。正文类任务建议关闭思考或使用低等级。'),
          catalog
            ? h('div', null,
                h('div', { className: 'nw-model-row nw-model-head' },
                  h('span', null, '任务'),
                  h('span', null, '模型'),
                  h('span', null, '思考等级'),
                ),
                MODEL_TASKS.map((task, taskIndex) => {
                  const groupChanged = taskIndex === 0 || MODEL_TASKS[taskIndex - 1].group !== task.group
                  const selection = taskModel(task.id)
                  const value = selection.config?.provider ? `${selection.config.provider}::${selection.config.model}` : ''
                  const efforts = selection.info?.reasoning?.efforts ?? []
                  const effective = state.effectiveModels?.[task.id]
                  const autoLabel = task.prose
                    ? `自动（${effortLabel(effective?.reasoningEffort) || '关闭'}）`
                    : task.id === 'audit'
                      ? `自动（${effortLabel(effective?.reasoningEffort) || '低'}）`
                      : selection.inherited
                        ? `继承默认（${effortLabel(effective?.reasoningEffort) || '模型默认'}）`
                        : '模型默认'
                  return h('div', { key: task.id, className: 'nw-model-row-wrap' },
                    groupChanged ? h('div', { className: 'nw-model-group' }, task.group) : null,
                    h('div', { className: 'nw-model-row' },
                    h('div', { className: 'nw-model-task' },
                      task.label,
                      task.prose ? h('span', { className: 'nw-badge cur' }, '正文') : null,
                    ),
                    h('select', {
                      className: 'nw-select',
                      value,
                      disabled: busy,
                      onChange: (event) => updateModel(task.id, event.target.value),
                    },
                      h('option', { value: '' }, `继承默认（${defaultModelLabel}）`),
                      modelOptions.map((option) =>
                        h('option', { key: option.key, value: option.key }, option.label),
                      ),
                    ),
                    h('select', {
                      className: 'nw-select',
                      value: selection.config?.reasoningEffort ?? '',
                      disabled: busy || selection.inherited || efforts.length === 0,
                      onChange: (event) => updateReasoning(task.id, event.target.value),
                    },
                      h('option', { value: '' }, autoLabel),
                      efforts.map((effort) =>
                        h('option', { key: effort.id, value: effort.id }, effortLabel(effort.id) || effort.name || effort.id),
                      ),
                    ),
                    h('span', { className: 'nw-model-effective' },
                      selection.inherited ? `生效：${defaultModelLabel}` : '生效：已覆盖'),
                    ),
                  )
                }),
                h('div', { className: 'nw-model-row-wrap' },
                  h('div', { className: 'nw-model-group' }, '容错'),
                  h('div', { className: 'nw-model-row' },
                    h('div', { className: 'nw-model-task' }, '备用模型'),
                    h('select', {
                      className: 'nw-select',
                      value: models.fallback?.provider && models.fallback?.model ? `${models.fallback.provider}::${models.fallback.model}` : '',
                      disabled: busy,
                      onChange: (event) => {
                        const key = event.target.value
                        setModels((prev) => {
                          const next = { ...prev }
                          if (!key) {
                            delete next.fallback
                            return next
                          }
                          const [provider, model] = key.split('::')
                          next.fallback = { provider, model }
                          return next
                        })
                      },
                    },
                      h('option', { value: '' }, '不启用'),
                      modelOptions.map((option) => h('option', { key: option.key, value: option.key }, option.label)),
                    ),
                    h('span', { className: 'nw-model-effective' }, '主模型失败或返回空响应时自动降级一次（不截断输出）'),
                  ),
                ),
                h('div', { className: 'nw-muted', style: { marginTop: '6px' } },
                  `正文当前：${draftTask.provider || '—'} / ${draftTask.model || '—'} · 思考 ${effortLabel(draftEffort) || '自动（低）'}`,
                ),
                highProse
                  ? h('div', { className: 'nw-banner warn', style: { marginTop: '8px' } },
                      '正文思考等级偏高，建议改为关闭 / 低：正文生成不需要深度推理，关掉可以明显降低延迟和成本。',
                    )
                  : null,
                h('div', { className: 'nw-actions' },
                  h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: () => run('project-update', { fields: { models } }, { toast: '模型分配已保存' }) }, '保存模型分配'),
                  h('button', {
                    type: 'button',
                    className: 'nw-btn',
                    disabled: busy || Object.keys(models).length === 0,
                    onClick: () => {
                      setModels({})
                      run('project-update', { fields: { models: {} } }, { toast: '已全部改为继承默认' })
                    },
                  }, '全部继承默认'),
                ),
              )
            : h('div', { className: 'nw-muted' }, '正在读取 DSH 模型列表…'),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '上下文预算'),
          h('p', { className: 'nw-muted' }, '写作上下文按“故事设定 + 连续性 + 伏笔 + 时间线”裁剪，不把整段聊天历史塞进 prompt。数值越大越完整，token 也越多。'),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '最近状态章数'),
              h('input', { className: 'nw-input', type: 'number', min: '0', max: '3', value: contextConfig.recentStateChapters ?? 1, disabled: busy, onChange: (e) => updateContext('recentStateChapters', Number(e.target.value) || 0) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '上一章结尾字符数'),
              h('input', { className: 'nw-input', type: 'number', min: '0', max: '4000', value: contextConfig.maxTailChars ?? 1200, disabled: busy, onChange: (e) => updateContext('maxTailChars', Number(e.target.value) || 0) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '角色上限'),
              h('input', { className: 'nw-input', type: 'number', min: '0', max: '20', value: contextConfig.maxBibleCharacters ?? 6, disabled: busy, onChange: (e) => updateContext('maxBibleCharacters', Number(e.target.value) || 0) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '规则上限'),
              h('input', { className: 'nw-input', type: 'number', min: '0', max: '20', value: contextConfig.maxRules ?? 6, disabled: busy, onChange: (e) => updateContext('maxRules', Number(e.target.value) || 0) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '未回收伏笔上限'),
              h('input', { className: 'nw-input', type: 'number', min: '0', max: '30', value: contextConfig.maxForeshadow ?? 8, disabled: busy, onChange: (e) => updateContext('maxForeshadow', Number(e.target.value) || 0) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '时间线章数'),
              h('input', { className: 'nw-input', type: 'number', min: '0', max: '20', value: contextConfig.maxTimeline ?? 5, disabled: busy, onChange: (e) => updateContext('maxTimeline', Number(e.target.value) || 0) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '上下文总字符上限'),
              h('input', { className: 'nw-input', type: 'number', min: '4000', max: '60000', step: '1000', value: contextConfig.maxContextChars ?? 16000, disabled: busy, onChange: (e) => updateContext('maxContextChars', Number(e.target.value) || 16000) }),
            ),
          ),
          h('p', { className: 'nw-muted', style: { marginTop: '6px' } },
            '「上一章结尾字符数」控制续写时提供给模型的上一章原文量：0=不给；1200=只给结尾；3000 以上接近整章。它用于让下一章接住动作和情绪，避免重复上一章。',
          ),
          h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '6px' } },
            h('input', { type: 'checkbox', checked: contextConfig.includeForeshadowing !== false, disabled: busy, onChange: (e) => updateContext('includeForeshadowing', e.target.checked) }),
            h('span', { className: 'nw-muted' }, '把未回收伏笔放进上下文'),
          ),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: () => run('project-update', { fields: { context: contextConfig } }, { toast: '上下文预算已保存' }) }, '保存上下文预算'),
          ),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '提示词注入'),
          h('p', { className: 'nw-muted' }, '需要每次生成都遵守的固定要求写在这里（长期规则）；页面上的「方向 / 额外要求」只作用于对应步骤，但会按项目记住上次内容。项目级只影响本项目的生成调用；全局级影响所有项目，并追加到 DeepNovel 预设会话的系统提示词。'),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '作用域'),
              h('select', {
                className: 'nw-select',
                value: promptScope,
                disabled: busy,
                onChange: (event) => switchPromptScope(event.target.value),
              },
                h('option', { value: 'project' }, '项目级（仅本项目）'),
                h('option', { value: 'global' }, '全局级（所有项目 + 预设会话）'),
              ),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '注入位置'),
              h('select', {
                className: 'nw-select',
                value: promptDraft.position,
                disabled: busy,
                onChange: (event) => updatePrompt({ position: event.target.value }),
              },
                h('option', { value: 'suffix' }, '追加到系统提示词末尾'),
                h('option', { value: 'prefix' }, '放在系统提示词开头'),
              ),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '应用任务'),
              h('select', {
                className: 'nw-select',
                value: promptDraft.tasks.length > 0 ? 'prose' : 'all',
                disabled: busy,
                onChange: (event) =>
                  updatePrompt({ tasks: event.target.value === 'all' ? [] : [...PROMPT_PROSE_TASKS] }),
              },
                h('option', { value: 'prose' }, '仅正文 / 修订 / 修复'),
                h('option', { value: 'all' }, '全部任务（含构思、设定、大纲、审稿）'),
              ),
            ),
            h('label', { style: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', alignSelf: 'end', paddingBottom: '10px' } },
              h('input', { type: 'checkbox', checked: Boolean(promptDraft.enabled), disabled: busy, onChange: (event) => updatePrompt({ enabled: event.target.checked }) }),
              h('span', { className: 'nw-label', style: { margin: 0 } }, '启用注入'),
            ),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '注入文本'),
            h('textarea', {
              className: 'nw-textarea',
              style: { minHeight: '160px' },
              value: promptDraft.text,
              disabled: busy,
              placeholder: '写下要追加的提示词，例如对叙事尺度、审查口径、输出格式或禁止项的补充要求。',
              onChange: (event) => updatePrompt({ text: event.target.value }),
            }),
          ),
          promptDraft.tasks.length === 0
            ? h('div', { className: 'nw-banner warn', style: { marginBottom: '8px' } },
                '已选择全部任务：构思、设定、大纲等 JSON 任务也会注入，注入文本请避免与 JSON 输出要求冲突。',
              )
            : null,
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: savePrompt }, '保存注入设置'),
            h('button', {
              type: 'button',
              className: 'nw-btn',
              disabled: busy || (!promptDraft.text && !promptDraft.enabled),
              onClick: async () => {
                const next = { ...promptDraft, text: '', enabled: false }
                setPromptDraft(next)
                const result = await run(
                  'prompt-save',
                  { scope: promptScope, config: next },
                  { toast: '已清空注入文本' },
                )
                if (result) setPromptDraft(normalizePromptDraft(result))
              },
            }, '清空并禁用'),
            h('span', { className: 'nw-muted', style: { wordBreak: 'break-all' } },
              promptScope === 'project'
                ? '保存到 story/prompt.json'
                : `保存到 ${state.promptInjection?.globalPathDisplay ?? '~/.dsh/novel-writer/prompt-injection.json'}`,
            ),
          ),
        ),
        h('div', { className: 'nw-section-head' },
          h('div', { className: 'nw-section-title' }, '数据与维护'),
          h('div', { className: 'nw-section-hint' }, '搜索、维护索引与危险操作'),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '搜索'),
          h('div', { style: { display: 'flex', gap: '8px' } },
            h('input', {
              className: 'nw-input',
              value: searchQuery,
              disabled: busy,
              placeholder: '搜章节、设定、章纲…',
              onChange: (event) => setSearchQuery(event.target.value),
              onKeyDown: (event) => {
                if (event.key === 'Enter') runSearch()
              },
            }),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || searching || !searchQuery.trim(), onClick: runSearch }, searching ? '搜索中…' : '搜索'),
          ),
          searchResults
            ? searchResults.results.length
              ? h('div', { style: { marginTop: '10px' } },
                  h('div', { className: 'nw-muted' },
                    `${searchResults.results.length} 条${Number.isFinite(Number(searchResults.elapsed)) ? ` · ${Number(searchResults.elapsed)} ms` : ''}`),
                  h('div', { className: 'nw-list', style: { marginTop: '6px' } },
                    searchResults.results.map((result, index) => {
                      const type = searchTypeOf(result)
                      const number = Number(result?.number)
                      const snippetSource = typeof result?.snippet === 'string' && result.snippet
                        ? result.snippet
                        : typeof result?.text === 'string'
                          ? result.text.slice(0, 120)
                          : ''
                      return h('button', {
                        key: `${type || 'result'}-${index}`,
                        type: 'button',
                        className: 'nw-list-item',
                        title: result?.title ?? '',
                        onClick: () => openSearchResult(result),
                      },
                        h('span', { className: 'nw-badge' }, SEARCH_TYPE_LABELS[type] ?? (type || '结果')),
                        Number.isFinite(number) && number > 0 && (type === 'chapter' || type === 'summary' || type === 'outline')
                          ? h('span', { className: 'nw-badge' }, `第 ${number} 章`)
                          : null,
                        h('span', { style: { minWidth: 0, flex: 1 } },
                          h('div', { className: 'nw-list-title' }, result?.title ?? ''),
                          snippetSource
                            ? h('div', { className: 'nw-muted', style: { whiteSpace: 'normal', lineHeight: 1.4 } }, markSearchSnippet(snippetSource))
                            : null,
                        ),
                      )
                    }),
                  ),
                )
              : h('div', { className: 'nw-muted', style: { marginTop: '8px' } }, `没有找到「${searchResults.query ?? searchQuery}」`)
            : null,
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '数据维护'),
          h('p', { className: 'nw-muted' }, '检查章纲中已不存在的旧章节目录与状态文件；删除前会先确认。'),
          h('div', { className: 'nw-actions' },
            h('button', {
              type: 'button',
              className: 'nw-btn danger',
              disabled: busy,
              onClick: async () => {
                const orphans = await run('find-orphans', {}, { silent: true })
                if (!orphans) return
                const total = (orphans.chapterDirs ?? []).length + (orphans.stateFiles ?? []).length
                if (total === 0) {
                  setToast?.('没有发现孤立文件')
                  return
                }
                if (!(await requestConfirm({
                  title: '清理孤立文件',
                  message: `发现 ${(orphans.chapterDirs ?? []).length} 个孤立章节目录、${(orphans.stateFiles ?? []).length} 个孤立状态文件，删除？`,
                  danger: true,
                }))) return
                run('clean-orphans', {}, { toast: '孤立文件已清理' })
              },
            }, '检查并清理孤立文件'),
          ),
        ),
        h('div', { className: 'nw-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '错误日志'),
            h('div', { className: 'nw-actions', style: { marginLeft: 'auto' } },
              h('button', { type: 'button', className: 'nw-btn', disabled: pluginLogsBusy, onClick: loadPluginLogs }, pluginLogsBusy ? '读取中…' : pluginLogs ? '刷新' : '读取最近错误'),
              pluginLogs && pluginLogs.length
                ? h('button', {
                    type: 'button',
                    className: 'nw-btn ghost',
                    onClick: async () => {
                      try {
                        await navigator.clipboard.writeText(pluginLogs.map((entry) => `${entry.at ?? ''} ${entry.action ?? entry.tool ?? ''} ${entry.message ?? ''}`).join('\n'))
                        setToast?.('错误日志已复制')
                      } catch {
                        setToast?.('复制失败')
                      }
                    },
                  }, '复制')
                : null,
            ),
          ),
          h('p', { className: 'nw-muted' }, '插件操作与模型调用的失败记录（全局日志，最多显示最近 30 条）。'),
          pluginLogs === null
            ? null
            : pluginLogs.length === 0
              ? h('div', { className: 'nw-muted' }, '没有错误记录。')
              : h('div', { style: { display: 'grid', gap: '4px', marginTop: '4px', fontSize: '12px' } },
                  pluginLogs.map((entry, index) => h('div', { key: `${entry.at}-${index}`, style: { borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: '4px' } },
                    h('div', { className: 'nw-muted' }, `${entry.at ?? ''} · ${entry.action ?? entry.tool ?? ''}`),
                    h('div', null, entry.message ?? ''),
                  )),
                ),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '危险操作：解除初始化'),
          h('p', { className: 'nw-muted' }, '解除后写作台会把这个目录当作未初始化项目；story/ 与 .dsh-writing/ 会被移入项目内的备份目录，不会直接删除。'),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn danger', disabled: busy || uninitBusy, onClick: autoUninitialize }, uninitBusy ? '解除中…' : '自动解除（二次确认）'),
            h('button', { type: 'button', className: 'nw-btn', onClick: () => setShowUninit((value) => !value) }, showUninit ? '收起手动方案' : '查看手动方案'),
          ),
          showUninit
            ? h('div', { className: 'nw-banner warn', style: { marginTop: '10px' } },
                h('div', { className: 'nw-label', style: { marginBottom: '4px' } }, '手动解除：先备份，再删除'),
                h('div', { className: 'nw-muted', style: { whiteSpace: 'pre-wrap', lineHeight: 1.7 } }, manualUninitText),
                h('div', { className: 'nw-actions' },
                  h('button', { type: 'button', className: 'nw-btn', onClick: copyUninitManual }, manualCopied ? '已复制' : '复制手动步骤'),
                ),
              )
            : null,
        ),
        h('div', { className: 'nw-section-head' },
          h('div', { className: 'nw-section-title' }, '流程与工具'),
          h('div', { className: 'nw-section-hint' }, '固定流程、拆书与构思对话'),
        ),
        h('div', { className: 'nw-card' },
          h('h3', { className: 'nw-h3' }, '固定流程'),
          h('ol', { className: 'nw-guide', style: { paddingLeft: '18px' } },
            h('li', null, '构思：生成候选，确认一个方向'),
            h('li', null, '文风：套用模板，微调并确认契约'),
            h('li', null, '设定：角色、地点、规则、势力、物品'),
            h('li', null, '大纲：生成章纲，逐章编辑并确认'),
            h('li', null, '章节：草稿、规则/风格质检、修订、定稿、连续写作'),
          ),
          h('p', { className: 'nw-muted' }, '写作台负责流程与审阅。'),
        ),
      )
    }

    /*
     * 拆书结果分区渲染：当前拆解与历史记录共用。
     * 旧记录缺 units/settings/relations/techniques 等字段时只渲染已有分区，不显示空标题。
     */
    function DeconstructResult({ data, stages }) {
      const analysis = data && typeof data === 'object' ? data : {}
      const stageList = Array.isArray(stages) ? stages : Array.isArray(analysis.stages) ? analysis.stages : []
      const stageSectionMap = {
        'deconstruct.structure': ['summary', 'units'],
        'deconstruct.characters': ['characters', 'settings', 'relations'],
        'deconstruct.technique': ['techniques', 'hooks', 'pacing'],
      }
      const stageCovers = (stage, key) => {
        if (!stage) return false
        if (Array.isArray(stage.sections)) return stage.sections.includes(key)
        const fallback = stageSectionMap[stage.key]
        if (Array.isArray(fallback)) return fallback.includes(key)
        return stage.key === key
      }
      const failedStageFor = (key) => stageList.find((item) => item && item.ok === false && stageCovers(item, key)) ?? null
      const stageWarnings = (keys) => {
        const hitStages = []
        for (const key of keys) {
          const stage = failedStageFor(key)
          if (stage && !hitStages.includes(stage)) hitStages.push(stage)
        }
        return hitStages.map((stage) => h('div', { className: 'nw-banner warn', style: { marginTop: '6px' } }, `本阶段解析失败：${stage.error ?? '未知错误'}`))
      }
      const stageWarning = (key) => stageWarnings([key])[0] ?? null
      const section = (label, body, warn) => {
        if (!body && !warn) return null
        return h('div', { style: { marginTop: '10px' } },
          h('div', { className: 'nw-result-label' }, label),
          warn,
          body,
        )
      }
      const itemText = (item) => {
        if (item == null) return ''
        if (typeof item === 'string') return item
        return String(item.name ?? item.title ?? item.text ?? item.id ?? '')
      }
      const characterText = (item) => {
        if (item == null) return ''
        if (typeof item === 'string') return item
        return [item.name ?? item.title, item.role, item.description].filter((part) => typeof part === 'string' && part.trim()).join(' · ')
      }
      const summary = typeof analysis.summary === 'string' ? analysis.summary.trim() : ''
      const units = Array.isArray(analysis.units) ? analysis.units.filter(Boolean) : []
      const characters = Array.isArray(analysis.characters) ? analysis.characters.filter(Boolean) : []
      const settings = analysis.settings && typeof analysis.settings === 'object' ? analysis.settings : {}
      const settingGroups = [['locations', '地点'], ['rules', '规则'], ['factions', '势力'], ['items', '物品']]
        .map(([key, label]) => {
          const list = Array.isArray(settings[key]) ? settings[key].filter(Boolean) : []
          if (!list.length) return null
          return h('div', { key, style: { marginTop: '4px' } },
            h('div', { className: 'nw-muted' }, label),
            list.map((item, index) => h('div', { key: index, className: 'nw-result-item' }, `· ${itemText(item)}`)),
          )
        })
        .filter(Boolean)
      const relations = Array.isArray(analysis.relations) ? analysis.relations.filter(Boolean) : []
      const techniques = Array.isArray(analysis.techniques) ? analysis.techniques.filter(Boolean) : []
      const hooks = Array.isArray(analysis.hooks) ? analysis.hooks.filter(Boolean) : []
      const pacing = typeof analysis.pacing === 'string' ? analysis.pacing.trim() : ''
      const techniquesBlock = techniques.length
        ? h('div', null, techniques.map((tech, index) => h('details', { key: index, className: 'nw-qa-details' },
            h('summary', { className: 'nw-qa-summary-line' }, String(tech.name ?? `技法 ${index + 1}`)),
            tech.how ? h('div', { className: 'nw-muted' }, `怎么做：${tech.how}`) : null,
            tech.example ? h('div', { className: 'nw-muted', style: { whiteSpace: 'pre-wrap', marginTop: '2px' } }, `示例：${tech.example}`) : null,
          )))
        : null
      const hooksBlock = hooks.length
        ? h('div', { style: { marginTop: techniquesBlock ? '6px' : 0 } },
            h('div', { className: 'nw-muted' }, '可复用桥段'),
            hooks.slice(0, 8).map((hook, index) => h('div', { key: index, className: 'nw-result-item' }, `· ${itemText(hook)}`)),
          )
        : null
      const techniqueHints = stageWarnings(['techniques', 'hooks'])
      return h('div', null,
        section('故事梗概',
          summary ? h('div', { className: 'nw-muted', style: { whiteSpace: 'pre-wrap' } }, summary) : null,
          stageWarning('summary')),
        section('分章 / 分段编年',
          units.length
            ? h('div', null, units.map((unit, index) => {
                const number = Number.isFinite(Number(unit.index)) ? Number(unit.index) : index + 1
                return h('div', {
                  key: index,
                  className: 'nw-result-item',
                  style: { display: 'flex', gap: '6px', alignItems: 'flex-start', flexWrap: 'wrap' },
                  title: unit.span ? String(unit.span) : undefined,
                },
                  h('span', { style: { flex: '0 0 auto' } }, `#${number}`),
                  unit.function ? h('span', { className: 'nw-badge' }, String(unit.function)) : null,
                  unit.summary ? h('span', { style: { flex: '1 1 200px', minWidth: 0 } }, String(unit.summary)) : null,
                )
              }))
            : null,
          stageWarning('units')),
        section('人物',
          characters.length
            ? h('div', null, characters.map((item, index) => h('div', { key: index, className: 'nw-result-item' }, `· ${characterText(item)}`)))
            : null,
          stageWarning('characters')),
        section('设定',
          settingGroups.length ? h('div', null, settingGroups) : null,
          stageWarning('settings')),
        section('人物关系',
          relations.length
            ? h('div', null, relations.map((rel, index) => {
                const from = String(rel.from ?? rel.source ?? '?')
                const to = String(rel.to ?? rel.target ?? '?')
                const type = rel.type ?? rel.relation ?? ''
                return h('div', { key: index, className: 'nw-result-item' },
                  `${from} → ${to}${type ? ` · ${type}` : ''}${rel.note ? `（${rel.note}）` : ''}`)
              }))
            : null,
          stageWarning('relations')),
        (techniquesBlock || hooksBlock || techniqueHints.length)
          ? h('div', { style: { marginTop: '10px' } },
              h('div', { className: 'nw-result-label' }, '技法与钩子'),
              techniqueHints,
              techniquesBlock,
              hooksBlock,
            )
          : null,
        section('节奏观察',
          pacing ? h('div', { className: 'nw-muted', style: { whiteSpace: 'pre-wrap' } }, pacing) : null,
          stageWarning('pacing')),
      )
    }

    function DeconstructPanel({ state, run, busy, setToast, onSaveReference }) {
      const [title, setTitle] = useState('')
      const [text, setText] = useState('')
      const [analysis, setAnalysis] = useState(null)
      const [stages, setStages] = useState(null)
      const [working, setWorking] = useState(false)
      const [viewingId, setViewingId] = useState(null)
      const history = (Array.isArray(state.deconstructions?.items) ? state.deconstructions.items : []).slice(0, 10)
      const analyze = async () => {
        if (!text.trim()) return
        setWorking(true)
        try {
          const result = await run('deconstruct-text', { title: title || undefined, text }, { silent: true })
          if (result?.analysis) {
            setAnalysis(result.analysis)
            setStages(Array.isArray(result.stages) ? result.stages : null)
            setViewingId(null)
          }
        } finally {
          setWorking(false)
        }
      }
      const saveAsReference = async () => {
        if (!analysis || typeof onSaveReference !== 'function') return
        try {
          await onSaveReference(analysis, title)
          setToast('已存为灵感资料')
        } catch (error) {
          setToast(`保存失败：${String(error?.message ?? error)}`)
        }
      }
      return h('div', { className: 'nw-card', style: { marginTop: '10px' } },
        h('div', { className: 'nw-row' },
          h('h3', { className: 'nw-h3' }, '拆书'),
          h('span', { className: 'nw-muted' }, '分析已有小说，提炼可复用结构'),
        ),
        h('input', {
          className: 'nw-input',
          style: { marginTop: '6px' },
          placeholder: '标题（可留空）',
          value: title,
          disabled: working,
          onChange: (event) => setTitle(event.target.value),
        }),
        h('textarea', {
          className: 'nw-textarea',
          style: { minHeight: '140px', marginTop: '6px' },
          placeholder: '粘贴要拆解的小说文本（取前 12000 字）',
          value: text,
          disabled: working,
          onChange: (event) => setText(event.target.value),
        }),
        h('div', { className: 'nw-actions' },
          h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || working || !text.trim(), onClick: analyze }, working ? '拆解中…' : '拆解文本'),
        ),
        analysis
          ? h('div', { style: { marginTop: '8px' } },
              h(DeconstructResult, { data: analysis, stages }),
              h('div', { className: 'nw-actions' },
                typeof onSaveReference === 'function'
                  ? h('button', { type: 'button', className: 'nw-btn', onClick: saveAsReference }, '存为灵感资料')
                  : null,
              ),
            )
          : null,
        history.length
          ? h('div', { style: { marginTop: '12px' } },
              h('div', { className: 'nw-row' },
                h('h3', { className: 'nw-h3' }, '历史拆书'),
                h('span', { className: 'nw-muted' }, `${history.length} 条`),
              ),
              history.map((item, index) => {
                const key = item?.id ?? `history-${index}`
                const open = viewingId === key
                const date = typeof item?.createdAt === 'string' ? item.createdAt.slice(0, 10) : ''
                return h('div', { key, style: { borderTop: '1px solid var(--dsw-alias-border-l1)', marginTop: '6px', paddingTop: '6px' } },
                  h('div', { className: 'nw-row' },
                    h('div', { style: { minWidth: 0, flex: 1 } },
                      h('div', { style: { fontSize: '12px', fontWeight: 600 } }, item?.title ?? '未命名拆书'),
                      date ? h('div', { className: 'nw-muted' }, date) : null,
                    ),
                    h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => setViewingId(open ? null : key) }, open ? '收起' : '查看'),
                  ),
                  open
                    ? h(DeconstructResult, {
                        data: item?.analysis && typeof item.analysis === 'object' ? item.analysis : item,
                        stages: item?.stages,
                      })
                    : null,
                )
              }),
            )
          : null,
      )
    }

    function PremiseView({ state, run, busy, goTo, setToast }) {
      const premise = state.premise ?? {}
      const chosen = premise.chosen ?? null
      const confirmed = premise.status === 'confirmed' && Boolean(chosen)
      const savedDraft = premise.draft && typeof premise.draft === 'object' ? premise.draft : null
      const initialDraft = savedDraft ?? chosen ?? {}
      const [fields, setFields] = useState(() => ({
        title: initialDraft.title ?? '',
        premise: initialDraft.premise ?? '',
        protagonist: initialDraft.protagonist ?? '',
        reader: initialDraft.reader ?? '',
        conflict: initialDraft.conflict ?? '',
        genre: Array.isArray(initialDraft.genre) ? initialDraft.genre : [],
        length: {
          chapters: Number(initialDraft.length?.chapters ?? 12) || 12,
          wordsPerChapter: Number(initialDraft.length?.wordsPerChapter ?? 2500) || 2500,
        },
      }))
      const [input, setInput] = useState('')
      const [history, setHistory] = useState([])
      const [working, setWorking] = useState(false)
      const [pending, setPending] = useState(() => (savedDraft?.pending && typeof savedDraft.pending === 'object'
        ? { draft: savedDraft.pending, input: '' }
        : null))
      const [elements, setElements] = useState(null)
      const [versions, setVersions] = useState(() => (Array.isArray(savedDraft?.versions) ? savedDraft.versions : []))
      const [questions, setQuestions] = useState([])
      const [answers, setAnswers] = useState(() => (savedDraft?.answers && typeof savedDraft.answers === 'object' ? savedDraft.answers : {}))
      const [interviewIndex, setInterviewIndex] = useState(() => Number(savedDraft?.interviewIndex ?? 0) || 0)
      const [interviewDone, setInterviewDone] = useState(() => savedDraft?.interviewDone === true || Boolean(savedDraft && (savedDraft.title || savedDraft.premise || savedDraft.protagonist)))
      const [interviewInput, setInterviewInput] = useState('')
      const [refs, setRefs] = useState({ sources: [] })
      const [refId, setRefId] = useState(() => savedDraft?.referenceId ?? '')
      const [newBookParent, setNewBookParent] = useState(null)
      const [newBookName, setNewBookName] = useState('')
      const [resetBusy, setResetBusy] = useState(false)

      const chosenId = chosen?.id ?? null
      const lastConfirmedRef = useRef(confirmed)
      useEffect(() => {
        if (confirmed && chosen) {
          setFields({
            title: chosen.title ?? '',
            premise: chosen.premise ?? '',
            protagonist: chosen.protagonist ?? '',
            reader: chosen.reader ?? '',
            conflict: chosen.conflict ?? '',
            genre: Array.isArray(chosen.genre) ? chosen.genre : [],
            length: {
              chapters: Number(chosen.length?.chapters ?? 12) || 12,
              wordsPerChapter: Number(chosen.length?.wordsPerChapter ?? 2500) || 2500,
            },
          })
          setInterviewDone(true)
        } else if (lastConfirmedRef.current && !confirmed && !chosen) {
          // 从“已确认”回到未确认：有草稿（撤销确认）就恢复草稿，没有草稿（真重置）才清空
          if (savedDraft) {
            setFields({
              title: savedDraft.title ?? '',
              premise: savedDraft.premise ?? '',
              protagonist: savedDraft.protagonist ?? '',
              reader: savedDraft.reader ?? '',
              conflict: savedDraft.conflict ?? '',
              genre: Array.isArray(savedDraft.genre) ? savedDraft.genre : [],
              length: {
                chapters: Number(savedDraft.length?.chapters ?? 12) || 12,
                wordsPerChapter: Number(savedDraft.length?.wordsPerChapter ?? 2500) || 2500,
              },
            })
            setAnswers(savedDraft.answers && typeof savedDraft.answers === 'object' ? savedDraft.answers : {})
            setInterviewIndex(Number(savedDraft.interviewIndex ?? 0) || 0)
            setInterviewDone(savedDraft.interviewDone === true)
          } else {
            setFields({ title: '', premise: '', protagonist: '', reader: '', conflict: '', genre: [], length: { chapters: 12, wordsPerChapter: 2500 } })
            setPending(null)
            setVersions([])
            setRefId('')
            setAnswers({})
            setInterviewIndex(0)
            setInterviewDone(false)
            setInterviewInput('')
          }
        }
        lastConfirmedRef.current = confirmed
      }, [confirmed, chosenId])

      // 未确认草稿自动保存（防抖）：挂载后不立刻写盘，只有内容真正变化才保存，避免空字段覆盖已有草稿
      const lastSavedSnapshotRef = useRef(null)
      useEffect(() => {
        if (confirmed || !state.projectRoot) return undefined
        const snapshot = JSON.stringify({ fields, refId, answers, interviewIndex, interviewDone, pending: pending?.draft ?? null })
        if (lastSavedSnapshotRef.current === null) {
          lastSavedSnapshotRef.current = snapshot
          return undefined
        }
        if (lastSavedSnapshotRef.current === snapshot) return undefined
        const timer = setTimeout(() => {
          lastSavedSnapshotRef.current = snapshot
          runProjectAction(state.projectRoot, 'premise-save-draft', {
            fields,
            referenceId: refId || null,
            pending: pending?.draft ?? null,
            versions,
            answers,
            interviewIndex,
            interviewDone,
          }).catch(() => {})
        }, 300)
        return () => clearTimeout(timer)
      }, [confirmed, state.projectRoot, fields, refId, pending, versions, answers, interviewIndex, interviewDone])

      // 页面隐藏/离开时立即落盘：避免生成完没确认就切换页面导致草稿丢失
      useEffect(() => {
        if (confirmed || !state.projectRoot) return undefined
        const flush = () => {
          try {
            fetch('/novel-writer/project-action', {
              method: 'POST',
              headers: { 'content-type': 'application/json' },
              keepalive: true,
              body: JSON.stringify({
                projectRoot: state.projectRoot,
                action: 'premise-save-draft',
                params: {
                  fields,
                  referenceId: refId || null,
                  pending: pending?.draft ?? null,
                  versions,
                  answers,
                  interviewIndex,
                  interviewDone,
                },
              }),
            }).catch(() => {})
          } catch {
            // best-effort
          }
        }
        const onVisibility = () => { if (document.visibilityState === 'hidden') flush() }
        window.addEventListener('pagehide', flush)
        document.addEventListener('visibilitychange', onVisibility)
        return () => {
          window.removeEventListener('pagehide', flush)
          document.removeEventListener('visibilitychange', onVisibility)
        }
      }, [confirmed, state.projectRoot, fields, refId, pending, versions, answers, interviewIndex, interviewDone])

      useEffect(() => {
        if (confirmed || !state.projectRoot) return undefined
        let alive = true
        runProjectAction(state.projectRoot, 'skills-list', {})
          .then((data) => {
            if (!alive) return
            const flow = (data?.skills ?? []).find((item) => item.name === 'flow-premise')
            if (Array.isArray(flow?.elements) && flow.elements.length) setElements(flow.elements)
            if (Array.isArray(flow?.questions) && flow.questions.length) setQuestions(flow.questions)
          })
          .catch(() => {})
        return () => { alive = false }
      }, [confirmed, state.projectRoot])

      useEffect(() => {
        if (confirmed || !state.projectRoot) return undefined
        let alive = true
        fetch(`/novel-writer/references?projectRoot=${encodeURIComponent(state.projectRoot)}`, { cache: 'no-store' })
          .then((response) => response.json())
          .then((body) => { if (alive && body?.ok) setRefs(body.data ?? { sources: [] }) })
          .catch(() => {})
        return () => { alive = false }
      }, [confirmed, state.projectRoot])

      const update = (key, value) => setFields((prev) => ({ ...prev, [key]: value }))
      const updateLength = (key, value) => setFields((prev) => ({
        ...prev,
        length: { ...(prev.length ?? {}), [key]: Number(value) || 0 },
      }))
      const reference = (refs.sources ?? []).find((item) => item.id === refId) ?? null
      const mergeDraft = (base, draft) => ({
        ...base,
        title: draft?.title || base.title,
        premise: draft?.premise || base.premise,
        protagonist: draft?.protagonist || base.protagonist,
        genre: Array.isArray(draft?.genre) && draft.genre.length ? draft.genre : base.genre,
        length: draft?.length
          ? {
              chapters: Number(draft.length.chapters ?? base.length?.chapters) || base.length?.chapters || 0,
              wordsPerChapter: Number(draft.length.wordsPerChapter ?? base.length?.wordsPerChapter) || base.length?.wordsPerChapter || 0,
            }
          : base.length,
      })
      const applyDraft = (draft) => setFields((prev) => mergeDraft(prev, draft))
      const saveDraftNow = (overrides = {}) => {
        if (confirmed || !state.projectRoot) return
        try {
          runProjectAction(state.projectRoot, 'premise-save-draft', {
            fields,
            referenceId: refId || null,
            pending: pending?.draft ?? null,
            versions,
            answers,
            interviewIndex,
            interviewDone,
            ...overrides,
          }).catch(() => {})
        } catch {
          // best-effort
        }
      }

      const send = async () => {
        const text = input.trim()
        if (!text || working || busy) return
        setWorking(true)
        try {
          const result = await run('premise-draft', {
            instruction: text,
            reference: reference ? { title: reference.title, kind: reference.kind, note: reference.note } : undefined,
            history: history.slice(-12),
            count: 1,
          }, { silent: true })
          const draft = result?.drafts?.[0] ?? null
          if (!draft) {
            setToast?.('没有整理出草稿，换个说法再试')
            return
          }
          setPending({ draft, input: text })
          setHistory((prev) => [...prev, { role: 'user', content: text }].slice(-20))
          setInput('')
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        } finally {
          setWorking(false)
        }
      }

      const rephrase = async () => {
        if (working || busy) return
        setWorking(true)
        try {
          const result = await run('premise-draft', {
            instruction: fields.premise || input,
            history: history.slice(-12),
            count: 2,
          }, { silent: true })
          const drafts = result?.drafts ?? []
          if (!drafts.length) {
            setToast?.('没有生成新的写法')
            return
          }
          setVersions(drafts.map((draft, index) => ({ ...draft, label: draft.title || `写法 ${index + 1}` })))
          setToast?.('已生成几种写法，点版本切换')
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        } finally {
          setWorking(false)
        }
      }

      const confirm = async () => {
        if (working || busy) return
        if (!String(fields.premise ?? '').trim()) {
          setToast?.('先把故事核心写出来')
          return
        }
        setWorking(true)
        try {
          await run('premise-confirm-draft', { fields }, { silent: true, throwOnError: true })
          setToast?.('构思已确认，下一步：设置文风')
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        } finally {
          setWorking(false)
        }
      }

      const startNewBook = async () => {
        try {
          const uiWorkspace = resolveUiWorkspace()
          const dir = await uiWorkspace?.pickDirectory?.()
          if (!dir) return
          setNewBookParent(dir)
          setNewBookName(String(fields.title ?? '').trim())
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        }
      }

      const createNewBook = async () => {
        const name = String(newBookName ?? '').trim()
        if (!newBookParent || !name) {
          setToast?.('先选目录并填书名')
          return
        }
        const separator = String(newBookParent).includes('\\') ? '\\' : '/'
        const targetRoot = `${String(newBookParent).replace(/[\\/]+$/, '')}${separator}${name}`
        setWorking(true)
        try {
          const result = await run('premise-new-book', { targetRoot }, { silent: true, throwOnError: true })
          setToast?.(`已创建《${result?.title ?? name}》，打开新项目后可继续`)
          setNewBookParent(null)
          setNewBookName('')
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        } finally {
          setWorking(false)
        }
      }

      const resetDownstream = async () => {
        if (!(await requestConfirm({
          title: '重置构思',
          message: '会删除已有的设定、大纲、章节正文与状态（删除前自动创建项目快照）。确定继续？',
          danger: true,
          confirmLabel: '重置并删除下游',
        }))) return
        setResetBusy(true)
        try {
          const result = await run('premise-reset-downstream', {}, { silent: true, throwOnError: true })
          setToast?.(`已重置构思，删除 ${result?.removedChapters ?? 0} 章及下游内容`)
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        } finally {
          setResetBusy(false)
        }
      }

      const answerCurrent = (value) => {
        const question = questions[interviewIndex]
        if (!question) return
        const text = String(value ?? '').trim()
        if (!text) return
        setAnswers((prev) => ({ ...prev, [question.key]: text }))
        setInterviewInput('')
        setInterviewIndex((prev) => prev + 1)
      }
      const skipCurrent = () => {
        const question = questions[interviewIndex]
        if (!question) return
        if (!question.required) {
          setAnswers((prev) => ({ ...prev, [question.key]: '未定' }))
        }
        setInterviewIndex((prev) => prev + 1)
      }
      const finishInterview = async () => {
        const summary = questions
          .map((question) => `${question.label}：${String(answers[question.key] ?? '').trim() || '未定'}`)
          .join('\n')
        setWorking(true)
        try {
          const result = await run('premise-draft', {
            instruction: `根据以下访谈答案，整理出这个项目的书名、故事核心（2–4 句）、主角、目标读者与核心冲突。\n${summary}`,
            history: [],
            count: 1,
          }, { silent: true })
          const draft = result?.drafts?.[0] ?? null
          if (draft) {
            const nextFields = mergeDraft(fields, {
              ...draft,
              protagonist: draft.protagonist || String(answers.protagonist ?? ''),
            })
            nextFields.reader = nextFields.reader || String(answers.audience ?? '')
            nextFields.conflict = nextFields.conflict || String(answers.conflict ?? '')
            setFields(nextFields)
            setInterviewDone(true)
            saveDraftNow({ fields: nextFields, interviewDone: true })
          } else {
            setInterviewDone(true)
            saveDraftNow({ interviewDone: true })
          }
          setToast?.('访谈完成，草稿已整理，可继续修改后确认')
        } catch (error) {
          setToast?.(`整理失败：${String(error?.message ?? error)}；答案已保存，可重试或直接手写`)
        } finally {
          setWorking(false)
        }
      }
      const interviewPanel = (() => {
        const total = questions.length || 1
        const index = Math.min(interviewIndex, total - 1)
        const question = questions[index] ?? null
        const answered = questions.filter((item) => item.required).every((item) => String(answers[item.key] ?? '').trim())
        if (!question) {
          return h('div', { className: 'nw-card nw-draft-card' },
            h('h3', { className: 'nw-h3' }, '访谈问题未加载'),
            h('p', { className: 'nw-muted' }, '技能定义读取失败，可以「跳过访谈直接手写」。'),
            h('div', { className: 'nw-actions' },
              h('button', { type: 'button', className: 'nw-btn primary', onClick: () => { setInterviewDone(true); saveDraftNow({ interviewDone: true }) } }, '跳过访谈，直接手写'),
            ),
          )
        }
        const currentValue = String(answers[question.key] ?? '')
        return h('div', { className: 'nw-card nw-draft-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '构思访谈'),
            h('span', { className: 'nw-muted' }, `${index + 1} / ${total}`),
            h('button', {
              type: 'button',
              className: 'nw-btn ghost',
              style: { marginLeft: 'auto' },
              onClick: () => { setInterviewDone(true); saveDraftNow({ interviewDone: true }) },
            }, '跳过访谈，直接手写'),
          ),
          h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '8px' } },
            questions.map((item, itemIndex) => h('button', {
              key: item.key,
              type: 'button',
              className: answers[item.key] ? 'nw-btn primary' : 'nw-btn ghost',
              style: { minWidth: '30px', padding: '2px 6px', fontSize: '11px' },
              title: item.label,
              disabled: working,
              onClick: () => { setInterviewIndex(itemIndex); setInterviewInput('') },
            }, String(itemIndex + 1))),
          ),
          h('div', { className: 'nw-eyebrow', style: { marginTop: '6px' } }, `第 ${index + 1} 问 · ${question.label}${question.required ? ' *' : ''}`),
          h('div', { style: { fontSize: '15px', lineHeight: 1.7, margin: '4px 0 8px' } }, question.question),
          Array.isArray(question.options) && question.options.length
            ? h('div', { style: { display: 'grid', gap: '6px' } },
                question.options.map((option) => h('button', {
                  key: option,
                  type: 'button',
                  className: currentValue === option ? 'nw-btn primary' : 'nw-btn',
                  style: { justifyContent: 'flex-start', textAlign: 'left' },
                  disabled: working,
                  onClick: () => answerCurrent(option),
                }, option)),
              )
            : null,
          h('div', { className: 'nw-draft-input-row', style: { marginTop: '8px' } },
            h('input', {
              className: 'nw-input',
              placeholder: question.placeholder || '也可以直接说你的想法',
              value: interviewInput || currentValue,
              disabled: working,
              onChange: (event) => setInterviewInput(event.target.value),
              onKeyDown: (event) => { if (event.key === 'Enter') answerCurrent(interviewInput || currentValue) },
            }),
            h('button', {
              type: 'button',
              className: 'nw-btn primary',
              disabled: working || !(interviewInput.trim() || currentValue),
              onClick: () => answerCurrent(interviewInput || currentValue),
            }, '下一个'),
          ),
          Object.keys(answers).length
            ? h('div', { className: 'nw-muted', style: { marginTop: '10px', display: 'grid', gap: '2px', fontSize: '11.5px' } },
                Object.entries(answers).map(([key, value]) => {
                  const item = questions.find((q) => q.key === key)
                  const itemIndex = questions.findIndex((q) => q.key === key)
                  return h('div', { key, style: { cursor: 'pointer' }, onClick: () => { setInterviewIndex(itemIndex); setInterviewInput('') } },
                    `${item?.label ?? key}：${String(value).slice(0, 60)}${String(value).length > 60 ? '…' : ''}`)
                }),
              )
            : null,
          h('div', { className: 'nw-actions', style: { marginTop: '10px' } },
            h('button', { type: 'button', className: 'nw-btn', disabled: working || index === 0, onClick: () => setInterviewIndex(Math.max(0, index - 1)) }, '上一题'),
            !question.required ? h('button', { type: 'button', className: 'nw-btn ghost', disabled: working, onClick: skipCurrent }, '这题跳过') : null,
            index === total - 1
              ? h('button', { type: 'button', className: 'nw-btn primary', disabled: working || !answered, onClick: finishInterview }, working ? '整理中…' : '完成访谈，整理草稿')
              : null,
          ),
          h('p', { className: 'nw-muted', style: { marginTop: '6px' } }, '答案会自动保存，重启不会丢；必填项答完才能整理草稿。'),
        )
      })()

      if (!confirmed && !interviewDone) {
        return h('div', { className: 'nw-premise-page' },
          h(StepIntro, {
            eyebrow: '02 / 构思',
            title: '先聊聊你想写什么',
            status: premise.status,
            desc: '一题一题来，答完自动进入下一题；答完我会把答案整理成故事核心草稿，你确认后才算定稿。',
            hints: ['回答当前问题', '可跳过非必填项', '整理草稿后确认'],
          }),
          interviewPanel,
        )
      }

      const readingCard = (label, value) => h('div', { className: 'nw-field', style: { marginBottom: '4px' } },
        h('div', { className: 'nw-label' }, label),
        h('div', { style: { whiteSpace: 'pre-wrap', lineHeight: 1.7 } }, value || '—'),
      )

      if (confirmed) {
        const downstreamChapters = Array.isArray(state.chapters) ? state.chapters.length : 0
        const upstreamChapters = (state.outline?.volumes ?? []).flatMap((volume) => volume.chapters ?? []).length
        const bibleEntries = state.bible
          ? ['characters', 'locations', 'rules', 'factions', 'items']
              .reduce((total, key) => total + (Array.isArray(state.bible[key]) ? state.bible[key].length : 0), 0)
          : 0
        const hasDownstream = downstreamChapters > 0 || upstreamChapters > 0 || bibleEntries > 0
        return h('div', { className: 'nw-premise-page' },
          h(StepIntro, {
            eyebrow: '02 / 构思',
            title: '故事核心已确认',
            status: premise.status,
            desc: '构思确认后锁定，不再编辑。要换方向请基于它新建一本书，或重置后删除已有的下游生成。',
            hints: ['进入文风', '想换构思就新建一本书'],
          }),
          h('div', { className: 'nw-card' },
            h('div', { className: 'nw-row' },
              h('h3', { className: 'nw-h3' }, chosen?.title || '未命名'),
              h('span', { className: 'nw-badge ok' }, '已确认'),
              h('span', { className: 'nw-muted', style: { marginLeft: 'auto' } },
                `${chosen?.length?.chapters || '—'} 章 · ${chosen?.length?.wordsPerChapter || '—'} 字/章`),
            ),
            readingCard('故事核心', chosen?.premise),
            readingCard('主角', chosen?.protagonist),
            h('div', { className: 'nw-actions', style: { marginTop: '10px' } },
              h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: () => goTo('style') }, '继续：设置文风'),
              h('button', {
                type: 'button',
                className: 'nw-btn',
                disabled: busy || working || hasDownstream,
                title: hasDownstream
                  ? '已经生成了设定/大纲/章节，不能直接撤销确认；请用下方「重置构思并删除下游」'
                  : '还没有生成下游内容，可以直接撤销确认、继续修改',
                onClick: async () => {
                  setWorking(true)
                  try {
                    await run('premise-revert-confirm', {}, { silent: true, throwOnError: true })
                    setToast?.('已撤销确认，可以继续修改构思')
                  } catch (error) {
                    setToast?.(String(error?.message ?? error))
                  } finally {
                    setWorking(false)
                  }
                },
              }, '撤销确认，继续修改'),
            ),
          ),
          h('div', { className: 'nw-card' },
            h('h3', { className: 'nw-h3' }, '换一个构思？'),
            h('p', { className: 'nw-muted' }, '构思已锁定。可以基于它开一本新书（复制文风与写作要求，旧项目保留），或重置本项目：删除设定、大纲与正文后重新构思。'),
            newBookParent
              ? h('div', { className: 'nw-card', style: { marginTop: '6px', background: 'var(--dsw-alias-bg-layer-1)' } },
                  h('div', { className: 'nw-muted', style: { marginBottom: '6px' } }, `目录：${newBookParent}`),
                  h('input', {
                    className: 'nw-input',
                    placeholder: '新书书名（同时作为目录名）',
                    value: newBookName,
                    onChange: (event) => setNewBookName(event.target.value),
                  }),
                  h('div', { className: 'nw-actions' },
                    h('button', { type: 'button', className: 'nw-btn primary', disabled: working || !newBookName.trim(), onClick: createNewBook }, '创建新书'),
                    h('button', { type: 'button', className: 'nw-btn', onClick: () => setNewBookParent(null) }, '取消'),
                  ),
                )
              : null,
            h('div', { className: 'nw-actions' },
              h('button', { type: 'button', className: 'nw-btn', disabled: busy || working, onClick: startNewBook }, '基于此新建一本书'),
              h('button', { type: 'button', className: 'nw-btn danger', disabled: busy || resetBusy || working, onClick: resetDownstream }, resetBusy ? '重置中…' : '重置构思并删除下游'),
            ),
          ),
        )
      }

      const referencePicker = h('div', { className: 'nw-field', style: { marginTop: '6px' } },
        h('label', { className: 'nw-label' }, '参考已有资料（可选）'),
        h('select', {
          className: 'nw-input',
          value: refId,
          disabled: working,
          onChange: (event) => setRefId(event.target.value),
        },
          h('option', { value: '' }, '不使用参考'),
          (refs.sources ?? []).map((item) => h('option', { key: item.id, value: item.id }, `${item.title}（${item.kind}）`)),
        ),
      )

      return h('div', { className: 'nw-premise-page' },
        h(StepIntro, {
          eyebrow: '02 / 构思',
          title: '先写出故事核心',
          status: premise.status,
          desc: '把脑子里的想法说出来，AI 整理成草稿填进下面；可以直接改，满意后确认。确认后锁定。',
          hints: ['说想法或直接手写', '保留或撤销整理结果', '确认构思，进入文风'],
        }),
        h('div', { className: 'nw-card nw-draft-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '故事核心'),
            h('span', { className: 'nw-badge' }, fields.premise || fields.title ? '草稿中' : '未开始'),
            (() => {
              const isFieldDone = (element) => {
                if (element.kind === 'pair') {
                  return Number(fields.length?.chapters) > 0 && Number(fields.length?.wordsPerChapter) > 0
                }
                return Boolean(String(fields[element.key] ?? '').trim())
              }
              const checks = Array.isArray(elements) && elements.length
                ? elements.map((element) => ({ key: element.label, done: isFieldDone(element), required: element.required !== false }))
                : [
                    { key: '书名', done: Boolean(String(fields.title ?? '').trim()), required: true },
                    { key: '主角', done: Boolean(String(fields.protagonist ?? '').trim()), required: true },
                    { key: '故事核心', done: Boolean(String(fields.premise ?? '').trim()), required: true },
                    { key: '篇幅', done: Number(fields.length?.chapters) > 0 && Number(fields.length?.wordsPerChapter) > 0, required: true },
                  ]
              const requiredChecks = checks.filter((item) => item.required)
              const done = requiredChecks.filter((item) => item.done).length
              const missing = requiredChecks.filter((item) => !item.done).map((item) => item.key)
              return h('div', { className: 'nw-row', style: { gap: '6px', marginLeft: '4px' } },
                h('span', { className: 'nw-muted', style: { fontSize: '11px' } }, `要素 ${done}/${requiredChecks.length}`),
                missing.length
                  ? h('span', { className: 'nw-muted', style: { fontSize: '11px' } }, `缺：${missing.join('、')}`)
                  : h('span', { className: 'nw-badge ok', style: { fontSize: '10px' } }, '齐全'),
              )
            })(),
            h('button', {
              type: 'button',
              className: 'nw-btn ghost',
              disabled: working || busy,
              title: '回到逐题访谈，答案已保存，可逐题修改',
              onClick: () => setInterviewDone(false),
            }, '返回访谈修改'),
            h('button', {
              type: 'button',
              className: 'nw-btn ghost',
              style: { marginLeft: 'auto' },
              disabled: working || busy || !state.projectRoot,
              title: '打开对话，由助手按构思访谈流程逐项问你（先问类型/对标/优势）',
              onClick: async () => {
                const prompt = [
                  '用 flow-premise 引导我开书：先问我类型、想对标的作品、我的优势三个问题；',
                  '然后逐项问全题材、目标读者、主角、核心冲突、世界观与篇幅，我没回答的不要编；',
                  '要素齐了再帮我整理成构思草稿，等我确认后再落盘。',
                  `项目根目录：${state.projectRoot}`,
                ].join('\n')
                try {
                  const result = await openWritingConversation({ prompt, projectRoot: state.projectRoot, send: false })
                  setToast?.(result?.copied ? '已打开对话，构思访谈上下文已复制，粘贴到输入框后发送' : '已打开本书目录的对话，访谈上下文已预填，确认后发送')
                } catch (error) {
                  setToast?.(`打开对话失败：${String(error?.message ?? error)}`)
                }
              },
            }, '让助手按流程问我'),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '你脑子里现在有什么？（一句话也行）'),
            h('div', { className: 'nw-draft-input-row' },
              h('input', {
                className: 'nw-input',
                placeholder: '比如：一个查不出自己身份的捕快，在连环案里发现凶手是自己',
                value: input,
                disabled: working,
                onChange: (event) => setInput(event.target.value),
                onKeyDown: (event) => { if (event.key === 'Enter') send() },
              }),
              h('button', { type: 'button', className: 'nw-btn primary nw-draft-send', disabled: working || busy || !input.trim(), onClick: send }, working ? '整理中…' : '整理成草稿'),
            ),
          ),
          referencePicker,
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '书名'),
              h('input', { className: 'nw-input', value: fields.title ?? '', disabled: working, onChange: (event) => update('title', event.target.value) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '主角'),
              h('input', { className: 'nw-input', value: fields.protagonist ?? '', disabled: working, onChange: (event) => update('protagonist', event.target.value) }),
            ),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '故事核心'),
            h('textarea', {
              className: 'nw-textarea',
              style: { minHeight: '180px' },
              value: fields.premise ?? '',
              disabled: working,
              onChange: (event) => update('premise', event.target.value),
            }),
          ),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '目标读者（可选）'),
              h('input', {
                className: 'nw-input',
                placeholder: '如：男频 20–30，追爽感与升级',
                value: fields.reader ?? '',
                disabled: working,
                onChange: (event) => update('reader', event.target.value),
              }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '核心冲突（可选）'),
              h('input', {
                className: 'nw-input',
                placeholder: '如：查清真相就会毁掉养父',
                value: fields.conflict ?? '',
                disabled: working,
                onChange: (event) => update('conflict', event.target.value),
              }),
            ),
          ),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '预计章节数'),
              h('input', { className: 'nw-input', type: 'number', value: fields.length?.chapters ?? 0, disabled: working, onChange: (event) => updateLength('chapters', event.target.value) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '单章字数'),
              h('input', { className: 'nw-input', type: 'number', value: fields.length?.wordsPerChapter ?? 0, disabled: working, onChange: (event) => updateLength('wordsPerChapter', event.target.value) }),
            ),
          ),
          pending
            ? h('div', { className: 'nw-draft-diff' },
                h('div', { className: 'nw-draft-diff-head' },
                  h('div', { className: 'nw-eyebrow' }, 'AI 整理结果'),
                  h('span', { className: 'nw-muted' }, '确认后替换为右侧内容'),
                ),
                h('div', { className: 'nw-draft-diff-cols' },
                  h('div', { className: 'nw-draft-diff-col' },
                    h('div', { className: 'nw-label' }, '当前草稿'),
                    h('pre', { className: 'nw-draft-diff-text' },
                      fields.premise ? fields.premise : h('span', { className: 'nw-draft-empty' }, '还没写内容')),
                  ),
                  h('div', { className: 'nw-draft-diff-col' },
                    h('div', { className: 'nw-label' }, '整理后'),
                    h('pre', { className: 'nw-draft-diff-text after' }, pending.draft.premise || '（空）'),
                  ),
                ),
                h('div', { className: 'nw-actions', style: { marginTop: '12px' } },
                  h('button', {
                    type: 'button',
                    className: 'nw-btn primary',
                    onClick: () => {
                      const nextFields = mergeDraft(fields, pending.draft)
                      setFields(nextFields)
                      setPending(null)
                      saveDraftNow({ fields: nextFields, pending: null })
                    },
                  }, '保留整理结果'),
                  h('button', {
                    type: 'button',
                    className: 'nw-btn',
                    onClick: () => {
                      const nextVersions = [...versions, { ...pending.draft, label: pending.draft.title || `写法 ${versions.length + 1}` }]
                      setVersions(nextVersions)
                      setPending(null)
                      saveDraftNow({ versions: nextVersions, pending: null })
                    },
                  }, '存为写法'),
                  h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => setPending(null) }, '撤销'),
                ),
              )
            : null,
          versions.length
            ? h('div', { className: 'nw-draft-versions' },
                h('span', { className: 'nw-muted' }, '写法：'),
                versions.map((version, index) => h('button', {
                  key: `version-${index}`,
                  type: 'button',
                  className: 'nw-btn',
                  disabled: working,
                  onClick: () => {
                    const nextFields = mergeDraft(fields, version)
                    setFields(nextFields)
                    saveDraftNow({ fields: nextFields })
                    setToast?.('已切换到这个写法')
                  },
                }, version.label || `写法 ${index + 1}`)),
              )
            : null,
          h('div', { className: 'nw-draft-actions' },
            h('button', { type: 'button', className: 'nw-btn', disabled: working || busy, onClick: rephrase }, '换几个写法'),
            h('button', {
              type: 'button',
              className: 'nw-btn primary',
              disabled: working || busy || !String(fields.premise ?? '').trim(),
              title: `确认后锁定：${fields.title || '未命名'}｜${String(fields.premise ?? '').slice(0, 60)}`,
              onClick: confirm,
            }, '就这个构思'),
          ),
        ),
      )
    }

    function StyleView({ state, run, busy, goTo, setToast }) {
      const lockMsg = (action, params) => lockBlockedMessage(action, params, state)
      const contract = state.style ?? {}
      const templates = state.styleTemplates ?? []
      const [fields, setFields] = useState(contract.fields ?? {})
      const [templateName, setTemplateName] = useState('')
      const [importOpen, setImportOpen] = useState(false)
      const [importText, setImportText] = useState('')
      const [sampleText, setSampleText] = useState(Array.isArray(contract.samples) ? contract.samples.join('\n\n') : '')
      const fieldsRef = useRef(fields)
      fieldsRef.current = fields
      const sampleRef = useRef(sampleText)
      sampleRef.current = sampleText
      const [externalUpdate, setExternalUpdate] = useState(false)
      useEffect(() => {
        // 用户正在编辑时不接受外部覆盖；只提示，保存后再对齐。
        if (JSON.stringify(fieldsRef.current ?? {}) !== JSON.stringify(contract.fields ?? {})) {
          setExternalUpdate(true)
          return
        }
        setFields(contract.fields ?? {})
        if (JSON.stringify(sampleRef.current ?? '') === JSON.stringify(Array.isArray(contract.samples) ? contract.samples.join('\n\n') : '')) {
          setExternalUpdate(false)
        }
      }, [contract.updatedAt])
      useEffect(() => {
        const nextSamples = Array.isArray(contract.samples) ? contract.samples.join('\n\n') : ''
        if (sampleRef.current !== nextSamples && JSON.stringify(fieldsRef.current ?? {}) !== JSON.stringify(contract.fields ?? {})) {
          setExternalUpdate(true)
          return
        }
        setSampleText(nextSamples)
      }, [contract.updatedAt])
      const update = (key, value) => setFields((prev) => ({ ...prev, [key]: value }))
      const textValue = (key) => (typeof fields[key] === 'string' ? fields[key] : '')
      const listValue = (key) => (Array.isArray(fields[key]) ? fields[key].map((item) => String(item ?? '')) : [])
      const listText = (key) => listValue(key).join('\n')
      const commaText = (key) => listValue(key).join('，')
      const onListText = (key) => (event) => update(key, event.target.value.split('\n'))
      const onCommaText = (key) => (event) => update(key, event.target.value.split(/[，,]/).map((item) => item.trim()))
      const ARRAY_FIELD_KEYS = ['must', 'never', 'adjust', 'bannedWords', 'bannedPatterns', 'genreFit', 'avoidGenre', 'selfCheck', 'forbidden', 'anchors']
      const STRING_FIELD_KEYS = ['voice', 'diction', 'imagery', 'sensoryFocus', 'dialogueStyle', 'pacing', 'chapterTitleStyle', 'notes', 'narrative', 'syntax', 'dialogue', 'description', 'emotion']
      const cleanList = (value) => (Array.isArray(value) ? value : []).map((item) => String(item ?? '').trim()).filter(Boolean)
      const cleanString = (value) => (typeof value === 'string' ? value : '')
      const normalizeFields = (source) => {
        const next = { ...(source ?? {}) }
        for (const key of ARRAY_FIELD_KEYS) next[key] = cleanList(next[key])
        for (const key of STRING_FIELD_KEYS) next[key] = cleanString(next[key])
        return next
      }
      const [templateOpenId, setTemplateOpenId] = useState(null)
      const [styleBrief, setStyleBrief] = useState('')
      const [styleGenerated, setStyleGenerated] = useState(null)
      const [styleGenerating, setStyleGenerating] = useState(false)
      const generateStyle = async () => {
        const brief = styleBrief.trim()
        if (!brief || styleGenerating || busy) return
        setStyleGenerating(true)
        try {
          const data = await run('style-generate', { brief }, { silent: true })
          if (data?.fields && Object.keys(data.fields).length) {
            setStyleGenerated({ fields: data.fields, samples: Array.isArray(data.samples) ? data.samples : [] })
          } else {
            setToast?.('没有生成可用的文风，换个描述再试')
          }
        } catch (error) {
          setToast?.(String(error?.message ?? error))
        } finally {
          setStyleGenerating(false)
        }
      }
      const adoptStyle = () => {
        if (!styleGenerated) return
        setFields((prev) => ({ ...prev, ...styleGenerated.fields }))
        if (styleGenerated.samples.length) setSampleText(styleGenerated.samples.join('\n\n'))
        setStyleGenerated(null)
        setToast?.('已填入文风契约，可微调后保存')
      }
      const applyTemplate = async (templateId, name) => {
        const result = await run('style-apply', { templateId }, { silent: true })
        if (result?.fields) {
          setFields(result.fields)
          setSampleText(Array.isArray(result.samples) ? result.samples.join('\n\n') : '')
          setExternalUpdate(false)
          setToast?.(`已套用「${name ?? templateId}」，${Object.keys(result.fields).length} 个字段已填入`)
        }
      }
      const buildFields = () => normalizeFields(fields)
      const dirty = JSON.stringify(buildFields()) !== JSON.stringify(normalizeFields(contract.fields))
      const orderedTemplates = [...templates].sort((a, b) => styleGroupRank(a.group) - styleGroupRank(b.group))
      return h('div', null,
        h(StepIntro, {
          eyebrow: '03 / 文风',
          title: '一句话定文风',
          status: contract.status,
          desc: '用一句话描述你想要的感觉，自动生成完整契约（叙述声音、节奏、对白、禁忌与示例），再按需微调；模板只是起点。',
          hints: ['一句话描述想要的文风', '采用生成结果或套模板', '微调后保存并确认'],
        }),
        h('div', { className: 'nw-card nw-draft-card' },
          h('h3', { className: 'nw-h3' }, '一句话定文风'),
          h('p', { className: 'nw-muted' }, '例：冷硬克制的第三人称，短句，信息藏在对话里，章末留未解问题。'),
          h('div', { className: 'nw-draft-input-row' },
            h('input', {
              className: 'nw-input',
              placeholder: '描述你想要的感觉，例如：轻松吐槽向的都市，短句为主，对白多，节奏快',
              value: styleBrief,
              disabled: styleGenerating || busy,
              onChange: (event) => setStyleBrief(event.target.value),
              onKeyDown: (event) => { if (event.key === 'Enter') generateStyle() },
            }),
            h('button', { type: 'button', className: 'nw-btn primary', disabled: styleGenerating || busy || !styleBrief.trim(), onClick: generateStyle }, styleGenerating ? '生成中…' : '生成文风'),
          ),
          styleGenerated
            ? h('div', { className: 'nw-draft-diff', style: { marginTop: '10px' } },
                h('div', { className: 'nw-draft-diff-head' },
                  h('div', { className: 'nw-eyebrow' }, '生成结果预览'),
                  h('span', { className: 'nw-muted' }, '采用后会填入下方字段，可继续修改'),
                ),
                h('div', { style: { display: 'grid', gap: '4px', fontSize: '13px', lineHeight: 1.7 } },
                  styleGenerated.fields.voice ? h('div', null, `叙述声音：${styleGenerated.fields.voice}`) : null,
                  styleGenerated.fields.pacing ? h('div', null, `节奏：${styleGenerated.fields.pacing}`) : null,
                  styleGenerated.fields.dialogueStyle ? h('div', null, `对白：${styleGenerated.fields.dialogueStyle}`) : null,
                  Array.isArray(styleGenerated.fields.must) && styleGenerated.fields.must.length
                    ? h('div', null, `必须：${styleGenerated.fields.must.slice(0, 4).join('；')}`)
                    : null,
                  Array.isArray(styleGenerated.fields.never) && styleGenerated.fields.never.length
                    ? h('div', null, `禁止：${styleGenerated.fields.never.slice(0, 4).join('；')}`)
                    : null,
                  styleGenerated.samples.length
                    ? h('pre', { className: 'nw-draft-diff-text', style: { marginTop: '6px' } }, styleGenerated.samples[0])
                    : null,
                ),
                h('div', { className: 'nw-actions', style: { marginTop: '10px' } },
                  h('button', { type: 'button', className: 'nw-btn primary', disabled: busy, onClick: adoptStyle }, '采用并填入'),
                  h('button', { type: 'button', className: 'nw-btn ghost', onClick: () => setStyleGenerated(null) }, '撤销'),
                ),
              )
            : null,
        ),
        h('div', { className: 'nw-card' },
          h('div', { className: 'nw-row' },
            h('h3', { className: 'nw-h3' }, '文风契约'),
            h('span', { className: `nw-badge ${statusClass(contract.status)}` }, displayStatus(contract.status) || '未设置'),
          ),
          h('p', { className: 'nw-muted' }, '套用模板作为起点，再按需要微调；保存后才是本项目的文风契约。'),
          orderedTemplates.length
            ? h('div', { className: 'nw-actions', style: { marginTop: '2px' } },
                h('span', { className: 'nw-label', style: { margin: 0 } }, '模板'),
                h('select', {
                  className: 'nw-select',
                  style: { maxWidth: '260px' },
                  value: contract.templateId ?? '',
                  disabled: busy,
                  onChange: (event) => {
                    const templateId = event.target.value
                    if (!templateId) return
                    run('style-apply', { templateId }, { toast: '已套用模板，按需要微调后保存' })
                  },
                },
                  h('option', { value: '' }, '选择模板…'),
                  orderedTemplates.map((template) => h('option', { key: template.id, value: template.id }, template.name ?? template.id)),
                ),
                contract.templateId
                  ? h('span', { className: 'nw-badge cur' }, `当前：${orderedTemplates.find((template) => template.id === contract.templateId)?.name ?? contract.templateId}`)
                  : null,
              )
            : null,
          h('div', { className: 'nw-eyebrow', style: { margin: '12px 2px 6px' } }, '基础'),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '叙事视角'),
              h('select', { className: 'nw-select', value: textValue('pov') || 'third-limited', disabled: busy, onChange: (e) => update('pov', e.target.value) },
                h('option', { value: 'third-limited' }, '第三人称限知'),
                h('option', { value: 'first' }, '第一人称'),
                h('option', { value: 'third-omniscient' }, '第三人称全知'),
              ),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '时态'),
              h('select', { className: 'nw-select', value: textValue('tense') || 'past', disabled: busy, onChange: (e) => update('tense', e.target.value) },
                h('option', { value: 'past' }, '过去时'),
                h('option', { value: 'present' }, '现在时'),
              ),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '单章目标字数'),
              h('input', { className: 'nw-input', type: 'number', value: Number(fields.chapterWords) || 3000, disabled: busy, onChange: (e) => update('chapterWords', Number(e.target.value) || 0) }),
            ),
          ),
          h('div', { className: 'nw-eyebrow', style: { margin: '16px 2px 6px' } }, '语言质感'),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '句长'),
              h('select', { className: 'nw-select', value: textValue('sentenceLength') || 'mixed', disabled: busy, onChange: (e) => update('sentenceLength', e.target.value) },
                h('option', { value: 'short' }, '短句为主'),
                h('option', { value: 'mixed' }, '长短混合'),
                h('option', { value: 'long' }, '长句为主'),
              ),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '段落长度'),
              h('select', { className: 'nw-select', value: textValue('paragraphLength') || 'medium', disabled: busy, onChange: (e) => update('paragraphLength', e.target.value) },
                h('option', { value: 'short' }, '短段'),
                h('option', { value: 'medium' }, '中等'),
                h('option', { value: 'long' }, '长段'),
              ),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '比喻密度'),
              h('select', { className: 'nw-select', value: textValue('metaphorDensity') || 'low', disabled: busy, onChange: (e) => update('metaphorDensity', e.target.value) },
                h('option', { value: 'low' }, '低'),
                h('option', { value: 'medium' }, '中'),
                h('option', { value: 'high' }, '高'),
              ),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '对话占比（0–1）'),
              h('input', { className: 'nw-input', type: 'number', step: '0.05', min: '0', max: '1', value: Number.isFinite(Number(fields.dialogueRatio)) ? Number(fields.dialogueRatio) : 0.35, disabled: busy, onChange: (e) => update('dialogueRatio', Number(e.target.value)) }),
            ),
          ),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '叙述声音（voice）'),
              h('input', { className: 'nw-input', value: textValue('voice'), disabled: busy, placeholder: '例如：克制的第三人称，冷静旁观', onChange: (e) => update('voice', e.target.value) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '用词偏好（diction）'),
              h('input', { className: 'nw-input', value: textValue('diction'), disabled: busy, placeholder: '例如：日常口语，少用成语', onChange: (e) => update('diction', e.target.value) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '意象来源（imagery）'),
              h('input', { className: 'nw-input', value: textValue('imagery'), disabled: busy, placeholder: '例如：器物、天象、市井细节', onChange: (e) => update('imagery', e.target.value) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '感官侧重（sensoryFocus）'),
              h('input', { className: 'nw-input', value: textValue('sensoryFocus'), disabled: busy, placeholder: '例如：听觉与触觉优先', onChange: (e) => update('sensoryFocus', e.target.value) }),
            ),
          ),
          h('div', { className: 'nw-eyebrow', style: { margin: '16px 2px 6px' } }, '对白与节奏'),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '对白写法（dialogueStyle）'),
              h('textarea', { className: 'nw-textarea', style: { minHeight: '72px' }, value: textValue('dialogueStyle'), disabled: busy, placeholder: '例如：短句交锋，少用解释性台词', onChange: (e) => update('dialogueStyle', e.target.value) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '节奏与信息密度（pacing）'),
              h('textarea', { className: 'nw-textarea', style: { minHeight: '72px' }, value: textValue('pacing'), disabled: busy, placeholder: '例如：每段推进一个信息点，章末留钩子', onChange: (e) => update('pacing', e.target.value) }),
            ),
          ),
          h('div', { className: 'nw-eyebrow', style: { margin: '16px 2px 6px' } }, '三档规则（一行一条）'),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '必须贯彻（must）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '72px' }, value: listText('must'), disabled: busy, placeholder: '例如：每章至少一次具体动作；心理描写用行为带出', onChange: onListText('must') }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '绝对禁止（never）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '72px' }, value: listText('never'), disabled: busy, placeholder: '例如：禁止总结式抒情；禁止直接说出主题', onChange: onListText('never') }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '按场景调节（adjust）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '72px' }, value: listText('adjust'), disabled: busy, placeholder: '例如：打斗时缩短句长；情绪段落可放慢', onChange: onListText('adjust') }),
          ),
          h('div', { className: 'nw-eyebrow', style: { margin: '16px 2px 6px' } }, '禁忌'),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '禁用词（用逗号分隔）'),
            h('input', { className: 'nw-input', value: commaText('bannedWords'), disabled: busy, placeholder: '例如：不由得，缓缓，仿佛', onChange: onCommaText('bannedWords') }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '禁用句式（一行一条）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '72px' }, value: listText('bannedPatterns'), disabled: busy, placeholder: '例如：不是……而是……；在……的同时', onChange: onListText('bannedPatterns') }),
          ),
          h('div', { className: 'nw-eyebrow', style: { margin: '16px 2px 6px' } }, '题材适配'),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '适用题材（用逗号分隔）'),
              h('input', { className: 'nw-input', value: commaText('genreFit'), disabled: busy, placeholder: '例如：古风，武侠，权谋', onChange: onCommaText('genreFit') }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '不适用题材（用逗号分隔）'),
              h('input', { className: 'nw-input', value: commaText('avoidGenre'), disabled: busy, placeholder: '例如：校园，科幻', onChange: onCommaText('avoidGenre') }),
            ),
          ),
          h('div', { className: 'nw-eyebrow', style: { margin: '16px 2px 6px' } }, '风格档案（模板/一句话生成会填这里）'),
          h('div', { className: 'nw-muted', style: { margin: '0 2px 6px', fontSize: '12px' } }, '这些字段决定模板之间的真正差异，也会写进生成提示词。'),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '叙述视角与距离（narrative）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '60px' }, value: textValue('narrative'), disabled: busy, placeholder: '例如：第三人称限知，叙述距离贴，叙述者不评价', onChange: (e) => update('narrative', e.target.value) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '句法节奏（syntax）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '60px' }, value: textValue('syntax'), disabled: busy, placeholder: '例如：短句为主，段落 1–3 句，少用长串逗号', onChange: (e) => update('syntax', e.target.value) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '对白密度与功能（dialogue）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '60px' }, value: textValue('dialogue'), disabled: busy, placeholder: '例如：对白占 40–50%，双方各有议程，信息一句一句递', onChange: (e) => update('dialogue', e.target.value) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '描写与感官（description）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '60px' }, value: textValue('description'), disabled: busy, placeholder: '例如：视觉与动作优先，白描为主，比喻最多一句', onChange: (e) => update('description', e.target.value) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '情绪呈现（emotion）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '60px' }, value: textValue('emotion'), disabled: busy, placeholder: '例如：情绪用动作与对白呈现，禁止直述', onChange: (e) => update('emotion', e.target.value) }),
          ),
          h('div', { className: 'nw-grid-2' },
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '章节形态·开场（chapterShape.opening）'),
              h('input', { className: 'nw-input', value: String(fields.chapterShape?.opening ?? ''), disabled: busy, onChange: (e) => update('chapterShape', { ...(fields.chapterShape ?? {}), opening: e.target.value }) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '章节形态·中段（chapterShape.middle）'),
              h('input', { className: 'nw-input', value: String(fields.chapterShape?.middle ?? ''), disabled: busy, onChange: (e) => update('chapterShape', { ...(fields.chapterShape ?? {}), middle: e.target.value }) }),
            ),
            h('div', { className: 'nw-field' },
              h('label', { className: 'nw-label' }, '章节形态·收尾（chapterShape.ending）'),
              h('input', { className: 'nw-input', value: String(fields.chapterShape?.ending ?? ''), disabled: busy, onChange: (e) => update('chapterShape', { ...(fields.chapterShape ?? {}), ending: e.target.value }) }),
            ),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '自查清单（一行一条）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '64px' }, value: listText('selfCheck'), disabled: busy, onChange: onListText('selfCheck') }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '结构红线（一行一条）'),
            h('textarea', { className: 'nw-textarea', style: { minHeight: '64px' }, value: listText('forbidden'), disabled: busy, onChange: onListText('forbidden') }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '风格锚点示例（空行分隔，模板自带；用于对照语感）'),
            h('textarea', {
              className: 'nw-textarea',
              style: { minHeight: '96px' },
              value: Array.isArray(fields.anchors) ? fields.anchors.join('\n\n') : '',
              disabled: busy,
              onChange: (e) => update('anchors', e.target.value.split(/\n{2,}/).map((item) => item.trim()).filter(Boolean)),
            }),
          ),
          h('div', { className: 'nw-eyebrow', style: { margin: '16px 2px 6px' } }, '标题与补充'),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '章节标题风格'),
            h('input', { className: 'nw-input', value: textValue('chapterTitleStyle'), disabled: busy, placeholder: '例如：四字短语，偏意象', onChange: (e) => update('chapterTitleStyle', e.target.value) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '补充说明（notes）'),
            h('textarea', { className: 'nw-textarea', value: textValue('notes'), disabled: busy, placeholder: '其它需要写进文风契约的约束', onChange: (e) => update('notes', e.target.value) }),
          ),
          h('div', { className: 'nw-field' },
            h('label', { className: 'nw-label' }, '文风示例段落（空行分隔，最多 3 段；建议 2–3 段、每段 80–150 字，覆盖不同场景（日常/冲突/情绪））'),
            h('textarea', {
              className: 'nw-textarea',
              style: { minHeight: '120px' },
              value: sampleText,
              disabled: busy,
              placeholder: '粘贴 2–3 段不同场景的语感示例，每段 80–150 字（日常/冲突/情绪各一段最好）',
              onChange: (e) => setSampleText(e.target.value),
            }),
            h('div', { className: 'nw-actions' },
              h('button', {
                type: 'button',
                className: 'nw-btn',
                disabled: busy,
                onClick: () => run('style-samples-save', {
                  samples: sampleText.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean),
                }, { toast: '示例段落已保存' }),
              }, '保存示例段落'),
            ),
          ),
          h('div', { className: 'nw-actions' },
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || !dirty, onClick: () => run('style-update', { fields: buildFields() }, { toast: '文风已保存（未确认）' }) }, '仅保存'),
            h('button', { type: 'button', className: 'nw-btn primary', disabled: busy || contract.status === 'missing' || Boolean(lockMsg('style-commit', {})), title: lockMsg('style-commit', {}) ?? undefined, onClick: () => run('style-commit', { fields: buildFields() }, { next: 'outline', toast: '文风已确认，下一步：大纲' }) }, '保存并确认文风'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || !contract.templateId || Boolean(lockMsg('style-apply', { templateId: contract.templateId })), title: lockMsg('style-apply', { templateId: contract.templateId }) ?? undefined, onClick: () => applyTemplate(contract.templateId, contract.templateId) }, '恢复模板值'),
            dirty ? h('span', { className: 'nw-muted', style: { alignSelf: 'center' } }, '有未保存修改') : null,
            externalUpdate ? h('span', { className: 'nw-muted', style: { alignSelf: 'center' } }, '文风已在别处更新，你的未保存修改已保留') : null,
          ),
        ),
        h('div', { className: 'nw-row', style: { margin: '6px 2px 10px' } },
          h('h3', { className: 'nw-eyebrow', style: { margin: 0 } }, '模板库'),
          h('div', { className: 'nw-actions', style: { marginLeft: 'auto' } },
            h('input', { className: 'nw-input', style: { width: '150px' }, value: templateName, placeholder: '模板名称', disabled: busy, onChange: (e) => setTemplateName(e.target.value) }),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy || !templateName.trim(), onClick: async () => {
              await run('style-save-template', {
                name: templateName,
                fields: buildFields(),
                samples: sampleText.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean),
              }, { toast: '已保存为自定义模板' })
              setTemplateName('')
            } }, '保存为模板'),
            h('button', { type: 'button', className: 'nw-btn', disabled: busy, onClick: () => setImportOpen(true) }, '导入模板'),
          ),
        ),
        orderedTemplates.map((template) => {
          const templateFields = template.fields ?? {}
          const tags = Array.isArray(template.tags) ? template.tags.map((tag) => String(tag ?? '')).filter(Boolean) : []
          const samples = Array.isArray(template.samples) ? template.samples : []
          const groupLabel = template.group ?? (template.builtin === false ? '自定义' : '通用')
          const ratio = Number(templateFields.dialogueRatio)
          const voice = typeof templateFields.voice === 'string' ? templateFields.voice : ''
          const mustCount = Array.isArray(templateFields.must) ? templateFields.must.length : 0
          const neverCount = Array.isArray(templateFields.never) ? templateFields.never.length : 0
          const selfCheckCount = Array.isArray(templateFields.selfCheck) ? templateFields.selfCheck.length : 0
          const summary = `${STYLE_SENTENCE_LABELS[templateFields.sentenceLength] ?? templateFields.sentenceLength ?? '—'} · ${STYLE_PARAGRAPH_LABELS[templateFields.paragraphLength] ?? templateFields.paragraphLength ?? '—'} · 对话 ${Number.isFinite(ratio) ? `${Math.round(ratio * 100)}%` : '—'} · 必须 ${mustCount} / 禁止 ${neverCount} / 自查 ${selfCheckCount} 条 · ${samples.length} 段示例${voice ? ` · ${voice.slice(0, 20)}` : ''}`
          return h('div', { key: template.id, className: `nw-template${contract.templateId === template.id ? ' current' : ''}` },
            h('div', { className: 'nw-row' },
              h('div', { className: 'nw-template-name' }, template.name ?? template.id),
              h('span', { className: 'nw-badge' }, groupLabel),
              contract.templateId === template.id ? h('span', { className: 'nw-badge cur' }, '当前') : null,
            ),
            template.description ? h('div', { className: 'nw-muted' }, template.description) : null,
            h('div', { className: 'nw-muted' }, summary),
            tags.length
              ? h('div', { className: 'nw-meta' }, tags.slice(0, 8).map((tag) => h('span', { key: tag }, tag)))
              : null,
            templateOpenId === template.id
              ? (() => {
                  const f = templateFields
                  const list = (value) => (Array.isArray(value) ? value.filter(Boolean) : [])
                  const shape = f.chapterShape && typeof f.chapterShape === 'object' ? f.chapterShape : {}
                  const anchors = Array.isArray(f.anchors) && f.anchors.length ? f.anchors : samples
                  const row = (label, value) => (value && String(value).trim()
                    ? h('div', null, `${label}：${String(value).trim()}`)
                    : null)
                  return h('div', { className: 'nw-muted', style: { marginTop: '6px', display: 'grid', gap: '3px', fontSize: '12px', lineHeight: 1.7 } },
                    h('div', { className: 'nw-eyebrow' }, '完整档案'),
                    row('叙述', f.narrative ?? f.voice),
                    row('句法', f.syntax),
                    row('对白', f.dialogue ?? f.dialogueStyle),
                    row('描写', f.description ?? f.imagery),
                    row('情绪', f.emotion),
                    shape.opening ? row('章节·开场', shape.opening) : null,
                    shape.middle ? row('章节·中段', shape.middle) : null,
                    shape.ending ? row('章节·收尾', shape.ending) : null,
                    list(f.must).length ? h('div', null, `必须：${list(f.must).join('；')}`) : null,
                    list(f.never).length ? h('div', null, `禁止：${list(f.never).join('；')}`) : null,
                    list(f.adjust).length ? h('div', null, `按场景调节：${list(f.adjust).join('；')}`) : null,
                    list(f.bannedWords).length ? h('div', null, `禁用词：${list(f.bannedWords).join('、')}`) : null,
                    list(f.bannedPatterns).length ? h('div', null, `禁用句式：${list(f.bannedPatterns).join('、')}`) : null,
                    list(f.selfCheck).length ? h('div', null, `自查：${list(f.selfCheck).join('；')}`) : null,
                    list(f.forbidden).length ? h('div', null, `结构红线：${list(f.forbidden).join('；')}`) : null,
                    anchors.length
                      ? h('pre', { className: 'nw-pre', style: { maxHeight: '220px', marginTop: '4px', whiteSpace: 'pre-wrap' } }, anchors.slice(0, 3).join('\n\n'))
                      : null,
                  )
                })()
              : null,
            h('div', { className: 'nw-actions' },
              h('button', {
                type: 'button',
                className: 'nw-btn ghost',
                onClick: () => setTemplateOpenId(templateOpenId === template.id ? null : template.id),
              }, templateOpenId === template.id ? '收起档案' : '查看完整档案'),
              h('button', { type: 'button', className: 'nw-btn', disabled: busy || Boolean(lockMsg('style-apply', { templateId: template.id })), title: lockMsg('style-apply', { templateId: template.id }) ?? undefined, onClick: () => applyTemplate(template.id, template.name ?? template.id) }, '套用此模板'),
              h('button', {
                type: 'button',
                className: 'nw-btn ghost',
                disabled: busy,
                onClick: async () => {
                  const result = await run('style-export-template', { id: template.id }, { silent: true })
                  if (!result?.json) return
                  try {
                    await navigator.clipboard.writeText(result.json)
                    setToast?.('模板已复制到剪贴板')
                  } catch {
                    setToast?.('复制失败，请手动选择文本')
                  }
                },
              }, '导出'),
              template.builtin === false
                ? h('button', {
                    type: 'button',
                    className: 'nw-btn danger',
                    disabled: busy,
                    onClick: async () => {
                      if (!(await requestConfirm({ title: '删除模板', message: `删除模板「${template.name ?? template.id}」？`, danger: true }))) return
                      run('style-delete-template', { id: template.id }, { toast: '模板已删除' })
                    },
                  }, '删除')
                : null,
            ),
          )
        }),
        importOpen
          ? h('div', { className: 'nw-modal-backdrop', onClick: () => setImportOpen(false) },
              h('div', { className: 'nw-modal', onClick: (event) => event.stopPropagation() },
                h('div', { className: 'nw-eyebrow' }, '导入文风模板'),
                h('div', { className: 'nw-muted', style: { marginTop: '4px' } }, '粘贴从其他项目「导出」得到的模板 JSON。'),
                h('textarea', {
                  className: 'nw-textarea',
                  style: { minHeight: '160px', marginTop: '8px' },
                  value: importText,
                  placeholder: '{"name":"...","group":"古风","tags":["..."],"fields":{...},"samples":[]}',
                  onChange: (event) => setImportText(event.target.value),
                }),
                h('div', { className: 'nw-actions', style: { justifyContent: 'flex-end' } },
                  h('button', { type: 'button', className: 'nw-btn', onClick: () => setImportOpen(false) }, '取消'),
                  h('button', {
                    type: 'button',
                    className: 'nw-btn primary',
                    disabled: busy || !importText.trim(),
                    onClick: async () => {
                      let template = null
                      try {
                        template = JSON.parse(importText)
                      } catch {
                        setToast?.('JSON 解析失败，请检查格式')
                        return
                      }
                      const result = await run('style-import-template', { template }, { toast: '模板已导入' })
                      if (result) {
                        setImportOpen(false)
                        setImportText('')
                      }
                    },
                  }, '导入'),
                ),
              ),
            )
          : null,
      )
    }

    function WritingIcon(props) {
      const size = Number(props?.size ?? 16)
      return h('span', {
        style: {
          display: 'grid',
          placeItems: 'center',
          width: size,
          height: size,
          color: props?.active ? 'var(--dsw-alias-brand-primary)' : 'var(--dsw-alias-label-secondary)',
        },
      }, h(QuillIcon))
    }

    const MAIN_ID = 'novel-writer-desk'

    function registerDesk(scope) {
      // 渲染异常时给出可见错误，而不是整页白屏（便于用户直接反馈第一条报错）。
      if (!window.__deepnovelErrorBound) {
        window.__deepnovelErrorBound = true
        const show = (message) => {
          try {
            if (document.getElementById('deepnovel-error-overlay')) return
            const box = document.createElement('div')
            box.id = 'deepnovel-error-overlay'
            box.style.cssText = 'position:fixed;inset:auto 12px 12px 12px;z-index:99999;background:#3a1d1d;color:#ffd7d7;padding:12px 14px;border-radius:10px;font:12px/1.6 monospace;white-space:pre-wrap;max-height:40vh;overflow:auto;border:1px solid #a33'
            box.textContent = `DeepNovel 渲染出错：\n${message}`
            box.onclick = () => box.remove()
            document.body.appendChild(box)
          } catch {
            // 连错误框都建不出来就只能放弃
          }
        }
        const report = (message, stack) => {
          try {
            logClient(String(message ?? 'client error'), {
              stack: String(stack ?? ''),
              url: typeof location !== 'undefined' ? location.href : '',
              projectRoot: (() => {
                try {
                  return localStorage.getItem('dsh.novelWriter.projectRoot') || null
                } catch {
                  return null
                }
              })(),
            })
          } catch {
            // best-effort
          }
        }
        window.addEventListener('error', (event) => {
          const message = String(event?.message ?? event?.error ?? 'unknown error')
          show(message)
          report(message, event?.error?.stack)
        })
        window.addEventListener('unhandledrejection', (event) => {
          const reason = event?.reason
          const message = String(reason?.message ?? reason ?? 'unhandled rejection')
          show(message)
          report(message, reason?.stack)
        })
      }
      clientScope = scope
      layoutService = scope.get('layout') ?? layoutService
      resolveUiWorkspace()
      if (!uiWorkspaceService) {
        let tries = 0
        const ensure = () => {
          resolveUiWorkspace()
          if (!uiWorkspaceService && tries < 20) {
            tries += 1
            setTimeout(ensure, 300)
          }
        }
        setTimeout(ensure, 300)
      }
      logClient('registerDesk', { slots: Boolean(scope.get('slots')), layout: Boolean(layoutService), uiWorkspace: Boolean(uiWorkspaceService) })
      scope.effect(() => {
        const style = document.createElement('style')
        style.textContent = CSS + CSS_DESIGN + CSS_APP + CONVERSATION_CSS
        document.head.appendChild(style)
        // 点击空白处或按 Esc 关闭「更多」等 details 菜单。
        const closeMenus = () => {
          document.querySelectorAll('details.nw-more[open]').forEach((node) => node.removeAttribute('open'))
        }
        const onDocumentClick = (event) => {
          const target = event.target
          if (target instanceof Element && target.closest('.nw-more')) return
          closeMenus()
        }
        const onDocumentKey = (event) => {
          if (event.key === 'Escape') closeMenus()
        }
        document.addEventListener('click', onDocumentClick, true)
        document.addEventListener('keydown', onDocumentKey)
        let disposed = false
        let timer = null
        let disposers = []
        /*
         * 重启后客户端插件可能比侧栏插件更早加载：slots 服务在，但 sidebar.panellist
         * 还没被父条目声明，register 会抛 "slot ... is not declared"。
         * 以前直接放弃注册，表现就是「重启后写作台按钮消失，禁用再启用才回来」。
         * 改成有限重试，直到 slot 声明完成或超时（40 × 150ms ≈ 6s）。
         */
        const attempt = (tryIndex) => {
          if (disposed) return
          const slots = scope.get('slots')
          if (!slots) {
            if (tryIndex < 40) timer = setTimeout(() => attempt(tryIndex + 1), 150)
            else style.remove()
            return
          }
          let disposeEntry = null
          try {
            disposeEntry = slots.register(
              { name: 'sidebar.panellist', id: MAIN_ID, order: 8, label: '写作台' },
              WritingIcon,
            )
            disposers = [
              disposeEntry,
              slots.register(
                {
                  name: 'main',
                  key: MAIN_ID,
                  children: {},
                },
                DeskApp,
              ),
            ]
            logClient('registered', { panel: MAIN_ID, attempt: tryIndex })
          } catch (error) {
            if (disposeEntry) {
              try {
                disposeEntry()
              } catch {
                // 第一条已注册成功、第二条失败时回滚
              }
            }
            const message = error instanceof Error ? error.message : String(error)
            if (tryIndex < 40) {
              timer = setTimeout(() => attempt(tryIndex + 1), 150)
              return
            }
            logClient('register-error', { message, stack: error instanceof Error ? error.stack : null })
            style.remove()
          }
        }
        attempt(0)
        return () => {
          disposed = true
          if (timer) clearTimeout(timer)
          for (const dispose of disposers) {
            try {
              dispose()
            } catch {
              // 已销毁的注册忽略
            }
          }
          disposers = []
          style.remove()
          document.removeEventListener('click', onDocumentClick, true)
          document.removeEventListener('keydown', onDocumentKey)
        }
      })
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        try {
          registerDesk(ctx)
        } catch (error) {
          logClient('apply-error', { message: error instanceof Error ? error.message : String(error), stack: error instanceof Error ? error.stack : null })
        }
      },
    }
  },
})

// hmr probe 3 2026-10-19T23:35:00+08:00

// hmr probe 4 2026-10-19T23:50:00+08:00
