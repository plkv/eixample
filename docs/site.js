// Scroll reveals are switched on by script, so the page reads in full without it
document.documentElement.classList.add('has-reveal')

// Type sizes read in points: CSS sets 1 pt to 4/3 px
const toPt = px => `${Math.round(px * 0.75)} pt`

// Hero: with a mouse, the cursor's x sets the width (30 to 150), its y the weight (100 to 900)

const hero = document.querySelector('.hero')
const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
const calm = matchMedia('(prefers-reduced-motion: reduce)')
if (finePointer.matches) hero.addEventListener('pointermove', e => {
  if (calm.matches) return
  hero.classList.add('is-steered')
  const r = hero.getBoundingClientRect()
  const fx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))
  const fy = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))
  hero.style.setProperty('--wdth', (30 + 120 * fx).toFixed(1))
  hero.style.setProperty('--wght', Math.round(100 + 800 * fy))
})
new IntersectionObserver(([e]) => hero.classList.toggle('is-away', !e.isIntersecting)).observe(hero)

// One segmented control: mark the pressed button, report its value.
function segmented(selector, attr, onChange) {
  const buttons = [...document.querySelector(selector).querySelectorAll(`[${attr}]`)]
  buttons.forEach(b => b.addEventListener('click', () => {
    mark(b.getAttribute(attr))
    onChange(b.getAttribute(attr))
  }))
  function mark(value) {
    buttons.forEach(x => {
      const on = x.getAttribute(attr) === value
      x.classList.toggle('v2-button-active', on)
      x.classList.toggle('v2-button-inactive', !on)
      x.setAttribute('aria-pressed', on)
    })
  }
  return mark
}

// Every alternate of the font, one card for a letter with all its forms: the
// letters, the forms with their tags, options. alt_check.py compares the names
// and tags with the font. Ours first, then Inter's, punctuation last.
const NEW = { isNew: true }
const ALTERNATES = [
  ['gy', [['Bends', 'ss09']], NEW],
  ['dg', [['Round', 'ss12']], NEW],
  ['NA', [['Round capitals', 'ss13']], NEW],
  ['AV', [['Cuts', 'ss10']], { isNew: true, family: '"Eixample Cuts", "Eixample"' }],
  ['A', [['Round A', 'cv33']], NEW],
  ['J', [['Bent J', 'cv24']], NEW],
  ['MW', [['Round M, W', 'cv35']], NEW],
  ['N', [['Round N', 'cv32']], NEW],
  ['Q', [['Bent Q', 'cv17']], NEW],
  ['R', [['Branched R', 'cv15']], NEW],
  ['Y', [['Round Y', 'cv34']], NEW],
  ['a', [['Bent a', 'cv21'], ['Round a', 'cv39'], ['Single-storey a', 'cv11']], NEW],
  ['bp', [['Round b, d, p, q', 'cv36']], NEW],
  ['f', [['Bent f', 'cv22'], ['Compact f', 'cv12']], NEW],
  ['g', [['Bent g', 'cv37'], ['Round g', 'cv38'], ['Double-storey g', 'cv16']], NEW],
  ['j', [['Bent j', 'cv23']], NEW],
  ['l', [['Bent l', 'cv25'], ['l with tail', 'cv05']], NEW],
  ['nп', [['Round n, m, п', 'cv26']], NEW],
  ['r', [['Bent r', 'cv19'], ['Round r', 'cv28']], NEW],
  ['t', [['Bent t', 'cv18'], ['Compact t', 'cv13']], NEW],
  ['u', [['Round u', 'cv06']]],
  ['w', [['Round w', 'cv30']], NEW],
  ['y', [['Bent y', 'cv20'], ['Round y', 'cv31'], ['Straight y', 'cv40']], NEW],
  ['KЖ', [['Branched K, Ж', 'cv41']], NEW],
  // from Inter
  ['G', [['G with spur', 'cv10']]],
  ['I', [['I with serif', 'cv08']]],
  ['ß', [['Alternate sharp s', 'cv07']]],
  ['ẞ', [['Capital sharp S', 'cv14']]],
  ['1', [['Alternate one', 'cv01']]],
  ['3469', [['Open digits', 'ss01'], ['Flat-top three', 'cv09'], ['Open four', 'cv02'], ['Open six', 'cv03'], ['Open nine', 'cv04']], { shown: 1 }],
  ['I0', [['Disambiguation', 'ss02'], ['Disambiguation, plain zero', 'ss04']]],
  ['A', [['Circled', 'ss05']]],
  ['A', [['Squared', 'ss06']]],
  ['“,', [['Round quotes and commas', 'ss03']]],
  ['“”', [['Square quotes', 'ss08']]],
  ['!?', [['Square punctuation', 'ss07']]],
]
function fillPairs(el, list) {
  for (const [text, forms, opt = {}] of list) {
    const cell = document.createElement('figure')
    cell.className = opt.isNew ? 'pair is-new' : 'pair'
    cell.innerHTML = '<span class="pair-glyphs"><span class="pair-from"></span></span><figcaption></figcaption>'
    const glyphs = cell.querySelector('.pair-glyphs'), caption = cell.querySelector('figcaption')
    if (opt.family) glyphs.style.fontFamily = opt.family
    glyphs.firstChild.textContent = text
    forms.forEach(([name, tag], i) => {
      caption.insertAdjacentHTML('beforeend', `<div class="pair-name"><span>${name}</span><b>${tag}</b></div>`)
      if (i >= (opt.shown ?? forms.length)) return
      const to = document.createElement('span')
      to.className = 'pair-to'
      to.textContent = text
      to.style.fontFeatureSettings = `"${tag}"`
      glyphs.append(to)
    })
    if (opt.isNew) cell.insertAdjacentHTML('afterbegin', '<i class="pair-new">New</i>')
    el.append(cell)
  }
}
fillPairs(document.getElementById('pairs'), ALTERNATES)

// Character set: TypeDump's glyph map. The glyph under the pointer shows large
// on the left. Below 900px it grows in its place on a click, a second one closes it.
const GROUPS = [
  ['Uppercase', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],
  ['Lowercase', 'abcdefghijklmnopqrstuvwxyz'],
  ['Cyrillic', 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдежзийклмнопрстуфхцчшщъыьэюя'],
  ['Greek', 'ΑΒΓΔΘΛΞΠΣΦΨΩαβγδθλξπσφψω'],
  ['Figures', '0123456789'],
  ['Accented', 'ÀÁÂÄÅÇÉÊÑÖØÜßàáâäåçéêñöøü'],
  ['Punctuation and symbols', '&@#%‰§©®™¶†‡¡¿€£¥₽$¢°±×÷≠≈←↑→↓«»“”‘’!?.,:;()[]{}/\\*'],
]
const glyphGroups = document.getElementById('glyphGroups')
const glyphBig = document.getElementById('glyphBig')
const glyphCode = document.getElementById('glyphCode')
for (const [title, chars] of GROUPS) {
  const group = document.createElement('div')
  const h = document.createElement('div')
  h.className = 'text-author glyph-group-title'
  h.textContent = title
  const cells = document.createElement('div')
  cells.className = 'font-detail-glyph-grid'
  for (const ch of chars) {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = ch
    cells.append(b)
  }
  group.append(h, cells)
  glyphGroups.append(group)
}
// how wide a sign is at width 150, in em: the grown glyph keeps one size at every width
const probe = document.createElement('span')
probe.className = 'glyph-probe'
glyphGroups.append(probe)
let picked = null
const beside = matchMedia('(min-width: 900px)')
// the grown glyph stays inside its group: away from the right edge and the last row
const seat = () => {
  if (!picked) return
  const cells = [...picked.parentNode.children], cols = getComputedStyle(picked.parentNode).gridTemplateColumns.split(' ').length
  const i = cells.indexOf(picked), rows = Math.ceil(cells.length / cols)
  picked.classList.toggle('to-left', i % cols === cols - 1)
  picked.classList.toggle('to-top', rows > 1 && Math.floor(i / cols) === rows - 1)
  // it fills the tile of 4 cells: 0.8 of its side, less for the widest ones
  probe.textContent = picked.textContent
  const side = 2 * picked.parentNode.clientWidth / cols
  picked.style.setProperty('--grown', 0.8 * side / Math.max(1, probe.offsetWidth / 100) + 'px')
}
addEventListener('resize', seat)
const pick = b => {
  if (picked) picked.dataset.active = 'false'
  picked = b
  b.dataset.active = 'true'
  seat()
  const ch = b.textContent
  glyphBig.textContent = ch
  glyphCode.textContent = 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')
}
const isGlyph = t => t.tagName === 'BUTTON' && t.parentNode.classList.contains('font-detail-glyph-grid')
glyphGroups.addEventListener('mouseover', e => { if (beside.matches && isGlyph(e.target)) pick(e.target) })
glyphGroups.addEventListener('click', e => {
  if (!isGlyph(e.target)) return
  if (beside.matches || e.target !== picked) pick(e.target)
  else { picked.dataset.active = 'false'; picked = null }
})
glyphGroups.addEventListener('focusin', e => { if (beside.matches && isGlyph(e.target)) pick(e.target) })
pick([...glyphGroups.querySelectorAll('button')].find(b => b.textContent === 'g'))
const glyphSection = document.getElementById('glyphs')
segmented('#glyphs', 'data-glyph-w', v => glyphSection.style.setProperty('--gw', v))

// TypeDump's slider: drag, arrow keys, Home and End, double tap to reset.
// Dots mark the values of the font's named styles, and dragging sticks to them.
// Each track reports its value to onSet; the label next to it shows fmt(value).
function slider(track, onSet, fmt = v => v) {
  const min = Number(track.dataset.min), max = Number(track.dataset.max), step = Number(track.dataset.step)
  const start = Number(track.dataset.value)
  const reset = Number(track.dataset.default ?? start)
  const stops = (track.dataset.stops ?? '').split(' ').filter(Boolean).map(Number)
  const share = v => (v - min) / (max - min)
  const dots = stops.map(v => {
    const dot = document.createElement('i')
    dot.className = 'td-stop'
    dot.style.setProperty('--at', share(v))
    track.querySelector('.td-thumb').before(dot)
    return dot
  })
  const out = track.parentNode.querySelector('[data-out]')
  let value = start
  const set = v => {
    value = Math.max(min, Math.min(max, Math.round(v / step) * step))
    value = Number(value.toFixed(3))
    track.style.setProperty('--pct', share(value))
    dots.forEach((dot, i) => dot.classList.toggle('is-filled', stops[i] <= value))
    track.setAttribute('aria-valuenow', value)
    out.textContent = fmt(value)
    onSet(value)
  }
  track.setAttribute('aria-valuemin', min)
  track.setAttribute('aria-valuemax', max)
  const fromPointer = x => {
    const r = track.getBoundingClientRect()
    const perPx = (max - min) / (r.width - 24)
    const v = min + Math.max(0, Math.min(r.width - 24, x - r.left - 12)) * perPx
    const near = stops.reduce((a, s) => Math.abs(s - v) < Math.abs(a - v) ? s : a, Infinity)
    return Math.abs(near - v) <= 5 * perPx ? near : v
  }
  let dragging = false, before, last
  track.addEventListener('pointerdown', e => {
    // counted by hand: iOS sends no dblclick here
    const again = last && e.timeStamp - last.timeStamp < 350 && Math.abs(e.clientX - last.clientX) < 24
    last = again ? undefined : e
    if (again) { dragging = false; set(reset); return }
    track.setPointerCapture(e.pointerId); dragging = true; before = value; set(fromPointer(e.clientX))
  })
  track.addEventListener('pointermove', e => { if (dragging) set(fromPointer(e.clientX)) })
  track.addEventListener('pointerup', () => { dragging = false })
  track.addEventListener('pointercancel', () => { dragging = false; set(before) })
  track.addEventListener('keydown', e => {
    const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step }[e.key]
    if (e.key === 'Home') { e.preventDefault(); set(min) }
    else if (e.key === 'End') { e.preventDefault(); set(max) }
    else if (d !== undefined) { e.preventDefault(); set(value + d) }
  })
  set(start)
}

// Demo texts, the same presets as TypeDump's font page (app/font/[slug]/FontDetail.tsx,
// lib/text-presets.ts). Pangrams step through the list; Paragraph and Brands pick one at random.
const PANGRAMS = [
  'Grumpy DJ wizards make 10 toxic brews for the evil Queen and Jack.',
  'In 1946 Mr. Jock, TV quiz PhD, bags few lynx.',
  'Jackdaws love my big sphinx of quartz at 7:30.',
  'Quick zephyrs blow, vexing daft Jim at 9 AM GMT.',
  'Waltz, bad nymph, for quick jigs vex at the MIDI gig.',
  'Glib jocks quiz nymph to vex dwarf in a WYSIWYG editor.',
  'Five quacking zephyrs jolt my wax bed during an MRI.',
  'Sphinx of black quartz, judge my vow in RGB 204.',
  'Big July earthquakes confound zany experimental vow in 1962.',
  'Kim and Rex watched 36 jumpy foxes zigzag over the quiet black creek in 4K.',
  'Amazingly few discotheques provide JPEG jukeboxes, QED.',
  'Six big devils from Japan quickly forgot how to waltz in 1983.',
]
const PARAGRAPHS = [
  'Balenciaga, Our Legacy, and Acne Studios continue to redefine avant-garde style, pushing silhouettes beyond conventional logic. Designers like Demna and Jonny Johansson layer irony with tailoring, mixing XXL coats, micro-bags, raw denim, and surreal proportions.',
  'The global market trades on symbols: AAPL at $212.45, ETH climbing +5.6%, EUR/USD swinging. Every decimal moves billions. Exchanges speak a secret dialect of IPO, ETF, CAGR, ROI.',
  'Every startup dreams of unicorn status: $1B valuation, growth curve slashing up at 45°. Founders pitch "AI-powered SaaS" or "climate-tech with blockchain backbone," their decks filled with KPIs, TAM, CAC vs LTV.',
]
// TypeDump separates the names with bullets; here they take commas
const BRAND_SETS = [
  'Maison Margiela, Dries Van Noten, 1017 Alyx 9SM, Our Legacy, Porsche 911, Kazimir Malevich, A-Cold-Wall*, Röyksopp, Levi’s 501, Sébastien Tellier, Y/Project, Man Ray, Rimowa, Figma, OpenAI',
  'Acne Studios, Arc’teryx, Dr. Martens 1460, Depeche Mode, Aimé Leon Dore, Y-3, László Moholy-Nagy, Klarna, Boeing 747, Justice, Off-White, El Lissitzky, 032c, Notion',
  'Byredo, Chanel N°5, Nôze, Maison Margiela, 37signals, Erlend Øye, New Balance 990, Hannah Höch, Roland TR-808, Balenciaga, Leica M6, Marcel Duchamp, 1Password, SpaceX',
  'OpenAI, Our Legacy, Porsche 911, Röyksopp, Arc’teryx, Y-3, Sonia Delaunay, Klarna, Depeche Mode, Levi’s 501, Byredo, Roland TR-808, Acne Studios, Nôze',
]
const pickOne = list => list[Math.floor(Math.random() * list.length)]
let pangram = 0
const PRESETS = {
  'Pangrams': () => PANGRAMS[pangram++ % PANGRAMS.length],
  'Names': () => 'Eixample',
  'Key Glyphs': () => 'RKFJIGCQ aueoyrgsltf 0123469 ≪"(@&?;€$© ->…',
  'Basic': () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 !@#$%^&*()_+-=[]{}|;\':",./<>?',
  'Paragraph': () => pickOne(PARAGRAPHS),
  'Brands': () => pickOne(BRAND_SETS),
}

// Tester: one line of text, every axis and the alternates.
// 13 lets the optical size follow the type size; 14 is Text, 32 Display.
const tester = document.getElementById('testerText')
segmented('#tester', 'data-preset', v => { tester.textContent = PRESETS[v]() })
pangram = 1
const ax = {}
const feats = new Set()
const paintTester = () => {
  tester.style.fontVariationSettings = `"wdth" ${ax.wdth}` + (ax.opsz === 13 ? '' : `, "opsz" ${ax.opsz}`)
  tester.style.fontWeight = ax.wght
  tester.style.fontSize = `${ax.size}px`
  tester.style.fontFeatureSettings = feats.size ? [...feats].join(' ').split(' ').map(f => `"${f}"`).join(', ') : 'normal'
}
const labels = { opsz: v => v === 13 ? 'Auto' : v === 14 ? 'Text' : v === 32 ? 'Display' : v, size: v => toPt(v) }
document.querySelectorAll('#tester .td-track').forEach(track => {
  const axis = track.dataset.axis
  if (axis === 'size' && innerWidth < 640) track.dataset.value = 56
  slider(track, v => { ax[axis] = v; paintTester() }, labels[axis])
})
// Every bent and round letter on its own, taken from the list of alternates
for (const kind of ['Bent', 'Round']) {
  const row = document.querySelector(`#tester [data-letters="${kind}"]`)
  const forms = ALTERNATES.flatMap(([, forms]) => forms).filter(([name, tag]) => name.startsWith(kind + ' ') && tag.startsWith('cv'))
  for (const [name, tag] of forms) {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'v2-button v2-button-inactive'
    b.dataset.feat = tag
    b.dataset.text = name.slice(kind.length + 1).replaceAll(', ', '')
    b.textContent = b.dataset.text
    b.setAttribute('aria-label', name)
    b.setAttribute('aria-pressed', false)
    row.append(b)
  }
}
const setFeat = (b, on) => {
  b.classList.toggle('v2-button-active', on)
  b.classList.toggle('v2-button-inactive', !on)
  b.setAttribute('aria-pressed', on)
  on ? feats.add(b.dataset.feat) : feats.delete(b.dataset.feat)
  // a letter missing from the text joins it at the end and leaves when switched off
  const { text } = b.dataset, now = tester.textContent
  if (!text) return
  if (on && ![...text].some(c => now.includes(c))) { tester.textContent = `${now} ${text}`; b.dataset.added = '1' }
  else if (!on && b.dataset.added) { if (now.endsWith(` ${text}`)) tester.textContent = now.slice(0, -text.length - 1); delete b.dataset.added }
}
const featButtons = [...document.querySelectorAll('#tester [data-feat]')]
featButtons.forEach(b => b.addEventListener('click', () => {
  const on = !b.classList.contains('v2-button-active')
  // one letter takes one form: the bent y switches the round y off
  if (on && b.dataset.text) featButtons.filter(o => o !== b && o.dataset.text === b.dataset.text && feats.has(o.dataset.feat)).forEach(o => setFeat(o, false))
  // All and the single letters of its row replace each other
  if (on) featButtons.filter(o => o.parentNode === b.parentNode && o.parentNode.dataset.letters && 'all' in o.dataset !== 'all' in b.dataset && feats.has(o.dataset.feat)).forEach(o => setFeat(o, false))
  setFeat(b, on)
  paintTester()
}))

// Specimen: display settings fill their cell's width, as on GT Planar's page.
// Cells in one data-fit-group share the smallest of their sizes, so pairs
// compare at one size. Each caption then reports the size it renders at.
const fitCells = [...document.querySelectorAll('.ex[data-fit]')]
// each line in its own span, so lines can be revealed one after another
fitCells.forEach(el => {
  const lines = el.innerHTML.split(/<br\s*\/?>/)
  el.innerHTML = `<span class="fit">${lines.map(l => `<span class="line">${l}</span>`).join('')}</span>`
})
const fitSpecimen = () => {
  const sizes = new Map()
  // the optical size axis follows the font size, so small text sets wider than
  // a straight scale-down predicts: measure, scale, then measure once more
  const widthAt = (el, px) => {
    el.style.fontSize = `${px}px`
    // measure at the final width: a scroll-driven stretch may be mid-way
    el.style.animation = 'none'
    const w = el.firstChild.getBoundingClientRect().width
    el.style.animation = ''
    return w
  }
  for (const el of fitCells) {
    let size = Math.min(100 * el.clientWidth / widthAt(el, 100), 420)
    size = Math.min(size * el.clientWidth / widthAt(el, size), 420)
    el.dataset.size = size
    const g = el.dataset.fitGroup
    if (g) sizes.set(g, Math.min(sizes.get(g) ?? Infinity, size))
  }
  for (const el of fitCells) {
    const g = el.dataset.fitGroup
    el.style.fontSize = `${g ? sizes.get(g) : el.dataset.size}px`
  }
  document.querySelectorAll('.spec-cell').forEach(cell => {
    cell.querySelector('.spec-size').textContent = toPt(parseFloat(getComputedStyle(cell.querySelector('.ex')).fontSize))
  })
}
// The reader stays on the same piece of the page when the window changes size:
// scrolling notes a block about 40% down the screen, and a resize puts it back there.
// It looks on the right, the big glyph on the left sticks to the screen.
let place, ownY, width = innerWidth
addEventListener('scroll', () => {
  if (scrollY === ownY || innerWidth !== width) return
  ownY = place = null
  if (scrollY <= 0) return
  let el, r, at = .4
  do {
    el = document.elementFromPoint(innerWidth * .75, innerHeight * at)
    r = el?.getBoundingClientRect()
    // between two sections only the whole page is there, so look further down
  } while (el?.querySelector('section') && (at += .05) < .95)
  if (el) place = { el, at, part: (innerHeight * at - r.top) / r.height }
}, { passive: true })
const refit = () => {
  fitSpecimen()
  let el = place?.el
  while (el && !el.getClientRects().length) el = el.parentElement
  if (!el) return
  const r = el.getBoundingClientRect()
  scrollBy({ top: r.top + r.height * place.part - innerHeight * place.at, behavior: 'instant' })
  ownY = scrollY
}
addEventListener('resize', () => {
  // on a phone the height changes with the browser's bars while the page scrolls
  if (innerWidth === width && !finePointer.matches) return
  width = innerWidth
  refit()
})

// Reveal on scroll, once: specimen settings and each row of objects
const revealer = new IntersectionObserver(entries => {
  let beat = 0
  for (const e of entries) if (e.isIntersecting) {
    // cells that enter together start 60 ms apart
    e.target.style.setProperty('--d', `${beat++ * 60}ms`)
    e.target.dataset.visible = ''
    revealer.unobserve(e.target)
  }
}, { rootMargin: '0px 0px -10% 0px' })

// Reveal: lay everything out once the font is in, then show the page and put
// the reader back where they were. The browser's own scroll restoration runs
// before the layout settles, so it is turned off.
history.scrollRestoration = 'manual'
const saved = {
  get: key => { try { return sessionStorage.getItem(key) } catch { return null } },
  set: (key, value) => { try { sessionStorage.setItem(key, value) } catch {} },
}
addEventListener('pagehide', () => saved.set('scrollY', scrollY))
let revealed = false
const reveal = () => {
  if (revealed) return
  revealed = true
  fitSpecimen()
  document.documentElement.classList.remove('is-loading')
  // a section link lands on its section once the layout is final
  const y = Number(saved.get('scrollY'))
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  else if (y) scrollTo({ top: y, behavior: 'instant' })
  // reveals start only now, so nothing plays while the page is hidden
  document.querySelectorAll('.ex[data-fit], .objects').forEach(el => revealer.observe(el))
}
// both faces: the Cuts build arrives later and would move everything after the reveal
Promise.all([document.fonts.load('600 16px "Eixample"'), document.fonts.load('900 16px "Eixample Cuts"')]).then(() => document.fonts.ready).then(reveal)
// shortcut: a slow connection gets the page after 4 s even without the font
setTimeout(reveal, 4000)
// a late face refits the specimen, which moves everything below it; until the
// reader scrolls, keep a section link on its section
let readerScrolled = false
if (location.hash) for (const type of ['wheel', 'touchmove', 'keydown']) addEventListener(type, () => { readerScrolled = true }, { once: true, passive: true })
document.fonts.addEventListener('loadingdone', () => {
  if (!revealed) return
  refit()
  if (location.hash && !readerScrolled) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
})

// Keyboard focus: rings appear after Tab and go away on the next click or tap.
addEventListener('keydown', e => { if (e.key !== 'Tab') return; document.documentElement.dataset.keyboard = ''; addEventListener('pointerdown', () => delete document.documentElement.dataset.keyboard, { once: true }) })


// Live clocks: Barcelona time on the phone, New York in the
// phone's world clock widget. They turn over with the minute.
const fmt = (tz, locale, opts) => new Intl.DateTimeFormat(locale, { timeZone: tz, ...opts }).format(new Date())
const clockEl = name => document.querySelector(`[data-clock="${name}"]`)
const phoneTime = clockEl('phone-time')
const PHONE_WIDTH = 337, PHONE_MAX = 421, DIGIT_HEIGHT = .7275
const fitPhone = () => {
  // the clock keeps the reference width whatever the digits, up to its base size,
  // and its top stays under the date: a smaller size moves the baseline up
  phoneTime.style.fontSize = `${PHONE_MAX}px`
  const size = PHONE_MAX * Math.min(1, PHONE_WIDTH / phoneTime.getBBox().width)
  phoneTime.style.fontSize = `${size}px`
  phoneTime.setAttribute('dy', (size - PHONE_MAX) * DIGIT_HEIGHT)
}
const tickClocks = () => {
  phoneTime.textContent = fmt('Europe/Madrid', 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\s?[AP]M$/, '')
  clockEl('phone-date').textContent = fmt('Europe/Madrid', 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '')
  const [nyc, ampm] = fmt('America/New_York', 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).split(/\s/)
  clockEl('nyc-time').textContent = nyc
  clockEl('nyc-ampm').textContent = ampm
  fitPhone()
}
document.fonts.ready.then(() => {
  tickClocks()
  setTimeout(() => { tickClocks(); setInterval(tickClocks, 60000) }, 60000 - Date.now() % 60000)
})

// Stopwatch: counts the time spent on the site, kept across reloads within the tab.
// The digits step in tenths, 10 times a second;
// the dial's ticks fill one per second. A click stops and restarts it.
const watchText = document.querySelector('[data-stopwatch]')
const watchTicks = [...document.querySelectorAll('[data-watch-ticks] line')]
let shownSecond = -1
const siteStart = Number(saved.get('siteStart')) || Date.now()
saved.set('siteStart', siteStart)
let watchStart = performance.now() - (Date.now() - siteStart), watchStopped = null, shownTenth = -1
const runWatch = now => {
  if (watchStopped !== null || !watchOnScreen) { watchLoop = false; return }
  const ms = now - watchStart
  const tenth = Math.floor(ms / 100)
  if (tenth !== shownTenth) {
    shownTenth = tenth
    const s = Math.floor(ms / 1000) % 60, m = Math.floor(ms / 60000) % 100
    watchText.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${tenth % 10}`
  }
  // the dial fills tick by tick: seconds gone are dark, seconds to come are faint
  const second = Math.floor(ms / 1000) % 60
  if (second !== shownSecond) {
    shownSecond = second
    watchTicks.forEach((t, i) => t.classList.toggle('is-ahead', i > second))
  }
  requestAnimationFrame(runWatch)
}
// the frame loop runs only while the stopwatch is on screen; time keeps counting
let watchOnScreen = false, watchLoop = false
const startLoop = () => { if (!watchLoop && watchOnScreen && watchStopped === null) { watchLoop = true; requestAnimationFrame(runWatch) } }
new IntersectionObserver(([e]) => { watchOnScreen = e.isIntersecting; startLoop() }).observe(document.querySelector('.o-watch'))
document.querySelector('.o-watch').addEventListener('click', () => {
  if (watchStopped === null) watchStopped = performance.now()
  else { watchStart += performance.now() - watchStopped; watchStopped = null; startLoop() }
})

// Navigation: mark the section on screen in the bar and in the sheet
const navLinks = [...document.querySelectorAll('.if-tabs a, .if-sheet-list a')]
const navSections = [...new Set(navLinks.map(a => a.getAttribute('href')))].map(h => document.querySelector(h)).filter(Boolean)
const onScreen = new Set()
const sectionSpy = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target))
  // the section crossing the middle band of the screen is the one being read
  const id = navSections.find(s => onScreen.has(s))?.id
  navLinks.forEach(a => a.getAttribute('href') === `#${id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))
}, { rootMargin: '-45% 0px -50% 0px' })
navSections.forEach(s => sectionSpy.observe(s))

// Phone menu: a sheet from the bottom; the scrim, Escape or a link close it
const menuButton = document.querySelector('.if-menu')
const sheet = document.getElementById('ifSheet')
const setMenu = open => {
  document.documentElement.toggleAttribute('data-menu', open)
  menuButton.setAttribute('aria-expanded', String(open))
  if (open) sheet.querySelector('a').focus({ preventScroll: true })
  else if (sheet.contains(document.activeElement)) menuButton.focus({ preventScroll: true })
}
menuButton.addEventListener('click', () => setMenu(!document.documentElement.hasAttribute('data-menu')))
document.querySelector('.if-scrim').addEventListener('click', () => setMenu(false))
sheet.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false) })
addEventListener('keydown', e => { if (e.key === 'Escape' && document.documentElement.hasAttribute('data-menu')) setMenu(false) })
