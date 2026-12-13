const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const menuOverlay = document.querySelector('.menu-overlay');
const menuLinks = document.querySelectorAll('.menu-link');
const layers = Object.fromEntries(
  [...document.querySelectorAll('[data-field-layer]')].map(element => [
    element.dataset.fieldLayer,
    element,
  ]),
);
const mobileFrames =
  {
    id: 'home',
    halo:   { x: 82, y: 56, sx: 1.05, sy: .92, r: 0, o: .48 },
    orange: { x: 84, y: 57, sx: .90,  sy: .84, r: 0, o: .84 },
    red:    { x: 87, y: 58, sx: .76,  sy: .78, r: 0, o: .78 },
    blue:   { x: 92, y: 60, sx: .54,  sy: .56, r: 0, o: 1 },
  };
const desktopFrames =
  {
    id: 'home',
    halo:   { x: 73, y: 62, sx: 1.26, sy: 1.12, r: 0, o: .60 },
    orange: { x: 74, y: 61, sx: 1.10, sy: 1.02, r: 0, o: .88 },
    red:    { x: 76, y: 61, sx: .92,  sy: .94,  r: 0, o: .82 },
    blue:   { x: 78, y: 62, sx: .65,  sy: .68,  r: 0, o: 1 },
  };
function applyStateToElement(element, state) {
  if (!element || !state) return;

  element.style.transform = [
    `translate3d(calc(${state.x.toFixed(3)}vw - 50%), calc(${state.y.toFixed(3)}vh - 50%), 0)`,
    `rotate(${state.r.toFixed(3)}deg)`,
    `scale(${state.sx.toFixed(4)}, ${state.sy.toFixed(4)})`,
  ].join(' ');
  element.style.opacity = state.o.toFixed(3);
}

// Solo se usa la escena inicial del sitio comercial.
const mobile = matchMedia('(max-width: 759px)')
function positionField() {
  const frame = mobile.matches ? mobileFrames : desktopFrames
  for (const [name, element] of Object.entries(layers)) {
    applyStateToElement(element, frame[name])
  }
}
positionField()
mobile.addEventListener('change', positionField)
requestAnimationFrame(() => body.classList.add('loaded'))

function setMenu(open) {
  body.classList.toggle('menu-open', open)
  menuToggle.setAttribute('aria-expanded', String(open))
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú')
  menuOverlay.inert = !open
  document.querySelector('main').inert = open
  if (!open) menuToggle.focus({preventScroll:true})
}
menuToggle.onclick = () => setMenu(menuOverlay.inert)
menuLinks.forEach(link => link.onclick = () => setMenu(false))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menuOverlay.inert) setMenu(false)
})
