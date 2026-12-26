/* =====================================================================
   ✨ PERSONALIZA AQUÍ TU PÁGINA Y TU CARTA ✨
   Solo cambia los textos dentro de las comillas y guarda el archivo.
   ===================================================================== */
const CARTA_CONFIG = {
  tituloPrincipal: 'Entre tú y yo',
  pequenaFrase: 'Una carta escrita desde el corazón, especialmente para Diana.',
  fecha: 'Navidad · Una sorpresa para ti',
  subtituloCarta: 'Entre tú y yo',
  saludo: 'Diana:',

  // Escribe cada párrafo de tu carta dentro de estos corchetes:
  parrafos: [
    'Si estás leyendo estas palabras, significa que finalmente llegó el momento de compartir contigo algo que llevaba tiempo queriendo expresar.',
    'No sé exactamente cómo empezar, porque hay sentimientos que no siempre encuentran la manera correcta de convertirse en palabras. A veces uno intenta explicar lo que siente y descubre que ninguna frase parece suficiente. Sin embargo, quería intentarlo, porque hay cosas que merecen ser dichas, aunque sea de una manera sencilla y desde el corazón.',
    'Quiero que sepas que eres alguien a quien he llegado a tener un cariño muy especial. Quizás no te hayas dado cuenta, quizás nunca hayas imaginado lo que significas para mí, pero hay pequeños detalles tuyos que se han quedado guardados en mis pensamientos. Tu manera de ser, tu forma de expresarte, esos momentos que parecen insignificantes y que, sin embargo, terminan convirtiéndose en recuerdos que uno conserva con una sonrisa.',
    'Me he dado cuenta de que no siempre necesitamos vivir momentos extraordinarios para que alguien se vuelva importante. A veces basta una conversación, una coincidencia, una pequeña sonrisa o simplemente compartir un instante para que esa persona comience a ocupar un lugar diferente en nuestros pensamientos.',
    'Y, de alguna manera, eso me pasó contigo.',
    'No quiero que interpretes estas palabras como una obligación, ni como una pregunta que debas responder. Tampoco espero que después de leerlas todo cambie. No quiero que sientas que tienes que decir algo por compromiso o que debas encontrar una respuesta perfecta.',
    'Solo quería ser sincero.',
    'Hay algo bonito en poder expresar lo que uno siente sin esconderlo detrás de bromas, silencios o palabras a medias. Por eso decidí escribirte esta carta. Quería que tuvieras la oportunidad de conocer una parte de mis pensamientos que quizás nunca habría sabido cómo explicarte personalmente.',
    'No sé qué nos deparará el tiempo, ni qué recuerdos nos esperan más adelante. La vida tiene una manera curiosa de sorprendernos: algunas personas llegan sin anunciarse y, sin que lo planeemos, terminan formando parte de momentos que recordamos con especial cariño.',
    'Si algo deseo, es que sigas siendo tú. Que nunca pierdas esas pequeñas cosas que te hacen diferente, que encuentres razones para sonreír incluso en los días complicados y que nunca dejes de perseguir aquello que te hace feliz.',
    'Ojalá puedas cumplir muchos de tus sueños, conocer lugares que siempre quisiste visitar y vivir experiencias que algún día recuerdes con una enorme sonrisa. Mereces momentos bonitos, personas sinceras y una vida llena de oportunidades.',
    'Y si algún día recuerdas esta Navidad, espero que también recuerdes que hubo alguien que quiso prepararte algo diferente. No por lo grande que pudiera ser el regalo, sino por el tiempo, la dedicación y el cariño que había detrás de cada pequeño detalle.',
    'Esta página, las estrellas, el regalo y estas palabras fueron parte de una idea que comenzó con algo muy sencillo: quería hacerte llegar una sorpresa que no se pareciera a las demás.',
    'Quizás no sea el regalo más grande ni el más extraordinario del mundo, pero sí es uno que preparé con mucha dedicación, pensando en ti.',
    'Gracias por ser parte de esta historia, Diana. Gracias por esos pequeños momentos que, quizás sin saberlo, hicieron que quisiera escribir todo esto.',
    'No sé si estas palabras lograrán transmitir exactamente lo que quería decirte, pero espero que al menos consigan mostrarte la sinceridad con la que fueron escritas.',
    'Y, sobre todo, recuerda algo: no tienes que responder a esta carta. Me basta con que puedas leerla sabiendo que cada palabra fue escrita con cariño y con la intención de regalarte un recuerdo bonito.',
    'Con mucho cariño.',
    '—\n\nPosdata:\n\n¿Recuerdas las estrellas que aparecieron al principio de esta pequeña historia?\n\nNo estaban colocadas al azar.\n\nUna a una fueron formando tu nombre: DIANA.\n\nQuería que descubrieras que, entre tantas estrellas y en medio de una noche tan grande, había un nombre que merecía tener su propio lugar.\n\nQuizás el cielo tenga millones de estrellas, pero aquella noche todas tenían una pequeña misión: llevarte hasta estas palabras.\n\nPorque algunos nombres no necesitan brillar más que los demás; simplemente tienen una luz especial para quien los recuerda.'
  ],

  despedida: '',
  firma: ''
};

/* =====================================================================
   INYECCIÓN DEL CONTENIDO PERSONALIZADO
   ===================================================================== */
document.getElementById('heroTitle').textContent = CARTA_CONFIG.tituloPrincipal;
document.getElementById('shortPhrase').textContent = CARTA_CONFIG.pequenaFrase;
document.getElementById('letterDate').textContent = CARTA_CONFIG.fecha;
document.getElementById('letterHeading').textContent = CARTA_CONFIG.subtituloCarta;
document.getElementById('letterGreeting').textContent = CARTA_CONFIG.saludo;
document.getElementById('letterClosing').textContent = CARTA_CONFIG.despedida;
document.getElementById('letterAuthor').textContent = CARTA_CONFIG.firma;
if (!CARTA_CONFIG.despedida && !CARTA_CONFIG.firma) {
  document.querySelector('.letter-signature')?.remove();
}

const letterBodyEl = document.getElementById('letterBody');
CARTA_CONFIG.parrafos.forEach((texto, idx) => {
  const p = document.createElement('p');
  p.textContent = texto;
  p.style.transitionDelay = `${0.14 + idx * 0.14}s`;
  letterBodyEl.appendChild(p);
});

/* =====================================================================
   SONIDO ENVOLVENTE CON WEB AUDIO API (OPCIONAL)
   ===================================================================== */
let soundEnabled = false;
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playLaunchWhistle() {
  if (!soundEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340 + Math.random() * 140, now);
  osc.frequency.exponentialRampToValueAtTime(920 + Math.random() * 280, now + 0.24);
  gain.gain.setValueAtTime(0.008, now);
  gain.gain.exponentialRampToValueAtTime(0.0004, now + 0.25);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

function playFireworkBoom(intensity = 1) {
  if (!soundEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;

  // Golpe profundo cálido
  const boomOsc = audioCtx.createOscillator();
  const boomGain = audioCtx.createGain();
  boomOsc.type = 'triangle';
  boomOsc.frequency.setValueAtTime(115, now);
  boomOsc.frequency.exponentialRampToValueAtTime(34, now + 0.22);
  boomGain.gain.setValueAtTime(0.08 * intensity, now);
  boomGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);
  boomOsc.connect(boomGain);
  boomGain.connect(audioCtx.destination);
  boomOsc.start(now);
  boomOsc.stop(now + 0.25);

  // Chisporroteo brillante filtrado
  const bufferSize = Math.floor(audioCtx.sampleRate * 0.32);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    const env = Math.pow(1 - i / bufferSize, 2.2);
    data[i] = (Math.random() * 2 - 1) * env;
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(520 + Math.random() * 900, now);
  filter.Q.value = 0.7;

  const noiseGain = audioCtx.createGain();
  noiseGain.gain.setValueAtTime(0.085 * intensity, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(audioCtx.destination);
  noise.start(now);

  // Campana estelar muy sutil
  const chime = audioCtx.createOscillator();
  const chimeGain = audioCtx.createGain();
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
  chime.type = 'sine';
  chime.frequency.setValueAtTime(notes[Math.floor(Math.random() * notes.length)], now);
  chimeGain.gain.setValueAtTime(0.015 * intensity, now);
  chimeGain.gain.exponentialRampToValueAtTime(0.0004, now + 0.42);
  chime.connect(chimeGain);
  chimeGain.connect(audioCtx.destination);
  chime.start(now);
  chime.stop(now + 0.44);
}

/* =====================================================================
   CANVAS 1: GALAXIA ESPIRAL REALISTA, PLANETA, CONSTELACIONES Y METEOROS
   ===================================================================== */
const spaceCanvas = document.getElementById('spaceCanvas');
const sCtx = spaceCanvas.getContext('2d');

const duskLayer = document.getElementById('duskLayer');
const storyMoon = document.getElementById('storyMoon');

const fwCanvas = document.getElementById('fireworksCanvas');
const fCtx = fwCanvas.getContext('2d');

let W = window.innerWidth;
let H = window.innerHeight;
let dpr = Math.min(window.devicePixelRatio || 1, 2);

const pointer = { x: W / 2, y: H / 2, tx: 0, ty: 0 };

// Galaxia espiral pre-renderizada en canvas fuera de pantalla (60fps súper fluido)
const galaxySprite = document.createElement('canvas');
const gCtx = galaxySprite.getContext('2d');
let galaxySpriteSize = 720;

const starPalette = ['#ffffff', '#fff2cc', '#dbeafe', '#f5d0fe', '#bae6fd', '#fde68a', '#fbcfe8'];
let stars = [];
let bokehOrbs = [];
let constellations = [];
let shootingStars = [];
let dianaPoints = [];
let dianaRevealStart = 0;

function buildDianaConstellation() {
  const fontSize = Math.min(150, Math.max(74, W * 0.16));
  const buffer = document.createElement('canvas');
  const bufferCtx = buffer.getContext('2d');
  buffer.width = Math.ceil(W * 0.9);
  buffer.height = Math.ceil(fontSize * 1.35);
  bufferCtx.clearRect(0, 0, buffer.width, buffer.height);
  bufferCtx.font = `700 ${fontSize}px Cinzel Decorative, Georgia, serif`;
  bufferCtx.textAlign = 'center';
  bufferCtx.textBaseline = 'middle';
  bufferCtx.fillStyle = '#ffffff';
  bufferCtx.fillText('DIANA', buffer.width / 2, buffer.height / 2);

  const pixels = bufferCtx.getImageData(0, 0, buffer.width, buffer.height).data;
  const points = [];
  const step = Math.max(3, Math.round(fontSize / 28));
  const offsetX = (W - buffer.width) / 2;
  const offsetY = H * 0.16 - buffer.height / 2;

  for (let y = 0; y < buffer.height; y += step) {
    for (let x = 0; x < buffer.width; x += step) {
      const alpha = pixels[(y * buffer.width + x) * 4 + 3];
      if (alpha > 150) points.push({ x: offsetX + x, y: offsetY + y, order: 0 });
    }
  }

  points.sort((a, b) => a.x - b.x || a.y - b.y);
  points.forEach((point, index) => {
    point.order = index / Math.max(1, points.length - 1);
    point.phase = Math.random() * Math.PI * 2;
  });
  dianaPoints = points;
}

function buildSpiralGalaxySprite() {
  galaxySpriteSize = Math.min(920, Math.max(560, Math.floor(Math.max(W, H) * 0.88)));
  galaxySprite.width = galaxySpriteSize;
  galaxySprite.height = galaxySpriteSize;

  const cx = galaxySpriteSize / 2;
  const cy = galaxySpriteSize / 2;
  const maxR = galaxySpriteSize * 0.45;

  gCtx.clearRect(0, 0, galaxySpriteSize, galaxySpriteSize);

  // Halo difuso del núcleo galáctico
  const coreHalo = gCtx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
  coreHalo.addColorStop(0, 'rgba(255, 246, 214, 0.34)');
  coreHalo.addColorStop(0.14, 'rgba(244, 180, 224, 0.22)');
  coreHalo.addColorStop(0.34, 'rgba(139, 92, 246, 0.14)');
  coreHalo.addColorStop(0.62, 'rgba(56, 189, 248, 0.06)');
  coreHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  gCtx.fillStyle = coreHalo;
  gCtx.beginPath();
  gCtx.arc(cx, cy, maxR, 0, Math.PI * 2);
  gCtx.fill();

  // Brazos espirales logarítmicos con miles de micro-estrellas y polvo cósmico
  const arms = 4;
  const armColors = [
    'rgba(255, 236, 179, ',
    'rgba(244, 162, 218, ',
    'rgba(182, 152, 255, ',
    'rgba(130, 216, 255, '
  ];

  // Nubes de polvo a lo largo de los brazos
  for (let a = 0; a < arms; a++) {
    const baseAngle = (a * Math.PI * 2) / arms;
    for (let i = 0; i < 48; i++) {
      const t = i / 48;
      const r = Math.pow(t, 0.85) * maxR * 0.92;
      const theta = baseAngle + t * 3.8 + (Math.random() - 0.5) * 0.35;
      const px = cx + Math.cos(theta) * r;
      const py = cy + Math.sin(theta) * r * 0.62;
      const cloudR = 14 + (1 - t) * 28 + Math.random() * 14;
      const col = armColors[(a + (Math.random() > 0.6 ? 1 : 0)) % armColors.length];
      const grad = gCtx.createRadialGradient(px, py, 0, px, py, cloudR);
      grad.addColorStop(0, `${col}${0.08 * (1 - t * 0.55)})`);
      grad.addColorStop(1, `${col}0)`);
      gCtx.fillStyle = grad;
      gCtx.beginPath();
      gCtx.arc(px, py, cloudR, 0, Math.PI * 2);
      gCtx.fill();
    }
  }

  // Estrellas individuales de la galaxia espiral
  const totalGalaxyStars = 1250;
  for (let i = 0; i < totalGalaxyStars; i++) {
    const arm = i % arms;
    const t = Math.pow(Math.random(), 0.72);
    const r = t * maxR * 0.96;
    const spread = (Math.random() - 0.5) * (0.55 + t * 0.85);
    const theta = (arm * Math.PI * 2) / arms + t * 4.1 + spread;
    const px = cx + Math.cos(theta) * r + (Math.random() - 0.5) * 14;
    const py = cy + Math.sin(theta) * r * 0.62 + (Math.random() - 0.5) * 14;

    const alpha = (1 - t * 0.72) * (0.35 + Math.random() * 0.65);
    const size = (1 - t * 0.45) * (0.45 + Math.random() * 1.45);
    const col = t < 0.2 ? 'rgba(255, 248, 224, ' : armColors[arm];

    gCtx.fillStyle = `${col}${alpha.toFixed(3)})`;
    gCtx.beginPath();
    gCtx.arc(px, py, size, 0, Math.PI * 2);
    gCtx.fill();
  }

  // Centro luminoso dorado
  const brightCore = gCtx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.16);
  brightCore.addColorStop(0, 'rgba(255, 253, 240, 0.72)');
  brightCore.addColorStop(0.45, 'rgba(255, 224, 150, 0.25)');
  brightCore.addColorStop(1, 'rgba(255, 224, 150, 0)');
  gCtx.fillStyle = brightCore;
  gCtx.beginPath();
  gCtx.arc(cx, cy, maxR * 0.16, 0, Math.PI * 2);
  gCtx.fill();
}

function initCosmosEntities() {
  const count = Math.min(460, Math.floor((W * H) / 3000));
  stars = Array.from({ length: count }, () => {
    const depth = Math.random();
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: 0.4 + Math.pow(depth, 1.8) * 2.2,
      depth,
      color: starPalette[Math.floor(Math.random() * starPalette.length)],
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.028,
      isSparkle: Math.random() < 0.1
    };
  });

  // Luces bokeh cósmicas flotando lentamente
  bokehOrbs = Array.from({ length: 18 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 18 + Math.random() * 44,
    vx: (Math.random() - 0.5) * 0.16,
    vy: -0.08 - Math.random() * 0.18,
    alpha: 0.03 + Math.random() * 0.055,
    color: starPalette[Math.floor(Math.random() * starPalette.length)],
    phase: Math.random() * Math.PI * 2
  }));

  // 3 constelaciones delicadas en el cielo
  constellations = [
    [
      { x: W * 0.1, y: H * 0.18 },
      { x: W * 0.16, y: H * 0.14 },
      { x: W * 0.22, y: H * 0.19 },
      { x: W * 0.19, y: H * 0.27 },
      { x: W * 0.12, y: H * 0.25 }
    ],
    [
      { x: W * 0.78, y: H * 0.64 },
      { x: W * 0.84, y: H * 0.6 },
      { x: W * 0.9, y: H * 0.66 },
      { x: W * 0.86, y: H * 0.74 }
    ],
    [
      { x: W * 0.12, y: H * 0.68 },
      { x: W * 0.18, y: H * 0.73 },
      { x: W * 0.25, y: H * 0.7 }
    ]
  ];
}

function resizeCanvases() {
  W = window.innerWidth;
  H = window.innerHeight;
  dpr = Math.min(window.devicePixelRatio || 1, 2);

  [spaceCanvas, fwCanvas].forEach((cv) => {
    cv.width = Math.floor(W * dpr);
    cv.height = Math.floor(H * dpr);
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
  });
  sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  buildSpiralGalaxySprite();
  initCosmosEntities();
  buildDianaConstellation();
}

function spawnShootingStar() {
  const startX = Math.random() * W * 0.85 + W * 0.1;
  const startY = Math.random() * H * 0.36;
  const angle = Math.PI * (0.68 + Math.random() * 0.16);
  const speed = 10 + Math.random() * 8;
  shootingStars.push({
    x: startX,
    y: startY,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    len: 80 + Math.random() * 95,
    life: 1,
    decay: 0.015 + Math.random() * 0.012
  });
}

function drawRingedPlanet(time) {
  const px = W * 0.84 - pointer.tx * 18;
  const py = H * 0.19 - pointer.ty * 18;
  const radius = Math.min(34, Math.max(20, W * 0.028));

  sCtx.save();
  sCtx.translate(px, py);

  // Halo suave atmosférico
  const glow = sCtx.createRadialGradient(0, 0, radius * 0.5, 0, 0, radius * 3.1);
  glow.addColorStop(0, 'rgba(246, 170, 214, 0.22)');
  glow.addColorStop(0.5, 'rgba(167, 139, 250, 0.09)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sCtx.fillStyle = glow;
  sCtx.beginPath();
  sCtx.arc(0, 0, radius * 3.1, 0, Math.PI * 2);
  sCtx.fill();

  // Mitad trasera del anillo
  sCtx.save();
  sCtx.rotate(-0.34);
  sCtx.strokeStyle = 'rgba(248, 216, 137, 0.32)';
  sCtx.lineWidth = Math.max(2.5, radius * 0.14);
  sCtx.beginPath();
  sCtx.ellipse(0, 0, radius * 2.15, radius * 0.55, 0, Math.PI, Math.PI * 2);
  sCtx.stroke();
  sCtx.restore();

  // Esfera del planeta
  const planetGrad = sCtx.createRadialGradient(
    -radius * 0.38,
    -radius * 0.35,
    radius * 0.12,
    0,
    0,
    radius
  );
  planetGrad.addColorStop(0, '#fff3d6');
  planetGrad.addColorStop(0.35, '#e8a8d8');
  planetGrad.addColorStop(0.72, '#5b3c9e');
  planetGrad.addColorStop(1, '#120a2c');
  sCtx.fillStyle = planetGrad;
  sCtx.beginPath();
  sCtx.arc(0, 0, radius, 0, Math.PI * 2);
  sCtx.fill();

  // Mitad delantera del anillo con brillo sutil
  sCtx.save();
  sCtx.rotate(-0.34);
  const ringAlpha = 0.48 + 0.1 * Math.sin(time * 0.0018);
  sCtx.strokeStyle = `rgba(255, 238, 192, ${ringAlpha})`;
  sCtx.lineWidth = Math.max(2.6, radius * 0.14);
  sCtx.beginPath();
  sCtx.ellipse(0, 0, radius * 2.15, radius * 0.55, 0, 0, Math.PI);
  sCtx.stroke();

  sCtx.strokeStyle = 'rgba(196, 181, 253, 0.28)';
  sCtx.lineWidth = 1.2;
  sCtx.beginPath();
  sCtx.ellipse(0, 0, radius * 2.45, radius * 0.64, 0, 0, Math.PI);
  sCtx.stroke();
  sCtx.restore();

  sCtx.restore();
}

function drawStarCross(ctx, x, y, r, alpha, color) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.9;
  const arm = r * 3.4;
  ctx.beginPath();
  ctx.moveTo(x - arm, y);
  ctx.lineTo(x + arm, y);
  ctx.moveTo(x, y - arm);
  ctx.lineTo(x, y + arm);
  ctx.stroke();
  ctx.restore();
}

function renderSpace(time) {
  sCtx.clearRect(0, 0, W, H);

  pointer.tx += ((pointer.x - W / 2) / Math.max(W, 1) - pointer.tx) * 0.04;
  pointer.ty += ((pointer.y - H / 2) / Math.max(H, 1) - pointer.ty) * 0.04;

  // 1. Galaxia espiral girando majestuosamente en el fondo
  sCtx.save();
  sCtx.translate(W * 0.48 - pointer.tx * 12, H * 0.42 - pointer.ty * 12);
  sCtx.rotate(-0.32 + time * 0.000035);
  sCtx.globalAlpha = 0.92;
  sCtx.drawImage(galaxySprite, -galaxySpriteSize / 2, -galaxySpriteSize / 2);
  sCtx.restore();

  // 2. Planeta anillado cósmico
  drawRingedPlanet(time);

  // 3. Constelaciones sutiles que brillan más cerca del cursor
  for (const group of constellations) {
    let minDist = Infinity;
    for (const pt of group) {
      const d = Math.hypot(pt.x - pointer.x, pt.y - pointer.y);
      if (d < minDist) minDist = d;
    }
    const hoverBoost = Math.max(0, 1 - minDist / 260) * 0.28;
    const lineAlpha = 0.1 + hoverBoost + 0.04 * Math.sin(time * 0.0015);

    sCtx.save();
    sCtx.strokeStyle = `rgba(248, 216, 137, ${lineAlpha})`;
    sCtx.lineWidth = 0.9;
    sCtx.beginPath();
    group.forEach((pt, idx) => {
      const px = pt.x - pointer.tx * 14;
      const py = pt.y - pointer.ty * 14;
      if (idx === 0) sCtx.moveTo(px, py);
      else sCtx.lineTo(px, py);
    });
    sCtx.stroke();

    group.forEach((pt) => {
      const px = pt.x - pointer.tx * 14;
      const py = pt.y - pointer.ty * 14;
      sCtx.fillStyle = `rgba(255, 244, 204, ${0.62 + hoverBoost})`;
      sCtx.beginPath();
      sCtx.arc(px, py, 1.9 + hoverBoost * 2, 0, Math.PI * 2);
      sCtx.fill();
    });
    sCtx.restore();
  }

  // 4. Campo de estrellas multicapa con parpadeo
  for (const s of stars) {
    s.phase += s.speed;
    const twinkle = 0.36 + 0.64 * (0.5 + 0.5 * Math.sin(s.phase));
    const px = s.x - pointer.tx * (8 + s.depth * 26);
    const py = s.y - pointer.ty * (8 + s.depth * 26);

    sCtx.globalAlpha = twinkle;
    sCtx.fillStyle = s.color;
    sCtx.beginPath();
    sCtx.arc(px, py, s.r, 0, Math.PI * 2);
    sCtx.fill();

    if (s.isSparkle && twinkle > 0.78) {
      drawStarCross(sCtx, px, py, s.r, twinkle * 0.7, s.color);
    }
  }

  // Las estrellas se ordenan para revelar lentamente el nombre de Diana.
  if (dianaPoints.length && dianaRevealStart) {
    const reveal = Math.min(1, Math.max(0, (time - dianaRevealStart - 650) / 4200));
    const pulse = 0.72 + 0.18 * Math.sin(time * 0.0022);
    sCtx.save();
    sCtx.shadowColor = '#f8d889';
    sCtx.shadowBlur = 12;
    for (const point of dianaPoints) {
      if (point.order > reveal) continue;
      const alpha = (0.5 + pulse * 0.5) * Math.min(1, (reveal - point.order) * 12 + 0.45);
      const radius = 1.15 + 0.8 * (0.5 + 0.5 * Math.sin(time * 0.003 + point.phase));
      sCtx.globalAlpha = alpha;
      sCtx.fillStyle = point.order > reveal - 0.018 ? '#fff7c7' : '#f8d889';
      sCtx.beginPath();
      sCtx.arc(point.x - pointer.tx * 7, point.y - pointer.ty * 7, radius, 0, Math.PI * 2);
      sCtx.fill();
    }
    sCtx.restore();
  }

  // 5. Bokeh dorado flotante suave
  for (const b of bokehOrbs) {
    b.x += b.vx;
    b.y += b.vy;
    if (b.y < -b.r) {
      b.y = H + b.r;
      b.x = Math.random() * W;
    }
    if (b.x < -b.r) b.x = W + b.r;
    if (b.x > W + b.r) b.x = -b.r;

    const pulse = 0.7 + 0.3 * Math.sin(time * 0.001 + b.phase);
    const grad = sCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    grad.addColorStop(0, b.color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.save();
    sCtx.globalAlpha = b.alpha * pulse;
    sCtx.fillStyle = grad;
    sCtx.beginPath();
    sCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.restore();
  }

  // 6. Estrellas fugaces con destello de polvo
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const st = shootingStars[i];
    st.x += st.vx;
    st.y += st.vy;
    st.life -= st.decay;

    if (st.life <= 0) {
      shootingStars.splice(i, 1);
      continue;
    }

    if (Math.random() < 0.35) {
      cursorSparks.push({
        x: st.x,
        y: st.y,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        r: 1.1,
        alpha: 0.85,
        color: '#e0e7ff'
      });
    }

    const mag = Math.hypot(st.vx, st.vy);
    const tailX = st.x - (st.vx / mag) * st.len;
    const tailY = st.y - (st.vy / mag) * st.len;

    const grad = sCtx.createLinearGradient(st.x, st.y, tailX, tailY);
    grad.addColorStop(0, `rgba(255, 253, 232, ${st.life})`);
    grad.addColorStop(0.3, `rgba(196, 181, 253, ${st.life * 0.65})`);
    grad.addColorStop(1, 'rgba(196, 181, 253, 0)');

    sCtx.save();
    sCtx.strokeStyle = grad;
    sCtx.lineWidth = 2.1;
    sCtx.lineCap = 'round';
    sCtx.beginPath();
    sCtx.moveTo(st.x, st.y);
    sCtx.lineTo(tailX, tailY);
    sCtx.stroke();

    // Cabeza luminosa
    sCtx.fillStyle = `rgba(255, 255, 255, ${st.life})`;
    sCtx.beginPath();
    sCtx.arc(st.x, st.y, 2, 0, Math.PI * 2);
    sCtx.fill();
    sCtx.restore();
  }

  sCtx.globalAlpha = 1;
}

/* =====================================================================
   CANVAS 2: MOTOR AVANZADO Y ABUNDANTE DE FUEGOS ARTIFICIALES
   ===================================================================== */
const MAX_PARTICLES = 1850;
const rockets = [];
const particles = [];
const shockwaves = [];
const cursorSparks = [];
const flashes = [];

const fireworkPalettes = [
  ['#fde047', '#facc15', '#fef08a', '#ffffff'], // Oro champaña
  ['#f472b6', '#fb7185', '#fbcfe8', '#fde68a'], // Rosa estelar
  ['#a78bfa', '#c084fc', '#e879f9', '#f5f3ff'], // Violeta galaxia
  ['#38bdf8', '#7dd3fc', '#67e8f9', '#e0f2fe'], // Cyan nebulosa
  ['#34d399', '#6ee7b7', '#fde047', '#ffffff'], // Aurora esmeralda
  ['#fb923c', '#f472b6', '#c084fc', '#fef08a'], // Nebulosa cálida
  ['#f9a8d4', '#93c5fd', '#fde68a', '#ffffff']  // Pastel cósmico
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function launchRocket(targetX, targetY, forcedType = null, depthScale = null) {
  const startX =
    targetX !== undefined
      ? targetX + (Math.random() - 0.5) * 140
      : W * (0.07 + Math.random() * 0.86);
  const tx = targetX !== undefined ? targetX : startX + (Math.random() - 0.5) * 160;
  const ty = targetY !== undefined ? targetY : H * (0.08 + Math.random() * 0.45);

  const palette = pick(fireworkPalettes);
  const types = [
    'chrysanthemum',
    'willow',
    'doubleRing',
    'saturn',
    'heart',
    'star',
    'crackle',
    'spiral'
  ];
  const type = forcedType || pick(types);
  const scale = depthScale ?? (0.78 + Math.random() * 0.45);

  if (Math.random() < 0.35) playLaunchWhistle();

  rockets.push({
    x: Math.max(24, Math.min(W - 24, startX)),
    y: H + 10,
    tx: Math.max(44, Math.min(W - 44, tx)),
    ty: Math.max(55, Math.min(H * 0.65, ty)),
    progress: 0,
    speed: 0.02 + Math.random() * 0.014,
    wobblePhase: Math.random() * Math.PI * 2,
    palette,
    type,
    scale
  });
}

function spawnMiniCrackle(x, y, color) {
  if (particles.length > MAX_PARTICLES) return;
  const count = 8;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const speed = 1 + Math.random() * 1.9;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color: i % 2 === 0 ? '#ffffff' : color,
      size: 1.3 + Math.random() * 0.9,
      alpha: 0.95,
      decay: 0.032 + Math.random() * 0.02,
      gravity: 0.03,
      drag: 0.94,
      sparkle: true,
      canCrackle: false,
      trail: [],
      maxTrail: 3
    });
  }
}

function createExplosion(x, y, palette, type, scale = 1) {
  // Onda expansiva luminosa sutil
  shockwaves.push({
    x,
    y,
    radius: 4,
    maxRadius: (75 + Math.random() * 55) * scale,
    color: palette[0],
    alpha: 0.48
  });

  // Iluminación ambiental de la nebulosa
  flashes.push({
    x,
    y,
    color: palette[0],
    radius: (155 + Math.random() * 90) * scale,
    alpha: 0.25
  });

  playFireworkBoom(scale);

  const addParticle = (vx, vy, color, opts = {}) => {
    if (particles.length >= MAX_PARTICLES) return;
    particles.push({
      x,
      y,
      vx: vx * scale,
      vy: vy * scale,
      color,
      size: (opts.size ?? (1.6 + Math.random() * 1.9)) * Math.max(0.82, scale * 0.92),
      alpha: 1,
      decay: opts.decay ?? (0.0105 + Math.random() * 0.011),
      gravity: opts.gravity ?? 0.044,
      drag: opts.drag ?? 0.968,
      sparkle: opts.sparkle ?? Math.random() < 0.45,
      canCrackle: opts.canCrackle ?? false,
      crackleDone: false,
      trail: [],
      maxTrail: opts.maxTrail ?? 7
    });
  };

  if (type === 'heart') {
    const count = 88;
    const hScale = 0.27 + Math.random() * 0.08;
    for (let i = 0; i < count; i++) {
      const t = (Math.PI * 2 * i) / count;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      addParticle(hx * hScale, hy * hScale, pick(['#f472b6', '#fb7185', '#fbcfe8', '#fde68a']), {
        size: 2.35,
        decay: 0.0105 + Math.random() * 0.006,
        gravity: 0.022,
        drag: 0.962,
        sparkle: true,
        maxTrail: 8
      });
    }
    return;
  }

  if (type === 'saturn') {
    // Núcleo esférico + anillo inclinado 3D estilo galaxia
    const tilt = -0.35 + (Math.random() - 0.5) * 0.4;
    const ringCount = 66;
    const coreCount = 34;
    const altPalette = pick(fireworkPalettes);

    for (let i = 0; i < ringCount; i++) {
      const t = (Math.PI * 2 * i) / ringCount;
      const rx = Math.cos(t) * 5.6;
      const ry = Math.sin(t) * 1.9;
      const vx = rx * Math.cos(tilt) - ry * Math.sin(tilt);
      const vy = rx * Math.sin(tilt) + ry * Math.cos(tilt);
      addParticle(vx, vy, pick(palette), {
        size: 2.2,
        decay: 0.011,
        gravity: 0.028,
        drag: 0.968,
        sparkle: true,
        maxTrail: 8
      });
    }
    for (let i = 0; i < coreCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 0.7 + Math.random() * 2.1;
      addParticle(Math.cos(a) * spd, Math.sin(a) * spd, pick(altPalette), {
        size: 2.1,
        decay: 0.013,
        gravity: 0.03,
        drag: 0.96,
        maxTrail: 5
      });
    }
    return;
  }

  if (type === 'star') {
    const points = 5;
    const count = 96;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const starMod = 0.52 + 0.48 * Math.cos(points * angle);
      const speed = (2.6 + 3.9 * starMod) * (0.92 + Math.random() * 0.16);
      addParticle(Math.cos(angle) * speed, Math.sin(angle) * speed, pick(palette), {
        size: 2.2,
        decay: 0.0115 + Math.random() * 0.007,
        gravity: 0.032,
        drag: 0.968,
        sparkle: true,
        maxTrail: 8
      });
    }
    return;
  }

  if (type === 'willow') {
    const count = 104;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 5.4;
      addParticle(
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        pick(['#fde68a', '#facc15', '#fff8d6', palette[0]]),
        {
          size: 1.9 + Math.random() * 1.4,
          decay: 0.0068 + Math.random() * 0.0055,
          gravity: 0.068,
          drag: 0.976,
          sparkle: true,
          maxTrail: 13
        }
      );
    }
    return;
  }

  if (type === 'spiral') {
    const count = 92;
    const arms = 6;
    for (let i = 0; i < count; i++) {
      const arm = i % arms;
      const step = i / count;
      const angle = (arm * Math.PI * 2) / arms + step * 2.4;
      const speed = 1.6 + step * 4.8;
      addParticle(Math.cos(angle) * speed, Math.sin(angle) * speed, pick(palette), {
        size: 2.0,
        decay: 0.011,
        gravity: 0.034,
        drag: 0.968,
        sparkle: true,
        maxTrail: 9
      });
    }
    return;
  }

  if (type === 'doubleRing') {
    const outerCount = 72;
    const innerCount = 42;
    const outerSpeed = 4.6 + Math.random() * 1.6;
    const innerSpeed = 2.3 + Math.random() * 0.9;
    const altPalette = pick(fireworkPalettes);

    for (let i = 0; i < outerCount; i++) {
      const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.05;
      addParticle(Math.cos(angle) * outerSpeed, Math.sin(angle) * outerSpeed, pick(palette), {
        size: 2.2,
        decay: 0.0115,
        gravity: 0.038,
        drag: 0.968,
        maxTrail: 8
      });
    }
    for (let i = 0; i < innerCount; i++) {
      const angle = (Math.PI * 2 * i) / innerCount;
      addParticle(Math.cos(angle) * innerSpeed, Math.sin(angle) * innerSpeed, pick(altPalette), {
        size: 2.0,
        decay: 0.0135,
        gravity: 0.03,
        drag: 0.962,
        sparkle: true,
        maxTrail: 6
      });
    }
    return;
  }

  // Crisantemo o Crackle (con micro-explosiones secundarias)
  const isCrackle = type === 'crackle';
  const count = isCrackle ? 86 : 104;
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.pow(Math.random(), 0.55) * 6.6 + 0.9;
    addParticle(Math.cos(angle) * speed, Math.sin(angle) * speed, pick(palette), {
      size: 1.7 + Math.random() * 2.1,
      decay: 0.0105 + Math.random() * 0.011,
      gravity: 0.044,
      drag: 0.966,
      sparkle: isCrackle ? true : Math.random() < 0.42,
      canCrackle: isCrackle && Math.random() < 0.34,
      maxTrail: isCrackle ? 6 : 9
    });
  }
}

// Coreografía de lluvia de fuegos artificiales (abanico + corazón central + gran final)
function launchChoreographedFinale(amount = 20) {
  for (let i = 0; i < amount; i++) {
    setTimeout(() => {
      const ratio = i / Math.max(1, amount - 1);
      const isCenter = i === Math.floor(amount / 2) || i === amount - 1;
      const x = isCenter
        ? W * (0.44 + Math.random() * 0.12)
        : W * (0.08 + ratio * 0.84 + (Math.random() - 0.5) * 0.08);
      const y = H * (0.1 + Math.random() * 0.38);
      const forced =
        i === Math.floor(amount / 2)
          ? 'heart'
          : i === amount - 1
            ? 'willow'
            : i % 5 === 0
              ? 'saturn'
              : null;
      launchRocket(x, y, forced, isCenter ? 1.25 : 0.85 + Math.random() * 0.35);
    }, i * 115);
  }
}

function renderFireworks() {
  fCtx.globalCompositeOperation = 'destination-out';
  fCtx.fillStyle = 'rgba(0, 0, 0, 0.21)';
  fCtx.fillRect(0, 0, W, H);
  fCtx.globalCompositeOperation = 'lighter';

  // Destellos en la nebulosa
  for (let i = flashes.length - 1; i >= 0; i--) {
    const fl = flashes[i];
    fl.alpha -= 0.013;
    if (fl.alpha <= 0) {
      flashes.splice(i, 1);
      continue;
    }
    const grad = fCtx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.radius);
    grad.addColorStop(0, fl.color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    fCtx.save();
    fCtx.globalAlpha = fl.alpha;
    fCtx.fillStyle = grad;
    fCtx.beginPath();
    fCtx.arc(fl.x, fl.y, fl.radius, 0, Math.PI * 2);
    fCtx.fill();
    fCtx.restore();
  }

  // Ondas expansivas suaves
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.radius += (sw.maxRadius - sw.radius) * 0.14;
    sw.alpha -= 0.026;
    if (sw.alpha <= 0) {
      shockwaves.splice(i, 1);
      continue;
    }
    fCtx.save();
    fCtx.globalAlpha = sw.alpha;
    fCtx.strokeStyle = sw.color;
    fCtx.lineWidth = 1.6;
    fCtx.beginPath();
    fCtx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
    fCtx.stroke();
    fCtx.restore();
  }

  // Cohetes subiendo con chispitas
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    const prevX = r.x;
    const prevY = r.y;

    r.progress += r.speed;
    const ease = 1 - Math.pow(1 - Math.min(r.progress, 1), 2.25);
    const startY = H + 10;
    const wobble = Math.sin(r.progress * 14 + r.wobblePhase) * 0.9;
    r.x = r.x + (r.tx - r.x) * 0.085 + wobble;
    r.y = startY + (r.ty - startY) * ease;

    if (Math.random() < 0.55) {
      cursorSparks.push({
        x: r.x,
        y: r.y,
        vx: (Math.random() - 0.5) * 0.8,
        vy: 0.6 + Math.random() * 0.8,
        r: 1.1,
        alpha: 0.75,
        color: '#fef08a'
      });
    }

    fCtx.strokeStyle = r.palette[0];
    fCtx.lineWidth = 2.3;
    fCtx.lineCap = 'round';
    fCtx.beginPath();
    fCtx.moveTo(prevX, prevY);
    fCtx.lineTo(r.x, r.y);
    fCtx.stroke();

    fCtx.fillStyle = '#ffffff';
    fCtx.beginPath();
    fCtx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
    fCtx.fill();

    if (r.progress >= 1) {
      createExplosion(r.x, r.y, r.palette, r.type, r.scale);
      rockets.splice(i, 1);
    }
  }

  // Partículas luminosas con estela y crackle secundario
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.trail.push({ x: p.x, y: p.y });
    if (p.trail.length > p.maxTrail) p.trail.shift();

    p.vx *= p.drag;
    p.vy *= p.drag;
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= p.decay;

    if (p.canCrackle && !p.crackleDone && p.alpha < 0.36) {
      p.crackleDone = true;
      spawnMiniCrackle(p.x, p.y, p.color);
    }

    if (p.alpha <= 0.02) {
      particles.splice(i, 1);
      continue;
    }

    const flicker = p.sparkle ? (Math.random() > 0.32 ? 1 : 0.22) : 1;

    if (p.trail.length > 1) {
      fCtx.strokeStyle = p.color;
      fCtx.globalAlpha = p.alpha * 0.62 * flicker;
      fCtx.lineWidth = Math.max(0.8, p.size * 0.82);
      fCtx.beginPath();
      fCtx.moveTo(p.trail[0].x, p.trail[0].y);
      for (let t = 1; t < p.trail.length; t++) {
        fCtx.lineTo(p.trail[t].x, p.trail[t].y);
      }
      fCtx.stroke();
    }

    fCtx.globalAlpha = p.alpha * flicker;
    fCtx.fillStyle = p.color;
    fCtx.beginPath();
    fCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fCtx.fill();
  }

  // Polvo de estrellas del cursor y meteoros
  for (let i = cursorSparks.length - 1; i >= 0; i--) {
    const sp = cursorSparks[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.alpha -= 0.028;
    if (sp.alpha <= 0) {
      cursorSparks.splice(i, 1);
      continue;
    }
    fCtx.globalAlpha = sp.alpha;
    fCtx.fillStyle = sp.color;
    fCtx.beginPath();
    fCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    fCtx.fill();
  }

  fCtx.globalAlpha = 1;
  fCtx.globalCompositeOperation = 'source-over';
}

/* =====================================================================
   BUCLE PRINCIPAL + LANZAMIENTO ABUNDANTE AUTOMÁTICO
   ===================================================================== */
let lastAutoLaunch = 0;
let lastShootingStar = 0;
let sceneStartedAt = 0;

function animate(time) {
  if (!sceneStartedAt) sceneStartedAt = time;
  if (!dianaRevealStart) dianaRevealStart = time;
  renderSpace(time);
  renderFireworks();

  const nightHasArrived = time - sceneStartedAt > 9000;
  if (nightHasArrived) duskLayer.classList.add('is-gone');

  // El cielo se mantiene tranquilo durante el atardecer y se enciende al llegar la noche.
  if (nightHasArrived && time - lastAutoLaunch > 420 + Math.random() * 420) {
    lastAutoLaunch = time;
    const r = Math.random();
    const burstCount = r < 0.24 ? 3 : r < 0.64 ? 2 : 1;
    for (let b = 0; b < burstCount; b++) {
      setTimeout(() => launchRocket(), b * 130);
    }
  }

  // Estrellas fugaces frecuentes
  if (time - lastShootingStar > 2200 + Math.random() * 2900) {
    lastShootingStar = time;
    spawnShootingStar(false);
  }

  requestAnimationFrame(animate);
}

/* =====================================================================
   INTERACCIONES Y BOTONES
   ===================================================================== */
const mainStage = document.getElementById('mainStage');
const letterOverlay = document.getElementById('letterOverlay');
const letterScroll = document.getElementById('letterScroll');
const letterProgressBar = document.getElementById('letterProgressBar');
const openLetterBtn = document.getElementById('openLetterBtn');
const closeLetterBtn = document.getElementById('closeLetterBtn');
const backToSkyBtn = document.getElementById('backToSkyBtn');
const toggleLetterBarBtn = document.getElementById('toggleLetterBarBtn');
const grandFinaleBtn = document.getElementById('grandFinaleBtn');
const celebrateInsideBtn = document.getElementById('celebrateInsideBtn');
const soundToggleBtn = document.getElementById('soundToggleBtn');

function openLetter() {
  openLetterBtn.classList.add('opening');
  launchChoreographedFinale(10);
  setTimeout(() => {
    letterOverlay.classList.add('visible');
    mainStage.classList.add('letter-open');
    toggleLetterBarBtn.textContent = '🌌 Ver Galaxia';
    openLetterBtn.classList.remove('opening');
  }, 260);
}

function closeLetter() {
  letterOverlay.classList.remove('visible');
  mainStage.classList.remove('letter-open');
  toggleLetterBarBtn.textContent = '💌 Leer Carta';
}

openLetterBtn.addEventListener('click', openLetter);
closeLetterBtn.addEventListener('click', closeLetter);
backToSkyBtn.addEventListener('click', closeLetter);

letterOverlay.addEventListener('click', (e) => {
  if (e.target === letterOverlay) closeLetter();
});

letterScroll.addEventListener('scroll', () => {
  const available = letterScroll.scrollHeight - letterScroll.clientHeight;
  const progress = available > 0 ? letterScroll.scrollTop / available : 1;
  letterProgressBar.style.width = `${Math.round(progress * 100)}%`;
  const moonX = 76 - progress * 42;
  const moonY = 12 + progress * 55;
  const moonCut = 25 + progress * 75;
  storyMoon.style.setProperty('--moon-x', `${moonX}vw`);
  storyMoon.style.setProperty('--moon-y', `${moonY}vh`);
  storyMoon.style.setProperty('--moon-cut', `${moonCut}%`);
  storyMoon.classList.toggle('is-rising', progress > 0.55);
});

toggleLetterBarBtn.addEventListener('click', () => {
  if (letterOverlay.classList.contains('visible')) {
    closeLetter();
  } else {
    openLetter();
  }
});

grandFinaleBtn.addEventListener('click', () => launchChoreographedFinale(22));
celebrateInsideBtn.addEventListener('click', () => launchChoreographedFinale(18));

soundToggleBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    initAudio();
    soundToggleBtn.textContent = '🔊 Sonido';
    playFireworkBoom(0.4);
  } else {
    soundToggleBtn.textContent = '🔇 Sonido';
  }
});

// Tocar o hacer clic en el cielo lanza una pareja de fuegos ahí mismo
fwCanvas.addEventListener('pointerdown', (e) => {
  launchRocket(e.clientX, e.clientY, null, 1.15);
  setTimeout(() => {
    launchRocket(
      e.clientX + (Math.random() - 0.5) * 145,
      Math.max(65, e.clientY + (Math.random() - 0.5) * 95),
      null,
      0.92
    );
  }, 120);
});

window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
  document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
  if (Math.random() < 0.5) {
    cursorSparks.push({
      x: e.clientX + (Math.random() - 0.5) * 8,
      y: e.clientY + (Math.random() - 0.5) * 8,
      vx: (Math.random() - 0.5) * 0.75,
      vy: (Math.random() - 0.5) * 0.75 - 0.25,
      r: 1 + Math.random() * 1.7,
      alpha: 0.88,
      color: pick(['#fef08a', '#f5d0fe', '#bae6fd', '#ffffff'])
    });
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && letterOverlay.classList.contains('visible')) {
    closeLetter();
  }
});

window.addEventListener('resize', resizeCanvases);

// Inicio espectacular con lluvia de bienvenida
resizeCanvases();
requestAnimationFrame(animate);

