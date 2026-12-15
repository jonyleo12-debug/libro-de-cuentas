// Edición de fotografías: a Canva-style editor for the real-estate business.
// Fabric.js 5.3.0 and the fonts load the first time the section opens. Designs are saved in col('disenos').
const FABRIC_URL = 'https://cdn.jsdelivr.net/npm/fabric@5.3.0/dist/fabric.min.js';
const SITIO = 'https://jonyleo12-debug.github.io/beltran-inmobiliaria/assets/';
const LOGOS = [{ n: 'Logo Beltrán', u: SITIO + 'logo.png' }, { n: 'Logo blanco', u: SITIO + 'logo-blanco.png', oscuro: true }, { n: 'Ícono B', u: SITIO + 'icono.png' }];
const GRUPOS_F = [
  ['Títulos', [['Bebas Neue', [400]], ['Anton', [400]], ['Oswald', [400, 700]], ['Archivo Black', [400]], ['League Spartan', [400, 700]], ['Big Shoulders Display', [400, 800]], ['Alfa Slab One', [400]], ['Abril Fatface', [400]], ['Bungee', [400]], ['Righteous', [400]], ['Fjalla One', [400]], ['Teko', [400, 600]], ['Staatliches', [400]], ['Russo One', [400]], ['Passion One', [400, 700]], ['Six Caps', [400]]]],
  ['Modernas', [['Montserrat', [400, 700]], ['Poppins', [400, 700]], ['Inter', [400, 600]], ['Outfit', [400, 600]], ['Raleway', [400, 700]], ['Lato', [400, 700]], ['Open Sans', [400, 700]], ['Roboto', [400, 700]], ['Nunito', [400, 700]], ['Work Sans', [400, 700]], ['DM Sans', [400, 700]], ['Manrope', [400, 700]], ['Josefin Sans', [400, 700]], ['Quicksand', [400, 700]], ['Rubik', [400, 700]], ['Barlow', [400, 700]], ['Kanit', [400, 700]], ['Urbanist', [400, 700]], ['Sora', [400, 700]], ['Plus Jakarta Sans', [400, 700]], ['Syne', [400, 700]], ['Tenor Sans', [400]]]],
  ['Elegantes', [['Playfair Display', [400, 700]], ['Cormorant Garamond', [500, 700]], ['Lora', [400, 700]], ['Cinzel', [400, 700]], ['Bodoni Moda', [400, 700]], ['DM Serif Display', [400]], ['Libre Baskerville', [400, 700]], ['Merriweather', [400, 700]], ['EB Garamond', [400, 700]], ['Fraunces', [400, 700]], ['Prata', [400]], ['Marcellus', [400]], ['Italiana', [400]], ['Forum', [400]], ['Gloock', [400]], ['Cormorant', [400, 700]]]],
  ['Manuscritas', [['Great Vibes', [400]], ['Dancing Script', [400, 700]], ['Pacifico', [400]], ['Satisfy', [400]], ['Sacramento', [400]], ['Allura', [400]], ['Parisienne', [400]], ['Alex Brush', [400]], ['Pinyon Script', [400]], ['Mrs Saint Delafield', [400]], ['Monsieur La Doulaise', [400]], ['Kaushan Script', [400]], ['Yellowtail', [400]], ['Lobster', [400]], ['Caveat', [400, 700]], ['Amatic SC', [400, 700]], ['Shadows Into Light', [400]], ['Homemade Apple', [400]]]],
];
const FUENTES = GRUPOS_F.flatMap(([, l]) => l);
// Fonts the templates use load with the editor; the rest load the first time a font list opens or a design needs them.
const BASE_F = ['Bebas Neue', 'Montserrat', 'Poppins', 'Playfair Display', 'Cormorant Garamond', 'Oswald', 'Raleway', 'Lora', 'Anton', 'Great Vibes', 'Dancing Script', 'Outfit', 'Inter'];
const NAVY = '#161c35', PAPAYA = '#ff8a3d', HIELO = '#f6f7fb', SLATE = '#4d5c85';
const COLORES = [NAVY, SLATE, PAPAYA, HIELO, '#ffffff', '#000000', '#2f3138', '#8a8f99', '#d8cbb3', '#e5484d', '#22a06b', '#f5c542', '#3b82f6', '#7c5cff'];
const TAMANOS = [
  { n: 'Post Instagram', w: 1080, h: 1080 }, { n: 'Post vertical', w: 1080, h: 1350 }, { n: 'Historia o Reel', w: 1080, h: 1920 },
  { n: 'Publicación Facebook', w: 1200, h: 630 }, { n: 'Portada Facebook', w: 1640, h: 624 }, { n: 'Foto horizontal', w: 1800, h: 1200 }, { n: 'Ficha A4', w: 1240, h: 1754 },
];
const PROPS = ['nombre', 'dibujo', 'ajustes', 'marco', 'bloq', 'insignia', 'area', 'icono', 'linea', 'selectable', 'hasControls', 'lockMovementX', 'lockMovementY', 'lockScalingX', 'lockScalingY', 'lockRotation', 'editable', 'crossOrigin'];
const SEL = '#7c5cff';
const ICONOS = {
  Casa: 'M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5M10 20v-5h4v5',
  Habitación: 'M3 6v13M3 15h18M21 19v-6a3 3 0 0 0-3-3h-8v5M6.5 12.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z',
  Baño: 'M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6.5a2.5 2.5 0 0 1 4.6-1.3M8 19l-1 2M16 19l1 2',
  Parqueadero: 'M5 16h14v-4l-2-5H7l-2 5zM5 12h14M7.5 16v2M16.5 16v2',
  Área: 'M4 20 20 4M4 20h6M4 20v-6M20 4h-6M20 4v6',
  Ubicación: 'M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  Llave: 'M8 15a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM12 11h9M18 11v3M21 11v2',
  Teléfono: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  WhatsApp: 'M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-3.7A8.5 8.5 0 1 1 20 11.5zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1.2-.6-2.2-1.6-2.8-2.8l.9-1-1-2z',
  Árbol: 'M12 3 6.5 11h3L5 17h14l-4.5-6h3zM12 17v4',
  Piscina: 'M3 17c2 0 2-1.5 4.5-1.5S9.5 17 12 17s2-1.5 4.5-1.5S18.5 17 21 17M3 21c2 0 2-1.5 4.5-1.5S9.5 21 12 21s2-1.5 4.5-1.5S18.5 21 21 21M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0M8 8h8M8 11h8',
  Estrella: 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z',
  Visto: 'M5 12.5l4.5 4.5L19 7.5',
};
const svg = (d, w = 1.8) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/></svg>`;
const ICO = {
  grilla: 'M4 4h16v16H4zM9.33 4v16M14.67 4v16M4 9.33h16M4 14.67h16',
  ia: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9zM5.5 15.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z',
  plantillas: 'M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z', fotos: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01',
  texto: 'M5 6V4.5h14V6M12 4.5v15M9 19.5h6', elementos: 'M7 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM14 3h7v7h-7zM7 13l4.5 8h-9zM17.5 13.5v7M14 17h7',
  delimitar: 'M4 8 9 4l11 5-3 11-11-2z', fondo: 'M5 13 12 6l6 6-7 7zM12 6 9.5 3.5M19 15s2 2.4 2 3.5a2 2 0 0 1-4 0c0-1.1 2-3.5 2-3.5z',
  ajustes: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4M4 12h5M13 12h7', deshacer: 'M9 7 4.5 11.5 9 16M5 11.5h9a5 5 0 0 1 0 10h-2',
  rehacer: 'M15 7l4.5 4.5L15 16M19 11.5h-9a5 5 0 0 0 0 10h2', duplicar: 'M8 8h11v11H8zM5 15H4V4h11v1', borrar: 'M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13',
  candado: 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13z', abierto: 'M7 11V8a5 5 0 0 1 9.6-2M5.5 11h13v9.5h-13z', capas: 'M12 4 3 8.5l9 4.5 9-4.5zM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5',
  recortar: 'M7 3v14h14M3 7h14v14', voltear: 'M12 3v18M9 6 4 18h5zM15 6l5 12h-5z', mas: 'M12 5v14M5 12h14', menos: 'M5 12h14',
  descargar: 'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14', cerrar: 'M6 6l12 12M18 6 6 18', subir: 'M12 20V9M7.5 13.5 12 9l4.5 4.5M5 4.5h14',
  ojo: 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 14.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z', ojoNo: 'M2.5 12s3.5-6.5 9.5-6.5c2 0 3.7.7 5.1 1.7M21.5 12s-3.5 6.5-9.5 6.5c-2 0-3.7-.7-5.1-1.7M4 20 20 4',
  visto: 'M5 12.5l4.5 4.5L19 7.5', reemp: 'M4 9a8 8 0 0 1 14.5-3.5L20 7M20 3v4h-4M20 15a8 8 0 0 1-14.5 3.5L4 17M4 21v-4h4', lapiz: 'M4 20h4L19.5 8.5a2.1 2.1 0 0 0-4-4L4 16zM13.5 6.5l4 4', nueva: 'M12 4 3 8.5l9 4.5 9-4.5zM3 12.5l9 4.5 2-1M17.5 14.5v6M14.5 17.5h6',
  asa: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
  varita: 'M4 20 15 9M14 4v3M19 9h-3M17.5 5.5l-2 2M18 14l-1-1M9 4.5l1 1', alinear: 'M4 4v16M8 7h10v4H8zM8 14h6v4H8z',
};
let F = null;

const CSS = `
#sec-foto { padding: 20px; }
.ed-app[hidden], .ed-inicio[hidden], .ed-desde[hidden] { display: none !important; }
.ed-lista > p { grid-column: 1 / -1; margin: 0; }
.ed h2 { margin: 0; } .ed h3 { margin: 22px 0 10px; font-size: 15px; }
.ed-cab .sub { margin: 4px 0 0; }
.ed-cargando { margin: 0; }
.ed-tams { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.ed-tam { display: grid; gap: 4px; justify-items: start; text-align: left; padding: 12px 14px 14px; border: 1px solid var(--line); border-radius: 14px; background: var(--panel); color: var(--fg); cursor: pointer; font: inherit; transition: border-color .15s, transform .15s; }
.ed-tam:hover { border-color: var(--accent); transform: translateY(-1px); }
.ed-tam i { display: flex; align-items: center; justify-content: center; width: 100%; height: 64px; color: var(--accent); }
.ed-tam i span { display: block; border: 2px solid currentColor; border-radius: 4px; background: var(--accent-soft); }
.ed-tam i svg { width: 30px; height: 30px; }
.ed-tam b { font-size: 13.5px; } .ed-tam span { font-size: 12px; color: var(--muted); }
.ed-tam-foto { background: var(--accent-soft); border-color: transparent; }
.ed-desde { display: grid; gap: 10px; margin-top: 14px; } .ed-desde label { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 13.5px; }
.ed-desde select, .ed-sel { padding: 8px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); color: var(--fg); font-size: 13px; font-family: inherit; max-width: 100%; }
.ed-sel { width: 100%; }
.ed-desde .ed-grid-f { grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); }
.ed-lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 14px; }
.ed-dis { position: relative; }
.ed-dis-ab { display: grid; gap: 4px; width: 100%; padding: 0; border: 0; background: none; color: var(--fg); text-align: left; cursor: pointer; font: inherit; }
.ed-dis-img { display: block; width: 100%; max-height: 240px; border-radius: 12px; overflow: hidden; background: #dfe3ea; box-shadow: 0 0 0 1px var(--line); transition: box-shadow .15s; }
.ed-dis-ab:hover .ed-dis-img { box-shadow: 0 0 0 2px var(--accent); }
.ed-dis-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ed-dis-ab b { font-size: 13.5px; margin-top: 4px; } .ed-dis-ab > span:last-child { font-size: 12px; color: var(--muted); }
.ed-dis-accs { position: absolute; top: 8px; right: 8px; display: flex; gap: 4px; opacity: 0; transition: opacity .15s; }
.ed-dis:hover .ed-dis-accs, .ed-dis:focus-within .ed-dis-accs { opacity: 1; }
@media (hover: none) { .ed-dis-accs { opacity: 1; } }
.ed-dis-del.armado { background: #e5484d !important; color: #fff !important; }
.ed-app { display: grid; grid-template-rows: auto auto minmax(0, 1fr); height: calc(100vh - 110px); min-height: 560px; }
.ed-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-bottom: 6px; }
.ed-nom { min-width: 0; width: min(320px, 40vw); padding: 7px 9px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--fg); font-weight: 600; font-size: 15px; font-family: inherit; }
.ed-nom:hover, .ed-nom:focus { border-color: var(--line); outline: none; background: var(--panel); }
.ed-est { font-size: 12px; color: var(--muted); white-space: nowrap; } .ed-esp { flex: 1; }
.ed-4k { position: fixed; z-index: 80; left: 50%; bottom: 26px; transform: translateX(-50%); display: flex; align-items: center; gap: 12px; padding: 12px 18px; border-radius: 14px; background: #161c35; color: #fff; font-size: 13.5px; box-shadow: 0 14px 34px -12px rgba(0,0,0,.45); min-width: min(360px, 90vw); }
.ed-4k b { font-weight: 600; } .ed-4k small { display: block; opacity: .7; font-size: 11.5px; margin-top: 2px; }
.ed-4k i { flex: none; width: 70px; height: 6px; border-radius: 6px; background: rgba(255,255,255,.18); overflow: hidden; } .ed-4k i::after { content: ''; display: block; height: 100%; width: var(--p, 0%); background: #ff8a3d; transition: width .3s; }
.ed-b.ed-b4k { font-weight: 700; letter-spacing: .02em; }
.ed-b { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 7px 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); color: var(--fg); font-weight: 500; font-size: 13px; font-family: inherit; white-space: nowrap; cursor: pointer; transition: background .12s, border-color .12s; }
.ed-b:hover { background: var(--accent-soft); } .ed-b:disabled { opacity: .4; cursor: default; background: var(--panel); }
.ed-b svg { width: 18px; height: 18px; flex: none; } .ed-b small { color: var(--muted); font-size: 11.5px; margin-left: auto; padding-left: 10px; }
.ed-b.act, .ed-tg.act { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.ed-prim { background: var(--accent); border-color: transparent; color: #fff; } .ed-prim:hover { background: var(--accent); filter: brightness(1.08); }
.ed-prim small { color: rgba(255,255,255,.8); }
.ed-ic { padding: 7px; min-width: 34px; } .ed-rojo:hover { color: #e5484d; }
.ed-ancho { width: 100%; } .ed-izq { justify-content: flex-start; text-align: left; }
.ed-zoom { display: inline-flex; gap: 2px; } .ed-zv { min-width: 60px; font-variant-numeric: tabular-nums; }
.ed-ctx { display: flex; align-items: center; gap: 6px; min-height: 50px; padding: 6px 0 8px; overflow-x: auto; scrollbar-width: thin; }
.ed-ctx-t { font-size: 13px; color: var(--muted); white-space: nowrap; padding: 0 4px; } .ed-ctx-sep { flex: none; width: 1px; height: 24px; background: var(--line); margin: 0 2px; }
.ed-colb i { display: inline-block; width: 18px; height: 18px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.25); flex: none; }
.ed-num { display: inline-flex; align-items: center; gap: 2px; } .ed-num input { width: 56px; padding: 7px 4px; text-align: center; border: 1px solid var(--line); border-radius: 9px; background: var(--panel); color: var(--fg); font-weight: 500; font-size: 13px; font-family: inherit; }
.ed-txt-in { width: 190px; padding: 7px 10px; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); color: var(--fg); font-weight: 500; font-size: 14px; font-family: inherit; }
.ed-fuente-b span { font-size: 15px; max-width: 150px; overflow: hidden; text-overflow: ellipsis; }
.ed-cuerpo { display: grid; grid-template-columns: 78px auto minmax(0, 1fr); min-height: 0; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; background: var(--panel); }
.ed-ia-ta { width: 100%; box-sizing: border-box; font: 14px var(--font-body); color: var(--fg); background: var(--panel); border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; resize: vertical; }
.ed-ia-ej { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; } .ed-chip { padding: 5px 10px !important; font-size: 12.5px !important; border-radius: 999px !important; }
.ed-rail { display: flex; flex-direction: column; gap: 2px; padding: 8px 6px; border-right: 1px solid var(--line); overflow-y: auto; }
.ed-rail-b { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 2px 8px; border: 0; border-radius: 10px; background: none; color: var(--muted); font-weight: 500; font-size: 11px; font-family: inherit; cursor: pointer; }
.ed-rail-b svg { width: 22px; height: 22px; } .ed-rail-b:hover { background: var(--accent-soft); color: var(--fg); } .ed-rail-b.act { background: var(--accent-soft); color: var(--accent); }
.ed-panel { display: flex; flex-direction: column; width: 300px; min-height: 0; border-right: 1px solid var(--line); }
.ed-panel[hidden] { display: none; }
.ed-panel-cab { display: flex; align-items: center; justify-content: space-between; padding: 10px 10px 4px 16px; } .ed-panel-cab b { font-size: 15px; }
.ed-panel-cab .ed-b { border: 0; background: none; }
.ed-pc { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; align-content: start; padding: 4px 16px 20px; overflow-y: auto; min-height: 0; }
.ed-h { margin: 10px 0 0; font-size: 13px; font-weight: 600; }
.ed-nota { margin: 0; font-size: 12.5px; line-height: 1.45; color: var(--muted); }
.ed-nota-act { padding: 9px 11px; border-radius: 10px; background: var(--accent-soft); color: var(--fg); }
.ed-plants { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.ed-plant { display: grid; gap: 5px; padding: 0; border: 0; background: none; color: var(--fg); font-weight: 500; font-size: 12px; font-family: inherit; text-align: left; cursor: pointer; }
.ed-plant-img { display: block; width: 100%; border-radius: 9px; overflow: hidden; background: #dfe3ea; box-shadow: 0 0 0 1px var(--line); transition: box-shadow .15s; }
.ed-plant:hover .ed-plant-img { box-shadow: 0 0 0 2px var(--accent); } .ed-plant-img img { width: 100%; display: block; }
.ed-grid-f { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
.ed-mini { aspect-ratio: 1; padding: 0; border: 0; border-radius: 8px; overflow: hidden; background: #dfe3ea; cursor: pointer; transition: box-shadow .12s; }
.ed-mini:hover { box-shadow: 0 0 0 2px var(--accent); } .ed-mini img { width: 100%; height: 100%; object-fit: cover; display: block; }
.ed-logo { background: #fff; box-shadow: inset 0 0 0 1px var(--line); } .ed-logo.osc { background: #161c35; } .ed-logo img { object-fit: contain; padding: 8px; box-sizing: border-box; }
.ed-txt-b { width: 100%; padding: 12px 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); color: var(--fg); text-align: left; cursor: pointer; }
.ed-txt-b:hover { border-color: var(--accent); }
.ed-txt-b.t1 { font: 400 30px 'Bebas Neue', sans-serif; letter-spacing: .03em; } .ed-txt-b.t2 { font: 700 18px Montserrat, sans-serif; } .ed-txt-b.t3 { font: 400 14px Montserrat, sans-serif; }
.ed-fuentes { display: grid; gap: 2px; } .ed-pop .ed-fuentes { max-height: 46vh; overflow-y: auto; min-width: 240px; }
.ed-fl { display: grid; gap: 8px; } .ed-fl-q { width: 100%; box-sizing: border-box; padding: 8px 11px; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); color: var(--fg); font-size: 13.5px; font-family: inherit; }
.ed-fl-q:focus { outline: none; border-color: var(--accent); }
.ed-fl-g { margin: 8px 0 2px; padding-left: 10px; font-size: 11.5px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--muted); } .ed-fl-g:first-child { margin-top: 0; }
.ed-fuente.carga { opacity: .5; }
.ed-capas { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; }
.ed-capa { display: flex; align-items: center; gap: 8px; padding: 5px 4px 5px 2px; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); cursor: pointer; user-select: none; -webkit-user-select: none; transition: transform .15s; }
.ed-capa:hover { border-color: #c4c8d0; } .ed-capa.act { border-color: var(--accent); background: var(--accent-soft); }
.ed-capa.arr { position: relative; z-index: 2; transition: none; box-shadow: 0 10px 26px -10px rgba(0,0,0,.4); cursor: grabbing; }
.ed-capa.oculta .ed-capa-mini, .ed-capa.oculta .ed-capa-n { opacity: .38; } .ed-capa.bloq .ed-capa-asa { opacity: .25; cursor: not-allowed; }
.ed-capa-asa { display: grid; place-items: center; width: 20px; align-self: stretch; color: var(--muted); cursor: grab; touch-action: none; } .ed-capa-asa svg { width: 18px; height: 18px; }
.ed-capa-mini { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 7px; overflow: hidden; background: repeating-conic-gradient(#e6e8ec 0 25%, #fff 0 50%) 0 0/10px 10px; }
.ed-capa-mini.osc { background: #4a5168; } .ed-capa-mini canvas { display: block; max-width: 40px; max-height: 40px; }
.ed-capa-n { flex: 1; min-width: 0; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ed-capa-n input { width: 100%; box-sizing: border-box; padding: 4px 6px; border: 1px solid var(--accent); border-radius: 6px; background: var(--panel); color: var(--fg); font-size: 13px; font-family: inherit; }
.ed-capa .ed-ic { padding: 5px; min-width: 30px; border-color: transparent; background: none; color: var(--muted); } .ed-capa .ed-ic:hover { color: var(--fg); background: rgba(0,0,0,.05); }
.ed-capa .ed-ic.on { color: var(--accent); } .ed-capa .ed-ic svg { width: 17px; height: 17px; }
.ed-fuente { padding: 8px 10px; border: 0; border-radius: 8px; background: none; color: var(--fg); font-size: 18px; text-align: left; cursor: pointer; } .ed-fuente:hover, .ed-fuente.act { background: var(--accent-soft); }
.ed-formas { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.ed-forma { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 2px 7px; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); color: var(--fg); font-weight: 500; font-size: 10.5px; font-family: inherit; cursor: pointer; }
.ed-forma svg { width: 26px; height: 26px; } .ed-forma:hover { border-color: var(--accent); color: var(--accent); }
.ed-etqs { display: flex; flex-wrap: wrap; gap: 6px; }
.ed-etq { padding: 7px 13px; border: 0; border-radius: 999px; font: 400 17px 'Bebas Neue', sans-serif; letter-spacing: .06em; cursor: pointer; box-shadow: inset 0 0 0 1px rgba(0,0,0,.1); }
.ed-swatches { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
.ed-sw { width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.18); cursor: pointer; }
.ed-sw.act { outline: 2px solid var(--accent); outline-offset: 2px; }
.ed-sw-nada { background: linear-gradient(135deg, #fff 44%, #e5484d 44% 56%, #fff 56%); }
.ed-sw-in { width: 30px; height: 30px; padding: 0; border: 0; background: none; cursor: pointer; }
.ed-chk { display: flex; align-items: center; gap: 8px; font-size: 13px; }
.ed-desl { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; font-size: 13px; min-width: 220px; }
.ed-desl b { font-weight: 500; color: var(--muted); font-size: 12px; font-variant-numeric: tabular-nums; } .ed-desl input { grid-column: 1 / -1; width: 100%; accent-color: var(--accent); }
.ed-filtros { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.ed-lienzo { position: relative; display: flex; overflow: auto; padding: 0; background: color-mix(in srgb, var(--fg) 7%, var(--bg)); min-height: 0; }
.ed-hoja { position: relative; flex: none; line-height: 0; } .ed-hoja .canvas-container { z-index: 1; }
.ed-grid { position: absolute; z-index: 2; pointer-events: none; } .ed-grid svg { display: block; width: 100%; height: 100%; } .ed-grid-pt { position: absolute; left: 50%; top: 50%; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 1.5px rgba(0,0,0,.45), 0 1px 4px rgba(0,0,0,.35); } .ed-grid-b.on { background: var(--accent-soft, #e8eefc); color: var(--accent, #1f6b57); }
.ed-gop { display: grid; gap: 4px; } .ed-gop button { text-align: left; justify-content: flex-start; } .ed-gop button.on { font-weight: 700; }
.ed-pag { position: absolute; z-index: 0; background: #fff; box-shadow: 0 10px 34px rgba(0,0,0,.2); pointer-events: none; }
.ed-ayuda { position: absolute; left: 50%; bottom: 16px; z-index: 5; transform: translateX(-50%); display: flex; align-items: center; gap: 8px; max-width: calc(100% - 24px); padding: 8px 8px 8px 14px; border-radius: 12px; background: #161c35; color: #fff; font-size: 13px; box-shadow: 0 10px 30px rgba(0,0,0,.3); }
.ed-ayuda[hidden] { display: none; } .ed-ayuda .ed-b:not(.ed-prim) { background: rgba(255,255,255,.12); border-color: transparent; color: #fff; }
.ed-soltar { display: none; }
.ed-lienzo.soltando .ed-soltar { display: grid; place-items: center; position: absolute; inset: 10px; z-index: 6; border: 2.5px dashed var(--accent); border-radius: 14px; background: rgba(255,255,255,.75); color: #161c35; font-weight: 600; font-size: 16px; pointer-events: none; }
.ed-pop { position: fixed; z-index: 3000; display: grid; gap: 8px; width: max-content; max-width: min(320px, calc(100vw - 16px)); max-height: 70vh; overflow-y: auto; padding: 12px; border: 1px solid var(--line); border-radius: 14px; background: var(--panel); color: var(--fg); box-shadow: 0 18px 44px rgba(0,0,0,.2); }
.ed-pop-t { font-size: 12px; font-weight: 600; color: var(--muted); }
.ed-pop .ed-swatches { max-width: 260px; }
.ed-tam-p { display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1fr) auto; align-items: end; gap: 8px; margin: 2px 0 6px; } .ed-tam-p label { display: grid; gap: 3px; font-size: 12px; color: var(--muted); flex: 1; min-width: 0; } .ed-tam-p input { width: 100% !important; min-width: 0; box-sizing: border-box; padding: 7px 8px; border: 1px solid var(--line); border-radius: 9px; font: inherit; font-size: 14px; color: var(--fg); background: var(--panel); } .ed-tam-p span { padding-bottom: 9px; color: var(--muted); } .ed-tam-p small { padding-bottom: 10px; color: var(--muted); } .ed-pop .ed-tam-p { width: 250px; }
.ed-fila2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 4px 0 8px; } .ed-fila2 .ed-b { justify-content: center; }
.ed-reemp-g { width: 270px; max-height: 40vh; overflow-y: auto; } .ed-mini.act { box-shadow: 0 0 0 3px var(--accent); }
.ed-reemp-g.ed-aj-g { max-height: 26vh; } .ed-mini-ed { position: absolute; left: 4px; bottom: 4px; z-index: 2; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: rgba(22,28,53,.82); color: #fff; font-size: 13px; line-height: 1; cursor: pointer; box-shadow: 0 1px 4px rgba(0,0,0,.3); transition: transform .12s, background .12s; } .ed-mini-ed:hover { transform: scale(1.12); background: #ff8a3d; } .ed-mini { position: relative; } .ed-mini.chk::after { content: '✓'; position: absolute; top: 4px; right: 4px; width: 18px; height: 18px; border-radius: 50%; background: var(--accent); color: #fff; font: 700 11px/18px system-ui; text-align: center; } .ed-mini.nochk img { opacity: .45; }
.ed-aj-sep { border: 0; border-top: 1px solid #e2e5ea; margin: 12px 0 8px; } .ed-aj-res { font-size: 12px; color: #667; margin: 2px 0 6px; } .ed-aj-fila { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 12px; } .ed-aj-fila button { background: none; border: 0; color: var(--accent); cursor: pointer; font-size: 12px; padding: 2px 0; }
@media (max-width: 900px) {
  #sec-foto { padding: 12px; }
  .ed-app { height: calc(100dvh - 150px); min-height: 520px; }
  .ed-nom { width: auto; flex: 1 1 140px; } .ed-est { display: none; } .ed-esp { display: none; }
  .ed-cuerpo { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr) auto auto; }
  .ed-lienzo { order: 1; } .ed-panel { order: 2; width: auto; max-height: 36vh; border-right: 0; border-top: 1px solid var(--line); } .ed-rail { order: 3; flex-direction: row; border-right: 0; border-top: 1px solid var(--line); overflow-x: auto; padding: 4px; }
  .ed-rail-b { flex: 1 0 58px; padding: 7px 2px 6px; font-size: 10.5px; } .ed-rail-b svg { width: 20px; height: 20px; }
  .ed-lista { grid-template-columns: repeat(2, 1fr); } .ed-tams { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .ed-top { flex-wrap: nowrap; gap: 5px; } .ed-zoom { display: none; } #ed-desc span { display: none; } #ed-desc { padding: 7px 10px; }
  #ed-reemp span { display: none; } .ed-nom { flex: 1 1 0; width: 0; font-size: 14px; padding: 7px 4px; } #ed-volver { padding: 7px 9px; }
  .ed-rail-b { flex: 1 0 46px; font-size: 10px; }
}
`;

const cargarScript = (src) => new Promise((ok, mal) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => mal(new Error('No se pudo cargar el editor. Revisa tu internet.')); document.head.appendChild(s); });
const urlFuentes = (l) => 'https://fonts.googleapis.com/css2?' + l.map(([f, w]) => 'family=' + f.replace(/ /g, '+') + (w.length > 1 ? ':wght@' + w.join(';') : '')).join('&') + '&display=swap';
const hojaFuentes = (marca, lista, espera) => new Promise((ok) => {
  if (document.querySelector(`link[data-${marca}]`)) { ok(); return; }
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-' + marca, '1'); l.href = urlFuentes(lista);
  l.onload = ok; l.onerror = ok; document.head.appendChild(l); setTimeout(ok, espera);
});
async function cargarFuentes() {
  const base = FUENTES.filter(([f]) => BASE_F.includes(f));
  await hojaFuentes('ed-fuentes', base, 5000);
  await Promise.all(base.flatMap(([f, w]) => w.map((p) => document.fonts.load(`${p} 40px "${f}"`).catch(() => {}))));
}
let cssExtra = null;
const cargarCssExtra = () => cssExtra || (cssExtra = hojaFuentes('ed-fuentes-extra', FUENTES.filter(([f]) => !BASE_F.includes(f)), 6000));
async function asegurarFuente(f) {
  const d = FUENTES.find((x) => x[0] === f); if (!d) return;
  if (!BASE_F.includes(f)) await cargarCssExtra();
  await Promise.all(d[1].map((p) => document.fonts.load(`${p} 40px "${f}"`).catch(() => {})));
  if (F && F.util.clearFabricFontCache) F.util.clearFabricFontCache(f);
}
const fuentesDe = (json) => { const t = typeof json === 'string' ? json : JSON.stringify(json || {}), r = new Set(); t.replace(/"fontFamily":"([^"]+)"/g, (m, f) => r.add(f)); return [...r]; };
const hexA = (hex, a) => { const h = String(hex || '#000').replace('#', ''), n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6), 16) || 0; return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
const precioTxt = (n) => (Number(n) > 0 ? '$' + Math.round(Number(n)).toLocaleString('es-EC') : '$00.000');
const escH = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function iniciar(ctx, raiz) {
  raiz.innerHTML = '<p class="sub ed-cargando">Cargando el editor…</p>';
  try { if (!window.fabric) await cargarScript(FABRIC_URL); await cargarFuentes(); } catch (e) { raiz.innerHTML = `<p class="sub">${escH(e.message)}</p>`; throw e; }
  if (!document.getElementById('ed-css')) { const st = document.createElement('style'); st.id = 'ed-css'; st.textContent = CSS; document.head.appendChild(st); }
  F = window.fabric;
  F.textureSize = 4096;
  if (!F.IText.prototype.__edDobleClic) {
    const muOrig = F.IText.prototype.mouseUpHandler;
    F.IText.prototype.mouseUpHandler = function (opt) {
      const ahora = Date.now(), movio = !!(opt.transform && opt.transform.actionPerformed), doble = !movio && this.__edUlt && ahora - this.__edUlt < 450;
      this.__edUlt = movio ? 0 : ahora;
      if (!this.isEditing && this.__lastSelected && !this.__corner && !doble) { this.__isMousedown = false; this.selected = true; return; }
      return muOrig.call(this, opt);
    };
    F.IText.prototype.__edDobleClic = true;
    // While typing, keep the rotate/resize handles (Fabric hides them by default).
    const sepOrig = F.IText.prototype._setEditingProps;
    F.IText.prototype._setEditingProps = function () { sepOrig.call(this); if (!this.bloq) this.hasControls = true; };
    if (matchMedia('(pointer: coarse)').matches) {
      const ic = new Image(); ic.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#fff" stroke="${SEL}" stroke-width="1.4"/><path d="M12 5.5v13M5.5 12h13M12 5.5 10 7.5M12 5.5l2 2M12 18.5l-2-2M12 18.5l2-2M5.5 12l2-2M5.5 12l2 2M18.5 12l-2-2M18.5 12l-2 2" fill="none" stroke="${SEL}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
      const mover = new F.Control({ x: 0, y: .5, offsetY: 34, cursorStyle: 'move', actionName: 'drag', actionHandler: F.controlsUtils.dragHandler, sizeX: 32, sizeY: 32, touchSizeX: 46, touchSizeY: 46, render: (c, left, top) => { if (ic.complete) c.drawImage(ic, left - 16, top - 16, 32, 32); } });
      F.Object.prototype.controls.mover = mover; F.Textbox.prototype.controls.mover = mover;
    }
  }
  F.Object.prototype.set({ transparentCorners: false, cornerColor: '#fff', cornerStrokeColor: SEL, borderColor: SEL, cornerStyle: 'circle', cornerSize: 11, touchCornerSize: 26, borderScaleFactor: 1.6, padding: 0 });
  pintarBase(ctx, raiz);
}

function pintarBase(ctx, raiz) {
  const $ = (s) => raiz.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const boton = (cls, html, fn, titulo) => { const b = el('button', cls, html); b.type = 'button'; if (titulo) { b.title = titulo; b.setAttribute('aria-label', titulo); } if (fn) b.addEventListener('click', fn); return b; };
  raiz.innerHTML = `<div class="ed">
    <div class="ed-inicio" id="ed-inicio">
      <div class="ed-cab"><h2>Edición de fotografías</h2><p class="sub">Diseña publicaciones, mejora el color de tus fotos y marca terrenos, como en Canva.</p></div>
      <h3>Crear un diseño</h3><div class="ed-tams" id="ed-tams"></div>
      <div class="ed-desde"><label>Editar una foto de una propiedad <select id="ed-desde-sel"></select></label><div class="ed-grid-f" id="ed-desde-f"></div></div>
      <h3>Tus diseños</h3><div class="ed-lista" id="ed-lista"><p class="sub">Aún no tienes diseños.</p></div>
    </div>
    <div class="ed-app" id="ed-app" hidden>
      <div class="ed-top">
        <button type="button" class="ed-b" id="ed-volver">‹ Diseños</button>
        <input class="ed-nom" id="ed-nom" maxlength="60" aria-label="Nombre del diseño">
        <span class="ed-est" id="ed-est"></span><span class="ed-esp"></span>
        <button type="button" class="ed-b ed-ic" id="ed-undo" title="Deshacer (⌘Z)" aria-label="Deshacer">${svg(ICO.deshacer)}</button>
        <button type="button" class="ed-b ed-ic" id="ed-redo" title="Rehacer (⌘⇧Z)" aria-label="Rehacer">${svg(ICO.rehacer)}</button>
        <div class="ed-zoom"><button type="button" class="ed-b ed-ic" id="ed-zm" aria-label="Alejar">${svg(ICO.menos)}</button><button type="button" class="ed-b ed-zv" id="ed-zv" title="Ajustar a la pantalla">100%</button><button type="button" class="ed-b ed-ic" id="ed-zp" aria-label="Acercar">${svg(ICO.mas)}</button></div><button type="button" class="ed-b ed-grid-b" id="ed-grid-b" title="Cuadrícula para guiarte (no sale en la descarga)">${svg(ICO.grilla)}Cuadrícula</button>
        <button type="button" class="ed-b" id="ed-reemp" title="Reemplazar la foto original en la propiedad">${svg(ICO.reemp)}<span>Reemplazar en la propiedad</span></button>
        <button type="button" class="ed-b ed-prim" id="ed-desc">${svg(ICO.descargar)}<span>Descargar</span></button>
      </div>
      <div class="ed-ctx" id="ed-ctx"></div>
      <div class="ed-cuerpo">
        <nav class="ed-rail" id="ed-rail"></nav>
        <div class="ed-panel" id="ed-panel" hidden><div class="ed-panel-cab"><b id="ed-panel-tit"></b><button type="button" class="ed-b ed-ic" id="ed-panel-x" aria-label="Cerrar panel">${svg(ICO.cerrar)}</button></div><div class="ed-pc" id="ed-pc"></div></div>
        <div class="ed-lienzo" id="ed-lienzo"><div class="ed-hoja" id="ed-hoja"><div class="ed-pag" id="ed-pag"></div><canvas id="ed-cv"></canvas><div class="ed-grid" id="ed-grid" hidden></div></div><div class="ed-ayuda" id="ed-ayuda" hidden></div><div class="ed-soltar">Suelta aquí tus fotos</div></div>
      </div>
      <input type="file" id="ed-file" accept="image/jpeg,image/png,image/webp" multiple hidden>
    </div></div>`;

  // ───────── State ─────────
  let cv = null, W = 1080, H = 1080, z = 1, zAuto = true, ox = 0, oy = 0;
  let dis = null; // { id, nombre }
  let hist = [], hi = -1, cargando = false, tHist = 0, tGuardar = 0, sucio = false, guardando = false;
  let modo = null, dib = null, rec = null, guias = null, portapapeles = null, panelAct = null, reemplazarEn = null;
  let disenos = [], subidas = [], plantillaProp = '', areaColor = PAPAYA;
  const est = (t) => { $('#ed-est').textContent = t || ''; };

  // ───────── Inicio: sizes, designs, property photos ─────────
  const tams = $('#ed-tams');
  { const c = el('button', 'ed-tam ed-tam-foto', `<i>${svg(ICO.subir)}</i><b>Editar una foto</b><span>Sube una foto para mejorarla</span>`); c.type = 'button';
    c.addEventListener('click', () => { const f = el('input'); f.type = 'file'; f.accept = 'image/jpeg,image/png,image/webp'; f.addEventListener('change', async () => { if (!f.files[0]) return; const r = await subirArchivo(f.files[0]); if (r) editarFoto(r.url, r.w, r.h, f.files[0].name.replace(/\.[^.]+$/, '')); }); f.click(); });
    tams.appendChild(c); }
  TAMANOS.forEach((t) => { const k = 54 / Math.max(t.w, t.h), c = el('button', 'ed-tam', `<i><span style="width:${Math.round(t.w * k)}px;height:${Math.round(t.h * k)}px"></span></i><b>${t.n}</b><span>${t.w} × ${t.h}</span>`); c.type = 'button'; c.addEventListener('click', () => nuevo(t.w, t.h, t.n)); tams.appendChild(c); });

  const props = () => (ctx.lugares || []).filter((x) => x && x.id);
  const nomProp = (x) => x.nombre || x.tipo || 'Sin título';
  function pintarDesde() {
    const s = $('#ed-desde-sel'), cf = props().filter((x) => (x.fotos || []).length), v = s.value;
    s.innerHTML = '<option value="">Elige una propiedad…</option>' + cf.map((x) => `<option value="${escH(x.id)}">${escH(nomProp(x))}</option>`).join('');
    s.value = cf.some((x) => x.id === v) ? v : ''; $('.ed-desde').hidden = !cf.length; pintarDesdeF();
  }
  function pintarDesdeF() {
    const g = $('#ed-desde-f'), x = props().find((p) => p.id === $('#ed-desde-sel').value); g.innerHTML = '';
    (x ? x.fotos : []).forEach((f) => { const b = boton('ed-mini', `<img src="${escH(f.url)}" alt="" loading="lazy">`, async () => { const d = await medir(f.url); editarFoto(f.url, d[0], d[1], nomProp(x), x.id); }, 'Editar esta foto'); g.appendChild(b); });
  }
  $('#ed-desde-sel').addEventListener('change', pintarDesdeF);
  const medir = (url) => new Promise((ok) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok([i.naturalWidth, i.naturalHeight]); i.onerror = () => ok([1600, 1067]); i.src = url; });

  function pintarLista() {
    const l = $('#ed-lista'); l.innerHTML = '';
    if (!disenos.length) { l.innerHTML = '<p class="sub">Aún no tienes diseños. Elige un tamaño arriba para empezar.</p>'; return; }
    disenos.forEach((d) => {
      const c = el('div', 'ed-dis'), ab = boton('ed-dis-ab', `<span class="ed-dis-img" style="aspect-ratio:${d.w}/${d.h}">${d.mini ? `<img src="${escH(d.mini)}" alt="">` : ''}</span><b>${escH(d.nombre)}</b><span>${d.w} × ${d.h}${d.actualizado ? ' · ' + new Date(d.actualizado).toLocaleDateString('es-EC', { day: 'numeric', month: 'short' }) : ''}</span>`, () => abrir(d));
      const dup = boton('ed-b ed-ic ed-dis-acc', svg(ICO.duplicar), () => { const r = ctx.col('disenos').doc(); r.set({ ...d.raw, nombre: (d.nombre + ' (copia)').slice(0, 60), creado: new Date().toISOString(), actualizado: new Date().toISOString() }); }, 'Duplicar diseño');
      const del = boton('ed-b ed-ic ed-dis-acc ed-dis-del', svg(ICO.borrar), () => {
        if (!del.classList.contains('armado')) { del.classList.add('armado'); del.title = 'Toca otra vez para eliminar'; setTimeout(() => del.classList.remove('armado'), 3000); return; }
        ctx.col('disenos').doc(d.id).delete();
      }, 'Eliminar diseño');
      c.append(ab, el('div', 'ed-dis-accs'));
      c.lastChild.append(dup, del); l.appendChild(c);
    });
  }
  try {
    ctx.col('disenos').onSnapshot((snap) => {
      disenos = snap.docs.map((x) => { const v = x.data() || {}; return { id: x.id, raw: v, nombre: String(v.nombre || 'Diseño sin título'), w: Number(v.w) || 1080, h: Number(v.h) || 1080, mini: String(v.mini || ''), json: String(v.json || ''), actualizado: String(v.actualizado || '') }; })
        .sort((a, b) => b.actualizado.localeCompare(a.actualizado));
      pintarLista();
    }, () => {});
    ctx.col('edfotos').onSnapshot((snap) => { subidas = snap.docs.map((x) => ({ id: x.id, ...(x.data() || {}) })).filter((x) => x.url).sort((a, b) => String(b.creado || '').localeCompare(String(a.creado || ''))); if (panelAct === 'fotos') pintarPanel(); }, () => {});
  } catch (e) {}
  pintarDesde();
  new MutationObserver(() => { if (document.body.dataset.vista === 'foto' && $('#ed-app').hidden) pintarDesde(); }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });

  // ───────── Uploads ─────────
  async function subirArchivo(f0, silencio) {
    if (!/^image\//.test(f0.type)) return null;
    est('Subiendo foto…');
    try {
      const png = f0.type === 'image/png' || f0.type === 'image/webp';
      const [blob, w, h] = await new Promise((ok, mal) => { const img = new Image(), u = URL.createObjectURL(f0); img.onload = () => { const k = Math.min(1, 3840 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => (b ? ok([b, c.width, c.height]) : mal(new Error('canvas'))), png ? 'image/png' : 'image/jpeg', .9); }; img.onerror = () => mal(new Error('img')); img.src = u; });
      const nombre = (f0.name || 'foto').replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w-]+/g, '_').slice(0, 40) + (png ? '.png' : '.jpg');
      const r = await ctx.subir(blob, nombre);
      try { ctx.col('edfotos').doc().set({ url: r.url, ruta: r.ruta, w, h, creado: new Date().toISOString() }); } catch (e) {}
      est(''); return { ...r, w, h };
    } catch (e) { est(''); if (!silencio) ctx.msg('No se pudo subir la foto. Revisa tu internet.', true); return null; }
  }

  // ───────── Canvas ─────────
  function crearLienzo() {
    if (cv) return;
    cv = new F.Canvas($('#ed-cv'), { preserveObjectStacking: true, backgroundColor: '#ffffff', selectionColor: 'rgba(124,92,255,.08)', selectionBorderColor: SEL, selectionLineWidth: 1.5, stopContextMenu: true, targetFindTolerance: 6, controlsAboveOverlay: true });
    if (ctx.prueba) ctx.prueba.cv = cv; // test hook (only the test page passes it)
    const marcar = (e) => { if (e && e.target && e.target.excludeFromExport) return; tocar(); };
    cv.on('object:added', marcar); cv.on('object:removed', marcar);
    cv.on('object:modified', (e) => {
      const o = e.target;
      if (o && o.type === 'textbox' && (Math.abs(o.scaleX - 1) > .001 || Math.abs(o.scaleY - 1) > .001)) { o.set({ fontSize: Math.round(o.fontSize * o.scaleY * 10) / 10, width: o.width * o.scaleX, scaleX: 1, scaleY: 1 }); o.setCoords(); }
      if (o === (rec && rec.marco)) return;
      marcar(e); pintarCtx();
    });
    cv.on('text:changed', () => tocar());
    let filtrando = false;
    const sinBloqueadas = () => {
      const s = cv.getActiveObject(); if (filtrando || !s || s.type !== 'activeSelection' || !s.getObjects().some((o) => o.bloq)) return false;
      const resto = s.getObjects().filter((o) => !o.bloq); filtrando = true; cv.discardActiveObject();
      if (resto.length === 1) cv.setActiveObject(resto[0]); else if (resto.length > 1) cv.setActiveObject(new F.ActiveSelection(resto, { canvas: cv }));
      filtrando = false; cv.requestRenderAll(); return true;
    };
    ['selection:created', 'selection:updated'].forEach((ev) => cv.on(ev, sinBloqueadas));
    cv.on('path:created', (e) => { if (modo === 'dibujo' && dib && e.path) { e.path.set({ strokeLineCap: 'round', strokeLineJoin: 'round' }); dib.paths.push(e.path); } });
    cv.on('text:editing:entered', () => pintarCtx());
    // Press and hold (0.35 s) on a text being typed: it leaves typing mode and follows the pointer.
    let tSost = null, pSost = null;
    cv.on('mouse:down', (e) => { clearTimeout(tSost); const o = e.target; if (!o || !o.isEditing || o.bloq || o.__corner) return; pSost = cv.getPointer(e.e, true);
      tSost = setTimeout(() => { if (!o.isEditing || !cv._currentTransform || cv._currentTransform.target !== o) return; o.exitEditing(); o.selected = true; cv.setCursor('move'); cv.requestRenderAll(); }, 350); });
    cv.on('mouse:move', (e) => { if (tSost && pSost) { const q = cv.getPointer(e.e, true); if (Math.hypot(q.x - pSost.x, q.y - pSost.y) > 6) { clearTimeout(tSost); tSost = null; } } });
    cv.on('mouse:up', () => { clearTimeout(tSost); tSost = null; }); cv.on('text:editing:exited', () => { pintarCtx(); tocar(); });
    ['selection:created', 'selection:updated', 'selection:cleared'].forEach((ev) => cv.on(ev, () => { if (modo === 'puntos' && dib && cv.getActiveObject() !== dib.obj) salirPuntos(); pintarCtx(); if (panelAct === 'ajustes' || panelAct === 'fotos' || panelAct === 'ia') pintarPanel(); else refrescarCapas(); }));
    cv.on('object:moving', (e) => { if (rec && e.target === rec.marco) { limitarRecorte(); return; } ajustarGuias(e.target); });
    cv.on('object:scaling', (e) => { if (rec && e.target === rec.marco) limitarRecorte(); });
    cv.on('mouse:up', () => { if (guias) { guias = null; cv.requestRenderAll(); } });
    // Area tool: tap each corner, or press and drag on an empty drawing to get a rectangle.
    cv.on('mouse:down', (e) => { if (modo !== 'area') return; let p = cv.getPointer(e.e); if (!dib.pts.length) dib.arr = { x: p.x, y: p.y, act: false }; else { if (e.e.shiftKey) p = rectoEd(dib.pts, p); ponerPunto(p); } });
    cv.on('mouse:move', (e) => { if (modo !== 'area' || !dib) return; let p = cv.getPointer(e.e);
      if (dib.arr) { if (!dib.arr.act && Math.hypot(p.x - dib.arr.x, p.y - dib.arr.y) < 8 / z) return; dib.arr.act = true; const a = dib.arr; dib.pts = [{ x: a.x, y: a.y }, { x: p.x, y: a.y }, { x: p.x, y: p.y }, { x: a.x, y: p.y }]; pintarDib(null); return; }
      if (dib.pts.length) pintarDib(e.e.shiftKey ? rectoEd(dib.pts, p) : p); });
    cv.on('mouse:up', () => { if (modo !== 'area' || !dib || !dib.arr) return; const a = dib.arr; dib.arr = null;
      if (a.act) { const xs = dib.pts.map((q) => q.x), ys = dib.pts.map((q) => q.y); if (Math.max(...xs) - Math.min(...xs) > 4 && Math.max(...ys) - Math.min(...ys) > 4) terminarArea(); else { dib.pts = []; pintarDib(null); } }
      else ponerPunto({ x: a.x, y: a.y }); });
    cv.on('mouse:dblclick', (e) => { if (modo === 'area') { terminarArea(); return; } const o = e.target; if (o && o.type === 'polygon' && o.area && !o.bloq) empezarPuntos(o); else if (o && o.type === 'image' && !o.bloq) empezarRecorte(o); });
    // Only the page is drawn; whatever sticks out of it is hidden (and left out of downloads), but its handles stay visible.
    cv.on('after:render', (opt) => {
      if (opt.ctx !== cv.contextContainer) return; const c = opt.ctx, X = (x) => x * z + ox, Y = (y) => y * z + oy;
      if (rec && rec.marco) { const m = rec.marco, L = rec.limites; c.save(); c.fillStyle = 'rgba(10,12,20,.6)'; c.beginPath(); c.rect(X(L.l), Y(L.t), (L.r - L.l) * z, (L.b - L.t) * z); c.rect(X(m.left), Y(m.top), m.width * m.scaleX * z, m.height * m.scaleY * z); c.fill('evenodd'); c.restore(); }
      if (guias) { c.save(); c.strokeStyle = '#ff3ea5'; c.lineWidth = 1; c.setLineDash([4, 3]); guias.v.forEach((x) => { c.beginPath(); c.moveTo(X(x) + .5, Y(0)); c.lineTo(X(x) + .5, Y(H)); c.stroke(); }); guias.h.forEach((y) => { c.beginPath(); c.moveTo(X(0), Y(y) + .5); c.lineTo(X(W), Y(y) + .5); c.stroke(); }); c.restore(); }
    });
    // Drop photos (files or thumbnails from the panel) on the page; over a photo or frame it replaces it.
    const lz = $('#ed-lienzo'); let hondo = 0;
    const tieneAlgo = (e) => e.dataTransfer && [...e.dataTransfer.types].some((t) => t === 'Files' || t === 'text/ed-url');
    lz.addEventListener('dragenter', (e) => { if (!tieneAlgo(e)) return; e.preventDefault(); hondo++; lz.classList.add('soltando'); });
    lz.addEventListener('dragover', (e) => { if (!tieneAlgo(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; });
    lz.addEventListener('dragleave', () => { hondo = Math.max(0, hondo - 1); if (!hondo) lz.classList.remove('soltando'); });
    lz.addEventListener('drop', async (e) => {
      if (!tieneAlgo(e)) return; e.preventDefault(); hondo = 0; lz.classList.remove('soltando');
      const p = cv.getPointer(e), bajo = cv.getObjects().slice().reverse().find((o) => !o.excludeFromExport && (o.type === 'image' || o.marco) && o.containsPoint(new F.Point(p.x, p.y), null, true, true));
      const u = e.dataTransfer.getData('text/ed-url');
      if (u) { if (bajo && !bajo.bloq) reemplazar(bajo, u); else agregarImagen(u, p); return; }
      const fs = [...e.dataTransfer.files].filter((f) => /^image\//.test(f.type)); let k = 0;
      for (const f of fs) { const r = await subirArchivo(f); if (!r) continue; if (bajo && !bajo.bloq && k === 0) reemplazar(bajo, r.url); else agregarImagen(r.url, { x: p.x + k * 30, y: p.y + k * 30 }); k++; }
    });
    new ResizeObserver(() => { if (zAuto && !$('#ed-app').hidden) ajustarZoom(); }).observe(lz);
  }

  function ajustarZoom(nz) {
    const lz = $('#ed-lienzo');
    if (nz == null) { zAuto = true; const aw = Math.max(120, lz.clientWidth - (innerWidth <= 900 ? 40 : 72)), ah = Math.max(120, lz.clientHeight - (innerWidth <= 900 ? 40 : 72)); nz = Math.min(aw / W, ah / H); } else zAuto = false;
    z = Math.max(.05, Math.min(4, nz));
    // The canvas covers the whole work area (not just the page), so handles of elements near or past the edge stay visible and usable.
    const cw = Math.max(lz.clientWidth, Math.round(W * z) + 72), ch = Math.max(lz.clientHeight, Math.round(H * z) + 72);
    ox = Math.round((cw - W * z) / 2); oy = Math.round((ch - H * z) / 2);
    // Set the page clip here (never inside a render: Fabric reads it at the start of each frame).
    const k = cv.clipPath; if (!k || !k.__edPag || k.width !== W || k.height !== H) { const r = new F.Rect({ left: 0, top: 0, width: W, height: H, strokeWidth: 0, absolutePositioned: true, excludeFromExport: true }); r.__edPag = true; cv.clipPath = r; }
    cv.setDimensions({ width: cw, height: ch }); cv.setViewportTransform([z, 0, 0, z, ox, oy]);
    const pg = $('#ed-pag'); Object.assign(pg.style, { left: ox + 'px', top: oy + 'px', width: Math.round(W * z) + 'px', height: Math.round(H * z) + 'px' });
    if (!zAuto) { lz.scrollLeft = (cw - lz.clientWidth) / 2; lz.scrollTop = (ch - lz.clientHeight) / 2; }
    $('#ed-zv').textContent = Math.round(z * 100) + '%'; cv.requestRenderAll(); pintarGrilla();
  }
  // ── Guide grid over the page: on screen only, never exported ──
  let grilla = ''; try { grilla = localStorage.getItem('libro-ed-grid') || ''; } catch (e) {}
  const GRILLAS = [['', 'Sin cuadrícula'], ['tercios', 'Tercios (regla de 3)'], ['cuad', 'Cuadrícula'], ['fina', 'Cuadrícula fina'], ['centro', 'Solo el centro']];
  function pintarGrilla() {
    const g = $('#ed-grid'), pg = $('#ed-pag'), bt = $('#ed-grid-b'); if (!g || !pg) return;
    if (bt) bt.classList.toggle('on', !!grilla); g.hidden = !grilla; if (!grilla) return;
    Object.assign(g.style, { left: pg.style.left, top: pg.style.top, width: pg.style.width, height: pg.style.height });
    const xs = [], ys = [];
    if (grilla === 'tercios') { xs.push(W / 3, W * 2 / 3); ys.push(H / 3, H * 2 / 3); }
    if (grilla === 'cuad' || grilla === 'fina') { const paso = Math.min(W, H) / (grilla === 'fina' ? 16 : 8); for (let x = W / 2 % paso; x < W; x += paso) if (x > 0.5) xs.push(x); for (let y = H / 2 % paso; y < H; y += paso) if (y > 0.5) ys.push(y); }
    const l = (x1, y1, x2, y2, c, w, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''} vector-effect="non-scaling-stroke"/>`;
    let out = '';
    xs.forEach((x) => { out += l(x, 0, x, H, 'rgba(0,0,0,.35)', 2.2) + l(x, 0, x, H, 'rgba(255,255,255,.85)', 1); });
    ys.forEach((y) => { out += l(0, y, W, y, 'rgba(0,0,0,.35)', 2.2) + l(0, y, W, y, 'rgba(255,255,255,.85)', 1); });
    g.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${out}</svg><span class="ed-grid-pt"></span>`;
  }
  $('#ed-grid-b').addEventListener('click', (e) => pop(e.currentTarget, (p) => {
    p.appendChild(el('b', 'ed-pop-t', 'Cuadrícula para guiarte'));
    const box = el('div', 'ed-gop');
    GRILLAS.forEach(([k, n]) => { const b = boton('ed-b' + (grilla === k ? ' on' : ''), (grilla === k ? '✓ ' : '') + n, () => { grilla = k; try { localStorage.setItem('libro-ed-grid', k); } catch (er) {} pintarGrilla(); [...box.children].forEach((x, i) => { const on = GRILLAS[i][0] === k; x.classList.toggle('on', on); x.textContent = (on ? '✓ ' : '') + GRILLAS[i][1]; }); }); box.appendChild(b); });
    p.append(box, el('small', 'ed-pop-t', 'Solo se ve aquí: no sale en la foto descargada.'));
  }));
  $('#ed-zp').addEventListener('click', () => ajustarZoom(z * 1.25));
  $('#ed-zm').addEventListener('click', () => ajustarZoom(z / 1.25));
  $('#ed-zv').addEventListener('click', () => ajustarZoom());

  // ───────── History and saving ─────────
  const estado = () => JSON.stringify({ w: W, h: H, c: cv.toJSON(PROPS) });
  function tocar() { if (cargando || !cv || modo === 'recorte') return; clearTimeout(tHist); tHist = setTimeout(guardarPaso, 250); refrescarCapas(); }
  function guardarPaso() {
    if (cargando) return; const j = estado(); if (hist[hi] === j) return;
    hist = hist.slice(0, hi + 1); hist.push(j); if (hist.length > 60) hist.shift(); hi = hist.length - 1; pintarUndo();
    sucio = true; est('Sin guardar'); clearTimeout(tGuardar); tGuardar = setTimeout(guardar, 1200);
  }
  const pintarUndo = () => { $('#ed-undo').disabled = hi <= 0; $('#ed-redo').disabled = hi >= hist.length - 1; };
  async function cargarEstado(j) {
    const v = JSON.parse(j); cargando = true; W = v.w; H = v.h; ajustarZoom(zAuto ? null : z);
    await new Promise((ok) => cv.loadFromJSON(v.c, ok));
    cv.getObjects().forEach((o) => { if (o.type === 'polygon') o.objectCaching = false; });
    cv.getObjects().forEach((o) => { if (o.bloq) fijarBloqueo(o, true); });
    cv.renderAll(); cargando = false; pintarCtx(); refrescarCapas();
  }
  async function deshacer(paso) {
    salirModos(); const n = hi + paso; if (n < 0 || n >= hist.length) return;
    hi = n; await cargarEstado(hist[hi]); pintarUndo(); sucio = true; clearTimeout(tGuardar); tGuardar = setTimeout(guardar, 1200);
  }
  $('#ed-undo').addEventListener('click', () => deshacer(-1));
  $('#ed-redo').addEventListener('click', () => deshacer(1));
  function miniatura() { try { const k = Math.min(1, 360 / Math.max(W, H)); return cv.toCanvasElement(k / z, { left: ox, top: oy, width: W * z, height: H * z }).toDataURL('image/jpeg', .72); } catch (e) { return ''; } }
  async function guardar() {
    clearTimeout(tGuardar); if (!dis || !cv || !sucio) return; if (guardando) { tGuardar = setTimeout(guardar, 800); return; }
    if (modo) { tGuardar = setTimeout(guardar, 1500); return; }
    guardando = true; sucio = false; est('Guardando…');
    const json = JSON.stringify(cv.toJSON(PROPS)), ahora = new Date().toISOString();
    if (json.length > 950000) { ctx.msg('El diseño es demasiado grande para guardarlo. Quita algunos elementos.', true); est('No se pudo guardar'); guardando = false; return; }
    const d = { nombre: dis.nombre, w: W, h: H, json, mini: miniatura(), actualizado: ahora }; if (dis.origen) d.origen = dis.origen;
    try {
      if (!dis.id) { const r = ctx.col('disenos').doc(); dis.id = r.id; await r.set({ ...d, creado: ahora }); } else await ctx.col('disenos').doc(dis.id).set(d);
      est(sucio ? 'Sin guardar' : 'Guardado ✓');
    } catch (e) { sucio = true; est('No se pudo guardar'); }
    guardando = false;
  }
  const guardarYa = () => { if (sucio) guardar(); };
  window.addEventListener('pagehide', guardarYa); document.addEventListener('visibilitychange', () => { if (document.hidden) guardarYa(); });
  new MutationObserver(() => { if (document.body.dataset.vista !== 'foto') guardarYa(); }).observe(document.body, { attributes: true, attributeFilter: ['data-vista'] });
  $('#ed-nom').addEventListener('change', () => { if (!dis) return; dis.nombre = $('#ed-nom').value.trim().slice(0, 60) || 'Diseño sin título'; $('#ed-nom').value = dis.nombre; sucio = true; guardar(); });
  $('#ed-nom').addEventListener('keydown', (e) => { if (e.key === 'Enter') e.target.blur(); });

  // ───────── Open / new ─────────
  async function mostrarEditor(nombre, w, h, json, id, origen) {
    crearLienzo(); salirModos(); cerrarPop();
    $('#ed-inicio').hidden = true; $('#ed-app').hidden = false;
    dis = { id: id || null, nombre: nombre || 'Diseño sin título', origen: origen && origen.p && origen.u ? { p: String(origen.p), u: String(origen.u) } : null }; $('#ed-nom').value = dis.nombre;
    W = w; H = h; hist = []; hi = -1; sucio = false; est(id ? 'Guardado ✓' : '');
    cargando = true; cv.discardActiveObject(); cv.clear(); cv.backgroundColor = '#ffffff'; zAuto = true; ajustarZoom();
    if (json) { try { await Promise.all(fuentesDe(json).map(asegurarFuente)); await new Promise((ok) => cv.loadFromJSON(json, ok)); } catch (e) { ctx.msg('No se pudo abrir el diseño completo.', true); } cv.getObjects().forEach((o) => { if (o.type === 'polygon') o.objectCaching = false; if (o.bloq) fijarBloqueo(o, true); }); }
    cv.renderAll(); cargando = false;
    hist = [estado()]; hi = 0; pintarUndo(); pintarRail(); pintarCtx();
    if (innerWidth <= 900) abrirPanel(null); else if (!panelAct) abrirPanel('plantillas'); else pintarPanel();
  }
  const nuevo = (w, h, n) => mostrarEditor(n, w, h, null, null);
  const abrir = (d) => mostrarEditor(d.nombre, d.w, d.h, d.json, d.id, d.raw && d.raw.origen);
  async function editarFoto(url, w, h, nombre, propId) {
    const k = Math.min(1, 3840 / Math.max(w, h)); await mostrarEditor(nombre || 'Foto editada', Math.round(w * k), Math.round(h * k), null, null, propId ? { p: propId, u: url } : null);
    const img = await imgP(url); if (!img) { ctx.msg('No se pudo abrir la foto.', true); return; }
    cubrir(img, W, H); img.set({ left: 0, top: 0 }); cv.add(img); cv.setActiveObject(img); abrirPanel('ajustes'); tocar();
  }
  $('#ed-volver').addEventListener('click', () => { salirModos(); guardarYa(); cerrarPop(); $('#ed-app').hidden = true; $('#ed-inicio').hidden = false; if (cv) cv.discardActiveObject(); pintarDesde(); });

  // ───────── Helpers for objects ─────────
  const imgP = (url) => new Promise((ok) => F.Image.fromURL(url, (im, err) => ok(err || !im || !im.width ? null : im), { crossOrigin: 'anonymous' }));
  function cubrir(img, bw, bh) {
    const e = img.getElement(), nw = e.naturalWidth || e.width, nh = e.naturalHeight || e.height, s = Math.max(bw / nw, bh / nh), cw = bw / s, ch = bh / s;
    img.set({ cropX: (nw - cw) / 2, cropY: (nh - ch) / 2, width: cw, height: ch, scaleX: s, scaleY: s, flipX: false, flipY: false });
  }
  const alCentro = (o, p) => { o.setPositionByOrigin(new F.Point(p ? p.x : W / 2, p ? p.y : H / 2), 'center', 'center'); o.setCoords(); };
  const u = () => Math.min(W, H) / 1080;
  function poner(o, p) { alCentro(o, p); cv.add(o); cv.setActiveObject(o); cv.requestRenderAll(); }
  async function agregarImagen(url, p) {
    const img = await imgP(url); if (!img) { ctx.msg('No se pudo cargar la imagen.', true); return; }
    const s = Math.min(W * .6 / img.width, H * .6 / img.height, 1.5); img.set({ scaleX: s, scaleY: s }); poner(img, p);
  }
  async function reemplazar(o, url) {
    const img = await imgP(url); if (!img) { ctx.msg('No se pudo cargar la imagen.', true); return; }
    const bw = o.width * o.scaleX, bh = o.height * o.scaleY, c = o.getCenterPoint(), i = cv.getObjects().indexOf(o);
    cubrir(img, bw, bh); img.set({ angle: o.angle || 0, opacity: o.opacity, nombre: o.nombre }); img.setPositionByOrigin(c, 'center', 'center'); img.setCoords();
    cv.remove(o); cv.insertAt(img, Math.max(0, i)); cv.setActiveObject(img); cv.requestRenderAll();
  }

  // ───────── 4K: AI upscaling in the browser (UpscalerJS ESRGAN, files in assets/up) ─────────
  let upCarga = null, upOcupado = false; const upModelos = {};
  const cargarScript = (src) => new Promise((ok, mal) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = () => mal(new Error(src)); document.head.appendChild(e); });
  function cargarUp() { if (!upCarga) upCarga = (async () => { if (!window.tf) await cargarScript('assets/up/tf.min.js'); if (!window.Upscaler) await cargarScript('assets/up/upscaler.min.js'); try { await window.tf.setBackend('webgl'); } catch (e) {} await window.tf.ready(); })().catch((e) => { upCarga = null; throw e; }); return upCarga; }
  const upModelo = (k) => upModelos[k] || (upModelos[k] = new window.Upscaler({ model: { scale: k === 'm2' ? 2 : 4, modelType: 'layers', path: `assets/up/${k}/model.json`, inputRange: [0, 255], outputRange: [0, 255] } }));
  function avance4k(t, sub, p) {
    let b = document.getElementById('ed-4k'); if (t == null) { if (b) b.remove(); return; }
    if (!b) { b = el('div', 'ed-4k'); b.id = 'ed-4k'; b.setAttribute('role', 'status'); document.body.appendChild(b); }
    b.innerHTML = `<div style="flex:1"><b>${escH(t)}</b><small>${escH(sub || '')}</small></div>` + (p == null ? '' : `<i style="--p:${Math.round(p * 100)}%"></i>`);
  }
  async function mejorar4k(o) {
    if (upOcupado) { ctx.msg('Ya se está mejorando una foto. Espera a que termine.'); return; }
    if (!o || o.type !== 'image' || o.bloq) return;
    const el0 = o._originalElement || o.getElement(), nw = el0.naturalWidth || el0.width, nh = el0.naturalHeight || el0.height, M = 3840;
    if (Math.max(nw, nh) >= M * .95) { ctx.msg(`Esta foto ya tiene calidad 4K (${nw} × ${nh} px).`); return; }
    const f = M / Math.max(nw, nh), clave = f <= 2.4 ? 'm2' : 's4', tw = Math.round(nw * f), th = Math.round(nh * f);
    upOcupado = true; const t0 = Date.now(); avance4k('Mejorando a 4K…', 'Preparando la IA (la primera vez tarda un poco más)', 0);
    try {
      await cargarUp(); const up = upModelo(clave);
      // Feed the original pixels (filters are re-applied after)
      const ci = document.createElement('canvas'); ci.width = nw; ci.height = nh; ci.getContext('2d').drawImage(el0, 0, 0);
      const r = await up.upscale(ci, { patchSize: 128, padding: 6, awaitNextFrame: true, progress: (p) => { const seg = (Date.now() - t0) / 1000, rest = p > .03 ? Math.max(0, seg / p - seg) : 0; avance4k('Mejorando a 4K… ' + Math.round(p * 100) + ' %', rest ? `Faltan unos ${rest > 90 ? Math.round(rest / 60) + ' min' : Math.round(rest) + ' s'}. Puedes seguir mirando, no cierres la app.` : 'La IA está trabajando en tu computadora.', p); } });
      avance4k('Guardando la foto en 4K…', `${tw} × ${th} px`, 1);
      const im = await new Promise((ok, mal) => { const x = new Image(); x.onload = () => ok(x); x.onerror = mal; x.src = r; });
      const co = document.createElement('canvas'); co.width = tw; co.height = th; const g = co.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, tw, th);
      const blob = await new Promise((ok) => co.toBlob(ok, 'image/jpeg', .93)); if (!blob) throw new Error('blob');
      const sub = await ctx.subir(blob, 'foto-4k-' + Date.now().toString(36) + '.jpg');
      try { ctx.col('edfotos').doc().set({ url: sub.url, ruta: sub.ruta, w: tw, h: th, creado: new Date().toISOString() }); } catch (e) {}
      const nuevo = await imgP(sub.url); if (!nuevo) throw new Error('carga');
      if (!cv.getObjects().includes(o)) { ctx.msg('La foto 4K quedó guardada en tus fotos subidas.'); return; }
      // Same size on the page, k times more pixels
      const k = tw / nw, cub = (() => { const b = o.getBoundingRect(true, true); return Math.abs(b.left) < 2 && Math.abs(b.top) < 2 && Math.abs(b.width - W) < 3 && Math.abs(b.height - H) < 3 && !o.angle; })();
      const w2 = o.width * k, h2 = o.height * k;
      o.set({ cropX: (o.cropX || 0) * k, cropY: (o.cropY || 0) * k, scaleX: o.scaleX / k, scaleY: o.scaleY / k });
      o.setElement(nuevo.getElement(), { width: w2, height: h2 }); o.set({ dirty: true }); o.setCoords();
      if (o.ajustes) { try { aplicarAjustes(o, o.ajustes, false); } catch (e) {} }
      // A photo that fills the page: grow the page too, so downloads and "Reemplazar en la propiedad" come out in 4K
      if (cub && Math.max(W, H) < M * .95) { const kp = Math.min(k, M / Math.max(W, H)); cambiarTamano(Math.round(W * kp), Math.round(H * kp)); }
      cv.requestRenderAll(); tocar(); if (cv.getObjects().includes(o)) cv.setActiveObject(o);
      ctx.msg(`Listo: la foto ahora tiene ${tw} × ${th} px` + (cub ? ` y la hoja ${W} × ${H} px.` : '.'));
    } catch (e) { console.error(e); ctx.msg('No se pudo mejorar la foto a 4K. Prueba en Chrome en una computadora, o con una foto más pequeña.', true); }
    finally { upOcupado = false; avance4k(null); }
  }
  function insignia(texto, o = {}) {
    const fs = o.fs || 60, t = new F.Text(String(texto), { fontFamily: o.font || 'Bebas Neue', fontSize: fs, fill: o.color || '#fff', originX: 'center', originY: 'center', charSpacing: o.cs == null ? 40 : o.cs, fontWeight: o.peso || 'normal' });
    const pad = o.pad == null ? fs * .5 : o.pad, h = t.height + fs * .45, w = o.circulo ? Math.max(h, t.width + fs * .4) : t.width + pad * 2;
    const r = new F.Rect({ width: w, height: h, rx: o.rx == null ? h / 2 : o.rx, ry: o.rx == null ? h / 2 : o.rx, fill: o.fondo || PAPAYA, originX: 'center', originY: 'center', stroke: o.borde || null, strokeWidth: o.bw || 0 });
    const g = new F.Group([r, t], { left: o.left || 0, top: o.top || 0, angle: o.angle || 0 });
    g.insignia = { texto: String(texto), fs, font: o.font || 'Bebas Neue', color: o.color || '#fff', fondo: o.fondo || PAPAYA, cs: o.cs == null ? 40 : o.cs, rx: o.rx == null ? null : o.rx, borde: o.borde || null, bw: o.bw || 0, pad: o.pad == null ? null : o.pad, peso: o.peso || 'normal', circulo: !!o.circulo };
    return g;
  }
  function rehacerInsignia(g, cambios) {
    const o = { ...g.insignia, ...cambios }, n = insignia(o.texto, o), c = g.getCenterPoint(), i = cv.getObjects().indexOf(g);
    n.set({ angle: g.angle, scaleX: g.scaleX, scaleY: g.scaleY, opacity: g.opacity, shadow: g.shadow, nombre: g.nombre }); n.setPositionByOrigin(c, 'center', 'center'); n.setCoords();
    cargando = true; cv.remove(g); cv.insertAt(n, i); cargando = false; cv.setActiveObject(n); cv.requestRenderAll(); tocar(); return n;
  }
  const texto = (t, o = {}) => new F.Textbox(t, { fontFamily: 'Montserrat', fontSize: 40 * u(), fill: NAVY, textAlign: 'left', width: W * .8, lineHeight: 1.1, ...o });
  const icono = (d, color, tam) => { const p = new F.Path(d, { fill: '', stroke: color || NAVY, strokeWidth: 1.8, strokeLineCap: 'round', strokeLineJoin: 'round', icono: true }); const k = (tam || 120 * u()) / 24; p.set({ scaleX: k, scaleY: k }); return p; };

  // ───────── Templates (real estate) ─────────
  function datosProp() {
    const x = props().find((p) => p.id === plantillaProp);
    const specs = x ? [x.hab ? `${x.hab} hab.` : '', x.banos ? `${x.banos} ${x.banos == 1 ? 'baño' : 'baños'}` : '', x.parq ? `${x.parq} parq.` : '', x.area ? `${x.area} m²` : ''].filter(Boolean).join('   ·   ') : '';
    return { nombre: x ? nomProp(x) : 'Casa en venta', precio: precioTxt(x && x.precio), specs: specs || '3 hab.   ·   2 baños   ·   120 m²', dir: (x && x.dir) || 'Puyo, Pastaza', tipo: (x && x.tipo) || 'Casa', area: x && x.area ? `${x.area} m²` : '500 m²', fotos: x ? (x.fotos || []).map((f) => f.url).filter(Boolean) : [] };
  }
  async function caja(url, x, y, w, h) {
    if (url) { const img = await imgP(url); if (img) { cubrir(img, w, h); img.set({ left: x, top: y }); return img; } }
    return new F.Rect({ left: x, top: y, width: w, height: h, fill: '#cfd5df', marco: true });
  }
  const degradado = (y0, y1, a0, a1, color = '22,28,53') => new F.Gradient({ type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: y0, x2: 0, y2: y1 }, colorStops: [{ offset: 0, color: `rgba(${color},${a0})` }, { offset: 1, color: `rgba(${color},${a1})` }] });
  async function logo(url, ancho, x, y) { const im = await imgP(url); if (!im) return null; const s = ancho / im.width; im.set({ scaleX: s, scaleY: s, left: x, top: y }); return im; }
  const PLANTILLAS = [
    { id: 'vende', n: 'Se vende', fn: async (d) => { const k = u(), m = 64 * k, alto = H > W * 1.2;
      const o = [await caja(d.fotos[0], 0, 0, W, H), new F.Rect({ left: 0, top: H * .38, width: W, height: H * .62, fill: degradado(0, 1, 0, .94) })];
      const lg = await logo(SITIO + 'logo-blanco.png', 300 * k, m, m); if (lg) o.push(lg);
      const pr = insignia(d.precio, { fs: 78 * k }); pr.set({ left: m, top: H - m - pr.height });
      const sp = texto(d.specs, { fontSize: 32 * k, fill: '#fff', left: m, top: pr.top - 70 * k, width: W - 2 * m, opacity: .92 });
      const nm = texto(d.nombre, { fontSize: 46 * k, fontWeight: 'bold', fill: '#fff', left: m, top: sp.top - 70 * k, width: W - 2 * m });
      const sv = texto('SE VENDE', { fontFamily: 'Bebas Neue', fontSize: (alto ? 200 : 170) * k, fill: '#fff', charSpacing: 60, left: m, width: W - 2 * m, lineHeight: .9 }); sv.set({ top: nm.top - sv.height - 10 * k });
      return [...o, sv, nm, sp, pr]; } },
    { id: 'precio', n: 'Nuevo precio', fn: async (d) => { const k = u(), m = 64 * k, hf = H * .6;
      const o = [new F.Rect({ left: 0, top: 0, width: W, height: H, fill: NAVY }), await caja(d.fotos[0], 0, 0, W, hf), new F.Rect({ left: 0, top: hf - 8 * k, width: W, height: 16 * k, fill: PAPAYA })];
      const t1 = texto('NUEVO PRECIO', { fontFamily: 'Bebas Neue', fontSize: 64 * k, fill: PAPAYA, charSpacing: 120, left: m, top: hf + 50 * k, width: W - 2 * m });
      const t2 = texto(d.precio, { fontFamily: 'Bebas Neue', fontSize: 150 * k, fill: '#fff', left: m, top: t1.top + 62 * k, width: W - 2 * m, lineHeight: .95 });
      const t3 = texto(d.nombre + '\n' + d.specs, { fontSize: 30 * k, fill: '#fff', opacity: .9, left: m, top: t2.top + t2.height + 16 * k, width: W * .62, lineHeight: 1.35 });
      const lg = await logo(SITIO + 'logo-blanco.png', 250 * k, 0, 0); if (lg) lg.set({ left: W - m - lg.width * lg.scaleX, top: H - m - lg.height * lg.scaleY });
      return [...o, t1, t2, t3, lg].filter(Boolean); } },
    { id: 'vendido', n: 'Vendido', fn: async (d) => { const k = u(), m = 64 * k;
      const o = [await caja(d.fotos[0], 0, 0, W, H), new F.Rect({ left: 0, top: 0, width: W, height: H, fill: 'rgba(14,18,36,.42)' })];
      const lg = await logo(SITIO + 'logo-blanco.png', 300 * k, m, m); if (lg) o.push(lg);
      const st = insignia('VENDIDO', { fs: 190 * k, fondo: 'rgba(255,255,255,.92)', color: '#e5484d', borde: '#e5484d', bw: 14 * k, rx: 22 * k, cs: 80 }); st.set({ angle: -10 }); alCentro(st, { x: W / 2, y: H / 2 });
      const g = texto('¡Gracias por confiar en nosotros!', { fontSize: 44 * k, fontWeight: 'bold', fill: '#fff', textAlign: 'center', width: W - 2 * m, shadow: new F.Shadow({ color: 'rgba(0,0,0,.5)', blur: 14 * k, offsetY: 3 * k }) });
      g.set({ left: m, top: H - m - g.height - 40 * k });
      return [...o, st, g]; } },
    { id: 'collage', n: 'Collage', fn: async (d) => { const k = u(), m = 36 * k, g = 18 * k, hb = H * .2, ha = H - hb - 2 * m, h1 = (ha - g) * .62, h2 = ha - g - h1, w2 = (W - 2 * m - g) / 2;
      const o = [new F.Rect({ left: 0, top: 0, width: W, height: H, fill: HIELO }), await caja(d.fotos[0], m, m, W - 2 * m, h1), await caja(d.fotos[1] || d.fotos[0], m, m + h1 + g, w2, h2), await caja(d.fotos[2] || d.fotos[1] || d.fotos[0], m + w2 + g, m + h1 + g, w2, h2), new F.Rect({ left: 0, top: H - hb, width: W, height: hb, fill: NAVY })];
      const nm = texto(d.nombre, { fontSize: 40 * k, fontWeight: 'bold', fill: '#fff', left: m, top: H - hb + hb * .2, width: W * .55 });
      const sp = texto(d.specs, { fontSize: 26 * k, fill: '#fff', opacity: .85, left: m, top: nm.top + nm.height + 12 * k, width: W * .6 });
      const pr = insignia(d.precio, { fs: 70 * k }); pr.set({ left: W - m - pr.width, top: H - hb / 2 - pr.height / 2 });
      return [...o, nm, sp, pr]; } },
    { id: 'ficha', n: 'Ficha', fn: async (d) => { const k = u(), m = 64 * k, hf = H * .55;
      const o = [new F.Rect({ left: 0, top: 0, width: W, height: H, fill: '#ffffff' }), await caja(d.fotos[0], 0, 0, W, hf), new F.Rect({ left: m, top: hf + 44 * k, width: 90 * k, height: 8 * k, fill: PAPAYA })];
      const tp = texto(String(d.tipo).toUpperCase() + ' EN VENTA', { fontSize: 26 * k, fontWeight: 'bold', fill: PAPAYA, charSpacing: 220, left: m, top: hf + 74 * k, width: W - 2 * m });
      const nm = texto(d.nombre, { fontFamily: 'Playfair Display', fontWeight: 'bold', fontSize: 62 * k, fill: NAVY, left: m, top: tp.top + 46 * k, width: W - 2 * m });
      const dr = texto(d.dir, { fontSize: 28 * k, fill: '#5b6277', left: m, top: nm.top + nm.height + 12 * k, width: W - 2 * m });
      const sp = texto(d.specs, { fontSize: 30 * k, fill: NAVY, left: m, top: dr.top + 60 * k, width: W - 2 * m });
      const pr = texto(d.precio, { fontFamily: 'Bebas Neue', fontSize: 110 * k, fill: NAVY, left: m, top: H - m - 104 * k, width: W * .6 });
      const lg = await logo(SITIO + 'logo.png', 230 * k, 0, 0); if (lg) lg.set({ left: W - m - lg.width * lg.scaleX, top: H - m - lg.height * lg.scaleY });
      return [...o, tp, nm, dr, sp, pr, lg].filter(Boolean); } },
    { id: 'terreno', n: 'Terreno', fn: async (d) => { const k = u(), m = 64 * k;
      const o = [await caja(d.fotos[0], 0, 0, W, H), new F.Rect({ left: 0, top: 0, width: W, height: H * .3, fill: degradado(0, 1, .85, 0) })];
      const t = texto('SE VENDE TERRENO', { fontFamily: 'Bebas Neue', fontSize: 120 * k, fill: '#fff', charSpacing: 40, left: m, top: m, width: W - 2 * m });
      const pts = [{ x: W * .22, y: H * .5 }, { x: W * .7, y: H * .42 }, { x: W * .82, y: H * .74 }, { x: W * .3, y: H * .82 }];
      const ar = new F.Polygon(pts, { fill: hexA(PAPAYA, .28), stroke: PAPAYA, strokeWidth: 6 * k, strokeDashArray: [22 * k, 14 * k], strokeLineJoin: 'round', objectCaching: false, area: { c: PAPAYA, a: .28, d: true } });
      const et = insignia(d.area, { fs: 60 * k, fondo: NAVY }); alCentro(et, { x: W * .52, y: H * .62 });
      const pr = insignia(d.precio, { fs: 70 * k }); pr.set({ left: m, top: H - m - pr.height });
      return [...o, t, ar, et, pr]; } },
    { id: 'visita', n: 'Agenda tu visita', fn: async (d) => { const k = u(), m = 64 * k;
      const o = [await caja(d.fotos[0], 0, 0, W, H), new F.Rect({ left: 0, top: 0, width: W, height: H, fill: 'rgba(22,28,53,.55)' })];
      const t = texto('AGENDA TU VISITA', { fontFamily: 'Bebas Neue', fontSize: 150 * k, fill: '#fff', charSpacing: 40, textAlign: 'center', width: W - 2 * m, lineHeight: .9 }); alCentro(t, { x: W / 2, y: H * .42 });
      const s = texto(d.nombre + '  ·  ' + d.dir, { fontSize: 32 * k, fill: '#fff', textAlign: 'center', width: W - 2 * m }); s.set({ left: m, top: t.top + t.height + 24 * k });
      const b = insignia('ESCRÍBENOS POR WHATSAPP', { fs: 48 * k }); alCentro(b, { x: W / 2, y: s.top + s.height + 90 * k });
      const lg = await logo(SITIO + 'logo-blanco.png', 260 * k, 0, 0); if (lg) alCentro(lg, { x: W / 2, y: H - m - lg.height * lg.scaleY / 2 });
      return [...o, t, s, b, lg].filter(Boolean); } },
  ];
  const miniPlant = new Map();
  async function miniaturaPlantilla(p) {
    const key = [p.id, plantillaProp, W, H].join('|'); if (miniPlant.has(key)) return miniPlant.get(key);
    const tw = 220, th = Math.round(tw * H / W), c = document.createElement('canvas'), sc = new F.StaticCanvas(c, { width: tw, height: th, backgroundColor: '#fff', enableRetinaScaling: false });
    sc.setZoom(tw / W); (await p.fn(datosProp())).forEach((o) => sc.add(o)); sc.renderAll();
    let url = ''; try { url = sc.toDataURL({ format: 'jpeg', quality: .75 }); } catch (e) {} sc.dispose(); miniPlant.set(key, url); return url;
  }
  async function aplicarPlantilla(p) {
    salirModos(); cv.discardActiveObject(); est('Armando la plantilla…');
    const objs = await p.fn(datosProp()); cargando = true; cv.getObjects().slice().forEach((o) => cv.remove(o)); cv.backgroundColor = '#ffffff';
    objs.forEach((o) => cv.add(o)); cargando = false; cv.requestRenderAll(); tocar(); est('');
    if (!dis.id && /sin título|^Post|^Historia|^Publicación|^Portada|^Foto|^Ficha/.test(dis.nombre)) { const x = props().find((q) => q.id === plantillaProp); dis.nombre = (p.n + (x ? ' · ' + nomProp(x) : '')).slice(0, 60); $('#ed-nom').value = dis.nombre; }
    ctx.aviso && ctx.aviso('Plantilla aplicada · ⌘Z para deshacer');
  }

  // ───────── Layers (Capas) ─────────
  let tCapas = null, capaArr = false;
  function refrescarCapas() {
    if (panelAct !== 'capas' || capaArr) return; clearTimeout(tCapas);
    tCapas = setTimeout(() => { const f = document.activeElement; if (panelAct !== 'capas' || capaArr || cargando || (f && f.closest && f.closest('#ed-pc') && f.tagName === 'INPUT')) return; pintarPanel(); }, 120);
  }
  function nombreCapa(o) {
    if (o.nombre) return o.nombre;
    if (o.type === 'textbox') return String(o.text || 'Texto').replace(/\s+/g, ' ').trim().slice(0, 40) || 'Texto';
    if (o.insignia) return 'Etiqueta · ' + o.insignia.texto;
    if (o.area) return o.type === 'polygon' ? 'Área delimitada' : 'Área';
    if (o.marco) return 'Espacio para foto';
    if (o.type === 'image') return /logo|icono/i.test(o.getSrc ? o.getSrc() : '') ? 'Logo' : 'Foto';
    if (o.icono) return 'Ícono'; if (o.linea || o.type === 'line') return 'Línea'; if (o.type === 'group') return 'Grupo';
    return { rect: 'Rectángulo', circle: 'Círculo', triangle: 'Triángulo', polygon: 'Polígono', path: 'Forma' }[o.type] || 'Forma';
  }
  // Light text and shapes get a dark thumbnail background so they stay visible.
  const lum = (c) => { const m = /^#([0-9a-f]{6})$/i.exec(String(c || '').trim()); if (!m) return /^(#fff\b|white|rgba?\(255, ?255, ?255)/i.test(String(c || '')) ? 1 : 0; const n = parseInt(m[1], 16); return (.299 * (n >> 16 & 255) + .587 * (n >> 8 & 255) + .114 * (n & 255)) / 255; };
  const esClaro = (o) => (o.type === 'textbox' || o.type === 'text' || o.icono || o.linea || o.type === 'line' ? lum(o.fill || o.stroke) > .8 || (o.icono || o.linea || o.type === 'line') && lum(o.stroke) > .8 : o.type === 'group' && !o.insignia ? (o._objects || []).every((x) => lum(x.fill || x.stroke) > .8) : false);
  function miniCapa(o) {
    const vis = o.visible; o.visible = true;
    try { const b = o.getBoundingRect(true, true), m = Math.min(1, 80 / Math.max(b.width, b.height, 1)); return o.toCanvasElement({ multiplier: m }); }
    catch (e) { return null; } finally { o.visible = vis; }
  }
  function ordenarCapas(lista, i0, dest) {
    const orden = lista.slice(), [o] = orden.splice(i0, 1); orden.splice(dest, 0, o);
    orden.slice().reverse().forEach((x, i) => cv.moveTo(x, i)); cv.requestRenderAll(); tocar(); pintarPanel();
  }
  function arrastrarCapa(fila, e, filas, alSoltar) {
    const y0 = e.clientY, i0 = filas.indexOf(fila), paso = fila.offsetHeight + 4, mids = filas.map((f) => { const r = f.getBoundingClientRect(); return r.top + r.height / 2; });
    let dest = i0, movido = false;
    const mover = (ev) => {
      const dy = ev.clientY - y0; if (!movido && Math.abs(dy) < 5) return;
      if (!movido) { movido = true; capaArr = true; fila.classList.add('arr'); }
      ev.preventDefault(); fila.style.transform = `translateY(${dy}px)`; const y = mids[i0] + dy; dest = i0;
      mids.forEach((m, j) => { if (j < i0 && y < m) dest = Math.min(dest, j); if (j > i0 && y > m) dest = Math.max(dest, j); });
      filas.forEach((f, j) => { if (f !== fila) f.style.transform = j >= dest && j < i0 ? `translateY(${paso}px)` : j <= dest && j > i0 ? `translateY(${-paso}px)` : ''; });
    };
    const fin = () => {
      removeEventListener('pointermove', mover); removeEventListener('pointerup', fin); removeEventListener('pointercancel', fin);
      filas.forEach((f) => { f.style.transform = ''; }); fila.classList.remove('arr'); capaArr = false;
      if (movido) { fila.dataset.arr = '1'; setTimeout(() => { delete fila.dataset.arr; }, 0); if (dest !== i0) alSoltar(i0, dest); }
    };
    addEventListener('pointermove', mover, { passive: false }); addEventListener('pointerup', fin); addEventListener('pointercancel', fin);
  }
  function nuevaCapa(o, nombre, cubre) {
    const ref = cv.getActiveObject(), i = ref && ref.type !== 'activeSelection' ? cv.getObjects().indexOf(ref) : -1;
    if (cubre) { o.set({ left: 0, top: 0 }); cv.add(o); cv.setActiveObject(o); } else poner(o);
    if (i >= 0) cv.moveTo(o, i + 1); if (nombre) o.nombre = nombre; cv.requestRenderAll(); tocar(); pintarCtx();
  }
  function menuNuevaCapa(b) {
    pop(b, (p) => {
      p.appendChild(el('b', 'ed-pop-t', 'Nueva capa'));
      const k1 = u(), deg = () => new F.Gradient({ type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 0, y2: 1 }, colorStops: [{ offset: 0, color: hexA(NAVY, 0) }, { offset: .4, color: hexA(NAVY, 0) }, { offset: 1, color: hexA(NAVY, .88) }] });
      [['Texto', ICO.texto, () => nuevaCapa(texto('Escribe aquí', { fontSize: 64 * k1, fontWeight: 'bold', textAlign: 'center', width: W * .7 }))],
        ['Foto', ICO.fotos, () => $('#ed-file').click()],
        ['Capa de color', ICO.fondo, () => nuevaCapa(new F.Rect({ width: W, height: H, fill: NAVY, opacity: .4 }), 'Capa de color', true)],
        ['Degradado oscuro', ICO.fondo, () => nuevaCapa(new F.Rect({ width: W, height: H, fill: deg() }), 'Degradado', true)],
        ['Forma', ICO.elementos, () => nuevaCapa(new F.Rect({ width: W * .45, height: W * .25, rx: 22 * k1, ry: 22 * k1, fill: PAPAYA }))],
        ['Área delimitada', ICO.delimitar, () => empezarArea()],
        ['Dibujo a mano', ICO.lapiz, () => empezarDibujo()]]
        .forEach(([n, ic, fn]) => p.appendChild(boton('ed-b ed-ancho ed-izq', svg(ic) + escH(n), () => { cerrarPop(); fn(); })));
      p.appendChild(el('p', 'ed-nota', 'La capa nueva queda encima de la capa seleccionada.'));
    });
  }
  function pintarCapas(pc) {
    const bn = boton('ed-b ed-prim ed-ancho', svg(ICO.nueva) + 'Nueva capa', () => menuNuevaCapa(bn)); pc.appendChild(bn);
    pc.appendChild(el('p', 'ed-nota', 'Arriba está lo que se ve al frente. Arrastra una capa para cambiar el orden. Toca el nombre de la capa seleccionada para renombrarla.'));
    const objs = cv.getObjects().filter((o) => !o.excludeFromExport).reverse(), act = new Set(cv.getActiveObjects()), caja = el('div', 'ed-capas'), filas = [];
    if (!objs.length) { pc.appendChild(el('p', 'ed-nota', 'La hoja está vacía. Añade fotos, textos o elementos.')); return; }
    objs.forEach((o) => {
      const oculta = o.visible === false, fila = el('div', 'ed-capa' + (act.has(o) ? ' act' : '') + (oculta ? ' oculta' : '') + (o.bloq ? ' bloq' : ''));
      fila.innerHTML = `<span class="ed-capa-asa" title="Arrastrar">${svg(ICO.asa, 2.8)}</span><span class="ed-capa-mini"></span><span class="ed-capa-n"></span>`;
      const mini = miniCapa(o), cm = fila.querySelector('.ed-capa-mini'); if (mini) cm.appendChild(mini); if (esClaro(o)) cm.classList.add('osc');
      const n = fila.querySelector('.ed-capa-n'); n.textContent = nombreCapa(o); n.title = nombreCapa(o);
      const renombrar = () => {
        const i = el('input'); i.value = nombreCapa(o); i.maxLength = 60; i.setAttribute('aria-label', 'Nombre de la capa'); n.innerHTML = ''; n.appendChild(i); i.focus(); i.select();
        let cancelar = false;
        i.addEventListener('keydown', (ev) => { ev.stopPropagation(); if (ev.key === 'Enter') i.blur(); if (ev.key === 'Escape') { cancelar = true; i.blur(); } });
        i.addEventListener('blur', () => {
          if (!cancelar) { const v = i.value.trim().slice(0, 60), antes = o.nombre; o.nombre = undefined; const auto = nombreCapa(o); o.nombre = v && v !== auto ? v : undefined; if (o.nombre !== antes) tocar(); }
          pintarPanel();
        }, { once: true });
      };
      fila.addEventListener('click', (ev) => {
        if (fila.dataset.arr || ev.target.closest('button, input')) return;
        if (ev.target.closest('.ed-capa-n') && cv.getActiveObject() === o) { renombrar(); return; }
        if (oculta) return;
        if (ev.shiftKey || ev.metaKey || ev.ctrlKey) {
          const sel = new Set(cv.getActiveObjects()); if (sel.has(o)) sel.delete(o); else sel.add(o); cv.discardActiveObject();
          const l = objs.filter((x) => sel.has(x) && x.visible !== false).reverse(); if (l.length === 1) cv.setActiveObject(l[0]); else if (l.length) cv.setActiveObject(new F.ActiveSelection(l, { canvas: cv }));
        } else { cv.discardActiveObject(); cv.setActiveObject(o); }
        cv.requestRenderAll(); pintarCtx(); pintarPanel();
      });
      fila.addEventListener('pointerdown', (ev) => { if (ev.button || ev.target.closest('button, input') || o.bloq) return; if (ev.pointerType !== 'mouse' && !ev.target.closest('.ed-capa-asa')) return; arrastrarCapa(fila, ev, filas, (a, b) => ordenarCapas(objs, a, b)); });
      fila.appendChild(boton('ed-b ed-ic' + (oculta ? ' on' : ''), svg(oculta ? ICO.ojoNo : ICO.ojo), () => {
        o.visible = oculta; if (oculta === false && cv.getActiveObjects().includes(o)) cv.discardActiveObject(); cv.requestRenderAll(); tocar(); pintarCtx(); pintarPanel();
      }, oculta ? 'Mostrar' : 'Ocultar'));
      fila.appendChild(boton('ed-b ed-ic' + (o.bloq ? ' on' : ''), svg(o.bloq ? ICO.candado : ICO.abierto), () => { bloquear(o); pintarPanel(); }, o.bloq ? 'Desbloquear' : 'Bloquear'));
      filas.push(fila); caja.appendChild(fila);
    });
    pc.appendChild(caja);
  }

  // ───────── Font list (search + groups, like Canva) ─────────
  const sinTilde = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function fuentesUsadas() {
    const r = new Set(), ver = (o) => { if (o.fontFamily) r.add(o.fontFamily); (o._objects || []).forEach(ver); };
    if (cv) cv.getObjects().forEach(ver); return [...r].filter((f) => FUENTES.some((x) => x[0] === f));
  }
  function listaFuentes(actual, elegir) {
    cargarCssExtra();
    const caja = el('div', 'ed-fl'), q = el('input', 'ed-fl-q'), l = el('div', 'ed-fuentes');
    q.type = 'search'; q.placeholder = `Buscar entre ${FUENTES.length} tipos de letra`; q.setAttribute('aria-label', 'Buscar tipo de letra');
    const fila = (f) => { const b = boton('ed-fuente' + (f === actual ? ' act' : ''), `<span style="font-family:'${escH(f)}'">${escH(f)}</span>`, async () => {
      actual = f; l.querySelectorAll('.ed-fuente').forEach((x) => x.classList.toggle('act', x.dataset.f === f)); b.classList.add('carga');
      await asegurarFuente(f); b.classList.remove('carga'); elegir(f); }); b.dataset.f = f; return b; };
    const pintar = () => {
      const t = sinTilde(q.value.trim()); l.innerHTML = '';
      const grupos = t ? [['Resultados', FUENTES.filter(([f]) => sinTilde(f).includes(t))]] : [['En este diseño', fuentesUsadas().map((f) => [f])], ...GRUPOS_F];
      grupos.forEach(([g, xs]) => { if (!xs.length) return; l.appendChild(el('b', 'ed-fl-g', escH(g))); xs.forEach(([f]) => l.appendChild(fila(f))); });
      if (!l.children.length) l.appendChild(el('p', 'ed-nota', 'No hay tipos de letra con ese nombre.'));
    };
    q.addEventListener('input', pintar); pintar(); caja.append(q, l); return caja;
  }

  // ───────── IA: the app's Asistente can see and change the open design; photos can be edited with an image model (Gemini / OpenAI). ─────────
  const r0 = (n) => Math.round(n);
  function capaInfo(o, i) {
    const b = o.getBoundingRect(true, true), t = o.insignia ? 'etiqueta' : o.type === 'textbox' || o.type === 'text' ? 'texto' : o.type === 'image' ? 'foto' : o.area ? 'área' : o.icono ? 'ícono' : o.linea ? 'línea' : o.type;
    const p = [`[${i}] ${t}`]; if (o.nombre) p.push(`nombre «${o.nombre}»`);
    const tx = o.insignia ? o.insignia.texto : o.text; if (tx) p.push(`texto «${String(tx).slice(0, 160).replace(/\n/g, ' / ')}»`);
    p.push(`x ${r0(b.left)}, y ${r0(b.top)}, ancho ${r0(b.width)}, alto ${r0(b.height)}`);
    const col = o.insignia ? o.insignia.color : typeof o.fill === 'string' ? o.fill : ''; if (col) p.push(`color ${col}`);
    if (o.insignia) p.push(`fondo ${o.insignia.fondo}`);
    if (o.fontFamily) p.push(`letra ${o.fontFamily} ${r0(o.fontSize * (o.scaleY || 1))}px${o.fontWeight === 'bold' || o.fontWeight >= 600 ? ' negrita' : ''}`);
    if (o.visible === false) p.push('oculta'); if (o.bloq) p.push('bloqueada');
    return p.join(' · ');
  }
  function describirIA() {
    if (!cv || !dis || $('#ed-app').hidden) return null;
    const objs = cv.getObjects(), act = cv.getActiveObject();
    return [`Tiene abierto en el editor el diseño «${dis.nombre}» de ${W} × ${H} px, fondo ${cv.backgroundColor || '#ffffff'}.${act ? ' Capa seleccionada: [' + objs.indexOf(act) + '].' : ''}`,
      'Capas de atrás hacia adelante (x, y = esquina superior izquierda en px del diseño):', ...(objs.length ? objs.map(capaInfo) : ['(sin capas)']),
      'Marca Beltrán: azul marino #161c35, blanco hielo #f6f7fb, papaya #ff8a3d (solo detalles). Letras disponibles: Montserrat, Bebas Neue, Poppins, Playfair Display, Cormorant Garamond, Oswald, Raleway, Lora, Anton, Great Vibes, Dancing Script, Outfit, Inter.',
      'PUEDES CAMBIAR ESTE DISEÑO: si te pide añadir, cambiar, mover, quitar textos, etiquetas o formas, o cambiar colores o letras, responde con una frase de lo que hiciste y después un JSON entre estas marcas, cada una sola en su línea:',
      '<<<DISENO', '{"acciones":[ ... ]}', '>>>',
      'Acciones posibles (usa solo estas, números en px del diseño):',
      '{"tipo":"texto","texto":"...","x":0,"y":0,"ancho":800,"tam":64,"color":"#ffffff","letra":"Montserrat","negrita":true,"alinear":"center"}',
      '{"tipo":"etiqueta","texto":"SE VENDE","x":0,"y":0,"tam":80,"color":"#ffffff","fondo":"#ff8a3d"}',
      '{"tipo":"forma","x":0,"y":0,"ancho":400,"alto":120,"color":"#161c35","radio":0,"opacidad":1}',
      '{"tipo":"editar","capa":3,"texto":"...","color":"#hex","fondo":"#hex","tam":60,"letra":"...","negrita":true,"x":0,"y":0,"opacidad":1,"visible":true}  (pon solo lo que cambia)',
      '{"tipo":"borrar","capa":3}', '{"tipo":"orden","capa":3,"a":"frente"|"atras"}', '{"tipo":"fondo","color":"#hex"}',
      'Deja márgenes de al menos 5% del ancho, no tapes lo importante de la foto, y que los textos se lean (texto claro sobre fondo oscuro o al revés). Si la petición es solo una opinión, responde normal sin marcas.'].join('\n');
  }
  async function aplicarIA(obj) {
    if (!cv || $('#ed-app').hidden) throw new Error('editor cerrado');
    const acc = Array.isArray(obj) ? obj : obj && Array.isArray(obj.acciones) ? obj.acciones : []; if (!acc.length) throw new Error('sin acciones');
    const j0 = estado(), objs = cv.getObjects().slice(), num = (v, d) => (Number.isFinite(+v) ? +v : d), hex = (v, d) => (/^#[0-9a-f]{3,8}$/i.test(String(v || '').trim()) ? String(v).trim() : d);
    const k1 = u(); let hechos = 0; const nuevos = [];
    const lugar = (o, a) => { if (a.x == null && a.y == null) return; o.setCoords(); const b = o.getBoundingRect(true, true); o.set({ left: o.left + (num(a.x, b.left) - b.left), top: o.top + (num(a.y, b.top) - b.top) }); o.setCoords(); };
    for (const a of acc) {
      if (!a || typeof a !== 'object') continue;
      const t = String(a.tipo || '').toLowerCase();
      if (t === 'texto') {
        const f = FUENTES.some((x) => x[0] === a.letra) ? a.letra : 'Montserrat'; await asegurarFuente(f);
        const o = texto(String(a.texto || 'Texto'), { fontFamily: f, fontSize: num(a.tam, 48 * k1), fill: hex(a.color, NAVY), width: Math.min(W, num(a.ancho, W * .8)), textAlign: ['left', 'center', 'right'].includes(a.alinear) ? a.alinear : 'center', fontWeight: a.negrita ? 'bold' : 'normal' });
        o.set({ left: num(a.x, (W - o.width) / 2), top: num(a.y, H * .1) }); cv.add(o); nuevos.push(o); hechos++;
      } else if (t === 'etiqueta') {
        await asegurarFuente('Bebas Neue');
        const g = insignia(String(a.texto || 'SE VENDE'), { fs: num(a.tam, 70 * k1), color: hex(a.color, '#ffffff'), fondo: hex(a.fondo, PAPAYA) });
        cv.add(g); g.setCoords(); const b = g.getBoundingRect(true, true); lugar(g, { x: num(a.x, (W - b.width) / 2), y: num(a.y, H * .08) }); nuevos.push(g); hechos++;
      } else if (t === 'forma') {
        const rr = num(a.radio, 0), o = new F.Rect({ left: num(a.x, 0), top: num(a.y, 0), width: Math.max(4, num(a.ancho, 300)), height: Math.max(4, num(a.alto, 120)), rx: rr, ry: rr, fill: hex(a.color, NAVY), opacity: Math.max(0, Math.min(1, num(a.opacidad, 1))) });
        cv.add(o); nuevos.push(o); hechos++;
      } else if (t === 'fondo') { cv.backgroundColor = hex(a.color, cv.backgroundColor); hechos++; }
      else if (['editar', 'borrar', 'orden'].includes(t)) {
        const o = objs[num(a.capa, -1)]; if (!o || !cv.getObjects().includes(o)) continue;
        if (o.bloq) { ctx.msg('La IA no cambió una capa bloqueada.'); continue; }
        if (t === 'borrar') { cv.remove(o); hechos++; continue; }
        if (t === 'orden') { if (a.a === 'atras') cv.sendToBack(o); else cv.bringToFront(o); hechos++; continue; }
        if (o.insignia) { const c = {}; if (a.texto != null) c.texto = String(a.texto); if (a.color) c.color = hex(a.color, o.insignia.color); if (a.fondo) c.fondo = hex(a.fondo, o.insignia.fondo); if (a.tam) c.fs = num(a.tam, o.insignia.fs);
          let n = o; if (Object.keys(c).length) { cargando = true; n = rehacerInsignia(o, c); cargando = false; } lugar(n, a); if (a.opacidad != null) n.set({ opacity: num(a.opacidad, 1) }); if (a.visible != null) n.set({ visible: !!a.visible }); hechos++; continue; }
        const c = {};
        if (a.texto != null && (o.type === 'textbox' || o.type === 'text')) c.text = String(a.texto);
        if (a.color) c.fill = hex(a.color, o.fill);
        if (a.tam && o.fontSize) c.fontSize = num(a.tam, o.fontSize) / (o.scaleY || 1);
        if (a.letra && o.fontFamily && FUENTES.some((x) => x[0] === a.letra)) { await asegurarFuente(a.letra); c.fontFamily = a.letra; }
        if (a.negrita != null && o.fontFamily) c.fontWeight = a.negrita ? 'bold' : 'normal';
        if (a.fondo && (o.type === 'textbox' || o.type === 'text')) c.backgroundColor = hex(a.fondo, '');
        if (a.opacidad != null) c.opacity = Math.max(0, Math.min(1, num(a.opacidad, 1)));
        if (a.visible != null) c.visible = !!a.visible;
        cambiar(o, c, true); lugar(o, a); hechos++;
      }
    }
    if (!hechos) throw new Error('nada');
    cv.discardActiveObject(); if (nuevos.length === 1) cv.setActiveObject(nuevos[0]); cv.requestRenderAll(); guardarPaso(); refrescarCapas(); pintarCtx();
    return async () => { await cargarEstado(j0); guardarPaso(); };
  }
  window.__edIA = { describir: describirIA, aplicar: aplicarIA };
  let iaTxt = '', iaNota = '', iaOcupado = false;
  function pintarIA(pc) {
    pc.appendChild(titulo('Cambiar el diseño con IA'));
    pc.appendChild(el('p', 'ed-nota', 'Abre el <b>Asistente</b> y pídele lo que quieras: «añade SE VENDE arriba», «pon el precio abajo en una etiqueta», «cambia los textos a blanco». Él ve tu diseño y lo cambia aquí. Si no te gusta, usa ⌘Z o «Deshacer».'));
    pc.appendChild(boton('ed-b ed-prim ed-ancho', svg(ICO.ia) + 'Abrir el Asistente', () => { const b = document.getElementById('ia-btn'); if (b) b.click(); }));
    pc.appendChild(titulo('Editar la foto con IA'));
    const a = cv.getActiveObject(), img = a && a.type === 'image' ? a : null;
    if (!img) { pc.appendChild(el('p', 'ed-nota', 'Selecciona una foto del diseño y aquí podrás pedirle a la IA que le añada o le cambie algo: «pon muebles modernos», «cielo azul despejado», «césped verde en el jardín»…')); return; }
    pc.appendChild(el('p', 'ed-nota', 'Describe qué añadir o cambiar en la foto seleccionada. La foto nueva queda como una capa encima y la original se oculta (puedes verla en Capas).'));
    const ta = el('textarea', 'ed-ia-ta'); ta.rows = 3; ta.maxLength = 600; ta.placeholder = 'Ej.: añade muebles modernos en la sala, sin cambiar las paredes ni las ventanas'; ta.value = iaTxt; ta.addEventListener('input', () => { iaTxt = ta.value; }); ta.addEventListener('keydown', (e) => e.stopPropagation()); pc.appendChild(ta);
    const ej = el('div', 'ed-ia-ej'); ['Cielo azul despejado', 'Césped verde y cuidado', 'Amoblar con estilo moderno', 'Más luz y colores vivos', 'Quitar objetos sueltos'].forEach((t) => ej.appendChild(boton('ed-b ed-chip', escH(t), () => { ta.value = t; iaTxt = t; ta.focus(); }))); pc.appendChild(ej);
    const nota = el('p', 'ed-nota'); nota.textContent = iaNota; const decir = (t) => { iaNota = t; nota.textContent = t; }; const go = boton('ed-b ed-prim ed-ancho', svg(ICO.ia) + 'Generar con IA', async () => {
      const q = ta.value.trim(); if (!q) { ta.focus(); return; } if (!ctx.iaImagen) { decir('Esta versión de la app no tiene edición de fotos con IA.'); return; }
      if (iaOcupado) return; iaOcupado = true; go.disabled = true; decir('La IA está editando la foto… puede tardar hasta un minuto.');
      try {
        const m = Math.min(1, 1536 / Math.max(img.width * img.scaleX, img.height * img.scaleY)) / (img.scaleX || 1);
        const url = img.toDataURL({ format: 'png', multiplier: Math.max(.05, m * (img.scaleX || 1)) });
        const r = await ctx.iaImagen(q + '. Mantén el mismo encuadre, la misma perspectiva y la arquitectura real; que se vea como una fotografía real.', { mime: 'image/png', b64: url.split(',')[1] });
        const nueva = await imgP(`data:${r.mime};base64,${r.b64}`); if (!nueva) throw new Error('La imagen de la IA no se pudo abrir.');
        const bw = img.width * img.scaleX, bh = img.height * img.scaleY, c = img.getCenterPoint(), i = cv.getObjects().indexOf(img);
        cubrir(nueva, bw, bh); nueva.set({ angle: img.angle || 0, nombre: 'Foto con IA' }); nueva.setPositionByOrigin(c, 'center', 'center'); nueva.setCoords();
        img.set({ visible: false }); cv.insertAt(nueva, i + 1); cv.setActiveObject(nueva); cv.requestRenderAll(); guardarPaso(); refrescarCapas();
        decir('Listo. Si no te gusta, usa ⌘Z o pídeselo otra vez con otras palabras.'); if (panelAct === 'ia') pintarPanel();
      } catch (e) { decir((e && e.message) || 'No se pudo editar la foto.'); }
      iaOcupado = false; go.disabled = false;
    });
    pc.append(go, nota);
  }
  // ───────── Side panels ─────────
  const RAIL = [['plantillas', 'Plantillas'], ['fotos', 'Fotos'], ['texto', 'Texto'], ['elementos', 'Elementos'], ['delimitar', 'Delimitar'], ['fondo', 'Fondo'], ['ajustes', 'Ajustes'], ['capas', 'Capas'], ['ia', 'IA']];
  function pintarRail() { const r = $('#ed-rail'); r.innerHTML = ''; RAIL.forEach(([k, n]) => { const b = boton('ed-rail-b' + (panelAct === k ? ' act' : ''), svg(ICO[k]) + `<span>${n}</span>`, () => abrirPanel(panelAct === k ? null : k)); b.dataset.p = k; r.appendChild(b); }); }
  function abrirPanel(k) { if (k === 'capas' && modo) salirModos(); panelAct = k; $('#ed-panel').hidden = !k; pintarRail(); if (k) pintarPanel(); setTimeout(() => { if (zAuto && cv) ajustarZoom(); }, 30); }
  $('#ed-panel-x').addEventListener('click', () => abrirPanel(null));
  const titulo = (t) => el('h4', 'ed-h', escH(t));
  function selectorProp(alCambiar) {
    const s = el('select', 'ed-sel'); s.innerHTML = '<option value="">Sin propiedad (textos de ejemplo)</option>' + props().map((x) => `<option value="${escH(x.id)}">${escH(nomProp(x))}</option>`).join('');
    s.value = props().some((x) => x.id === plantillaProp) ? plantillaProp : ''; s.addEventListener('change', () => { plantillaProp = s.value; alCambiar(); }); return s;
  }
  function pintarPanel() {
    const pc = $('#ed-pc'), k = panelAct; if (!k) return; pc.innerHTML = ''; $('#ed-panel-tit').textContent = (RAIL.find((r) => r[0] === k) || [])[1] || '';
    if (k === 'plantillas') {
      if (!plantillaProp) { const cf = props().find((x) => (x.fotos || []).length); if (cf) plantillaProp = cf.id; }
      pc.append(el('p', 'ed-nota', 'Usa los datos y fotos de:'), selectorProp(pintarPanel));
      const g = el('div', 'ed-plants'); pc.appendChild(g);
      PLANTILLAS.forEach((p) => { const b = boton('ed-plant', `<span class="ed-plant-img" style="aspect-ratio:${W}/${H}"></span><b>${p.n}</b>`, () => aplicarPlantilla(p)); g.appendChild(b);
        miniaturaPlantilla(p).then((url) => { if (url) b.querySelector('.ed-plant-img').innerHTML = `<img src="${url}" alt="">`; }); });
      pc.appendChild(el('p', 'ed-nota', 'Toca una foto gris o una foto de la plantilla y luego elige otra en «Fotos» para cambiarla.'));
    }
    if (k === 'fotos') {
      const a = cv && cv.getActiveObject(), rep = a && (a.type === 'image' || a.marco) && !a.bloq;
      if (rep) pc.appendChild(el('p', 'ed-nota ed-nota-act', 'Toca una foto para <b>reemplazar</b> la seleccionada.'));
      pc.appendChild(boton('ed-b ed-prim ed-ancho', svg(ICO.subir) + 'Subir fotos', () => $('#ed-file').click()));
      pc.appendChild(el('p', 'ed-nota', 'También puedes arrastrarlas al lienzo o pegarlas con ⌘V.'));
      const usar = (url) => { const s = cv.getActiveObject(); if (s && (s.type === 'image' || s.marco) && !s.bloq) reemplazar(s, url); else agregarImagen(url); };
      const grid = (lista) => { const g = el('div', 'ed-grid-f'); lista.forEach((url) => { const b = boton('ed-mini', `<img src="${escH(url)}" alt="" loading="lazy" draggable="false">`, () => usar(url)); b.draggable = true; b.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/ed-url', url); e.dataTransfer.effectAllowed = 'copy'; }); g.appendChild(b); }); return g; };
      pc.appendChild(titulo('Fotos de una propiedad'));
      const g2 = el('div'); pc.appendChild(selectorProp(() => { const x = props().find((p) => p.id === plantillaProp); g2.innerHTML = ''; g2.appendChild(grid(x ? (x.fotos || []).map((f) => f.url) : [])); })); pc.appendChild(g2);
      { const x = props().find((p) => p.id === plantillaProp); g2.appendChild(grid(x ? (x.fotos || []).map((f) => f.url) : [])); }
      pc.appendChild(titulo('Tus subidas'));
      pc.appendChild(subidas.length ? grid(subidas.map((x) => x.url)) : el('p', 'ed-nota', 'Aún no subiste fotos.'));
      pc.appendChild(titulo('Logos'));
      const gl = el('div', 'ed-grid-f'); LOGOS.forEach((l) => gl.appendChild(boton('ed-mini ed-logo' + (l.oscuro ? ' osc' : ''), `<img src="${l.u}" alt="">`, () => agregarImagen(l.u), l.n))); pc.appendChild(gl);
    }
    if (k === 'capas') pintarCapas(pc);
    if (k === 'ia') pintarIA(pc);
    if (k === 'texto') {
      const k1 = u();
      pc.appendChild(boton('ed-txt-b t1', 'Añadir un título', () => poner(texto('Título', { fontFamily: 'Bebas Neue', fontSize: 140 * k1, textAlign: 'center', width: W * .8, charSpacing: 30 }))));
      pc.appendChild(boton('ed-txt-b t2', 'Añadir un subtítulo', () => poner(texto('Subtítulo', { fontWeight: 'bold', fontSize: 64 * k1, textAlign: 'center', width: W * .8 }))));
      pc.appendChild(boton('ed-txt-b t3', 'Añadir texto', () => poner(texto('Escribe aquí tu texto', { fontSize: 38 * k1, textAlign: 'center', width: W * .7 }))));
      pc.appendChild(titulo('Para la inmobiliaria'));
      const d = datosProp();
      [['Precio', () => insignia(d.precio, { fs: 80 * k1 })], ['Se vende', () => insignia('SE VENDE', { fs: 90 * k1, fondo: NAVY })], ['Características', () => texto(d.specs, { fontSize: 36 * k1, textAlign: 'center', width: W * .8 })],
        ['Agenda tu visita', () => insignia('AGENDA TU VISITA', { fs: 60 * k1 })], ['Contacto', () => texto('WhatsApp 097 926 9302', { fontSize: 40 * k1, fontWeight: 'bold', textAlign: 'center', width: W * .7 })]]
        .forEach(([n, fn]) => pc.appendChild(boton('ed-b ed-ancho ed-izq', escH(n), () => poner(fn()))));
      pc.appendChild(titulo('Tipos de letra'));
      pc.appendChild(el('p', 'ed-nota', 'Con un texto seleccionado, toca un tipo de letra para cambiarlo. Sin selección, se añade un texto nuevo.'));
      const sel0 = cv.getActiveObject();
      pc.appendChild(listaFuentes(sel0 && sel0.type === 'textbox' ? sel0.fontFamily : null, (f) => { const a = cv.getActiveObject(); if (a && a.type === 'textbox' && a.bloq) { avisoBloq(); return; } if (a && a.type === 'textbox') { cambiar(a, { fontFamily: f }); pintarCtx(); } else poner(texto(f, { fontFamily: f, fontSize: 70 * k1, textAlign: 'center', width: W * .8 })); }));
    }
    if (k === 'elementos') {
      const k1 = u(), sw = 6 * k1;
      pc.appendChild(titulo('Formas'));
      const gf = el('div', 'ed-formas');
      const est5 = (r1, r2) => Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 5 * i - Math.PI / 2, r = i % 2 ? r2 : r1; return { x: r + Math.cos(a) * r, y: r1 + Math.sin(a) * r }; }).map((p) => ({ x: p.x, y: p.y }));
      [['Cuadrado', 'M5 5h14v14H5z', () => new F.Rect({ width: 300 * k1, height: 300 * k1, fill: NAVY })],
        ['Redondeado', 'M8 5h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z', () => new F.Rect({ width: 340 * k1, height: 220 * k1, rx: 36 * k1, ry: 36 * k1, fill: PAPAYA })],
        ['Círculo', 'M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', () => new F.Circle({ radius: 150 * k1, fill: PAPAYA })],
        ['Triángulo', 'M12 5l7.5 14h-15z', () => new F.Triangle({ width: 300 * k1, height: 260 * k1, fill: NAVY })],
        ['Estrella', ICONOS.Estrella, () => new F.Polygon(est5(150 * k1, 62 * k1), { fill: '#f5c542' })],
        ['Marco', 'M4 6h16v12H4z', () => new F.Rect({ width: 420 * k1, height: 300 * k1, fill: '', stroke: '#ffffff', strokeWidth: 12 * k1 })],
        ['Línea', 'M4 12h16', () => new F.Line([0, 0, 400 * k1, 0], { stroke: NAVY, strokeWidth: sw, strokeLineCap: 'round', linea: true })],
        ['Flecha', 'M4 12h15M14 7l5 5-5 5', () => new F.Path(`M 0 0 L ${380 * k1} 0 M ${320 * k1} ${-55 * k1} L ${380 * k1} 0 L ${320 * k1} ${55 * k1}`, { fill: '', stroke: PAPAYA, strokeWidth: 14 * k1, strokeLineCap: 'round', strokeLineJoin: 'round', linea: true })],
        ['Banda', 'M3 9h18v6H3z', () => new F.Rect({ width: W, height: 120 * k1, fill: NAVY, left: 0 })]]
        .forEach(([n, d, fn]) => gf.appendChild(boton('ed-forma', svg(d, 1.6) + `<span>${n}</span>`, () => poner(fn()), n)));
      pc.appendChild(gf);
      pc.appendChild(titulo('Íconos'));
      const gi = el('div', 'ed-formas'); Object.entries(ICONOS).forEach(([n, d]) => gi.appendChild(boton('ed-forma', svg(d) + `<span>${n}</span>`, () => poner(icono(d, NAVY)), n))); pc.appendChild(gi);
      pc.appendChild(titulo('Etiquetas'));
      const ge = el('div', 'ed-etqs');
      [['SE VENDE', PAPAYA, '#fff'], ['VENDIDO', '#e5484d', '#fff'], ['RESERVADO', '#f5c542', NAVY], ['NUEVO', NAVY, '#fff'], ['OPORTUNIDAD', '#22a06b', '#fff'], ['PRECIO NEGOCIABLE', SLATE, '#fff'], ['ESTRENO', '#ffffff', NAVY]]
        .forEach(([t, f, c]) => ge.appendChild(boton('ed-etq', escH(t), () => poner(insignia(t, { fs: 70 * k1, fondo: f, color: c }))))); ge.querySelectorAll('.ed-etq').forEach((b, i) => { const c = [[PAPAYA, '#fff'], ['#e5484d', '#fff'], ['#f5c542', NAVY], [NAVY, '#fff'], ['#22a06b', '#fff'], [SLATE, '#fff'], ['#ffffff', NAVY]][i]; b.style.background = c[0]; b.style.color = c[1]; });
      pc.appendChild(ge);
      pc.appendChild(titulo('Logos'));
      const gl = el('div', 'ed-grid-f'); LOGOS.forEach((l) => gl.appendChild(boton('ed-mini ed-logo' + (l.oscuro ? ' osc' : ''), `<img src="${l.u}" alt="">`, () => agregarImagen(l.u), l.n))); pc.appendChild(gl);
    }
    if (k === 'delimitar') {
      const k1 = u();
      pc.appendChild(el('p', 'ed-nota', 'Marca terrenos, patios o espacios sobre tus fotos y agrégales medidas.'));
      pc.appendChild(titulo('Color'));
      const cs = el('div', 'ed-swatches'); [PAPAYA, '#ffffff', '#f5c542', '#22a06b', '#e5484d', '#3b82f6', NAVY].forEach((c) => { const b = boton('ed-sw' + (c === areaColor ? ' act' : ''), '', () => { areaColor = c; pintarPanel(); }, c); b.style.background = c; cs.appendChild(b); }); pc.appendChild(cs);
      pc.appendChild(boton('ed-b ed-prim ed-ancho', svg(ICO.delimitar) + 'Dibujar un área', () => empezarArea()));
      pc.appendChild(el('p', 'ed-nota', 'Mantén presionado y arrastra para dibujar un área rectangular, o toca cada esquina del terreno. Doble clic en un área para mover sus esquinas. Selecciona un área y toca «Subdividir» para dividirla en lotes.'));
      pc.appendChild(titulo('Más herramientas'));
      pc.appendChild(boton('ed-b ed-ancho ed-izq', svg(ICO.lapiz) + 'Dibujo a mano', () => { dibColor = areaColor; empezarDibujo(); }));
      const sw = Math.max(W, H) / 270;
      [['Área rectangular', () => new F.Rect({ width: W * .4, height: H * .3, fill: hexA(areaColor, .25), stroke: areaColor, strokeWidth: sw, strokeDashArray: [sw * 3, sw * 2], strokeUniform: true, area: { c: areaColor, a: .25, d: true } })],
        ['Línea de medida', () => { const L = W * .4, hd = sw * 3.5, p = new F.Path(`M 0 ${-hd} L 0 ${hd} M 0 0 L ${L} 0 M ${L} ${-hd} L ${L} ${hd} M ${hd * 1.3} ${-hd * .8} L 0 0 L ${hd * 1.3} ${hd * .8} M ${L - hd * 1.3} ${-hd * .8} L ${L} 0 L ${L - hd * 1.3} ${hd * .8}`, { fill: '', stroke: areaColor, strokeWidth: sw, strokeLineCap: 'round', strokeLineJoin: 'round', linea: true, shadow: new F.Shadow({ color: 'rgba(0,0,0,.35)', blur: sw * 2 }) }); return p; }, () => insignia('10 m', { fs: 44 * k1, fondo: NAVY })],
        ['Marcador numerado', () => { const n = cv.getObjects().filter((o) => o.insignia && o.insignia.circulo).length + 1; return insignia(String(n), { fs: 60 * k1, fondo: areaColor, color: areaColor === '#ffffff' || areaColor === '#f5c542' ? NAVY : '#fff', cs: 0, circulo: true }); }],
        ['Flecha señaladora', () => new F.Polygon([{ x: 0, y: 30 }, { x: 200, y: 30 }, { x: 200, y: 0 }, { x: 290, y: 55 }, { x: 200, y: 110 }, { x: 200, y: 80 }, { x: 0, y: 80 }].map((p) => ({ x: p.x * k1, y: p.y * k1 })), { fill: areaColor, stroke: '#fff', strokeWidth: 4 * k1, strokeLineJoin: 'round', shadow: new F.Shadow({ color: 'rgba(0,0,0,.35)', blur: 12 * k1, offsetY: 3 * k1 }) })],
        ['Ubicación con texto', () => icono(ICONOS.Ubicación, areaColor, 130 * k1), () => texto('A 5 min del centro', { fontSize: 40 * k1, fontWeight: 'bold', fill: '#fff', width: W * .45, shadow: new F.Shadow({ color: 'rgba(0,0,0,.55)', blur: 10 * k1, offsetY: 2 * k1 }) })]]
        .forEach(([n, fn, fn2]) => pc.appendChild(boton('ed-b ed-ancho ed-izq', escH(n), () => {
          const a = fn(); poner(a);
          if (fn2) { const b = fn2(); const bb = a.getBoundingRect(true, true); if (n === 'Línea de medida') alCentro(b, { x: bb.left + bb.width / 2, y: bb.top - b.height * .9 }); else b.set({ left: bb.left + bb.width + 16 * k1, top: bb.top + bb.height * .2 }); b.setCoords(); cv.add(b); cv.setActiveObject(new F.ActiveSelection([a, b], { canvas: cv })); cv.requestRenderAll(); }
        })));
    }
    if (k === 'fondo') {
      pc.appendChild(titulo('Color de fondo'));
      const cs = el('div', 'ed-swatches'); COLORES.forEach((c) => { const b = boton('ed-sw' + (c === cv.backgroundColor ? ' act' : ''), '', () => { cv.backgroundColor = c; cv.requestRenderAll(); tocar(); pintarPanel(); }, c); b.style.background = c; cs.appendChild(b); });
      const ci = el('input'); ci.type = 'color'; ci.className = 'ed-sw-in'; ci.value = /^#[0-9a-f]{6}$/i.test(cv.backgroundColor) ? cv.backgroundColor : '#ffffff'; ci.title = 'Otro color'; ci.addEventListener('input', () => { cv.backgroundColor = ci.value; cv.requestRenderAll(); }); ci.addEventListener('change', tocar); cs.appendChild(ci); pc.appendChild(cs);
      pc.appendChild(titulo('Tamaño personalizado')); tamPersonal(pc, false);
      pc.appendChild(titulo('Tamaños listos'));
      TAMANOS.forEach((t) => pc.appendChild(boton('ed-b ed-ancho ed-izq' + (t.w === W && t.h === H ? ' act' : ''), `${escH(t.n)} <small>${t.w} × ${t.h}</small>`, () => cambiarTamano(t.w, t.h))));
      pc.appendChild(el('p', 'ed-nota', 'Al cambiar el tamaño, todo se ajusta a la nueva hoja.'));
    }
    if (k === 'ajustes') pintarAjustes(pc);
  }
  // Width × height typed by hand (100–6000 px), optionally keeping the proportion.
  let tamProp = true;
  function tamPersonal(p, enPop) {
    const f = el('div', 'ed-tam-p', `<label>Ancho<input type="number" min="100" max="6000" step="1" value="${W}"></label><span>×</span><label>Alto<input type="number" min="100" max="6000" step="1" value="${H}"></label><small>px</small>`);
    const [iw, ih] = f.querySelectorAll('input'), r = W / H, lim = (v) => Math.min(6000, Math.max(100, Math.round(Number(v) || 0)));
    iw.addEventListener('input', () => { if (tamProp && iw.value) ih.value = Math.round(Number(iw.value) / r); });
    ih.addEventListener('input', () => { if (tamProp && ih.value) iw.value = Math.round(Number(ih.value) * r); });
    const lb = el('label', 'ed-chk', `<input type="checkbox" ${tamProp ? 'checked' : ''}> Mantener la proporción`); lb.querySelector('input').addEventListener('change', (e) => { tamProp = e.target.checked; });
    const ok = boton('ed-b ed-prim ed-ancho', 'Aplicar tamaño', () => { const w2 = lim(iw.value), h2 = lim(ih.value); if (enPop) cerrarPop(); cambiarTamano(w2, h2); pintarCtx(); });
    [iw, ih].forEach((i) => i.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); ok.click(); } }));
    p.append(f, lb, ok);
  }
  function cambiarTamano(w2, h2) {
    if (w2 === W && h2 === H) return; salirModos(); cv.discardActiveObject();
    const s = Math.min(w2 / W, h2 / H), dx = (w2 - W * s) / 2, dy = (h2 - H * s) / 2;
    cv.getObjects().forEach((o) => { const c = o.getCenterPoint(); o.set({ scaleX: o.scaleX * s, scaleY: o.scaleY * s }); o.setPositionByOrigin(new F.Point(c.x * s + dx, c.y * s + dy), 'center', 'center'); o.setCoords(); });
    W = w2; H = h2; miniPlant.clear(); ajustarZoom(); tocar(); pintarPanel();
  }

  // ───────── Photo adjustments ─────────
  const AJ = [['br', 'Brillo'], ['co', 'Contraste'], ['sa', 'Saturación'], ['vi', 'Intensidad'], ['te', 'Temperatura'], ['tono', 'Tono'], ['ni', 'Nitidez', 0], ['de', 'Desenfoque', 0]];
  const FILTROS = [['Original', {}], ['✨ Mejorar', { br: 8, co: 12, vi: 30, ni: 25 }], ['Vívido', { sa: 25, co: 15, vi: 20 }], ['Cálido', { te: 45, sa: 8 }], ['Frío', { te: -40 }], ['Luminoso', { br: 18, co: -6 }], ['Dramático', { co: 40, sa: -15, br: -6 }], ['Blanco y negro', { bn: 1, co: 15 }], ['Vintage', { sepia: 1, co: -10, br: 5 }]];
  function filtrosDe(a) {
    const X = F.Image.filters, f = [];
    if (a.br) f.push(new X.Brightness({ brightness: a.br / 250 }));
    if (a.co) f.push(new X.Contrast({ contrast: a.co / 200 }));
    if (a.sa) f.push(new X.Saturation({ saturation: a.sa / 100 }));
    if (a.vi) f.push(new X.Vibrance({ vibrance: a.vi / 100 }));
    if (a.te) { const t = a.te / 100 * .18; f.push(new X.ColorMatrix({ matrix: [1 + t, 0, 0, 0, 0, 0, 1 + t * .2, 0, 0, 0, 0, 0, 1 - t, 0, 0, 0, 0, 0, 1, 0] })); }
    if (a.tono) f.push(new X.HueRotation({ rotation: a.tono / 100 * .5 }));
    if (a.bn) f.push(new X.Grayscale());
    if (a.sepia) f.push(new X.Sepia());
    if (a.ni > 0) { const q = a.ni / 100; f.push(new X.Convolute({ matrix: [0, -q, 0, -q, 1 + 4 * q, -q, 0, -q, 0] })); }
    if (a.de > 0) f.push(new X.Blur({ blur: a.de / 100 * .4 }));
    return f;
  }
  let rafAj = 0;
  function aplicarAjustes(img, a, final) {
    img.ajustes = { ...a }; cancelAnimationFrame(rafAj);
    rafAj = requestAnimationFrame(() => { img.filters = filtrosDe(a); try { img.applyFilters(); } catch (e) {} cv.requestRenderAll(); if (final) tocar(); });
  }
  function pintarAjustes(pc) {
    const a = cv && cv.getActiveObject();
    if (!a || a.type !== 'image') { pc.appendChild(el('p', 'ed-nota', 'Selecciona una foto del lienzo para ajustar su color, brillo y filtros.')); return; }
    if (a.bloq) { pc.appendChild(el('p', 'ed-nota', 'Esta foto está bloqueada. Desbloquéala con el candado para ajustarla.')); return; }
    const aj = { ...(a.ajustes || {}) };
    pc.appendChild(titulo('Filtros'));
    const gf = el('div', 'ed-filtros'); FILTROS.forEach(([n, v]) => gf.appendChild(boton('ed-b ed-filtro', escH(n), () => { aplicarAjustes(a, { ...v }, true); setTimeout(pintarPanel, 30); }))); pc.appendChild(gf);
    pc.appendChild(titulo('Ajustes'));
    AJ.forEach(([k, n, min]) => {
      const fila = el('label', 'ed-desl', `<span>${n}</span><b>${aj[k] || 0}</b><input type="range" min="${min === 0 ? 0 : -100}" max="100" step="1" value="${aj[k] || 0}">`), r = fila.querySelector('input'), v = fila.querySelector('b');
      r.addEventListener('input', () => { aj[k] = Number(r.value); v.textContent = r.value; aplicarAjustes(a, aj); });
      r.addEventListener('change', () => aplicarAjustes(a, aj, true));
      r.addEventListener('dblclick', () => { r.value = 0; aj[k] = 0; v.textContent = '0'; aplicarAjustes(a, aj, true); });
      pc.appendChild(fila);
    });
    pc.appendChild(boton('ed-b ed-ancho', 'Restablecer', () => { aplicarAjustes(a, {}, true); setTimeout(pintarPanel, 30); }));
    pc.appendChild(el('p', 'ed-nota', 'Doble clic en una barra la vuelve a cero.'));
  }

  // ───────── Crop ─────────
  function empezarRecorte(img) {
    salirModos(); if (!img || img.type !== 'image') return; modo = 'recorte';
    const e = img.getElement(), NW = e.naturalWidth || e.width, NH = e.naturalHeight || e.height, ang = img.angle || 0;
    if (ang) { img.rotate(0); img.setCoords(); }
    const sx = img.scaleX, sy = img.scaleY, prev = { cropX: img.cropX || 0, cropY: img.cropY || 0, width: img.width, height: img.height, left: img.left, top: img.top };
    const dX = img.flipX ? NW - prev.cropX - prev.width : prev.cropX, dY = img.flipY ? NH - prev.cropY - prev.height : prev.cropY;
    const L0 = img.left - dX * sx, T0 = img.top - dY * sy;
    img.set({ cropX: 0, cropY: 0, width: NW, height: NH, left: L0, top: T0 }); img.setCoords();
    const m = new F.Rect({ left: prev.left, top: prev.top, width: prev.width * sx, height: prev.height * sy, fill: 'rgba(0,0,0,0)', stroke: '#ffffff', strokeWidth: 2, strokeUniform: true, strokeDashArray: [6, 4], excludeFromExport: true, lockRotation: true, cornerSize: 14 });
    m.setControlsVisibility({ mtr: false });
    const fondo = !ang && prev.left <= 1 && prev.top <= 1 && prev.left + prev.width * sx >= W - 1 && prev.top + prev.height * sy >= H - 1;
    rec = { img, ang, prev, NW, NH, fondo, marco: m, limites: { l: L0, t: T0, r: L0 + NW * sx, b: T0 + NH * sy }, ev: new Map() };
    cv.getObjects().forEach((o) => { rec.ev.set(o, [o.evented, o.selectable]); o.evented = false; o.selectable = false; });
    cv.uniformScaling = false; cv.add(m); cv.setActiveObject(m); cv.requestRenderAll(); pintarCtx();
  }
  function limitarRecorte() {
    const m = rec.marco, L = rec.limites; let w = m.width * m.scaleX, h = m.height * m.scaleY;
    if (m.left < L.l) { w -= L.l - m.left; m.left = L.l; } if (m.top < L.t) { h -= L.t - m.top; m.top = L.t; }
    w = Math.min(w, L.r - m.left); h = Math.min(h, L.b - m.top); w = Math.max(w, 20); h = Math.max(h, 20);
    if (m.left + w > L.r) m.left = L.r - w; if (m.top + h > L.b) m.top = L.b - h;
    m.set({ scaleX: w / m.width, scaleY: h / m.height }); m.setCoords();
  }
  function proporcion(r) {
    if (!rec) return; const m = rec.marco, L = rec.limites, c = m.getCenterPoint();
    if (!r) { m.setControlsVisibility({ mt: true, mb: true, ml: true, mr: true }); cv.uniformScaling = false; cv.requestRenderAll(); return; }
    let w = m.width * m.scaleX, h = m.height * m.scaleY; if (w / h > r) w = h * r; else h = w / r;
    const maxW = L.r - L.l, maxH = L.b - L.t; if (w > maxW) { w = maxW; h = w / r; } if (h > maxH) { h = maxH; w = h * r; }
    m.set({ scaleX: w / m.width, scaleY: h / m.height, left: c.x - w / 2, top: c.y - h / 2 }); m.setControlsVisibility({ mt: false, mb: false, ml: false, mr: false }); cv.uniformScaling = true; limitarRecorte(); cv.requestRenderAll();
  }
  function terminarRecorte(aplicar) {
    if (!rec) return; const rec0 = rec, { img, marco: m, NW, NH, prev, ang } = rec;
    if (aplicar) {
      const sx = img.scaleX, sy = img.scaleY; let x = (m.left - img.left) / sx, y = (m.top - img.top) / sy, w = m.width * m.scaleX / sx, h = m.height * m.scaleY / sy;
      x = Math.max(0, x); y = Math.max(0, y); w = Math.min(w, NW - x); h = Math.min(h, NH - y);
      img.set({ cropX: img.flipX ? NW - x - w : x, cropY: img.flipY ? NH - y - h : y, width: w, height: h, left: m.left, top: m.top });
    } else img.set(prev);
    rec.ev.forEach((v, o) => { o.evented = v[0]; o.selectable = v[1]; });
    cv.remove(m); rec = null; modo = null; cv.uniformScaling = true;
    if (ang) img.rotate(ang); img.setCoords();
    if (aplicar && rec0.fondo && !ang) hojaAFoto(img);
    cv.setActiveObject(img); cv.requestRenderAll(); if (aplicar) tocar(); pintarCtx();
  }
  // Cropping the photo that fills the page also crops the page, so no blank strip is left.
  function hojaAFoto(img) {
    const r = img.getBoundingRect(true, true), w2 = Math.max(50, Math.round(r.width)), h2 = Math.max(50, Math.round(r.height));
    if (Math.abs(w2 - W) < 2 && Math.abs(h2 - H) < 2 && Math.abs(r.left) < 1 && Math.abs(r.top) < 1) return;
    cv.getObjects().forEach((o) => { o.set({ left: o.left - r.left, top: o.top - r.top }); o.setCoords(); });
    W = w2; H = h2; miniPlant.clear(); ajustarZoom();
    if (ctx.msg) ctx.msg(`La hoja se ajustó a la foto recortada (${W} × ${H} px).`);
  }

  // ───────── Delimit areas (polygon) ─────────
  function empezarArea() {
    salirModos(); cv.discardActiveObject(); modo = 'area'; dib = { pts: [], tmp: [], ev: new Map() };
    cv.getObjects().forEach((o) => { dib.ev.set(o, o.evented); o.evented = false; }); cv.selection = false; cv.defaultCursor = 'crosshair'; cv.hoverCursor = 'crosshair';
    ayuda('Mantén presionado y arrastra para un área rectangular, o toca cada esquina (con Shift, la línea sale recta). Para cerrar, toca la primera esquina.', [['Terminar', terminarArea], ['Cancelar', () => salirModos()]]); pintarCtx();
    if (innerWidth <= 900) abrirPanel(null);
  }
  // Shift + click: straight line (same direction as the last side, or 45°/90° from it).
  function rectoEd(pts, p) { const n = pts.length, P = pts[n - 1], vx = p.x - P.x, vy = p.y - P.y; if (!vx && !vy) return p; const ref = n > 1 ? Math.atan2(P.y - pts[n - 2].y, P.x - pts[n - 2].x) : 0, paso = Math.PI / 4, a = ref + Math.round((Math.atan2(vy, vx) - ref) / paso) * paso, d = vx * Math.cos(a) + vy * Math.sin(a); return { x: P.x + d * Math.cos(a), y: P.y + d * Math.sin(a) }; }
  function ponerPunto(p) {
    if (dib.pts.length >= 3 && Math.hypot(p.x - dib.pts[0].x, p.y - dib.pts[0].y) < 16 / z) { terminarArea(); return; }
    dib.pts.push({ x: p.x, y: p.y }); pintarDib(p);
  }
  function pintarDib(cur) {
    dib.tmp.forEach((o) => cv.remove(o)); dib.tmp = [];
    const pts = cur ? [...dib.pts, { x: cur.x, y: cur.y }] : dib.pts, base = { selectable: false, evented: false, excludeFromExport: true, objectCaching: false };
    if (pts.length > 1) dib.tmp.push(new F.Polyline(pts, { ...base, fill: hexA(areaColor, .18), stroke: areaColor, strokeWidth: 3 / z, strokeDashArray: [10 / z, 6 / z] }));
    dib.pts.forEach((p, i) => dib.tmp.push(new F.Circle({ ...base, left: p.x, top: p.y, radius: (i === 0 && dib.pts.length >= 3 ? 9 : 6) / z, originX: 'center', originY: 'center', fill: i === 0 ? areaColor : '#fff', stroke: areaColor, strokeWidth: 2 / z })));
    dib.tmp.forEach((o) => cv.add(o)); cv.requestRenderAll();
  }
  function terminarArea() {
    if (modo !== 'area') return; const pts = dib.pts.slice(), d0 = dib; salirModos();
    if (pts.length < 3) { if (pts.length) ctx.msg('Marca al menos 3 esquinas para formar un área.', true); return; }
    const sw = Math.max(W, H) / 270, a = new F.Polygon(pts, { fill: hexA(areaColor, .25), stroke: areaColor, strokeWidth: sw, strokeDashArray: [sw * 3, sw * 2], strokeLineJoin: 'round', objectCaching: false, area: { c: areaColor, a: .25, d: true } });
    cv.add(a); void d0;
    cv.setActiveObject(a); cv.requestRenderAll(); pintarCtx();
  }
  // ───────── Subdivide an area into lots (equal area, cuts across or along its longest side) ─────────
  let subN = 3, subDir = 0, subNum = false;
  function puntosArea(o) {
    if (o.type === 'polygon') { const m = o.calcTransformMatrix(); return o.points.map((q) => F.util.transformPoint(new F.Point(q.x - o.pathOffset.x, q.y - o.pathOffset.y), m)).map((q) => ({ x: q.x, y: q.y })); }
    o.setCoords(); const a = o.aCoords; return [a.tl, a.tr, a.br, a.bl].map((q) => ({ x: q.x, y: q.y }));
  }
  const areaPts = (m) => { let s2 = 0; for (let i = 0; i < m.length; i++) { const a = m[i], b = m[(i + 1) % m.length]; s2 += a.x * b.y - b.x * a.y; } return Math.abs(s2) / 2; };
  function franja(m, S, a, b) {
    const corta = (poly, f) => { const out = []; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q); if (fp >= 0) out.push(p); if ((fp >= 0) !== (fq >= 0)) { const t = fp / (fp - fq); out.push({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t }); } } return out; };
    return corta(corta(m, (p) => S(p) - a), (p) => b - S(p));
  }
  function partirArea(m, n, dir) {
    let best = 0, u0 = { x: 1, y: 0 }; m.forEach((p, i) => { const q = m[(i + 1) % m.length], l = Math.hypot(q.x - p.x, q.y - p.y); if (l > best) { best = l; u0 = { x: (q.x - p.x) / l, y: (q.y - p.y) / l }; } });
    const uu = dir ? { x: -u0.y, y: u0.x } : u0, S = (p) => p.x * uu.x + p.y * uu.y, ss = m.map(S), s0 = Math.min(...ss), s1 = Math.max(...ss), tot = areaPts(m), cs = [s0 - 1];
    for (let k = 1; k < n; k++) { let lo = s0, hi = s1; for (let it = 0; it < 40; it++) { const mid = (lo + hi) / 2; if (areaPts(franja(m, S, s0 - 1, mid)) < tot * k / n) lo = mid; else hi = mid; } cs.push((lo + hi) / 2); }
    cs.push(s1 + 1); const out = []; for (let i = 0; i < n; i++) { const f = franja(m, S, cs[i], cs[i + 1]); if (f.length > 2) out.push(f); } return out;
  }
  function subdividir(o, n, dir, numerar) {
    const m = puntosArea(o), partes = partirArea(m, n, dir); if (partes.length < 2) { ctx.msg('No se pudo dividir esta área.', true); return; }
    const ar = { ...o.area }, sw = o.strokeWidth || Math.max(W, H) / 270, i0 = cv.getObjects().indexOf(o), nuevos = [];
    cv.remove(o);
    partes.forEach((pts, i) => {
      const pg = new F.Polygon(pts, { fill: hexA(ar.c, ar.a), stroke: ar.c, strokeWidth: sw, strokeDashArray: ar.d ? [sw * 3, sw * 2] : null, strokeLineJoin: 'round', objectCaching: false, area: { ...ar } });
      pg.nombre = 'Lote ' + (i + 1); cv.insertAt(pg, i0 + i); nuevos.push(pg);
      if (numerar) { const c = pts.reduce((t, p) => ({ x: t.x + p.x / pts.length, y: t.y + p.y / pts.length }), { x: 0, y: 0 }), et = insignia('LOTE ' + (i + 1), { fs: 30 * u(), fondo: NAVY }); alCentro(et, c); et.nombre = 'Lote ' + (i + 1) + ' (nombre)'; cv.add(et); nuevos.push(et); }
    });
    cv.setActiveObject(new F.ActiveSelection(nuevos, { canvas: cv })); cv.requestRenderAll(); tocar(); pintarCtx();
    ctx.msg(`Área dividida en ${partes.length} lotes. Doble clic en un lote para mover sus esquinas.`);
  }
  function popSubdividir(p, o) {
    p.appendChild(el('p', 'ed-nota', 'Divide esta área en lotes del mismo tamaño. Luego puedes mover las esquinas de cada lote con doble clic.'));
    deslizador(p, 'Número de lotes', 2, 30, 1, subN, (v) => { subN = v; }, () => {}, (v) => v + ' lotes');
    const fd = el('div', 'ed-fila2'); const bA = boton('ed-b' + (subDir ? '' : ' act'), 'Cortes a lo ancho', null), bB = boton('ed-b' + (subDir ? ' act' : ''), 'Cortes a lo largo', null);
    bA.addEventListener('click', () => { subDir = 0; bA.classList.add('act'); bB.classList.remove('act'); }); bB.addEventListener('click', () => { subDir = 1; bB.classList.add('act'); bA.classList.remove('act'); }); fd.append(bA, bB); p.appendChild(fd);
    const lb = el('label', 'ed-chk', `<input type="checkbox" ${subNum ? 'checked' : ''}> Poner el nombre de cada lote`); lb.querySelector('input').addEventListener('change', (e) => { subNum = e.target.checked; }); p.appendChild(lb);
    p.appendChild(boton('ed-b ed-prim ed-ancho', 'Subdividir', () => { cerrarPop(); subdividir(o, subN, subDir, subNum); }));
  }
  // Move the corners of a saved area (Fabric's polygon editing pattern).
  function empezarPuntos(o) {
    salirModos(); modo = 'puntos'; dib = { obj: o }; const n = o.points.length - 1;
    const pos = function (dim, fm, ob) { const p = ob.points[this.pointIndex]; return F.util.transformPoint({ x: p.x - ob.pathOffset.x, y: p.y - ob.pathOffset.y }, F.util.multiplyTransformMatrices(ob.canvas.viewportTransform, ob.calcTransformMatrix())); };
    const tam = (ob) => new F.Point(ob.width + ob.strokeWidth, ob.height + ob.strokeWidth);
    const mover = (ev, tr, x, y) => { const ob = tr.target, ctl = ob.controls[ob.__corner], lp = ob.toLocalPoint(new F.Point(x, y), 'center', 'center'), b = tam(ob), s = ob._getTransformedDimensions(0, 0); ob.points[ctl.pointIndex] = { x: lp.x * b.x / s.x + ob.pathOffset.x, y: lp.y * b.y / s.y + ob.pathOffset.y }; return true; };
    const ancla = (ai, fn) => (ev, tr, x, y) => { const ob = tr.target, abs = F.util.transformPoint({ x: ob.points[ai].x - ob.pathOffset.x, y: ob.points[ai].y - ob.pathOffset.y }, ob.calcTransformMatrix()), r = fn(ev, tr, x, y); ob._setPositionDimensions({}); const b = tam(ob); ob.setPositionByOrigin(abs, (ob.points[ai].x - ob.pathOffset.x) / b.x + .5, (ob.points[ai].y - ob.pathOffset.y) / b.y + .5); return r; };
    o.controls = o.points.reduce((acc, p, i) => { acc['p' + i] = new F.Control({ positionHandler: pos, actionHandler: ancla(i > 0 ? i - 1 : n, mover), actionName: 'modifyPolygon', pointIndex: i }); return acc; }, {});
    o.hasBorders = false; o.cornerSize = 16; o.objectCaching = false; cv.setActiveObject(o); cv.requestRenderAll();
    ayuda('Arrastra los puntos para mover las esquinas del área.', [['Listo', () => salirModos()]]); pintarCtx();
  }
  function salirPuntos() { if (modo !== 'puntos' || !dib) return; const o = dib.obj; o.controls = F.Object.prototype.controls; o.hasBorders = true; o.cornerSize = 11; o.setCoords(); modo = null; dib = null; ayuda(null); cv.requestRenderAll(); tocar(); pintarCtx(); }
  // ───────── Free drawing (each session becomes one layer) ─────────
  let dibColor = PAPAYA, dibGrosor = 10;
  function empezarDibujo() {
    salirModos(); cv.discardActiveObject(); modo = 'dibujo'; dib = { paths: [] };
    const br = new F.PencilBrush(cv); br.color = dibColor; br.width = dibGrosor * u(); br.decimate = 2; cv.freeDrawingBrush = br; cv.isDrawingMode = true;
    ayuda('Dibuja con el dedo o el mouse. Todo lo que dibujes queda en una sola capa.', [['Listo', () => terminarDibujo(true)], ['Cancelar', () => terminarDibujo(false)]]);
    if (innerWidth <= 900) abrirPanel(null); pintarCtx(); cv.requestRenderAll();
  }
  function terminarDibujo(guardar) {
    if (modo !== 'dibujo' || !dib) return; const ps = dib.paths; cv.isDrawingMode = false; modo = null; dib = null; ayuda(null);
    cargando = true; ps.forEach((x) => cv.remove(x)); cargando = false;
    if (guardar && ps.length) { const o = ps.length > 1 ? new F.Group(ps, { objectCaching: false }) : ps[0]; o.nombre = 'Dibujo'; o.dibujo = true; cv.add(o); cv.setActiveObject(o); }
    cv.requestRenderAll(); tocar(); pintarCtx();
  }
  function salirModos() {
    if (modo === 'dibujo') terminarDibujo(true);
    if (modo === 'recorte') terminarRecorte(false);
    if (modo === 'puntos') salirPuntos();
    if (modo === 'area' && dib) { dib.tmp.forEach((o) => cv.remove(o)); dib.ev.forEach((v, o) => { o.evented = v; }); cv.selection = true; cv.defaultCursor = 'default'; cv.hoverCursor = 'move'; modo = null; dib = null; ayuda(null); cv.requestRenderAll(); pintarCtx(); }
  }
  function ayuda(t, acciones) {
    const a = $('#ed-ayuda'); if (!t) { a.hidden = true; a.innerHTML = ''; return; }
    a.hidden = false; a.innerHTML = `<span>${escH(t)}</span>`; (acciones || []).forEach(([n, fn], i) => a.appendChild(boton('ed-b' + (i === 0 ? ' ed-prim' : ''), escH(n), fn)));
  }

  // ───────── Snap guides ─────────
  function ajustarGuias(o) {
    if (!o || modo) return; const t = 8 / z, b = o.getBoundingRect(true, true); guias = { v: [], h: [] };
    const xs = [[W / 2 - (b.left + b.width / 2), W / 2], [-b.left, 0], [W - b.left - b.width, W]], ys = [[H / 2 - (b.top + b.height / 2), H / 2], [-b.top, 0], [H - b.top - b.height, H]];
    let dx = null, dy = null; xs.forEach(([d, g]) => { if (dx == null && Math.abs(d) < t) { dx = d; guias.v.push(g); } }); ys.forEach(([d, g]) => { if (dy == null && Math.abs(d) < t) { dy = d; guias.h.push(g); } });
    if (dx || dy) { o.set({ left: o.left + (dx || 0), top: o.top + (dy || 0) }); o.setCoords(); }
  }

  // ───────── Context toolbar ─────────
  let popEl = null, popAncla = null;
  function cerrarPop() { if (popEl) popEl.remove(); popEl = null; popAncla = null; }
  function pop(ancla, llenar) {
    if (popAncla === ancla) { cerrarPop(); return; } cerrarPop();
    const p = el('div', 'ed-pop'); llenar(p); document.body.appendChild(p); popEl = p; popAncla = ancla;
    const r = ancla.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(r.left, innerWidth - p.offsetWidth - 8)) + 'px';
    p.style.top = (r.bottom + p.offsetHeight + 8 > innerHeight ? Math.max(8, r.top - p.offsetHeight - 6) : r.bottom + 6) + 'px';
  }
  // Clicking anywhere outside the editor (menu, page, other sections) clears the selection and leaves text typing.
  document.addEventListener('pointerdown', (e) => {
    if (!cv || $('#ed-app').hidden || modo || e.target.closest('#ed-app, .ed-pop, dialog')) return;
    const a = cv.getActiveObject(); if (!a) return; if (a.isEditing) a.exitEditing(); cv.discardActiveObject(); cv.requestRenderAll();
  }, true);
  document.addEventListener('pointerdown', (e) => { if (popEl && !popEl.contains(e.target) && !(popAncla && popAncla.contains(e.target))) cerrarPop(); }, true);
  function cambiar(o, p, sinHist) { o.set(p); if (o.type === 'textbox' && ('fontFamily' in p || 'fontSize' in p || 'charSpacing' in p || 'fontWeight' in p || 'lineHeight' in p || 'text' in p)) o.initDimensions(); o.setCoords(); o.dirty = true; cv.requestRenderAll(); if (!sinHist) tocar(); }
  function paleta(p, valor, alCambiar, conNada) {
    const sw = el('div', 'ed-swatches');
    if (conNada) { const b = boton('ed-sw ed-sw-nada' + (!valor ? ' act' : ''), '', () => { alCambiar(''); cerrarPop(); }, 'Sin color'); sw.appendChild(b); }
    COLORES.forEach((c) => { const b = boton('ed-sw' + (String(valor).toLowerCase() === c ? ' act' : ''), '', () => { alCambiar(c); cerrarPop(); }, c); b.style.background = c; sw.appendChild(b); });
    const ci = el('input'); ci.type = 'color'; ci.className = 'ed-sw-in'; ci.title = 'Otro color'; ci.value = /^#[0-9a-f]{6}$/i.test(valor || '') ? valor : '#000000'; ci.addEventListener('input', () => alCambiar(ci.value, true)); ci.addEventListener('change', () => alCambiar(ci.value)); sw.appendChild(ci);
    p.appendChild(sw);
  }
  const colorDe = (v) => (typeof v === 'string' ? v : '');
  function bColor(titulo, valor, alCambiar, conNada) {
    const b = boton('ed-b ed-colb', `<i style="background:${escH(colorDe(valor)) || 'repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0/8px 8px'}"></i><span>${escH(titulo)}</span>`, null, titulo);
    b.addEventListener('click', () => pop(b, (p) => { p.appendChild(el('b', 'ed-pop-t', escH(titulo))); paleta(p, colorDe(valor), (c, vivo) => { valor = c; b.querySelector('i').style.background = c || ''; alCambiar(c, vivo); }, conNada); })); return b;
  }
  function deslizador(p, n, min, max, paso, valor, alMover, alSoltar, fmt) {
    const f = el('label', 'ed-desl', `<span>${escH(n)}</span><b>${fmt ? fmt(valor) : valor}</b><input type="range" min="${min}" max="${max}" step="${paso}" value="${valor}">`), r = f.querySelector('input'), v = f.querySelector('b');
    r.addEventListener('input', () => { v.textContent = fmt ? fmt(Number(r.value)) : r.value; alMover(Number(r.value)); }); r.addEventListener('change', () => (alSoltar || tocar)(Number(r.value))); p.appendChild(f); return r;
  }
  const bPop = (html, titulo, llenar, cls) => { const b = boton('ed-b' + (cls ? ' ' + cls : ''), html, null, titulo); b.addEventListener('click', () => pop(b, (p) => { p.appendChild(el('b', 'ed-pop-t', escH(titulo))); llenar(p); })); return b; };
  const sep = () => el('span', 'ed-ctx-sep');
  function pintarCtx() {
    const c = $('#ed-ctx'); cerrarPop(); c.innerHTML = ''; if (!cv) return;
    if (modo === 'recorte') {
      c.appendChild(el('span', 'ed-ctx-t', 'Recortar'));
      [['Libre', 0], ['1:1', 1], ['4:5', .8], ['16:9', 16 / 9], ['3:2', 1.5], ['9:16', 9 / 16]].forEach(([n, r]) => c.appendChild(boton('ed-b', n, () => proporcion(r))));
      c.append(sep(), boton('ed-b', 'Cancelar', () => terminarRecorte(false)), boton('ed-b ed-prim', 'Listo', () => terminarRecorte(true))); return;
    }
    if (modo === 'area') { c.appendChild(el('span', 'ed-ctx-t', 'Dibujando un área: toca cada esquina')); return; }
    if (modo === 'dibujo') {
      c.appendChild(el('span', 'ed-ctx-t', 'Dibujo a mano'));
      c.appendChild(bColor('Color', dibColor, (v) => { if (!v) return; dibColor = v; if (cv.freeDrawingBrush) cv.freeDrawingBrush.color = v; }));
      c.appendChild(bPop('Grosor', 'Grosor del trazo', (p) => deslizador(p, 'Grosor', 2, 60, 1, dibGrosor, (v) => { dibGrosor = v; if (cv.freeDrawingBrush) cv.freeDrawingBrush.width = v * u(); }, () => {})));
      c.append(sep(), boton('ed-b', 'Cancelar', () => terminarDibujo(false)), boton('ed-b ed-prim', 'Listo', () => terminarDibujo(true))); return;
    }
    const o = cv.getActiveObject();
    if (!o) {
      c.appendChild(bColor('Fondo', cv.backgroundColor, (v, vivo) => { cv.backgroundColor = v || '#ffffff'; cv.requestRenderAll(); if (!vivo) tocar(); }));
      c.appendChild(bPop(`${W} × ${H} px`, 'Tamaño personalizado', (p) => tamPersonal(p, true), 'ed-tam-b'));
      c.appendChild(boton('ed-b', 'Cambiar tamaño', () => abrirPanel('fondo')));
      return;
    }
    const t = o.type === 'activeSelection' ? 'multi' : o.type === 'image' ? 'img' : o.type === 'textbox' ? 'texto' : o.insignia ? 'insignia' : o.area ? 'area' : o.icono ? 'icono' : o.linea || o.type === 'line' ? 'linea' : o.dibujo ? 'dibujo' : o.type === 'group' ? 'grupo' : 'forma';
    if (o.bloq) { c.appendChild(el('span', 'ed-ctx-t', 'Bloqueado')); c.appendChild(boton('ed-b', svg(ICO.abierto) + 'Desbloquear', () => bloquear(o))); return; }
    if (t === 'img') {
      c.appendChild(boton('ed-b', svg(ICO.ajustes) + 'Ajustes', () => abrirPanel('ajustes')));
      c.appendChild(boton('ed-b', svg(ICO.varita) + 'Mejorar', () => { aplicarAjustes(o, FILTROS[1][1], true); if (panelAct === 'ajustes') setTimeout(pintarPanel, 30); }));
      c.appendChild(boton('ed-b ed-b4k', svg(ICO.varita) + '4K', () => mejorar4k(o), 'Mejorar la resolución a 4K con IA'));
      c.appendChild(boton('ed-b', svg(ICO.recortar) + 'Recortar', () => empezarRecorte(o)));
      c.appendChild(bPop(svg(ICO.voltear) + 'Voltear', 'Voltear', (p) => { p.appendChild(boton('ed-b ed-ancho', 'Horizontal', () => cambiar(o, { flipX: !o.flipX }))); p.appendChild(boton('ed-b ed-ancho', 'Vertical', () => cambiar(o, { flipY: !o.flipY }))); }));
      c.appendChild(boton('ed-b', 'Reemplazar', () => abrirPanel('fotos')));
      c.appendChild(boton('ed-b', 'Usar de fondo', () => { cubrir(o, W, H); o.set({ left: 0, top: 0, angle: 0 }); o.setCoords(); cv.sendToBack(o); cv.requestRenderAll(); tocar(); }));
    }
    if (o.marco) { c.appendChild(boton('ed-b ed-prim', svg(ICO.fotos) + 'Poner una foto', () => abrirPanel('fotos'))); c.appendChild(bColor('Color', o.fill, (v, vivo) => cambiar(o, { fill: v }, vivo))); }
    if (t === 'texto') {
      c.appendChild(o.isEditing ? boton('ed-b ed-prim', svg(ICO.visto) + 'Listo', () => { o.exitEditing(); cv.requestRenderAll(); }) : boton('ed-b', svg(ICO.lapiz) + 'Editar texto', () => { o.enterEditing(); o.selectAll(); cv.requestRenderAll(); }, 'Editar texto (doble clic)'));
      const bf = boton('ed-b ed-fuente-b', `<span style="font-family:'${escH(o.fontFamily)}'">${escH(o.fontFamily)}</span> ▾`, null, 'Tipo de letra');
      bf.addEventListener('click', () => pop(bf, (p) => p.appendChild(listaFuentes(o.fontFamily, (f) => { cambiar(o, { fontFamily: f }); const sp = bf.querySelector('span'); sp.textContent = f; sp.style.fontFamily = `'${f}'`; })))); c.appendChild(bf);
      const tm = el('div', 'ed-num'), inp = el('input'); inp.type = 'number'; inp.min = 6; inp.max = 600; inp.value = Math.round(o.fontSize); inp.setAttribute('aria-label', 'Tamaño de letra');
      const fijar = (v) => { v = Math.max(6, Math.min(600, Math.round(v))); inp.value = v; cambiar(o, { fontSize: v }); };
      tm.append(boton('ed-b ed-ic', svg(ICO.menos), () => fijar(o.fontSize - Math.max(1, Math.round(o.fontSize * .08))), 'Más pequeño'), inp, boton('ed-b ed-ic', svg(ICO.mas), () => fijar(o.fontSize + Math.max(1, Math.round(o.fontSize * .08))), 'Más grande'));
      inp.addEventListener('change', () => fijar(Number(inp.value) || o.fontSize)); c.appendChild(tm);
      c.appendChild(bColor('Color', o.fill, (v, vivo) => cambiar(o, { fill: v }, vivo)));
      const tg = (html, ttl, on, fn) => { const b = boton('ed-b ed-ic ed-tg' + (on ? ' act' : ''), html, () => { fn(); pintarCtx(); }, ttl); return b; };
      c.appendChild(tg('<b>B</b>', 'Negrita', o.fontWeight === 'bold' || o.fontWeight >= 600, () => cambiar(o, { fontWeight: o.fontWeight === 'bold' || o.fontWeight >= 600 ? 'normal' : 'bold' })));
      c.appendChild(tg('<i>I</i>', 'Cursiva', o.fontStyle === 'italic', () => cambiar(o, { fontStyle: o.fontStyle === 'italic' ? 'normal' : 'italic' })));
      c.appendChild(tg('<u>U</u>', 'Subrayado', !!o.underline, () => cambiar(o, { underline: !o.underline })));
      const AL = ['left', 'center', 'right', 'justify'], ALI = { left: 'M4 6h16M4 10h10M4 14h16M4 18h10', center: 'M4 6h16M7 10h10M4 14h16M7 18h10', right: 'M4 6h16M10 10h10M4 14h16M10 18h10', justify: 'M4 6h16M4 10h16M4 14h16M4 18h16' };
      c.appendChild(boton('ed-b ed-ic', svg(ALI[o.textAlign] || ALI.left), () => { cambiar(o, { textAlign: AL[(AL.indexOf(o.textAlign) + 1) % 4] }); pintarCtx(); }, 'Alineación'));
      c.appendChild(boton('ed-b ed-ic', 'aA', () => { const up = o.text === o.text.toUpperCase(); cambiar(o, { text: up ? o.text.toLowerCase().replace(/(^|[.!?]\s+)(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : o.text.toUpperCase() }); }, 'Mayúsculas'));
      c.appendChild(bPop('Espaciado', 'Espaciado', (p) => { deslizador(p, 'Entre letras', -50, 800, 10, o.charSpacing || 0, (v) => cambiar(o, { charSpacing: v }, true)); deslizador(p, 'Entre líneas', .6, 2.5, .05, o.lineHeight || 1.16, (v) => cambiar(o, { lineHeight: v }, true), null, (v) => Number(v).toFixed(2)); }));
      c.appendChild(bPop('Efectos', 'Efectos', (p) => {
        const sh = !!o.shadow, st = !!(o.stroke && o.strokeWidth);
        p.appendChild(boton('ed-b ed-ancho' + (sh ? ' act' : ''), (sh ? '✓ ' : '') + 'Sombra', () => { cambiar(o, { shadow: sh ? null : new F.Shadow({ color: 'rgba(0,0,0,.5)', blur: o.fontSize * .18, offsetX: o.fontSize * .03, offsetY: o.fontSize * .06 }) }); cerrarPop(); }));
        p.appendChild(boton('ed-b ed-ancho' + (st ? ' act' : ''), (st ? '✓ ' : '') + 'Contorno', () => { cambiar(o, st ? { stroke: null, strokeWidth: 0 } : { stroke: NAVY, strokeWidth: Math.max(1, o.fontSize * .05), paintFirst: 'stroke', strokeLineJoin: 'round' }); cerrarPop(); }));
        if (st) { p.appendChild(el('b', 'ed-pop-t', 'Color del contorno')); paleta(p, colorDe(o.stroke), (v, vivo) => cambiar(o, { stroke: v }, vivo)); }
        p.appendChild(el('b', 'ed-pop-t', 'Fondo del texto')); paleta(p, colorDe(o.backgroundColor), (v, vivo) => cambiar(o, { backgroundColor: v }, vivo), true);
      }));
    }
    if (t === 'insignia') {
      const inp = el('input', 'ed-txt-in'); inp.value = o.insignia.texto; inp.maxLength = 40; inp.setAttribute('aria-label', 'Texto de la etiqueta');
      let g = o; inp.addEventListener('change', () => { if (inp.value.trim()) g = rehacerInsignia(g, { texto: inp.value.trim() }); }); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); });
      c.appendChild(inp);
      c.appendChild(bColor('Fondo', o.insignia.fondo, (v, vivo) => { if (vivo) return; g = rehacerInsignia(g, { fondo: v || 'rgba(0,0,0,0)' }); }, true));
      c.appendChild(bColor('Letra', o.insignia.color, (v, vivo) => { if (vivo) return; g = rehacerInsignia(g, { color: v }); }));
      const bf = boton('ed-b ed-fuente-b', `<span style="font-family:'${escH(o.insignia.font)}'">${escH(o.insignia.font)}</span> ▾`, null, 'Tipo de letra');
      bf.addEventListener('click', () => pop(bf, (p) => p.appendChild(listaFuentes(o.insignia.font, (f) => { g = rehacerInsignia(g, { font: f, cs: f === 'Bebas Neue' ? 40 : 0 }); })))); c.appendChild(bf);
    }
    if (t === 'area') {
      const ar = o.area;
      c.appendChild(bColor('Color', ar.c, (v, vivo) => { if (!v) return; o.area = { ...ar, c: v }; cambiar(o, { stroke: v, fill: hexA(v, ar.a) }, vivo); }));
      c.appendChild(bPop('Relleno', 'Relleno', (p) => deslizador(p, 'Transparencia del relleno', 0, 90, 5, Math.round(ar.a * 100), (v) => { o.area = { ...o.area, a: v / 100 }; cambiar(o, { fill: hexA(o.area.c, v / 100) }, true); }, null, (v) => v + '%')));
      c.appendChild(bPop('Borde', 'Borde', (p) => { const sw0 = o.strokeWidth || 4;
        deslizador(p, 'Grosor', 0, 40, 1, Math.round(sw0), (v) => cambiar(o, { strokeWidth: v, strokeDashArray: o.area.d ? [v * 3, v * 2] : null }, true));
        p.appendChild(boton('ed-b ed-ancho', o.area.d ? 'Borde continuo' : 'Borde discontinuo', () => { o.area = { ...o.area, d: !o.area.d }; cambiar(o, { strokeDashArray: o.area.d ? [o.strokeWidth * 3, o.strokeWidth * 2] : null }); cerrarPop(); })); }));
      if (o.type === 'polygon') c.appendChild(boton('ed-b' + (modo === 'puntos' ? ' act' : ''), modo === 'puntos' ? 'Listo' : 'Mover esquinas', () => (modo === 'puntos' ? salirPuntos() : empezarPuntos(o))));
      if (!o.bloq) c.appendChild(bPop('Subdividir', 'Subdividir en lotes', (p) => popSubdividir(p, o)));
    }
    if (t === 'forma') {
      if (o.fill !== '' || o.type !== 'rect') c.appendChild(bColor('Relleno', o.fill, (v, vivo) => cambiar(o, { fill: v }, vivo), true));
      c.appendChild(bPop('Borde', 'Borde', (p) => { paleta(p, colorDe(o.stroke), (v, vivo) => cambiar(o, { stroke: v, strokeWidth: o.strokeWidth || Math.max(2, 6 * u()) }, vivo), true); deslizador(p, 'Grosor', 0, 60, 1, Math.round(o.strokeWidth || 0), (v) => cambiar(o, { strokeWidth: v }, true));
        p.appendChild(boton('ed-b ed-ancho', o.strokeDashArray ? 'Borde continuo' : 'Borde discontinuo', () => { cambiar(o, { strokeDashArray: o.strokeDashArray ? null : [(o.strokeWidth || 4) * 3, (o.strokeWidth || 4) * 2] }); cerrarPop(); })); }));
      if (o.type === 'rect') c.appendChild(bPop('Esquinas', 'Esquinas redondeadas', (p) => deslizador(p, 'Redondeo', 0, Math.round(Math.min(o.width, o.height) / 2), 1, Math.round(o.rx || 0), (v) => cambiar(o, { rx: v, ry: v }, true))));
    }
    if (t === 'linea' || t === 'icono') {
      c.appendChild(bColor('Color', o.stroke, (v, vivo) => cambiar(o, { stroke: v }, vivo)));
      c.appendChild(bPop('Grosor', 'Grosor', (p) => deslizador(p, 'Grosor', t === 'icono' ? .5 : 1, t === 'icono' ? 4 : 60, t === 'icono' ? .1 : 1, o.strokeWidth, (v) => cambiar(o, { strokeWidth: v }, true), null, (v) => Number(v).toFixed(t === 'icono' ? 1 : 0))));
      if (t === 'linea') c.appendChild(boton('ed-b', o.strokeDashArray ? 'Continua' : 'Discontinua', () => { cambiar(o, { strokeDashArray: o.strokeDashArray ? null : [o.strokeWidth * 2.5, o.strokeWidth * 2] }); pintarCtx(); }));
    }
    if (t === 'dibujo') {
      const trazos = o.type === 'group' ? o.getObjects() : [o];
      c.appendChild(bColor('Color', trazos[0] && trazos[0].stroke, (v, vivo) => { if (!v) return; trazos.forEach((x) => x.set({ stroke: v })); o.dirty = true; cv.requestRenderAll(); if (!vivo) tocar(); }));
      c.appendChild(bPop('Grosor', 'Grosor del trazo', (p) => deslizador(p, 'Grosor', 1, 80, 1, Math.round((trazos[0] && trazos[0].strokeWidth) || 8), (v) => { trazos.forEach((x) => x.set({ strokeWidth: v })); o.set({ objectCaching: false }); o.dirty = true; cv.requestRenderAll(); })));
    }
    if (t === 'grupo') c.appendChild(boton('ed-b', 'Desagrupar', () => { o.toActiveSelection(); cv.requestRenderAll(); tocar(); pintarCtx(); }));
    if (t === 'multi') {
      c.appendChild(bPop(svg(ICO.alinear) + 'Alinear', 'Alinear', (p) => [['Izquierda', 'l'], ['Centro', 'c'], ['Derecha', 'r'], ['Arriba', 't'], ['Medio', 'm'], ['Abajo', 'b']].forEach(([n, k]) => p.appendChild(boton('ed-b ed-ancho', n, () => alinear(k))))));
      c.appendChild(boton('ed-b', 'Agrupar', () => { o.toGroup(); cv.requestRenderAll(); tocar(); pintarCtx(); }));
    }
    c.appendChild(sep());
    c.appendChild(bPop('Transparencia', 'Transparencia', (p) => deslizador(p, 'Opacidad', 0, 100, 1, Math.round((o.opacity == null ? 1 : o.opacity) * 100), (v) => cambiar(o, { opacity: v / 100 }, true), null, (v) => v + '%')));
    c.appendChild(bPop(svg(ICO.capas) + 'Posición', 'Posición', (p) => {
      [['Al frente', () => cv.bringToFront(o)], ['Adelante', () => cv.bringForward(o)], ['Atrás', () => cv.sendBackwards(o)], ['Al fondo', () => cv.sendToBack(o)]].forEach(([n, fn]) => p.appendChild(boton('ed-b ed-ancho', n, () => { fn(); cv.requestRenderAll(); tocar(); })));
      p.appendChild(boton('ed-b ed-ancho', svg(ICO.capas) + 'Ver todas las capas', () => { cerrarPop(); abrirPanel('capas'); }));
      p.appendChild(el('b', 'ed-pop-t', 'En la hoja'));
      [['Centrar horizontal', 'h'], ['Centrar vertical', 'v'], ['Centrar en la hoja', 'hv']].forEach(([n, k]) => p.appendChild(boton('ed-b ed-ancho', n, () => { const cc = o.getCenterPoint(); o.setPositionByOrigin(new F.Point(k.includes('h') ? W / 2 : cc.x, k.includes('v') ? H / 2 : cc.y), 'center', 'center'); o.setCoords(); cv.requestRenderAll(); tocar(); })));
    }));
    c.appendChild(boton('ed-b ed-ic', svg(ICO.duplicar), duplicar, 'Duplicar (⌘D)'));
    if (t !== 'multi') c.appendChild(boton('ed-b ed-ic', svg(ICO.candado), () => bloquear(o), 'Bloquear'));
    c.appendChild(boton('ed-b ed-ic ed-rojo', svg(ICO.borrar), borrarSel, 'Eliminar (Supr)'));
  }
  // A locked layer can't move, resize, rotate, be edited, restyled, cropped, replaced, reordered or deleted until it is unlocked.
  function fijarBloqueo(o, b) {
    if (b && o.isEditing) o.exitEditing();
    o.bloq = b || undefined;
    o.set({ lockMovementX: b, lockMovementY: b, lockScalingX: b, lockScalingY: b, lockRotation: b, lockSkewingX: b, lockSkewingY: b, hasControls: !b, hoverCursor: b ? 'default' : null });
    if (o.type === 'textbox' || o.type === 'i-text') o.editable = !b;
  }
  function bloquear(o) {
    if (modo === 'puntos' && dib && dib.obj === o) salirPuntos();
    fijarBloqueo(o, !o.bloq); cv.requestRenderAll(); tocar(); pintarCtx();
  }
  const avisoBloq = () => ctx.msg('Esa capa está bloqueada. Desbloquéala con el candado para cambiarla.');
  function alinear(k) {
    const sel = cv.getActiveObject(); if (!sel || sel.type !== 'activeSelection') return; const objs = sel.getObjects().slice(); cv.discardActiveObject();
    const bs = objs.map((o) => o.getBoundingRect(true, true)), L = Math.min(...bs.map((b) => b.left)), R = Math.max(...bs.map((b) => b.left + b.width)), T = Math.min(...bs.map((b) => b.top)), B = Math.max(...bs.map((b) => b.top + b.height));
    objs.forEach((o, i) => { const b = bs[i]; let dx = 0, dy = 0;
      if (k === 'l') dx = L - b.left; if (k === 'r') dx = R - b.left - b.width; if (k === 'c') dx = (L + R) / 2 - b.left - b.width / 2;
      if (k === 't') dy = T - b.top; if (k === 'b') dy = B - b.top - b.height; if (k === 'm') dy = (T + B) / 2 - b.top - b.height / 2;
      o.set({ left: o.left + dx, top: o.top + dy }); o.setCoords(); });
    cv.setActiveObject(new F.ActiveSelection(objs, { canvas: cv })); cv.requestRenderAll(); tocar();
  }
  function borrarSel() {
    const todos = cv.getActiveObjects(), objs = todos.filter((o) => !o.bloq); if (!objs.length) { if (todos.length) avisoBloq(); return; }
    if (modo === 'puntos') salirPuntos(); cv.discardActiveObject(); objs.forEach((o) => cv.remove(o)); cv.requestRenderAll(); pintarCtx();
  }
  function pegar(fuente, dx) {
    fuente.clone((c) => {
      cv.discardActiveObject(); c.set({ left: c.left + dx, top: c.top + dx, evented: true });
      if (c.type === 'activeSelection') { c.canvas = cv; c.forEachObject((o) => cv.add(o)); c.setCoords(); } else cv.add(c);
      cv.setActiveObject(c); cv.requestRenderAll();
    }, PROPS);
  }
  function duplicar() { const a = cv.getActiveObject(); if (a) pegar(a, 24 * u()); }

  // ───────── Keyboard, paste, files ─────────
  const activo = () => document.body.dataset.vista === 'foto' && !$('#ed-app').hidden && cv;
  window.addEventListener('keydown', (e) => {
    if (!activo()) return; const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (document.querySelector('dialog[open]')) return;
    const a = cv.getActiveObject(), cmd = e.metaKey || e.ctrlKey, k = (e.key || '').toLowerCase();
    if (a && a.isEditing) return;
    let hecho = true;
    if (cmd && k === 'z') deshacer(e.shiftKey ? 1 : -1);
    else if (cmd && k === 'y') deshacer(1);
    else if (cmd && k === 'd') duplicar();
    else if (cmd && k === 'c') { if (a) a.clone((c) => { portapapeles = c; }, PROPS); else hecho = false; }
    else if (cmd && k === 'v') hecho = false; // handled by the paste event (images) or below
    else if (cmd && k === 'a') { cv.discardActiveObject(); const objs = cv.getObjects().filter((o) => o.selectable !== false && o.visible !== false && !o.excludeFromExport); if (objs.length) cv.setActiveObject(new F.ActiveSelection(objs, { canvas: cv })); cv.requestRenderAll(); }
    else if (cmd && a && a.bloq && (e.code === 'BracketRight' || e.code === 'BracketLeft')) avisoBloq();
    else if (cmd && a && (e.code === 'BracketRight' || e.code === 'BracketLeft')) { const arriba = e.code === 'BracketRight'; if (e.altKey) { if (arriba) cv.bringToFront(a); else cv.sendToBack(a); } else if (arriba) cv.bringForward(a); else cv.sendBackwards(a); cv.requestRenderAll(); tocar(); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { if (a) borrarSel(); else hecho = false; }
    else if (e.key === 'Escape') { if (modo) salirModos(); else if (a) { cv.discardActiveObject(); cv.requestRenderAll(); } else hecho = false; }
    else if (e.key === 'Enter' && modo === 'area') terminarArea();
    else if (e.key === 'Enter' && modo === 'recorte') terminarRecorte(true);
    else if (/^Arrow/.test(e.key) && a && !a.bloq) { const d = (e.shiftKey ? 10 : 1) / Math.max(z, .25); a.set({ left: a.left + (e.key === 'ArrowLeft' ? -d : e.key === 'ArrowRight' ? d : 0), top: a.top + (e.key === 'ArrowUp' ? -d : e.key === 'ArrowDown' ? d : 0) }); a.setCoords(); cv.requestRenderAll(); tocar(); }
    else hecho = false;
    if (hecho) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
  }, true);
  document.addEventListener('paste', async (e) => {
    if (!activo()) return; const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA)$/.test(t.tagName))) return;
    const fs = [...(e.clipboardData ? e.clipboardData.files : [])].filter((f) => /^image\//.test(f.type));
    if (fs.length) { e.preventDefault(); for (const f of fs) { const r = await subirArchivo(f); if (r) agregarImagen(r.url); } return; }
    if (portapapeles) { e.preventDefault(); pegar(portapapeles, 24 * u()); }
  });
  $('#ed-file').addEventListener('change', async () => { const fs = [...$('#ed-file').files]; $('#ed-file').value = ''; let k = 0; for (const f of fs) { const r = await subirArchivo(f); if (!r) continue; const s = cv.getActiveObject(); if (k === 0 && s && (s.type === 'image' || s.marco) && !s.bloq) reemplazar(s, r.url); else agregarImagen(r.url, { x: W / 2 + k * 30 * u(), y: H / 2 + k * 30 * u() }); k++; } });

  // ───────── Download / share / save to a property ─────────
  async function exportar(tipo) {
    salirModos(); const a = cv.getActiveObject(); cv.discardActiveObject(); cv.renderAll();
    // Export at up to 2× the page size (max 3840 px) so text, lines and shapes stay sharp on large and retina screens (the web).
    const k = Math.max(1, Math.min(2, 3840 / Math.max(W, H)));
    try { const c = cv.toCanvasElement(k / z, { left: ox, top: oy, width: W * z, height: H * z }); return await new Promise((ok) => c.toBlob(ok, tipo, .95)); }
    catch (e) { ctx.msg('No se pudo exportar: una de las imágenes no permite descargarse.', true); return null; }
    finally { if (a) { cv.setActiveObject(a); cv.requestRenderAll(); } }
  }
  const nombreArch = (ext) => ((dis && dis.nombre) || 'diseno').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) + '.' + ext;
  async function descargar(tipo, ext) { const b = await exportar(tipo); if (!b) return; const u2 = URL.createObjectURL(b), l = el('a'); l.href = u2; l.download = nombreArch(ext); document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u2), 4000); }
  // Replace the property's original photo with this design (no download / upload by hand).
  function origenProbable() {
    if (dis.origen && props().some((x) => x.id === dis.origen.p)) return dis.origen;
    const srcs = cv.getObjects().filter((o) => o.type === 'image').map((o) => o.getSrc && o.getSrc());
    for (const x of props()) for (const f of x.fotos || []) if (srcs.includes(f.url)) return { p: x.id, u: f.url };
    return null;
  }
  async function editarOtra(x, f, a) {
    cerrarPop(); try { guardarYa(); } catch (e) {} est('Abriendo la foto…');
    const d = await medir(f.url); await editarFoto(f.url, d[0], d[1], nomProp(x), x.id); est('');
    const im = cv.getActiveObject(); if (a && im && im.type === 'image') { aplicarAjustes(im, a, true); try { abrirPanel('ajustes'); } catch (e) {} }
    ctx.msg('Edita esta foto y luego usa «Reemplazar en la propiedad» para guardarla.');
  }
  const botonEditar = (fn) => { const e = el('span', 'ed-mini-ed', '✎'); e.title = 'Editar solo esta foto'; e.setAttribute('role', 'button'); e.addEventListener('click', (ev) => { ev.stopPropagation(); ev.preventDefault(); fn(); }); return e; };
  $('#ed-reemp').addEventListener('click', () => pop($('#ed-reemp'), (p) => {
    const ps = props(); p.appendChild(el('b', 'ed-pop-t', 'Reemplazar una foto de la propiedad'));
    if (!ps.length) { p.appendChild(el('p', 'ed-nota', 'Aún no tienes propiedades.')); return; }
    let sel = origenProbable() || { p: (ps.find((x) => (x.fotos || []).length) || ps[0]).id, u: '' };
    const s = el('select', 'ed-sel'); s.innerHTML = ps.map((x) => `<option value="${escH(x.id)}">${escH(nomProp(x))}</option>`).join(''); s.value = sel.p; p.appendChild(s);
    const g = el('div', 'ed-grid-f ed-reemp-g'), ok = boton('ed-b ed-prim ed-ancho', 'Reemplazar foto', null), nota = el('p', 'ed-nota', 'Toca la foto que quieres cambiar por este diseño. La original se reemplaza en la propiedad (y en la web si está publicada).');
    const pintar = () => { const x = ps.find((q) => q.id === s.value); g.innerHTML = ''; const fs = (x && x.fotos) || [];
      if (!fs.some((f) => f.url === sel.u)) sel.u = ''; if (!fs.length) g.appendChild(el('p', 'ed-nota', 'Esta propiedad no tiene fotos.'));
      fs.forEach((f) => { const b = boton('ed-mini' + (f.url === sel.u ? ' act' : ''), `<img src="${escH(f.url)}" alt="" loading="lazy">`, () => { sel.u = f.url; pintar(); }); g.appendChild(b); }); ok.disabled = !sel.u; };
    s.addEventListener('change', () => { sel = { p: s.value, u: '' }; pintar(); });
    ok.addEventListener('click', async () => {
      const id = sel.p, vieja = sel.u; if (!id || !vieja) return; cerrarPop(); est('Reemplazando la foto…');
      const b = await exportar('image/jpeg'); if (!b) { est(''); return; }
      try { const r = await ctx.subir(b, nombreArch('jpg')); await ctx.reemplazarFoto(id, vieja, { url: r.url, ruta: r.ruta }); dis.origen = { p: id, u: r.url }; est('Foto reemplazada ✓'); ctx.msg('Listo: la foto de la propiedad se reemplazó por este diseño.'); sucio = true; guardar(); }
      catch (e) { est(''); ctx.msg('No se pudo reemplazar la foto. Revisa tu internet e inténtalo otra vez.', true); }
    });
    // Apply the same color adjustments as the main (edited) photo to the property's other photos.
    const aj = ajustesPrincipal(), rc = recortePrincipal(), usar = { c: !!aj, r: !!rc }, sep = el('hr', 'ed-aj-sep'), ta = el('b', 'ed-pop-t', 'Aplicar a las demás fotos'), caja = el('div');
    const pintarAj = () => { caja.innerHTML = ''; const x = ps.find((q) => q.id === s.value), fs = ((x && x.fotos) || []).filter((f) => f && f.url && f.url !== sel.u && f.url !== (dis.origen && dis.origen.u));
      if (!aj && !rc) { caja.appendChild(el('p', 'ed-nota', 'La foto principal no tiene ajustes de color ni recorte todavía. Ajústala en <b>Ajustes</b> o recórtala y vuelve aquí. También puedes tocar ✎ para editar una foto por separado.'));
        if (fs.length) { const g2 = el('div', 'ed-grid-f ed-reemp-g ed-aj-g'); fs.forEach((f) => { const b = boton('ed-mini', `<img src="${escH(f.url)}" alt="" loading="lazy">`, () => editarOtra(x, f, null), 'Editar esta foto'); b.appendChild(botonEditar(() => editarOtra(x, f, null))); g2.appendChild(b); }); caja.appendChild(g2); }
        return; }
      const chk = (k, html) => { const lb = el('label', 'ed-chk', `<input type="checkbox" ${usar[k] ? 'checked' : ''}> ${html}`); lb.querySelector('input').addEventListener('change', (e) => { usar[k] = e.target.checked; refr(); }); caja.appendChild(lb); };
      if (aj) chk('c', 'Color: ' + escH(resumenAj(aj)));
      if (rc) chk('r', `Recorte igual (${Math.round(rc.w * 100)}% × ${Math.round(rc.h * 100)}% de la foto)`);
      if (!fs.length) { caja.appendChild(el('p', 'ed-nota', 'No hay otras fotos en esta propiedad.')); return; }
      const marc = new Set(fs.map((f) => f.url)), ga = el('div', 'ed-grid-f ed-reemp-g ed-aj-g'), fila = el('div', 'ed-aj-fila'), cnt = el('span'), tog = boton('', '', null), ap = boton('ed-b ed-prim ed-ancho', '', null);
      const refr = () => { [...ga.children].forEach((b) => { const on = marc.has(b.dataset.u); b.classList.toggle('chk', on); b.classList.toggle('nochk', !on); }); cnt.textContent = marc.size + ' de ' + fs.length + ' seleccionadas'; tog.textContent = marc.size === fs.length ? 'Quitar todas' : 'Seleccionar todas'; ap.textContent = marc.size ? `Aplicar a ${marc.size} foto${marc.size > 1 ? 's' : ''}` : 'Elige las fotos'; ap.disabled = !marc.size || !(usar.c || usar.r); };
      fs.forEach((f) => { const b = boton('ed-mini', `<img src="${escH(f.url)}" alt="" loading="lazy">`, () => { marc.has(f.url) ? marc.delete(f.url) : marc.add(f.url); refr(); }); b.dataset.u = f.url; b.appendChild(botonEditar(() => editarOtra(x, f, usar.c ? aj : null))); ga.appendChild(b); });
      tog.addEventListener('click', () => { if (marc.size === fs.length) marc.clear(); else fs.forEach((f) => marc.add(f.url)); refr(); });
      ap.addEventListener('click', () => { const id = s.value, urls = fs.map((f) => f.url).filter((u2) => marc.has(u2)); cerrarPop(); aplicarAjustesA(id, urls, usar.c ? aj : null, usar.r ? rc : null); });
      fila.append(cnt, tog); caja.append(fila, ga, el('p', 'ed-nota', 'Las fotos originales se cambian en la propiedad (y en la web si está publicada). Toca ✎ en una foto para editarla por separado, con estos ajustes como punto de partida.'), ap); refr(); };
    s.addEventListener('change', pintarAj); g.addEventListener('click', () => setTimeout(pintarAj, 0));
    pintar(); p.append(g, nota, ok, sep, ta, caja); pintarAj();
  }));
  // Adjustments of the main photo: the selected image, else the biggest image on the page that has adjustments.
  function ajustesPrincipal() {
    const vacio = (a) => !a || !Object.keys(a).some((k) => a[k]), act = cv.getActiveObject();
    if (act && act.type === 'image' && !vacio(act.ajustes)) return { ...act.ajustes };
    const ims = cv.getObjects().filter((o) => o.type === 'image' && !vacio(o.ajustes)).sort((a, b) => b.getScaledWidth() * b.getScaledHeight() - a.getScaledWidth() * a.getScaledHeight());
    return ims.length ? { ...ims[0].ajustes } : null;
  }
  // Crop of the main photo as fractions of the original, to repeat it on the other photos.
  function recortePrincipal() {
    const act = cv.getActiveObject(), conR = (o) => { const e = o.getElement && o.getElement(); if (!e) return null; const NW = e.naturalWidth || e.width, NH = e.naturalHeight || e.height; if (!NW || !NH) return null; const r = { x: (o.cropX || 0) / NW, y: (o.cropY || 0) / NH, w: o.width / NW, h: o.height / NH }; return r.w < .995 || r.h < .995 ? r : null; };
    if (act && act.type === 'image' && conR(act)) return conR(act);
    const ims = cv.getObjects().filter((o) => o.type === 'image' && conR(o)).sort((a, b) => b.getScaledWidth() * b.getScaledHeight() - a.getScaledWidth() * a.getScaledHeight());
    return ims.length ? conR(ims[0]) : null;
  }
  function resumenAj(a) {
    const n = Object.fromEntries(AJ.map(([k, t]) => [k, t])), out = [];
    const f = FILTROS.find(([, v]) => Object.keys(v).length && Object.keys({ ...v, ...a }).every((k) => (v[k] || 0) === (a[k] || 0)));
    if (f) return f[0].replace(/^\W+\s*/, '');
    AJ.forEach(([k]) => { if (a[k]) out.push(n[k] + ' ' + (a[k] > 0 ? '+' : '') + a[k]); });
    if (a.bn) out.push('Blanco y negro'); if (a.sepia) out.push('Sepia');
    return out.join(', ');
  }
  // Load a photo, apply the filters at up to 2048 px (WebGL texture limit), export JPEG.
  async function fotoConAjustes(url, a, rc) {
    const im0 = await imgP(url); if (!im0) throw new Error('carga');
    const el0 = im0.getElement(), W0 = el0.naturalWidth || el0.width, H0 = el0.naturalHeight || el0.height, sx = rc ? Math.round(rc.x * W0) : 0, sy = rc ? Math.round(rc.y * H0) : 0, w0 = rc ? Math.max(1, Math.round(rc.w * W0)) : W0, h0 = rc ? Math.max(1, Math.round(rc.h * H0)) : H0, k = Math.min(1, 2048 / Math.max(w0, h0));
    const c0 = document.createElement('canvas'); c0.width = Math.round(w0 * k); c0.height = Math.round(h0 * k); c0.getContext('2d').drawImage(el0, sx, sy, w0, h0, 0, 0, c0.width, c0.height);
    if (!a) { const b0 = await new Promise((ok) => c0.toBlob(ok, 'image/jpeg', .92)); if (!b0) throw new Error('blob'); return b0; }
    const im = new F.Image(c0); im.filters = filtrosDe(a); im.applyFilters();
    const fuera = im.getElement(), c1 = document.createElement('canvas'); c1.width = c0.width; c1.height = c0.height; c1.getContext('2d').drawImage(fuera, 0, 0, c1.width, c1.height);
    const b = await new Promise((ok) => c1.toBlob(ok, 'image/jpeg', .92)); if (!b) throw new Error('blob'); return b;
  }
  async function aplicarAjustesA(id, urls, a, rc) {
    const cambios = []; let mal = 0;
    for (let i = 0; i < urls.length; i++) {
      est(`Aplicando ajustes… ${i + 1} de ${urls.length}`);
      try { const b = await fotoConAjustes(urls[i], a, rc), r = await ctx.subir(b, nombreArch('jpg').replace(/\.jpg$/, `-color-${i + 1}.jpg`)); cambios.push({ vieja: urls[i], f: { url: r.url, ruta: r.ruta } }); } catch (e) { mal++; }
    }
    try {
      if (cambios.length) { if (ctx.reemplazarFotos) await ctx.reemplazarFotos(id, cambios); else for (const c of cambios) await ctx.reemplazarFoto(id, c.vieja, c.f); }
      est(cambios.length ? 'Ajustes aplicados ✓' : '');
      if (!mal) ctx.msg(`Listo: se aplicaron los cambios a ${cambios.length} foto${cambios.length > 1 ? 's' : ''} de la propiedad.`);
      else ctx.msg(`Se aplicaron a ${cambios.length} foto${cambios.length === 1 ? '' : 's'}; ${mal} no se pudo${mal > 1 ? 'eron' : ''} procesar.`, true);
    } catch (e) { est(''); ctx.msg('No se pudieron guardar las fotos en la propiedad. Revisa tu internet e inténtalo otra vez.', true); }
  }
  $('#ed-desc').addEventListener('click', () => pop($('#ed-desc'), (p) => {
    p.appendChild(el('b', 'ed-pop-t', 'Descargar'));
    p.appendChild(boton('ed-b ed-ancho ed-izq', 'Imagen JPG <small>para redes</small>', () => { cerrarPop(); descargar('image/jpeg', 'jpg'); }));
    p.appendChild(boton('ed-b ed-ancho ed-izq', 'Imagen PNG <small>mejor calidad</small>', () => { cerrarPop(); descargar('image/png', 'png'); }));
    if (navigator.canShare && navigator.canShare({ files: [new File([new Blob(['x'], { type: 'image/jpeg' })], 'x.jpg', { type: 'image/jpeg' })] })) {
      p.appendChild(boton('ed-b ed-ancho ed-izq', 'Compartir… <small>WhatsApp, Instagram, Fotos</small>', async () => { cerrarPop(); const b = await exportar('image/jpeg'); if (!b) return; try { await navigator.share({ files: [new File([b], nombreArch('jpg'), { type: 'image/jpeg' })], title: dis.nombre }); } catch (e) {} }));
    }
    const ps = props(); if (!ps.length) return;
    p.appendChild(el('b', 'ed-pop-t', 'Guardar en una propiedad'));
    const s = el('select', 'ed-sel'); s.innerHTML = ps.map((x) => `<option value="${escH(x.id)}">${escH(nomProp(x))}</option>`).join(''); if (ps.some((x) => x.id === plantillaProp)) s.value = plantillaProp; p.appendChild(s);
    p.appendChild(boton('ed-b ed-prim ed-ancho', 'Agregar a sus fotos', async () => {
      const id = s.value; cerrarPop(); est('Guardando en la propiedad…'); const b = await exportar('image/jpeg'); if (!b) { est(''); return; }
      try { const r = await ctx.subir(b, nombreArch('jpg')); await ctx.agregarFoto(id, { url: r.url, ruta: r.ruta }); est('Agregada a la propiedad ✓'); ctx.msg('El diseño se agregó a las fotos de la propiedad.'); }
      catch (e) { est(''); ctx.msg('No se pudo guardar en la propiedad. Revisa tu internet.', true); }
    }));
  }));
}
