// MOCKUP ONLY — the facelift's knobs. Each row flips one class on <html>; the state rides the URL (?k=...) so a
// look can be shared. Delete this file, its <script> tag and the "MOCKUP ONLY" CSS block before publishing.

const ROWS = [
  { cls: 'k-old', label: 'Cover art', on: 'Today’s (C12)', off: 'Painted' },
  { cls: 'k-text', label: 'Title', on: 'Live type', off: 'Painted logo' },
  { cls: 'k-warm', label: 'Sky round the book', on: 'Warm (today)', off: 'Night blue' },
  { cls: 'k-norivals', label: 'Rivals plate', on: 'Hidden', off: 'Shown' },
]

const root = document.documentElement
const state = new Set((new URLSearchParams(location.search).get('k') || '').split(',').filter(Boolean))
const apply = () => {
  for (const r of ROWS) root.classList.toggle(r.cls, state.has(r.cls))
  const q = [...state].join(',')
  history.replaceState(null, '', q ? `?k=${q}` : location.pathname)
}

const panel = document.createElement('aside')
panel.setAttribute('aria-label', 'Mockup knobs')
panel.style.cssText = `position:fixed;right:12px;bottom:12px;z-index:50;width:250px;padding:12px 14px 10px;
  font:15px/1.3 'EB Garamond',Georgia,serif;color:#3a2e16;background:#efe3c4;border:1px solid #8a6f2a;
  border-radius:4px;box-shadow:0 10px 30px rgba(0,0,0,.55)`
panel.innerHTML = `<div style="font:italic 19px 'IM Fell English',serif;color:#6a3f0f;margin-bottom:6px">Facelift knobs</div>`

for (const r of ROWS) {
  const row = document.createElement('label')
  row.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 0;cursor:pointer'
  const name = document.createElement('span')
  name.textContent = r.label
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.style.cssText = `font:13px 'EB Garamond',serif;padding:2px 8px;border:1px solid #8a6f2a;border-radius:3px;
    background:#dcb84e;color:#3a2e16;cursor:pointer;min-width:104px`
  const paint = () => { btn.textContent = state.has(r.cls) ? r.on : r.off; btn.style.background = state.has(r.cls) ? '#ebdfbf' : '#dcb84e' }
  btn.addEventListener('click', () => { state.has(r.cls) ? state.delete(r.cls) : state.add(r.cls); paint(); apply() })
  paint()
  row.append(name, btn)
  panel.append(row)
}
const hint = document.createElement('p')
hint.style.cssText = 'margin:6px 0 0;font-size:12.5px;font-style:italic;color:#5a4a26'
hint.textContent = 'Gold = the new look. Click to compare with today’s site.'
panel.append(hint)

// The heading folds the panel away (a phone needs the room).
const head = panel.firstElementChild
head.style.cursor = 'pointer'
head.title = 'Click to fold'
head.addEventListener('click', () => {
  const folded = panel.dataset.folded === '1'
  panel.dataset.folded = folded ? '0' : '1'
  for (const el of [...panel.children].slice(1)) el.style.display = folded ? '' : 'none'
  head.textContent = folded ? 'Facelift knobs' : 'Knobs ▸'
  panel.style.width = folded ? '250px' : 'auto'
})
if (innerWidth < 700) head.click()

apply()
document.body.append(panel)
