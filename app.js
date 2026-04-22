const express = require('express');
const app = express();
const PORT = 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Datos en memoria (simulando una base de datos) ──────────
let tareas = [
  { id: 1, titulo: 'Diseñar interfaz', completada: true, prioridad: 'alta', fecha: '2025-01-10' },
  { id: 2, titulo: 'Configurar servidor', completada: true, prioridad: 'media', fecha: '2025-01-12' },
  { id: 3, titulo: 'Implementar autenticación', completada: false, prioridad: 'alta', fecha: '2025-01-15' },
  { id: 4, titulo: 'Tests unitarios', completada: false, prioridad: 'baja', fecha: '2025-01-18' },
  { id: 5, titulo: 'Despliegue en producción', completada: false, prioridad: 'alta', fecha: '2025-01-22' },
  { id: 6, titulo: 'Documentar API', completada: false, prioridad: 'media', fecha: '2025-01-25' },
];
let nextId = 7;

let mensajesContacto = [];
let visitas = { total: 1247, hoy: 83, activas: 12 };

// ─── Estilos CSS embebidos (profesional, sin dependencias) ───
const CSS = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#0a0a0f;--bg2:#12121a;--bg3:#1a1a28;--card:#16161f;
  --border:#2a2a3a;--text:#e8e8f0;--text2:#8888a0;--text3:#55556a;
  --accent:#00e89d;--accent2:#00c483;--accent-glow:rgba(0,232,157,.15);
  --danger:#ff4466;--warning:#ffaa22;--info:#3399ff;
  --radius:12px;--radius-sm:8px;--shadow:0 4px 24px rgba(0,0,0,.4);
  --transition:all .3s cubic-bezier(.4,0,.2,1);
}
[data-theme="light"]{
  --bg:#f0f0f5;--bg2:#e8e8f0;--bg3:#dddde8;--card:#ffffff;
  --border:#c8c8d8;--text:#1a1a28;--text2:#555570;--text3:#8888a0;
  --shadow:0 4px 24px rgba(0,0,0,.08);
}
html{scroll-behavior:smooth}
body{
  font-family:'Segoe UI',system-ui,-apple-system,sans-serif;
  background:var(--bg);color:var(--text);line-height:1.6;
  min-height:100vh;transition:var(--transition);overflow-x:hidden;
}
/* Fondo animado */
.bg-mesh{
  position:fixed;inset:0;z-index:0;pointer-events:none;
  background:
    radial-gradient(ellipse 600px 400px at 20% 30%,rgba(0,232,157,.06),transparent),
    radial-gradient(ellipse 500px 500px at 80% 70%,rgba(51,153,255,.04),transparent),
    radial-gradient(ellipse 400px 300px at 50% 50%,rgba(255,68,102,.03),transparent);
  animation:meshDrift 20s ease-in-out infinite alternate;
}
@keyframes meshDrift{
  0%{transform:translate(0,0) scale(1)}
  50%{transform:translate(-30px,20px) scale(1.05)}
  100%{transform:translate(20px,-10px) scale(.98)}
}
/* Layout */
.container{max-width:1200px;margin:0 auto;padding:0 24px;position:relative;z-index:1}
/* Navbar */
nav{
  position:sticky;top:0;z-index:100;
  background:color-mix(in srgb,var(--bg) 80%,transparent);
  backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
  border-bottom:1px solid var(--border);
  padding:0 24px;transition:var(--transition);
}
.nav-inner{
  max-width:1200px;margin:0 auto;display:flex;
  align-items:center;justify-content:space-between;height:64px;
}
.logo{
  font-size:1.25rem;font-weight:800;letter-spacing:-.5px;
  background:linear-gradient(135deg,var(--accent),var(--info));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  background-clip:text;
}
.logo span{font-weight:400;opacity:.7;-webkit-text-fill-color:var(--text2)}
.nav-links{display:flex;gap:4px;align-items:center}
.nav-links a{
  padding:8px 16px;border-radius:var(--radius-sm);
  color:var(--text2);text-decoration:none;font-size:.875rem;
  font-weight:500;transition:var(--transition);position:relative;
}
.nav-links a:hover,.nav-links a.active{color:var(--text);background:var(--accent-glow)}
.nav-links a.active::after{
  content:'';position:absolute;bottom:2px;left:50%;transform:translateX(-50%);
  width:20px;height:2px;background:var(--accent);border-radius:2px;
}
.btn-icon{
  width:38px;height:38px;border:1px solid var(--border);border-radius:var(--radius-sm);
  background:var(--card);color:var(--text2);cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  transition:var(--transition);font-size:1.1rem;
}
.btn-icon:hover{border-color:var(--accent);color:var(--accent);background:var(--accent-glow)}
/* Hero */
.hero{
  padding:100px 0 80px;text-align:center;
  animation:fadeUp .8s ease-out;
}
@keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
.hero-badge{
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 16px 6px 8px;border-radius:999px;
  background:var(--accent-glow);border:1px solid rgba(0,232,157,.2);
  font-size:.8rem;color:var(--accent);font-weight:600;margin-bottom:24px;
}
.hero-badge .dot{
  width:8px;height:8px;border-radius:50%;background:var(--accent);
  animation:pulse 2s infinite;
}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}
.hero h1{
  font-size:clamp(2.5rem,6vw,4rem);font-weight:900;
  letter-spacing:-1.5px;line-height:1.1;margin-bottom:20px;
}
.hero h1 .gradient{
  background:linear-gradient(135deg,var(--accent),var(--info),var(--accent));
  background-size:200% 200%;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  background-clip:text;
  animation:gradientShift 4s ease-in-out infinite;
}
@keyframes gradientShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.hero p{font-size:1.15rem;color:var(--text2);max-width:560px;margin:0 auto 36px}
.hero-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
/* Botones */
.btn{
  display:inline-flex;align-items:center;gap:8px;
  padding:12px 28px;border-radius:var(--radius-sm);
  font-size:.9rem;font-weight:600;cursor:pointer;
  border:none;transition:var(--transition);text-decoration:none;
}
.btn-primary{
  background:linear-gradient(135deg,var(--accent),var(--accent2));
  color:#0a0a0f;box-shadow:0 4px 20px rgba(0,232,157,.3);
}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,232,157,.4)}
.btn-secondary{
  background:var(--card);color:var(--text);border:1px solid var(--border);
}
.btn-secondary:hover{border-color:var(--accent);background:var(--accent-glow)}
.btn-sm{padding:8px 16px;font-size:.8rem}
.btn-danger{background:rgba(255,68,102,.1);color:var(--danger);border:1px solid rgba(255,68,102,.2)}
.btn-danger:hover{background:rgba(255,68,102,.2)}
/* Stats */
.stats{
  display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:16px;padding:40px 0;
  animation:fadeUp .8s ease-out .2s both;
}
.stat-card{
  background:var(--card);border:1px solid var(--border);
  border-radius:var(--radius);padding:24px;
  transition:var(--transition);position:relative;overflow:hidden;
}
.stat-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:2px;
  background:linear-gradient(90deg,transparent,var(--accent),transparent);
  opacity:0;transition:var(--transition);
}
.stat-card:hover{transform:translateY(-4px);box-shadow:var(--shadow);border-color:rgba(0,232,157,.3)}
.stat-card:hover::before{opacity:1}
.stat-label{font-size:.8rem;color:var(--text3);text-transform:uppercase;letter-spacing:1px;font-weight:600}
.stat-value{font-size:2rem;font-weight:800;margin:4px 0;letter-spacing:-1px}
.stat-value.accent{color:var(--accent)}
.stat-change{font-size:.8rem;color:var(--accent2);font-weight:600}
.stat-change.down{color:var(--danger)}
/* Secciones */
.section{padding:60px 0}
.section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;flex-wrap:wrap;gap:16px}
.section-title{font-size:1.5rem;font-weight:800;letter-spacing:-.5px}
/* Grid de tarjetas */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:16px}
.card{
  background:var(--card);border:1px solid var(--border);
  border-radius:var(--radius);padding:24px;
  transition:var(--transition);animation:fadeUp .6s ease-out both;
}
.card:hover{border-color:rgba(0,232,157,.2);box-shadow:var(--shadow)}
/* Tareas */
.task-item{
  display:flex;align-items:center;gap:14px;
  padding:16px;border-radius:var(--radius-sm);
  background:var(--bg2);border:1px solid transparent;
  transition:var(--transition);margin-bottom:8px;
}
.task-item:hover{border-color:var(--border);background:var(--bg3)}
.task-check{
  width:22px;height:22px;border-radius:6px;border:2px solid var(--border);
  cursor:pointer;display:flex;align-items:center;justify-content:center;
  transition:var(--transition);flex-shrink:0;
}
.task-check:hover{border-color:var(--accent)}
.task-check.done{background:var(--accent);border-color:var(--accent)}
.task-check.done::after{content:'\\2713';color:#0a0a0f;font-size:.75rem;font-weight:800}
.task-info{flex:1;min-width:0}
.task-title{font-size:.9rem;font-weight:600;transition:var(--transition)}
.task-title.done{text-decoration:line-through;color:var(--text3)}
.task-meta{font-size:.75rem;color:var(--text3);margin-top:2px}
.priority-dot{
  width:8px;height:8px;border-radius:50%;flex-shrink:0;
}
.priority-dot.alta{background:var(--danger);box-shadow:0 0 8px rgba(255,68,102,.4)}
.priority-dot.media{background:var(--warning);box-shadow:0 0 8px rgba(255,170,34,.4)}
.priority-dot.baja{background:var(--accent);box-shadow:0 0 8px rgba(0,232,157,.4)}
.task-delete{
  width:30px;height:30px;border:none;border-radius:6px;
  background:transparent;color:var(--text3);cursor:pointer;
  display:flex;align-items:center;justify-content:center;
  transition:var(--transition);font-size:.9rem;
}
.task-delete:hover{background:rgba(255,68,102,.1);color:var(--danger)}
/* Formulario */
.form-group{margin-bottom:16px}
.form-group label{display:block;font-size:.8rem;font-weight:600;color:var(--text2);margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px}
.form-input{
  width:100%;padding:12px 16px;border-radius:var(--radius-sm);
  border:1px solid var(--border);background:var(--bg2);
  color:var(--text);font-size:.9rem;font-family:inherit;
  transition:var(--transition);outline:none;
}
.form-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-glow)}
.form-input::placeholder{color:var(--text3)}
select.form-input{cursor:pointer;appearance:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%238888a0' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 12px center;
}
textarea.form-input{resize:vertical;min-height:120px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
/* Gráficos canvas */
.chart-container{
  background:var(--card);border:1px solid var(--border);
  border-radius:var(--radius);padding:24px;position:relative;
}
.chart-container canvas{width:100%!important;height:auto!important}
/* Toast */
.toast-container{position:fixed;top:80px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px}
.toast{
  padding:14px 20px;border-radius:var(--radius-sm);
  background:var(--card);border:1px solid var(--border);
  color:var(--text);font-size:.875rem;font-weight:500;
  box-shadow:var(--shadow);display:flex;align-items:center;gap:10px;
  animation:toastIn .4s ease-out;min-width:280px;
  backdrop-filter:blur(10px);
}
.toast.success{border-left:3px solid var(--accent)}
.toast.error{border-left:3px solid var(--danger)}
.toast.info{border-left:3px solid var(--info)}
.toast-exit{animation:toastOut .3s ease-in forwards}
@keyframes toastIn{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
@keyframes toastOut{to{opacity:0;transform:translateX(60px)}}
/* Footer */
footer{
  border-top:1px solid var(--border);padding:40px 0;
  text-align:center;color:var(--text3);font-size:.85rem;
}
footer a{color:var(--accent);text-decoration:none}
/* Canvas de partículas */
#particles{position:fixed;inset:0;z-index:0;pointer-events:none}
/* Responsive */
@media(max-width:768px){
  .form-row{grid-template-columns:1fr}
  .grid{grid-template-columns:1fr}
  .nav-links a span{display:none}
  .hero{padding:60px 0 40px}
}
/* Scrollbar */
::-webkit-scrollbar{width:6px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:var(--border);border-radius:3px}
::-webkit-scrollbar-thumb:hover{background:var(--text3)}
/* Animación stagger para listas */
.task-item:nth-child(1){animation-delay:.05s}
.task-item:nth-child(2){animation-delay:.1s}
.task-item:nth-child(3){animation-delay:.15s}
.task-item:nth-child(4){animation-delay:.2s}
.task-item:nth-child(5){animation-delay:.25s}
.task-item:nth-child(6){animation-delay:.3s}
.task-item:nth-child(7){animation-delay:.35s}
.task-item:nth-child(8){animation-delay:.4s}
`;

// ─── JavaScript del cliente ──────────────────────────────────
const JS = `
// ─── Estado global ───────────────────────────────────────────
const state = { theme: localStorage.getItem('theme') || 'dark' };

// ─── Inicialización ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  aplicarTema(state.theme);
  initParticles();
  initNav();
  initGraficos();
});

// ─── Tema oscuro/claro ───────────────────────────────────────
function aplicarTema(t) {
  state.theme = t;
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
}
function toggleTema() {
  aplicarTema(state.theme === 'dark' ? 'light' : 'dark');
  // Redibujar gráficos con nuevos colores
  setTimeout(initGraficos, 50);
}

// ─── Navegación SPA-like ─────────────────────────────────────
function initNav() {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const href = a.getAttribute('href');
      if (href === '#') { toggleTema(); return; }
      navegarA(href);
    });
  });
}
function navegarA(ruta) {
  // Marcar activo
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.querySelector(\`.nav-links a[href="\${ruta}"]\`)?.classList.add('active');
  // Cargar sección
  fetch(ruta)
    .then(r => r.text())
    .then(html => {
      const main = document.getElementById('mainContent');
      if (main) {
        main.style.opacity = '0';
        main.style.transform = 'translateY(12px)';
        setTimeout(() => {
          main.innerHTML = html;
          main.style.transition = 'all .4s ease';
          main.style.opacity = '1';
          main.style.transform = 'translateY(0)';
          // Re-init componentes de la nueva sección
          initGraficos();
        }, 200);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ─── Toasts ──────────────────────────────────────────────────
function toast(msg, tipo = 'success') {
  const container = document.querySelector('.toast-container') || crearToastContainer();
  const el = document.createElement('div');
  el.className = \`toast \${tipo}\`;
  const icon = tipo === 'success' ? '✓' : tipo === 'error' ? '✕' : 'ℹ';
  el.innerHTML = \`<span style="font-weight:700">\${icon}</span> \${msg}\`;
  container.appendChild(el);
  setTimeout(() => { el.classList.add('toast-exit'); setTimeout(() => el.remove(), 300); }, 3500);
}
function crearToastContainer() {
  const c = document.createElement('div');
  c.className = 'toast-container';
  document.body.appendChild(c);
  return c;
}

// ─── Tareas ──────────────────────────────────────────────────
async function cargarTareas() {
  const res = await fetch('/api/tareas');
  const tareas = await res.json();
  const lista = document.getElementById('taskList');
  if (!lista) return;
  lista.innerHTML = tareas.length === 0
    ? '<p style="color:var(--text3);text-align:center;padding:40px">No hay tareas. Agrega una nueva.</p>'
    : tareas.map(t => \`
      <div class="task-item" style="animation:fadeUp .5s ease-out both">
        <div class="priority-dot \${t.prioridad}" title="\${t.prioridad}"></div>
        <div class="task-check \${t.completada ? 'done' : ''}" onclick="toggleTarea(\${t.id})"></div>
        <div class="task-info">
          <div class="task-title \${t.completada ? 'done' : ''}">\${t.titulo}</div>
          <div class="task-meta">\${t.fecha} · \${t.prioridad}</div>
        </div>
        <button class="task-delete" onclick="eliminarTarea(\${t.id})" title="Eliminar">✕</button>
      </div>\`).join('');
  actualizarProgreso(tareas);
}
function actualizarProgreso(tareas) {
  const total = tareas.length;
  const hechas = tareas.filter(t => t.completada).length;
  const pct = total ? Math.round((hechas / total) * 100) : 0;
  const bar = document.getElementById('progressBar');
  const text = document.getElementById('progressText');
  if (bar) { bar.style.width = pct + '%'; bar.style.background = \`linear-gradient(90deg, var(--accent), var(--info))\`; }
  if (text) text.textContent = \`\${hechas} de \${total} completadas (\${pct}%)\`;
}
async function agregarTarea(e) {
  e.preventDefault();
  const f = e.target;
  const data = {
    titulo: f.titulo.value.trim(),
    prioridad: f.prioridad.value,
    fecha: f.fecha.value || new Date().toISOString().split('T')[0]
  };
  if (!data.titulo) { toast('Escribe un titulo para la tarea', 'error'); return; }
  await fetch('/api/tareas', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  f.reset();
  toast('Tarea agregada correctamente');
  cargarTareas();
}
async function toggleTarea(id) {
  await fetch(\`/api/tareas/\${id}/toggle\`, { method: 'PATCH' });
  cargarTareas();
}
async function eliminarTarea(id) {
  await fetch(\`/api/tareas/\${id}\`, { method: 'DELETE' });
  toast('Tarea eliminada', 'info');
  cargarTareas();
}

// ─── Contacto ────────────────────────────────────────────────
async function enviarContacto(e) {
  e.preventDefault();
  const f = e.target;
  const data = {
    nombre: f.nombre.value.trim(),
    email: f.email.value.trim(),
    asunto: f.asunto.value.trim(),
    mensaje: f.mensaje.value.trim()
  };
  if (!data.nombre || !data.email || !data.mensaje) {
    toast('Completa todos los campos obligatorios', 'error'); return;
  }
  await fetch('/api/contacto', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  f.reset();
  toast('Mensaje enviado con exito');
}

// ─── Gráficos (Canvas puro, sin librerías) ───────────────────
function initGraficos() {
  dibujarBarras();
  dibujarDonut();
}
function getColor(varName) {
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}
function dibujarBarras() {
  const canvas = document.getElementById('chartBarras');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = rect.width - 48;
  const h = 220;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const datos = [
    { label: 'Ene', valor: 65 }, { label: 'Feb', valor: 42 },
    { label: 'Mar', valor: 88 }, { label: 'Abr', valor: 55 },
    { label: 'May', valor: 73 }, { label: 'Jun', valor: 91 },
    { label: 'Jul', valor: 60 },
  ];
  const max = Math.max(...datos.map(d => d.valor));
  const padL = 40, padR = 20, padT = 10, padB = 36;
  const chartW = w - padL - padR;
  const chartH = h - padT - padB;
  const barW = chartW / datos.length * 0.55;
  const gap = chartW / datos.length;
  const accent = getColor('--accent') || '#00e89d';
  const info = getColor('--info') || '#3399ff';
  const text3 = getColor('--text3') || '#55556a';
  const border = getColor('--border') || '#2a2a3a';

  // Grid lines
  ctx.strokeStyle = border; ctx.lineWidth = 0.5;
  for (let i = 0; i <= 4; i++) {
    const y = padT + (chartH / 4) * i;
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    ctx.fillStyle = text3; ctx.font = '11px system-ui'; ctx.textAlign = 'right';
    ctx.fillText(Math.round(max - (max / 4) * i), padL - 8, y + 4);
  }
  // Barras animadas
  datos.forEach((d, i) => {
    const x = padL + gap * i + (gap - barW) / 2;
    const barH = (d.valor / max) * chartH;
    const y = padT + chartH - barH;
    const grad = ctx.createLinearGradient(x, y, x, padT + chartH);
    grad.addColorStop(0, accent);
    grad.addColorStop(1, info);
    ctx.fillStyle = grad;
    // Rounded top
    const r = Math.min(barW / 2, 6);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + barW - r, y);
    ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
    ctx.lineTo(x + barW, padT + chartH);
    ctx.lineTo(x, padT + chartH);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.fill();
    // Label
    ctx.fillStyle = text3; ctx.font = '12px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(d.label, x + barW / 2, h - 10);
  });
}
function dibujarDonut() {
  const canvas = document.getElementById('chartDonut');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const size = 200;
  canvas.width = size * dpr; canvas.height = size * dpr;
  canvas.style.width = size + 'px'; canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2, cy = size / 2, outerR = 85, innerR = 58;
  const accent = getColor('--accent') || '#00e89d';
  const danger = getColor('--danger') || '#ff4466';
  const warning = getColor('--warning') || '#ffaa22';
  const info = getColor('--info') || '#3399ff';
  const text = getColor('--text') || '#e8e8f0';
  const text3 = getColor('--text3') || '#55556a';

  const datos = [
    { valor: 40, color: accent, label: 'Completadas' },
    { valor: 25, color: warning, label: 'En progreso' },
    { valor: 20, color: info, label: 'Pendientes' },
    { valor: 15, color: danger, label: 'Urgentes' },
  ];
  const total = datos.reduce((s, d) => s + d.valor, 0);
  let angle = -Math.PI / 2;

  datos.forEach(d => {
    const slice = (d.valor / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, angle, angle + slice);
    ctx.arc(cx, cy, innerR, angle + slice, angle, true);
    ctx.closePath();
    ctx.fillStyle = d.color;
    ctx.fill();
    angle += slice;
  });
  // Centro
  ctx.fillStyle = getColor('--card') || '#16161f';
  ctx.beginPath(); ctx.arc(cx, cy, innerR - 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = text; ctx.font = 'bold 28px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(total + '%', cx, cy - 6);
  ctx.fillStyle = text3; ctx.font = '11px system-ui';
  ctx.fillText('Progreso', cx, cy + 16);
  // Leyenda
  const legendEl = document.getElementById('chartLegend');
  if (legendEl) {
    legendEl.innerHTML = datos.map(d =>
      \`<div style="display:flex;align-items:center;gap:8px;font-size:.8rem;color:var(--text2)">
        <span style="width:10px;height:10px;border-radius:3px;background:\${d.color};flex-shrink:0"></span>
        \${d.label} <strong style="color:var(--text);margin-left:auto">\${d.valor}%</strong>
      </div>\`
    ).join('');
  }
}

// ─── Partículas de fondo ─────────────────────────────────────
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  const count = 50;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5, a: Math.random() * 0.3 + 0.1,
    });
  }

  let mouse = { x: -999, y: -999 };
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isDark = state.theme === 'dark';
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      // Mouse interaction
      const dx = mouse.x - p.x, dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.x -= dx * 0.01;
        p.y -= dy * 0.01;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? \`rgba(0,232,157,\${p.a})\` : \`rgba(0,180,120,\${p.a * 0.6})\`;
      ctx.fill();
    });
    // Líneas de conexión
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark ? \`rgba(0,232,157,\${0.06 * (1 - dist / 120)})\` : \`rgba(0,180,120,\${0.04 * (1 - dist / 120)})\`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}
`;

// ─── HTML parcial: Página de Tareas ──────────────────────────
const tareasHTML = `
<div class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <h2 class="section-title">Gestor de Tareas</h2>
        <p style="color:var(--text2);font-size:.9rem;margin-top:4px">Organiza, prioriza y da seguimiento a tus tareas</p>
      </div>
    </div>
    <!-- Progreso -->
    <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:20px;margin-bottom:24px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <span style="font-size:.85rem;font-weight:600">Progreso general</span>
        <span id="progressText" style="font-size:.85rem;color:var(--accent);font-weight:600"></span>
      </div>
      <div style="height:8px;background:var(--bg2);border-radius:999px;overflow:hidden">
        <div id="progressBar" style="height:100%;border-radius:999px;transition:width .6s ease;width:0%"></div>
      </div>
    </div>
    <!-- Formulario -->
    <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:24px;margin-bottom:24px">
      <form onsubmit="agregarTarea(event)">
        <div class="form-row">
          <div class="form-group" style="margin-bottom:0">
            <label for="titulo">Nueva tarea</label>
            <input class="form-input" type="text" id="titulo" name="titulo" placeholder="Describe la tarea..." required>
          </div>
          <div class="form-row" style="margin-bottom:0;gap:12px">
            <div class="form-group" style="margin-bottom:0">
              <label for="prioridad">Prioridad</label>
              <select class="form-input" name="prioridad" id="prioridad">
                <option value="alta">Alta</option>
                <option value="media" selected>Media</option>
                <option value="baja">Baja</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:0">
              <label for="fecha">Fecha</label>
              <input class="form-input" type="date" name="fecha" id="fecha">
            </div>
            <div class="form-group" style="margin-bottom:0;display:flex;align-items:flex-end">
              <button type="submit" class="btn btn-primary" style="height:46px">+ Agregar</button>
            </div>
          </div>
        </div>
      </form>
    </div>
    <!-- Lista -->
    <div id="taskList" style="min-height:100px"></div>
  </div>
</div>
<script>document.addEventListener('DOMContentLoaded', cargarTareas);<\/script>
`;

// ─── HTML parcial: Página de Contacto ────────────────────────
const contactoHTML = `
<div class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <h2 class="section-title">Contacto</h2>
        <p style="color:var(--text2);font-size:.9rem;margin-top:4px">Tienes una pregunta o propuesta? Escribenos.</p>
      </div>
    </div>
    <div class="grid">
      <div class="card">
        <form onsubmit="enviarContacto(event)">
          <div class="form-group">
            <label for="nombre">Nombre *</label>
            <input class="form-input" type="text" name="nombre" id="nombre" placeholder="Tu nombre completo" required>
          </div>
          <div class="form-group">
            <label for="email">Email *</label>
            <input class="form-input" type="email" name="email" id="email" placeholder="correo@ejemplo.com" required>
          </div>
          <div class="form-group">
            <label for="asunto">Asunto</label>
            <input class="form-input" type="text" name="asunto" id="asunto" placeholder="De que trata tu mensaje?">
          </div>
          <div class="form-group">
            <label for="mensaje">Mensaje *</label>
            <textarea class="form-input" name="mensaje" id="mensaje" placeholder="Escribe tu mensaje aqui..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Enviar mensaje</button>
        </form>
      </div>
      <div class="card" style="display:flex;flex-direction:column;gap:24px">
        <div>
          <h3 style="font-size:1.1rem;font-weight:700;margin-bottom:16px">Informacion de contacto</h3>
          <div style="display:flex;flex-direction:column;gap:16px">
            <div style="display:flex;gap:12px;align-items:flex-start">
              <span style="width:36px;height:36px;border-radius:8px;background:var(--accent-glow);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:1rem">📍</span>
              <div><div style="font-weight:600;font-size:.9rem">Ubicacion</div><div style="color:var(--text2);font-size:.85rem">San Ramon, California</div></div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start">
              <span style="width:36px;height:36px;border-radius:8px;background:var(--accent-glow);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:1rem">📧</span>
              <div><div style="font-weight:600;font-size:.9rem">Email</div><div style="color:var(--text2);font-size:.85rem">contacto@sanramon.app</div></div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-start">
              <span style="width:36px;height:36px;border-radius:8px;background:var(--accent-glow);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:1rem">🕐</span>
              <div><div style="font-weight:600;font-size:.9rem">Horario</div><div style="color:var(--text2);font-size:.85rem">Lun - Vie: 9:00 - 18:00 PST</div></div>
            </div>
          </div>
        </div>
        <div style="flex:1;background:var(--bg2);border-radius:var(--radius);padding:20px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
          <div style="font-size:2.5rem;margin-bottom:8px">🚀</div>
          <div style="font-weight:700;font-size:1rem;margin-bottom:4px">Respuesta rapida</div>
          <div style="color:var(--text2);font-size:.85rem">Tiempo promedio de respuesta: menos de 24 horas</div>
        </div>
      </div>
    </div>
  </div>
</div>
`;

// ─── HTML parcial: Dashboard ─────────────────────────────────
const dashboardHTML = `
<div class="section">
  <div class="container">
    <div class="section-header">
      <div>
        <h2 class="section-title">Dashboard</h2>
        <p style="color:var(--text2);font-size:.9rem;margin-top:4px">Vista general del sistema en tiempo real</p>
      </div>
    </div>
    <!-- Stats -->
    <div class="stats" id="dashStats"></div>
    <!-- Gráficos -->
    <div class="grid" style="margin-top:24px">
      <div class="chart-container">
        <div style="font-weight:700;margin-bottom:16px">Actividad mensual</div>
        <canvas id="chartBarras"></canvas>
      </div>
      <div class="chart-container">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <div style="font-weight:700">Distribucion de tareas</div>
        </div>
        <div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap">
          <canvas id="chartDonut"></canvas>
          <div id="chartLegend" style="display:flex;flex-direction:column;gap:10px;min-width:140px"></div>
        </div>
      </div>
    </div>
  </div>
</div>
<script>
document.addEventListener('DOMContentLoaded', async () => {
  const res = await fetch('/api/stats');
  const stats = await res.json();
  const el = document.getElementById('dashStats');
  if (el) el.innerHTML = [
    { label: 'Visitas totales', value: stats.total, accent: true, change: '+12.5%' },
    { label: 'Visitas hoy', value: stats.hoy, accent: false, change: '+8.3%' },
    { label: 'Sesiones activas', value: stats.activas, accent: true, change: 'En vivo' },
    { label: 'Tareas pendientes', value: stats.pendientes, accent: false, change: stats.pendientes > 3 ? '- Requiere atencion' : '+ Bien' },
  ].map(s => \`
    <div class="stat-card">
      <div class="stat-label">\${s.label}</div>
      <div class="stat-value \${s.accent ? 'accent' : ''}">\${s.value}</div>
      <div class="stat-change \${s.change.includes('-') && s.change !== '- Requiere atencion' ? 'down' : ''}">\${s.change}</div>
    </div>\`).join('');
  initGraficos();
});
<\/script>
`;

// ─── Rutas de páginas (HTML parcial) ─────────────────────────
app.get('/pagina/tareas', (req, res) => res.send(tareasHTML));
app.get('/pagina/contacto', (req, res) => res.send(contactoHTML));
app.get('/pagina/dashboard', (req, res) => res.send(dashboardHTML));

// ─── API REST ────────────────────────────────────────────────
app.get('/api/tareas', (req, res) => {
  res.json(tareas);
});
app.post('/api/tareas', (req, res) => {
  const { titulo, prioridad = 'media', fecha } = req.body;
  if (!titulo) return res.status(400).json({ error: 'El titulo es obligatorio' });
  const tarea = { id: nextId++, titulo, prioridad, fecha: fecha || new Date().toISOString().split('T')[0], completada: false };
  tareas.unshift(tarea);
  res.status(201).json(tarea);
});
app.patch('/api/tareas/:id/toggle', (req, res) => {
  const tarea = tareas.find(t => t.id === parseInt(req.params.id));
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  tarea.completada = !tarea.completada;
  res.json(tarea);
});
app.delete('/api/tareas/:id', (req, res) => {
  const idx = tareas.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Tarea no encontrada' });
  tareas.splice(idx, 1);
  res.json({ ok: true });
});
app.get('/api/stats', (req, res) => {
  res.json({ ...visitas, pendientes: tareas.filter(t => !t.completada).length });
});
app.post('/api/contacto', (req, res) => {
  const { nombre, email, mensaje } = req.body;
  if (!nombre || !email || !mensaje) return res.status(400).json({ error: 'Faltan campos obligatorios' });
  mensajesContacto.push({ ...req.body, fecha: new Date().toISOString() });
  res.status(201).json({ ok: true });
});

// ─── Página principal (HTML completo) ────────────────────────
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="es" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>San Ramon App</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>">
  <style>${CSS}</style>
</head>
<body>
  <canvas id="particles"></canvas>
  <div class="bg-mesh"></div>

  <!-- Navbar -->
  <nav>
    <div class="nav-inner">
      <div class="logo">SanRamon<span>.app</span></div>
      <div class="nav-links">
        <a href="/pagina/dashboard" class="active"><span>Dashboard</span></a>
        <a href="/pagina/tareas"><span>Tareas</span></a>
        <a href="/pagina/contacto"><span>Contacto</span></a>
        <a href="#" id="themeBtn" title="Cambiar tema">☀️</a>
      </div>
    </div>
  </nav>

  <!-- Contenido dinámico -->
  <main id="mainContent">
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <div class="hero-badge">
          <span class="dot"></span>
          Servidor activo en San Ramon
        </div>
        <h1>
          Tu plataforma<br>
          <span class="gradient">de productividad</span>
        </h1>
        <p>
          Dashboard en tiempo real, gestor de tareas interactivo y sistema de contacto.
          Todo integrado en un servidor Express profesional.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" onclick="navegarA('/pagina/dashboard')">Explorar dashboard →</button>
          <button class="btn btn-secondary" onclick="navegarA('/pagina/tareas')">Ver tareas</button>
        </div>
      </div>
    </section>

    <!-- Stats rápidos -->
    <section class="container">
      <div class="stats">
        <div class="stat-card">
          <div class="stat-label">Visitas totales</div>
          <div class="stat-value accent">${visitas.total.toLocaleString()}</div>
          <div class="stat-change">+12.5% este mes</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Visitas hoy</div>
          <div class="stat-value">${visitas.hoy}</div>
          <div class="stat-change">+8.3% vs ayer</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Sesiones activas</div>
          <div class="stat-value accent">${visitas.activas}</div>
          <div class="stat-change">En vivo ahora</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tareas pendientes</div>
          <div class="stat-value">${tareas.filter(t => !t.completada).length}</div>
          <div class="stat-change down">${tareas.filter(t => !t.completada).length > 3 ? 'Requiere atencion' : 'Todo al dia'}</div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Que incluye esta app</h2>
        </div>
        <div class="grid">
          <div class="card">
            <div style="font-size:2rem;margin-bottom:12px">📊</div>
            <h3 style="font-weight:700;margin-bottom:8px">Dashboard en vivo</h3>
            <p style="color:var(--text2);font-size:.9rem">Estadisticas en tiempo real con graficos interactivos dibujados en Canvas puro, sin dependencias.</p>
          </div>
          <div class="card">
            <div style="font-size:2rem;margin-bottom:12px">✅</div>
            <h3 style="font-weight:700;margin-bottom:8px">Gestor de tareas</h3>
            <p style="color:var(--text2);font-size:.9rem">CRUD completo via API REST. Crea, edita, elimina y marca tareas con prioridad y fechas.</p>
          </div>
          <div class="card">
            <div style="font-size:2rem;margin-bottom:12px">🎨</div>
            <h3 style="font-weight:700;margin-bottom:8px">Tema adaptativo</h3>
            <p style="color:var(--text2);font-size:.9rem">Cambia entre modo oscuro y claro con un click. La preferencia se guarda en localStorage.</p>
          </div>
          <div class="card">
            <div style="font-size:2rem;margin-bottom:12px">✨</div>
            <h3 style="font-weight:700;margin-bottom:8px">Particulas interactivas</h3>
            <p style="color:var(--text2);font-size:.9rem">Fondo de particulas que reaccionan al cursor del mouse, con lineas de conexion dinamicas.</p>
          </div>
          <div class="card">
            <div style="font-size:2rem;margin-bottom:12px">🔔</div>
            <h3 style="font-weight:700;margin-bottom:8px">Notificaciones toast</h3>
            <p style="color:var(--text2);font-size:.9rem">Feedback visual instantaneo con animaciones suaves para cada accion del usuario.</p>
          </div>
          <div class="card">
            <div style="font-size:2rem;margin-bottom:12px">⚡</div>
            <h3 style="font-weight:700;margin-bottom:8px">Navegacion SPA</h3>
            <p style="color:var(--text2);font-size:.9rem">Transiciones entre paginas sin recarga completa. La experiencia es fluida y rapida.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer>
      <div class="container">
        <p>Desarrollado con Express.js en <a href="#">San Ramon, CA</a> · ${new Date().getFullYear()}</p>
      </div>
    </footer>
  </main>

  <script>${JS}</script>
</body>
</html>`);
});

// ─── Middleware de errores ────────────────────────────────────
app.use((req, res) => {
  res.status(404).send(`<!DOCTYPE html>
<html lang="es" data-theme="dark">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>404 - No encontrado</title><style>${CSS}</style></head>
<body><canvas id="particles"></canvas><div class="bg-mesh"></div>
<nav><div class="nav-inner"><div class="logo">SanRamon<span>.app</span></div></div></nav>
<main id="mainContent" style="display:flex;align-items:center;justify-content:center;min-height:calc(100vh - 64px)">
  <div style="text-align:center;animation:fadeUp .8s ease-out">
    <div style="font-size:8rem;font-weight:900;letter-spacing:-4px;background:linear-gradient(135deg,var(--danger),var(--warning));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">404</div>
    <p style="font-size:1.2rem;color:var(--text2);margin:16px 0 32px">La pagina que buscas no existe</p>
    <a href="/" class="btn btn-primary">Volver al inicio</a>
  </div>
</main>
<script>${JS}</script></body></html>`);
});

// ─── Iniciar servidor ────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════╗
  ║   Servidor activo en SAN RAMON           ║
  ║   http://localhost:${PORT}                  ║
  ║                                          ║
  ║   Rutas disponibles:                     ║
  ║   GET  /              → Pagina principal ║
  ║   GET  /pagina/dashboard → Dashboard     ║
  ║   GET  /pagina/tareas    → Gestor tareas ║
  ║   GET  /pagina/contacto  → Contacto      ║
  ║                                          ║
  ║   API REST:                              ║
  ║   GET    /api/tareas      → Listar       ║
  ║   POST   /api/tareas      → Crear        ║
  ║   PATCH  /api/tareas/:id/toggle          ║
  ║   DELETE /api/tareas/:id   → Eliminar    ║
  ║   GET    /api/stats       → Estadisticas ║
  ║   POST   /api/contacto    → Enviar msg   ║
  ╚══════════════════════════════════════════╝
  `);
});