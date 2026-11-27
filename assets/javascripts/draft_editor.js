const root = document.getElementById('poris-draft-editor')

if (root) {
  const find = (name) => root.querySelector(`[data-draft-${name}]`)
  const graph = find('graph')
  const yaml = find('yaml')
  const log = find('log')
  const form = find('command')
  const input = form.elements.command
  const undo = find('undo')
  const panel = find('viewer')
  const history = []
  let state = JSON.parse(root.querySelector('[data-poris-draft-state]').textContent)
  let nodes = new Map()
  let viewer
  let busy = false
  let viewerRevision = 0
  let loadingViewer

  function writeLog(message) {
    const row = document.createElement('div')
    row.textContent = message
    log.append(row)
    while (log.children.length > 100) log.firstElementChild.remove()
    log.scrollTop = log.scrollHeight
  }

  function nodeButton(node) {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.nodeKey = node.key
    button.textContent = [node.key, node.csid, node.title].filter(Boolean).join(' · ')
    button.addEventListener('click', () => select(node.key))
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
    find('prompt').textContent = node ? `${key} ›` : 'Orden'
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
      ...neighborList('Padre', node?.parent ? [node.parent] : []),
      ...neighborList('Hijos', key ? children : []),
      ...neighborList('Vecinos', neighbors),
      ...neighborList('Predecesores', predecessors),
      ...neighborList('Sucesores', successors),
      ...neighborList('Bloqueado por', blockers),
      ...neighborList('Bloquea a', blocked)
    ]
    const scope = find('neighbors')
    scope.replaceChildren()
    if (node) {
      const label = document.createElement('p')
      label.textContent = [key, node.title, node.boundary && 'Frontera'].filter(Boolean).join(' · ')
      scope.append(label, ...details)
    } else {
      scope.textContent = 'Selecciona un nodo.'
    }
    for (const element of root.querySelectorAll('[data-node-key]')) {
      element.setAttribute('aria-pressed', String(element.dataset.nodeKey === key))
    }
  }

  function renderGraph() {
    const position = { left: graph.scrollLeft, top: graph.scrollTop }
    if (!state.svg) {
      graph.textContent = 'Añade un sistema para empezar.'
      return
    }
    // The server uses the same SVG allowlist as the published YAML diagrams.
    graph.innerHTML = state.svg
    graph.querySelector('svg')?.setAttribute('role', 'group')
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
      group.addEventListener('click', () => select(node.key))
      group.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        select(node.key)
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
      if (revision === viewerRevision) panel.textContent = 'No se pudo iniciar el visor del borrador.'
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
    if (refreshViewer) renderViewer()
    undo.disabled = busy || history.length === 0
  }

  function restore() {
    if (busy || !history.length) return
    const counters = state.counters
    state = history.pop()
    for (const [key, value] of Object.entries(counters)) {
      state.counters[key] = Math.max(state.counters[key], value)
    }
    render()
    writeLog('Cambio deshecho.')
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    const command = input.value.trim()
    if (!command || busy) return
    writeLog(`${state.focus || '—'} › ${command}`)
    if (command === 'undo') {
      restore()
      input.value = ''
      return
    }
    const previous = state
    const submittedFocus = previous.focus
    busy = true
    form.querySelector('button[type="submit"]').disabled = true
    undo.disabled = true
    try {
      const headers = { 'Content-Type': 'application/json', Accept: 'application/json' }
      const csrf = document.querySelector('meta[name="csrf-token"]')?.content
      if (csrf) headers['X-CSRF-Token'] = csrf
      const response = await fetch(root.dataset.url, {
        method: 'POST',
        credentials: 'same-origin',
        headers,
        body: JSON.stringify({ yaml: state.yaml, focus: state.focus, counters: state.counters, command })
      })
      if (!response.headers.get('Content-Type')?.includes('application/json')) {
        throw new Error(`No se pudo ejecutar la orden (HTTP ${response.status}).`)
      }
      const result = await response.json()
      if (!response.ok) throw new Error(result.error)
      if (previous.focus !== submittedFocus && result.nodes.some((node) => node.key === previous.focus)) {
        result.focus = previous.focus
      }
      const changed = previous.yaml !== result.yaml
      if (changed) {
        history.push(previous)
        if (history.length > 20) history.shift()
      }
      state = result
      render({ refreshViewer: changed })
      input.value = ''
    } catch (error) {
      writeLog(error.message)
    } finally {
      busy = false
      form.querySelector('button[type="submit"]').disabled = false
      undo.disabled = history.length === 0
      input.focus()
    }
  })

  undo.addEventListener('click', restore)
  find('download').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([state.yaml], { type: 'application/yaml' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'modelo.poris.yaml'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 0)
  })
  for (const link of document.querySelectorAll('[data-poris-draft-reset]')) {
    link.addEventListener('click', (event) => {
      if (history.length && !window.confirm('¿Descartar el borrador actual?')) event.preventDefault()
    })
  }
  document.querySelector('[data-poris-draft-back]')?.addEventListener('click', (event) => {
    if (!log.children.length) return
    const message = history.length
      ? '¿Seguro que quieres volver al ítem? Se perderán los cambios y el historial de la consola.'
      : '¿Seguro que quieres volver al ítem? Se perderá el historial de la consola.'
    if (!window.confirm(message)) event.preventDefault()
  })
  render()
}
