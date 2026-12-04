const root = document.getElementById('poris-draft-editor')

if (root) {
  const messages = JSON.parse(root.querySelector('[data-poris-draft-messages]').textContent)
  const t = (key, values = {}) => messages[key].replace(/%\{(\w+)\}/g, (_, name) => String(values[name]))
  const find = (name) => root.querySelector(`[data-draft-${name}]`)
  const graph = find('graph')
  const yaml = find('yaml')
  const downloadProgram = find('download-sequence')
  const log = find('log')
  const form = find('command')
  const input = form.elements.command
  const undo = find('undo')
  const review = find('review')
  const apply = find('apply')
  const preflight = find('preflight')
  const reviewStatus = find('review-status')
  const recovery = find('recovery')
  const recoveryStatus = find('recovery-status')
  const reload = find('reload')
  const panel = find('viewer')
  const save = find('save')
  const savedStatus = find('save-status')
  const persisted = root.dataset.draftRevision !== ''
  const workspace = JSON.parse(root.querySelector('[data-poris-draft-workspace]').textContent)
  const history = []
  const changes = workspace.changes || []
  const savedForcedDrops = workspace.forcedDrops || []
  const commands = []
  const programLines = workspace.program ? workspace.program.split('\n') : []
  const programUndoFocus = []
  let programFocus = null
  let pendingProgramFocus = null
  let commandIndex = 0
  let pendingCommand = ''
  let state = JSON.parse(root.querySelector('[data-poris-draft-state]').textContent)
  let savedYaml = state.yaml
  let savedBaseline = root.dataset.baseline
  if (programLines.length) programFocus = state.focus
  const firstRoot = (snapshot) => snapshot.nodes.find(node => !node.parent && !node.boundary)
  let originalRoot = firstRoot(state)
  let nodes = new Map()
  let viewer
  let busy = false
  let viewerRevision = 0
  let loadingViewer
  let confirmation

  function setBusy(value) {
    busy = value
    form.querySelector('button[type="submit"]').disabled = busy
    undo.disabled = busy || history.length === 0
    review.disabled = busy
    apply.disabled = busy
    reload.disabled = busy
    if (save) save.disabled = busy
  }

  async function request(url, payload) {
    const headers = { Accept: 'application/json' }
    if (payload) headers['Content-Type'] = 'application/json'
    const csrf = document.querySelector('meta[name="csrf-token"]')?.content
    if (csrf) headers['X-CSRF-Token'] = csrf
    const response = await fetch(url, {
      method: payload ? 'POST' : 'GET',
      credentials: 'same-origin',
      headers,
      body: JSON.stringify(payload)
    }).catch(() => { throw new Error(t('network_error')) })
    const httpError = () => new Error(t('http_error', { status: response.status }))
    if (!response.headers.get('Content-Type')?.includes('application/json')) throw httpError()
    const result = await response.json().catch(() => { throw httpError() })
    if (!response.ok) {
      throw Object.assign(result.error ? new Error(result.error) : httpError(), {
        relations: result.relations, issueUrl: result.issue_url, suggestedCommand: result.suggested_command, stale: result.stale
      })
    }
    return result
  }

  function resetPreflight() {
    confirmation = null
    preflight.hidden = true
    apply.hidden = true
  }

  function fillList(list, labels) {
    list.replaceChildren(...labels.map((label) => {
      const item = document.createElement('li')
      item.textContent = label
      return item
    }))
  }

  function showStale(message) {
    recovery.hidden = false
    recoveryStatus.textContent = message
    reload.hidden = false
  }

  function recordChange(previous, result, originalCommand) {
    const reference = (key) => {
      const node = previous.nodes.find((candidate) => candidate.key === key)
      return node && { key, sourceId: node.source_id, csid: node.csid, label: node.csid || node.title }
    }
    const { focus, target, ...operation } = result.replay
    changes.push({ ...operation, originalCommand, focus: reference(focus), target: reference(target) })
    history.push(previous)
    if (history.length > 20) history.shift()
  }

  function programSource() {
    const pending = pendingProgramFocus && pendingProgramFocus !== programFocus
    return pending
      ? [...programLines, `cd ${pendingProgramFocus}`].join('\n')
      : programLines.join('\n')
  }

  function updateProgramDownload() {
    downloadProgram.disabled = !programLines.length && (!pendingProgramFocus || pendingProgramFocus === programFocus)
  }

  function recordProgramCommand(previous, result) {
    const operation = result.replay
    if (operation.focus && operation.focus !== programFocus) {
      programLines.push(`cd ${operation.focus}`)
      programFocus = operation.focus
    }
    programUndoFocus.push(programFocus)
    if (programUndoFocus.length > 20) programUndoFocus.shift()
    const line = operation.target
      ? [operation.prefix, operation.target, operation.suffix].filter((part) => part != null).join(' ')
      : operation.command
    programLines.push(line)
    if (operation.focus || !previous.nodes.length) programFocus = result.focus
    pendingProgramFocus = result.focus === programFocus ? null : result.focus
  }

  function showReplay(sequence, applied, aliases, failed = true) {
    if (!sequence.length) return
    const list = document.createElement('pre')
    list.className = 'poris-draft-replay'
    sequence.forEach((change, index) => {
      const row = document.createElement('span')
      const context = change.focus ? `${change.focus.label} › ` : ''
      const status = index < applied ? t('replayed') : index === applied && failed ? t('failed') : t('pending')
      const target = change.target?.csid || aliases.get(change.target?.key)
      const command = index >= applied && target
        ? [change.prefix, target, change.suffix].filter((part) => part != null).join(' ')
        : change.originalCommand
      if (index >= applied) row.className = 'pending'
      const caption = document.createElement('span')
      caption.className = 'poris-draft-replay-context'
      caption.textContent = `${status} · ${context}`
      row.append(caption, command, '\n')
      list.append(row)
    })
    find('replays').prepend(list)
  }

  function runCommand(command, focus) {
    return request(root.dataset.url, { baseline: root.dataset.baseline, yaml: state.yaml, focus, counters: state.counters, command })
  }

  function modelPayload() {
    return {
      revision: root.dataset.draftRevision,
      baseline: root.dataset.baseline,
      yaml: state.yaml,
      forced_drops: [...new Set([...savedForcedDrops, ...changes.flatMap(change => change.forced_drop ? [change.forced_drop] : [])])]
    }
  }

  save?.addEventListener('click', async () => {
    if (busy) return
    resetPreflight()
    setBusy(true)
    try {
      const result = await request(root.dataset.saveUrl, {
        ...modelPayload(), title: find('title')?.value.trim(), focus: state.focus,
        counters: state.counters, changes, program: programSource()
      })
      if (result.location) {
        window.location.assign(result.location)
        return
      }
      root.dataset.draftRevision = result.revision
      savedYaml = state.yaml
      savedBaseline = root.dataset.baseline
      savedStatus.textContent = t('saved')
    } catch (error) {
      savedStatus.textContent = error.message
    } finally {
      setBusy(false)
    }
  })

  async function refreshDraft() {
    resetPreflight()
    setBusy(true)
    recovery.hidden = false
    reload.hidden = true
    recoveryStatus.textContent = t('reloading')
    const sequence = changes.slice()
    const aliases = new Map()
    let applied = 0
    let fresh = false
    try {
      const url = new URL(root.dataset.url, window.location.href)
      if (persisted) url.searchParams.set('rebase', '1')
      const result = await request(url)
      if (persisted && String(result.revision) !== root.dataset.draftRevision) {
        throw new Error(t('workspace_changed'))
      }
      state = result.snapshot
      originalRoot = firstRoot(state)
      root.dataset.baseline = result.baseline
      fresh = true
      changes.length = history.length = 0
      savedForcedDrops.length = 0
      programLines.length = 0
      programUndoFocus.length = 0
      programFocus = pendingProgramFocus = null
      const resolve = (reference) => {
        if (!reference) return null
        const node = reference.sourceId
          ? state.nodes.find((candidate) => candidate.source_id === reference.sourceId)
          : state.nodes.find((candidate) => candidate.key === aliases.get(reference.key))
        if (!node) throw new Error(t('missing_item', { item: reference.label }))
        return node.key
      }
      for (const change of sequence) {
        const focus = resolve(change.focus)
        const target = resolve(change.target)
        const command = target ? [change.prefix, target, change.suffix].filter((part) => part != null).join(' ') : change.command
        const next = await runCommand(command, focus)
        if (state.yaml !== next.yaml) {
          recordChange(state, next, change.originalCommand)
          recordProgramCommand(state, next)
        }
        if (change.created) aliases.set(change.created, next.replay.created)
        state = next
        applied += 1
      }
      recoveryStatus.textContent = t('recovery_complete', { applied, total: sequence.length })
      showReplay(sequence, applied, aliases, false)
    } catch (error) {
      if (!fresh || error.stale) reload.hidden = false
      recoveryStatus.textContent = fresh
        ? t('recovery_partial', { applied, total: sequence.length, error: error.message })
        : t('recovery_failed', { error: error.message })
      showReplay(sequence, applied, aliases, fresh)
    } finally {
      render()
      setBusy(false)
    }
  }

  reload.addEventListener('click', () => {
    if (!busy) refreshDraft()
  })

  review.addEventListener('click', async () => {
    if (busy) return
    resetPreflight()
    setBusy(true)
    const program = find('program')
    const aliases = find('program-aliases')
    const notices = find('notices')
    const blockers = find('blockers')
    program.hidden = aliases.hidden = notices.hidden = blockers.hidden = true
    reviewStatus.textContent = t('calculating')
    preflight.hidden = false
    const payload = modelPayload()
    try {
      const result = await request(root.dataset.reviewUrl, payload)
      reviewStatus.textContent = result.program.length
        ? t(result.program.length === 1 ? 'operations_one' : 'operations_other', { count: result.program.length })
        : t('no_changes')
      program.textContent = result.program.join('\n')
      program.hidden = result.program.length === 0
      fillList(aliases.querySelector('ul'), result.aliases)
      aliases.hidden = result.aliases.length === 0
      fillList(notices, result.notices)
      notices.hidden = result.notices.length === 0
      fillList(blockers, result.blockers)
      blockers.hidden = result.blockers.length === 0
      if (result.token) {
        confirmation = { ...payload, token: result.token }
        apply.hidden = false
      }
    } catch (error) {
      reviewStatus.textContent = error.message
      if (error.stale) showStale(error.message)
    } finally {
      setBusy(false)
    }
  })

  apply.addEventListener('click', async () => {
    if (busy || !confirmation) return
    const message = confirmation.forced_drops.length
      ? t('confirm_force')
      : t('confirm_apply')
    if (!window.confirm(message)) return
    setBusy(true)
    try {
      const result = await request(root.dataset.applyUrl, confirmation)
      window.location.assign(result.location)
    } catch (error) {
      confirmation = null
      apply.hidden = true
      if (error.stale) {
        await refreshDraft()
        return
      }
      reviewStatus.textContent = error.message
      setBusy(false)
    }
  })

  function writeLog(message, details) {
    const row = document.createElement('div')
    row.textContent = message
    if (details?.relations?.length) {
      const relations = document.createElement('ul')
      fillList(relations, details.relations)
      row.append(relations)
    }
    if (details?.issueUrl) {
      const line = document.createElement(details.suggestedCommand ? 'p' : 'div')
      const link = document.createElement('a')
      link.href = details.issueUrl
      link.target = '_blank'
      link.rel = 'noopener'
      if (details.suggestedCommand) {
        link.textContent = t('issue')
        const [before, after] = messages.issue_details.split('%{link}')
        line.append(before, link, after)
      } else {
        link.textContent = t('issue_link')
        line.append(link)
      }
      row.append(line)
    }
    if (details?.suggestedCommand) {
      const instruction = document.createElement('div')
      instruction.textContent = t('force_instruction')
      const block = document.createElement('pre')
      const code = document.createElement('code')
      code.textContent = details.suggestedCommand
      block.append(code)
      row.append(instruction, block)
    }
    log.append(row)
    scrollLogToEnd()
    return row
  }

  function scrollLogToEnd() {
    log.scrollTop = log.scrollHeight
  }

  function logSelection(key) {
    const last = log.lastElementChild
    if (last?.hasAttribute('data-draft-log-selection')) {
      last.textContent = `cd ${key}`
      scrollLogToEnd()
    } else {
      writeLog(`cd ${key}`).setAttribute('data-draft-log-selection', '')
    }
  }

  function nodeButton(node) {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.nodeKey = node.key
    button.textContent = [node.key, node.csid, node.title].filter(Boolean).join(' · ')
    button.addEventListener('click', () => selectForProgram(node.key))
    return button
  }

  function neighborList(title, keys) {
    const heading = document.createElement('strong')
    heading.textContent = title
    const list = document.createElement('ul')
    for (const key of new Set(keys)) {
      const node = nodes.get(key)
      if (!node) continue
      const row = document.createElement('li')
      row.append(nodeButton(node))
      list.append(row)
    }
    if (!list.children.length) return []
    return [heading, list]
  }

  function select(key) {
    if (key && !nodes.has(key)) return
    state.focus = key
    const node = nodes.get(key)
    find('prompt').textContent = node ? `${key} ›` : t('command')
    const precedences = state.relations.filter((row) => row.type === 'precedes')
    const predecessors = precedences.filter((row) => row.to === key).map((row) => row.from)
    const successors = precedences.filter((row) => row.from === key).map((row) => row.to)
    const blocks = state.relations.filter((row) => row.type === 'blocks')
    const blockers = blocks.filter((row) => row.to === key).map((row) => row.from)
    const blocked = blocks.filter((row) => row.from === key).map((row) => row.to)
    const neighbors = state.relations.filter((row) => row.type === 'relates')
      .flatMap((row) => row.from === key ? [row.to] : row.to === key ? [row.from] : [])
    const children = state.nodes.filter((child) => child.parent === key).map((child) => child.key)
    const details = [
      ...neighborList(t('parent'), node?.parent ? [node.parent] : []),
      ...neighborList(t('children'), key ? children : []),
      ...neighborList(t('neighbors'), neighbors),
      ...neighborList(t('predecessors'), predecessors),
      ...neighborList(t('successors'), successors),
      ...neighborList(t('blocked_by'), blockers),
      ...neighborList(t('blocks'), blocked)
    ]
    const scope = find('neighbors')
    scope.replaceChildren()
    if (node) {
      const label = document.createElement('p')
      label.textContent = [key, node.title, node.boundary && t('boundary')].filter(Boolean).join(' · ')
      scope.append(label, ...details)
    } else {
      scope.textContent = t('select_node')
    }
    for (const element of root.querySelectorAll('[data-node-key]')) {
      element.setAttribute('aria-pressed', String(element.dataset.nodeKey === key))
    }
  }

  function selectForProgram(key) {
    if (!nodes.has(key)) return
    if (key === state.focus) {
      scrollLogToEnd()
      return
    }
    select(key)
    pendingProgramFocus = key
    logSelection(key)
    updateProgramDownload()
  }

  function renderGraph() {
    const position = { left: graph.scrollLeft, top: graph.scrollTop }
    if (!state.svg) {
      graph.textContent = t('empty_graph')
      return
    }
    // The server uses the same SVG allowlist as the published YAML diagrams.
    graph.innerHTML = state.svg
    const svg = graph.querySelector('svg')
    svg?.setAttribute('role', 'group')
    svg?.setAttribute('aria-label', t('diagram'))
    const byId = new Map(state.nodes.map((node) => [String(node.id), node]))
    for (const group of graph.querySelectorAll('g.node, g.cluster')) {
      const title = group.querySelector(':scope > title')
      const match = /^(?:cluster_(?:title_|anchor_)?)?issue_(\d+)$/.exec(title?.textContent)
      const node = match && byId.get(match[1])
      if (!node) continue
      title.textContent = [node.key, node.csid, node.title].filter(Boolean).join(' · ')
      group.dataset.nodeKey = node.key
      group.setAttribute('role', 'button')
      group.setAttribute('aria-label', title.textContent)
      group.setAttribute('tabindex', '0')
      group.addEventListener('click', (event) => {
        event.stopPropagation()
        selectForProgram(node.key)
      })
      group.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        event.stopPropagation()
        selectForProgram(node.key)
      })
    }
    graph.scrollTo(position)
  }

  async function renderViewer() {
    const revision = ++viewerRevision
    viewer?.unmount()
    viewer = null
    panel.replaceChildren()
    if (!state.model?.nodes.length) return
    try {
      loadingViewer ||= import(root.dataset.viewer)
      const { createPorisViewerPanel } = await loadingViewer
      if (revision !== viewerRevision) return
      viewer = createPorisViewerPanel('', panel, { modelData: state.model, compact: true, simulation: true })
    } catch {
      if (revision === viewerRevision) panel.textContent = t('viewer_failed')
    }
  }

  function render({ refreshViewer = true } = {}) {
    nodes = new Map(state.nodes.map((node) => [node.key, node]))
    yaml.value = state.yaml
    const aliases = document.createElement('ul')
    for (const node of state.nodes) {
      const row = document.createElement('li')
      row.append(nodeButton(node))
      aliases.append(row)
    }
    find('aliases').replaceChildren(aliases)
    renderGraph()
    select(state.focus)
    updateProgramDownload()
    if (refreshViewer) renderViewer()
    undo.disabled = busy || history.length === 0
  }

  function restore() {
    if (busy || !history.length) return
    const counters = state.counters
    state = history.pop()
    changes.pop()
    programLines.push('undo')
    programFocus = programUndoFocus.pop()
    pendingProgramFocus = null
    for (const [key, value] of Object.entries(counters)) {
      state.counters[key] = Math.max(state.counters[key], value)
    }
    resetPreflight()
    render()
    writeLog(t('undone'))
  }

  input.addEventListener('keydown', (event) => {
    if (busy || !commands.length || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return

    event.preventDefault()
    if (commandIndex === commands.length) pendingCommand = input.value
    const step = event.key === 'ArrowUp' ? -1 : 1
    commandIndex = Math.max(0, Math.min(commands.length, commandIndex + step))
    input.value = commandIndex === commands.length ? pendingCommand : commands[commandIndex]
    input.setSelectionRange(input.value.length, input.value.length)
  })

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    const command = input.value.trim()
    if (!command || busy) return
    commands.push(command)
    if (commands.length > 100) commands.shift()
    commandIndex = commands.length
    const isSelection = /^cd(?:\s|$)/.test(command)
    const logEntry = `${state.focus || '—'} › ${command}`
    if (isSelection) scrollLogToEnd()
    else writeLog(logEntry)
    if (command === 'undo') {
      restore()
      input.value = ''
      return
    }
    const previous = { ...state }
    const submittedFocus = previous.focus
    setBusy(true)
    try {
      const result = await runCommand(command, submittedFocus)
      const changed = previous.yaml !== result.yaml
      if (changed) {
        resetPreflight()
        recordChange(previous, result, command)
        recordProgramCommand(previous, result)
      }
      if (state.focus !== submittedFocus && result.nodes.some((node) => node.key === state.focus)) {
        result.focus = state.focus
        pendingProgramFocus = result.focus
      } else if (!changed && result.focus !== submittedFocus) {
        pendingProgramFocus = result.focus
        if (isSelection) logSelection(result.focus)
      }
      state = result
      render({ refreshViewer: changed })
      input.value = ''
    } catch (error) {
      if (isSelection) writeLog(logEntry)
      writeLog(error.message, error)
      if (error.stale) showStale(error.message)
    } finally {
      setBusy(false)
      input.focus()
    }
  })

  undo.addEventListener('click', restore)

  function download(content, type, filename) {
    const url = URL.createObjectURL(new Blob([content], { type }))
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  function downloadName(extension) {
    const node = firstRoot(state) || originalRoot
    const name = (node?.csid || node?.title || '').replace(/[<>:"/\\|?*\p{Cc}]/gu, '_').trim().replace(/[. ]+$/, '')
    return `${name || t('filename')}.${extension}`
  }

  find('download').addEventListener('click', () => download(state.yaml, 'application/yaml', downloadName('poris')))
  downloadProgram.addEventListener('click', () => download(programSource(), 'text/plain;charset=utf-8', downloadName('poris.cmd')))
  for (const link of document.querySelectorAll('[data-poris-draft-reset]')) {
    link.addEventListener('click', (event) => {
      const unsaved = persisted
        ? state.yaml !== savedYaml || root.dataset.baseline !== savedBaseline
        : !downloadProgram.disabled
      if (unsaved && !window.confirm(t('confirm_discard'))) event.preventDefault()
    })
  }
  document.querySelector('[data-poris-draft-back]')?.addEventListener('click', (event) => {
    if (persisted && state.yaml === savedYaml && root.dataset.baseline === savedBaseline) return
    if (!log.children.length && downloadProgram.disabled) return
    const message = history.length
      ? t('confirm_back_changes')
      : t('confirm_back_history')
    if (!window.confirm(message)) event.preventDefault()
  })
  for (const line of programLines) writeLog(line)
  render()
}
