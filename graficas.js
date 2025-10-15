import { Chart, LineController, LineElement, PointElement, LinearScale, Tooltip, Legend, Decimation } from "chart.js";
/* ...existing code... */
import dayjs from "dayjs";
/* ...existing code... */

// Registrar componentes necesarios de Chart.js
Chart.register(LineController, LineElement, PointElement, LinearScale, Tooltip, Legend, Decimation);

/**
 * Ejemplo de datos crudos:
 * Cada elemento contiene:
 *  - fecha: "dd/MM/yyyy HH:mm:ss"
 *  - valor: número
 */
const rawData = [
  { fecha: "07/10/2025 10:00:00", valor: 10 },
  { fecha: "07/10/2025 10:05:00", valor: 12 },
  { fecha: "07/10/2025 10:10:00", valor: 11 },
  { fecha: "07/10/2025 11:00:00", valor: 18 },
  { fecha: "07/10/2025 11:15:00", valor: 19 },
  { fecha: "07/10/2025 12:00:00", valor: 17 },
  { fecha: "07/10/2025 12:05:00", valor: 16 },
  { fecha: "07/10/2025 12:10:00", valor: 21 }
];

/** Parseador: "dd/MM/yyyy HH:mm:ss" -> timestamp (ms) */
function parseFechaToMs(str) {
  const [datePart, timePart] = str.split(" ");
  const [d, m, y] = datePart.split("/").map(Number);
  const [hh, mm, ss] = timePart.split(":").map(Number);
  return new Date(y, m - 1, d, hh, mm, ss).getTime();
}

/** Convertir datos crudos a puntos {x, y} con x = timestamp ms */
function toPoints(data) {
  return data
    .map(item => ({ x: parseFechaToMs(item.fecha), y: item.valor }))
    .sort((a, b) => a.x - b.x);
}

/** Agrupar por granularidad y promediar */
function groupAndAverage(points, granularity) {
  const buckets = new Map();
  for (const p of points) {
    const d = new Date(p.x);
    let key;
    if (granularity === "dia") {
      key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    } else if (granularity === "hora") {
      key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}`;
    } else { // minuto
      key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}-${d.getMinutes()}`;
    }
    const arr = buckets.get(key) || [];
    arr.push(p);
    buckets.set(key, arr);
  }
  const averaged = [];
  for (const [key, arr] of buckets.entries()) {
    const sum = arr.reduce((acc, x) => acc + x.y, 0);
    const avg = sum / arr.length;
    // usar el primer timestamp del bucket como x representativo
    const xRep = arr[0].x;
    averaged.push({ x: xRep, y: avg });
  }
  return averaged.sort((a, b) => a.x - b.x);
}

/** Tomar últimos N puntos */
function lastN(points, n) {
  return points.slice(Math.max(points.length - n, 0));
}

/** Formatear ticks de eje X a "dd/MM/yyyy HH:mm:ss" */
function formatTick(ms) {
  const d = new Date(ms);
  const pad = n => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}


/** Estado y referencias UI */
let points = toPoints(rawData);
const ctx = document.getElementById("chart").getContext("2d");
const modeInputs = Array.from(document.querySelectorAll('input[name="mode"]'));
const granularitySelect = document.getElementById("granularity");
const nPointsInput = document.getElementById("nPoints");
const applyBtn = document.getElementById("applyBtn");
const toggleTrendsBtn = document.getElementById("toggleTrends");
const statsEl = document.getElementById("stats");
let trendsShown = false;

// Función global para actualizar puntos desde otro JS
function actualizarDatos(nuevosDatos) {
    points = toPoints(nuevosDatos); // convierte a {x,y}
    chart.data.datasets[0].data = points;
    chart.update();
  }
  
  // Hacerlo accesible globalmente
  window.actualizarDatos = actualizarDatos;

/** Inicializar gráfico */
let chart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [{
      label: "Valor medido",
      data: points,
      borderColor: "#111",
      backgroundColor: "rgba(17, 17, 17, 0.06)",
      pointRadius: 0,
      tension: 0.2
    }]
  },
  options: {
    responsive: true,
    animation: { duration: 200 },
    parsing: false, // usamos {x,y} directamente
    plugins: {
      legend: { display: true },
      decimation: { enabled: true, algorithm: "lttb", samples: 1000 },
      tooltip: {
        callbacks: {
          title: items => formatTick(items[0].parsed.x),
          label: ctx => `Valor: ${ctx.parsed.y}`
        }
      }
    },
    scales: {
      x: {
        type: "linear",
        ticks: { callback: (val) => formatTick(val) },
        grid: { color: "rgba(0,0,0,0.06)" }
      },
      y: {
        beginAtZero: false,
        grid: { color: "rgba(0,0,0,0.06)" }
      }
    }
  }
});

/** Aplicar cambios según modo seleccionado */
function applyMode() {
  const mode = modeInputs.find(i => i.checked).value;
  let newData;
  if (mode === "promedio") {
    const gran = granularitySelect.value;
    newData = groupAndAverage(points, gran);
  } else {
    const n = Math.max(1, Number(nPointsInput.value) || 1);
    newData = lastN(points, n);
  }
  const datasets = [{
    label: "Valor medido",
    data: newData,
    borderColor: "#275BF5",
    backgroundColor: "#275BF5",
    pointRadius: 2,
    tension: 0.1
  }];
  if (trendsShown && newData.length > 1) {
    datasets.push({ label: "Regresión lineal", data: linearRegression(newData), borderColor: "#F1EE3B",backgroundColor: "#F1EE3B", pointRadius: 0, tension: 0 });
    datasets.push({ label: "Media móvil", data: movingAverage(newData), borderColor: "#A1E8AD",backgroundColor: "#A1E8AD", pointRadius: 0, tension: 0.2 });
  }
  chart.data.datasets = datasets;
  chart.update();
  const s = computeStats(newData);
  statsEl.innerHTML = `
    <div><strong>Conteo:</strong> ${s.n}</div>
    <div><strong>Promedio:</strong> ${s.mean.toFixed(3)}</div>
    <div><strong>Mediana:</strong> ${s.median.toFixed(3)}</div>
    <div><strong>Desv. estándar:</strong> ${s.std.toFixed(3)}</div>
    <div><strong>Mínimo:</strong> ${s.min}</div>
    <div><strong>Máximo:</strong> ${s.max}</div>
  `;
}

/** UI behaviors */
applyBtn.addEventListener("click", applyMode);
modeInputs.forEach(input => {
  input.addEventListener("change", () => {
    const isAvg = input.value === "promedio" && input.checked;
    granularitySelect.disabled = !isAvg;
    nPointsInput.disabled = isAvg;
  });
});

// Estado inicial coherente
granularitySelect.disabled = false;
nPointsInput.disabled = true;
applyMode();

function computeStats(arr) {
  const vals = arr.map(p => p.y);
  const n = vals.length, mean = vals.reduce((a,b)=>a+b,0)/n;
  const sorted = [...vals].sort((a,b)=>a-b);
  const median = n%2? sorted[(n-1)/2] : (sorted[n/2-1]+sorted[n/2])/2;
  const variance = vals.reduce((a,v)=>a+(v-mean)**2,0)/n;
  return { n, mean, median, std: Math.sqrt(variance), min: Math.min(...vals), max: Math.max(...vals) };
}

function linearRegression(points) {
  const n = points.length;
  const sx = points.reduce((a,p)=>a+p.x,0);
  const sy = points.reduce((a,p)=>a+p.y,0);
  const sxx = points.reduce((a,p)=>a+p.x*p.x,0);
  const sxy = points.reduce((a,p)=>a+p.x*p.y,0);
  const m = (n*sxy - sx*sy) / (n*sxx - sx*sx);
  const b = sy/n - m*(sx/n);
  const xs = points.map(p=>p.x), minX = Math.min(...xs), maxX = Math.max(...xs);
  return [{ x: minX, y: m*minX + b }, { x: maxX, y: m*maxX + b }];
}

function movingAverage(points) {
  const n = points.length, win = Math.max(3, Math.min(50, Math.round(n*0.05) || 3));
  const out = [];
  for (let i = 0; i < n; i++) {
    const start = Math.max(0, i - Math.floor(win/2));
    const end = Math.min(n, start + win);
    const slice = points.slice(end - win, end);
    const avg = slice.reduce((a,p)=>a+p.y,0) / slice.length;
    out.push({ x: points[i].x, y: avg });
  }
  return out;
}

toggleTrendsBtn.addEventListener("click", () => {
  trendsShown = !trendsShown;
  toggleTrendsBtn.textContent = trendsShown ? "Ocultar tendencias" : "Mostrar tendencias";
  toggleTrendsBtn.setAttribute("aria-pressed", String(trendsShown));
  applyMode();
});



