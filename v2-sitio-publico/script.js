/* ===== THE WOLVES BARBER â€” script.js ===== */
const WA_NUMBER = '573227418794';
const WA_LINK = `https://wa.me/${WA_NUMBER}`;

const SERVICES = [
  { id:1,  name:"Corte ClÃ¡sico",     desc:"Corte tradicional con acabado impecable, perfilado de nuca y orejas.",    price:25000, cat:"Cortes",    dur:30, img:"images/corte-clasico.jpg" },
  { id:2,  name:"Corte Moderno",     desc:"Estilo contemporÃ¡neo con textura y volumen definido.",                     price:28000, cat:"Cortes",    dur:35, img:"images/corte-moderno.jpg" },
  { id:3,  name:"Fade Bajo",         desc:"Degradado suave desde la nuca con transiciÃ³n gradual.",                    price:30000, cat:"Cortes",    dur:40, img:"images/fade-bajo.jpg" },
  { id:4,  name:"Fade Medio",        desc:"Degradado a media cabeza con contraste elegante.",                        price:30000, cat:"Cortes",    dur:40, img:"images/fade-medio.jpg" },
  { id:5,  name:"Fade Alto",         desc:"Degradado pronunciado desde la sien con efecto dramÃ¡tico.",                price:32000, cat:"Cortes",    dur:40, img:"images/fade-alto.jpg" },
  { id:6,  name:"Texturizado",       desc:"TÃ©cnica de tijera para cabello con movimiento y textura natural.",         price:35000, cat:"Cortes",    dur:45, img:"images/texturizado.jpg" },
  { id:7,  name:"Degradado ClÃ¡sico", desc:"Degradado suave al estilo clÃ¡sico de barberÃ­a.",                          price:28000, cat:"Cortes",    dur:35, img:"images/deg-clasico.jpg" },
  { id:8,  name:"Arreglo de Barba",  desc:"Perfilado y definiciÃ³n de barba con navaja y tijera.",                    price:15000, cat:"Barba",     dur:20, img:"images/arreglo-barba.jpg" },
  { id:9,  name:"Afeitado ClÃ¡sico",  desc:"Afeitado completo con navaja, toalla caliente y productos premium.",       price:20000, cat:"Barba",     dur:30, img:"images/afeitado-clasico.jpg" },
  { id:10, name:"DiseÃ±o de Barba",   desc:"DiseÃ±o artÃ­stico de barba con lÃ­neas precisas y acabado de lujo.",        price:22000, cat:"Barba",     dur:30, img:"images/diseno-barba.jpg" },
  { id:11, name:"Combo ClÃ¡sico",     desc:"Corte ClÃ¡sico + Arreglo de Barba. El pack completo del caballero.",       price:35000, cat:"Combos",   dur:50, img:"images/combo-clasico.jpg" },
  { id:12, name:"Combo Premium",     desc:"Fade Alto + DiseÃ±o de Barba. Para el que no acepta mediocridad.",         price:45000, cat:"Combos",   dur:60, img:"images/combo-premium.jpg" },
  { id:13, name:"Corte NiÃ±o",        desc:"Corte especial para niÃ±os menores de 12 aÃ±os.",                           price:20000, cat:"Especiales",dur:25, img:"images/corte-nino.jpg" },
  { id:14, name:"Tratamiento Capilar",desc:"HidrataciÃ³n y nutriciÃ³n profunda del cuero cabelludo.",                  price:18000, cat:"Especiales",dur:20, img:"images/tratamiento-capilar.jpg" },
];

const BARBERS = [
  { name:"Leonardo MÃ¡rquez", spec:"Especialista en Fades y Degradados" },
  { name:"Albeiro Quiroga",  spec:"Master en Cortes ClÃ¡sicos y Barba" },
  { name:"Johan Rivera",     spec:"Experto en DiseÃ±os y Texturizados" },
  { name:"Carlos Penagos",   spec:"Especialista en Cortes Modernos" },
];

const SEED_REVIEWS = [
  { id:1, name:"Carlos Mendoza", rating:5, comment:"El mejor corte que me han hecho en aÃ±os. Leonardo es un artista con la tijera. Definitivamente mi barberÃ­a de confianza.", date:"2024-05-10" },
  { id:2, name:"AndrÃ©s Ruiz",    rating:5, comment:"Fui por el Combo Premium y quedÃ© impresionado. Albeiro maneja la navaja con una precisiÃ³n increÃ­ble. VolverÃ© pronto.",    date:"2024-05-15" },
  { id:3, name:"Felipe Torres",  rating:4, comment:"Muy buen servicio, el ambiente es brutal. El Fade Alto que me hizo Johan quedÃ³ perfecto.",                              date:"2024-05-20" },
  { id:4, name:"Miguel SÃ¡nchez", rating:5, comment:"The Wolves Barber es otra liga. Desde que entras sabes que es un sitio diferente. El trato y el resultado son premium.", date:"2024-05-22" },
  { id:5, name:"David GarcÃ­a",   rating:5, comment:"LlevÃ© a mi hijo y quedamos los dos encantados. Carlos Penagos hizo un trabajo excelente. Ya somos clientes fijos.",      date:"2024-05-28" },
];

// â”€â”€ HELPERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function formatCOP(n) {
  return '$' + new Intl.NumberFormat('es-CO').format(n);
}

function stars(rating, size) {
  return Array.from({length:5}, (_,i) =>
    `<span class="star ${i < rating ? 'filled':''}" style="font-size:${size||1}rem">â˜…</span>`
  ).join('');
}

function showToast(msg, type) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = 'show ' + (type||'');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.className = '', 3000);
}

function getReviews() {
  try { return JSON.parse(localStorage.getItem('wolves_reviews') || 'null') || SEED_REVIEWS; }
  catch(e) { return SEED_REVIEWS; }
}

function saveReviews(r) {
  localStorage.setItem('wolves_reviews', JSON.stringify(r));
}

function getAppointments() {
  try { return JSON.parse(localStorage.getItem('wolves_appointments') || '[]'); }
  catch(e) { return []; }
}

function saveAppointments(a) {
  localStorage.setItem('wolves_appointments', JSON.stringify(a));
}

function todayStr() {
  return new Date().toISOString().split('T')[0];
}

// â”€â”€ AUTH HELPERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function getUsers() {
  try { return JSON.parse(localStorage.getItem('wolves_users') || '[]'); }
  catch(e) { return []; }
}

function saveUsers(u) {
  localStorage.setItem('wolves_users', JSON.stringify(u));
}

function getCurrentUser() {
  try { return JSON.parse(sessionStorage.getItem('wolves_session') || 'null'); }
  catch(e) { return null; }
}

function requireAuth() { return true; }

function logout() {
  sessionStorage.removeItem('wolves_session');
  window.location.href = 'auth.html';
}

// â”€â”€ NAVBAR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initNavbar() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobile-menu');
  if (ham && mob) {
    ham.addEventListener('click', () => mob.classList.toggle('open'));
  }

  const page = location.pathname.split('/').pop().replace('.html','') || 'index';
  document.querySelectorAll('[data-page]').forEach(el => {
    if (el.dataset.page === page) el.classList.add('active');
  });

  const user = getCurrentUser();
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn && user) {
    logoutBtn.style.display = 'inline-flex';
    logoutBtn.addEventListener('click', logout);
  }
}

// â”€â”€ REVEAL ANIMATIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// â”€â”€ LOCAL CHATBOT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const BOT_KNOWLEDGE = {
  greetings: ['hola','buenos dÃ­as','buenas tardes','buenas noches','hey','saludos','quÃ© tal','buenas'],
  prices: ['precio','precios','costo','costos','cuÃ¡nto','cuanto','vale','valor','tarifa','tarifas'],
  schedule: ['horario','horarios','hora','horas','abierto','abren','cierran','cuando','cuÃ¡ndo','atienden','atenciÃ³n'],
  services: ['servicio','servicios','corte','cortes','fade','barba','texturizado','degradado','afeitado','combo','niÃ±o','capilar'],
  barbers: ['barbero','barberos','quien','quiÃ©n','trabaja','equipo','staff','leonardo','albeiro','johan','carlos'],
  booking: ['reservar','reserva','cita','agendar','agenda','turno','appointment'],
  location: ['dÃ³nde','donde','ubicaciÃ³n','ubicacion','direcciÃ³n','direccion','bogotÃ¡','bogota','local'],
  contact: ['contactar','contacto','hablar','comunicar','dueÃ±o','dueÃ±o','administrador','admin','humano','persona','asesor','whatsapp','numero'],
  thanks: ['gracias','thank','genial','perfecto','excelente','ok','listo'],
  bye: ['adiÃ³s','adios','bye','hasta luego','chao','chau','nos vemos'],
};

function detectIntent(msg) {
  const m = msg.toLowerCase();
  for (const [intent, keywords] of Object.entries(BOT_KNOWLEDGE)) {
    if (keywords.some(k => m.includes(k))) return intent;
  }
  return 'unknown';
}

function getBotReply(msg) {
  const intent = detectIntent(msg);
  const waBtn = `<a href="${WA_LINK}" target="_blank">ðŸ“² Escribir al WhatsApp</a>`;

  switch(intent) {
    case 'greetings':
      return 'Â¡Hola! Bienvenido a The Wolves Barber ðŸº Â¿En quÃ© te puedo ayudar? Puedo contarte sobre nuestros servicios, precios, horarios o barberos.';

    case 'prices':
      return `Nuestros precios son:\n\nâœ‚ï¸ <b>Cortes:</b> ClÃ¡sico $25.000 | Moderno $28.000 | Fade Bajo/Medio $30.000 | Fade Alto $32.000 | Texturizado $35.000 | Degradado ClÃ¡sico $28.000\n\nðŸª’ <b>Barba:</b> Arreglo $15.000 | Afeitado ClÃ¡sico $20.000 | DiseÃ±o de Barba $22.000\n\nðŸŽ <b>Combos:</b> Combo ClÃ¡sico $35.000 | Combo Premium $45.000\n\nâ­ <b>Especiales:</b> Corte NiÃ±o $20.000 | Tratamiento Capilar $18.000`;

    case 'schedule':
      return 'ðŸ•’ Nuestro horario de atenciÃ³n es:\n\nðŸ“… Lunes a SÃ¡bado: 9:00 am â€“ 8:00 pm\nðŸ“… Domingos: 10:00 am â€“ 5:00 pm\n\nTe esperamos en The Wolves Barber.';

    case 'services':
      return 'âœ‚ï¸ Ofrecemos 14 servicios premium:\n\nâ€¢ Cortes: ClÃ¡sico, Moderno, Fade Bajo, Fade Medio, Fade Alto, Texturizado, Degradado ClÃ¡sico\nâ€¢ Barba: Arreglo, Afeitado ClÃ¡sico, DiseÃ±o de Barba\nâ€¢ Combos: ClÃ¡sico y Premium\nâ€¢ Especiales: Corte NiÃ±o y Tratamiento Capilar\n\nPuedes ver todos en la pÃ¡gina de Servicios.';

    case 'barbers':
      return 'ðŸ‘¨â€ðŸ’ˆ Nuestro equipo de maestros barberos:\n\nðŸº Leonardo MÃ¡rquez â€” Especialista en Fades y Degradados\nðŸŒ‘ Albeiro Quiroga â€” Master en Cortes ClÃ¡sicos y Barba\nâš”ï¸ Johan Rivera â€” Experto en DiseÃ±os y Texturizados\nðŸ’ˆ Carlos Penagos â€” Especialista en Cortes Modernos';

    case 'booking':
      return 'ðŸ“… Para reservar tu cita, ve a la secciÃ³n de <b>Reservas</b> en el menÃº. Elige tu servicio, barbero, fecha y hora. Â¡Es muy fÃ¡cil y rÃ¡pido! TambiÃ©n puedes escribirnos directamente: ' + waBtn;

    case 'location':
      return 'ðŸ“ Estamos ubicados en BogotÃ¡, Colombia. Para la direcciÃ³n exacta o mÃ¡s informaciÃ³n, contÃ¡ctanos directamente: ' + waBtn;

    case 'contact':
      return `Â¿Quieres hablar con nuestro equipo? Â¡EscrÃ­benos ahora mismo por WhatsApp y te atendemos de inmediato! ðŸ‘‡\n\n${waBtn}`;

    case 'thanks':
      return 'Â¡Con gusto! ðŸº Si tienes mÃ¡s preguntas, aquÃ­ estoy. Â¡Que disfrutes tu corte!';

    case 'bye':
      return 'Â¡Hasta pronto! ðŸº Te esperamos en The Wolves Barber. Â¡CuÃ­date!';

    default:
      return `No estoy seguro de entender tu pregunta. Puedo ayudarte con:\n\nâ€¢ ðŸ’° Precios de servicios\nâ€¢ ðŸ•’ Horarios de atenciÃ³n\nâ€¢ âœ‚ï¸ Servicios disponibles\nâ€¢ ðŸ‘¨â€ðŸ’ˆ Nuestros barberos\nâ€¢ ðŸ“… CÃ³mo reservar\n\nO si prefieres hablar con alguien de nuestro equipo: ${waBtn}`;
  }
}

// â”€â”€ CHAT WIDGET â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initChat() {
  const toggle = document.getElementById('chat-toggle');
  const panel  = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  const input  = document.getElementById('chat-input');
  const send   = document.getElementById('chat-send');
  const msgs   = document.getElementById('chat-messages');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', () => panel.classList.toggle('open'));
  if (closeBtn) closeBtn.addEventListener('click', () => panel.classList.remove('open'));

  function appendMsg(html, role) {
    const div = document.createElement('div');
    div.className = 'chat-msg ' + role;
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  function sendMsg(text) {
    if (!text.trim()) return;
    appendMsg(text, 'user');
    if (input) input.value = '';

    setTimeout(() => {
      const reply = getBotReply(text);
      appendMsg(reply.replace(/\n/g, '<br>'), 'bot');
    }, 400);
  }

  if (send) send.addEventListener('click', () => sendMsg(input?.value || ''));
  if (input) input.addEventListener('keydown', e => { if(e.key==='Enter') sendMsg(input.value); });

  document.querySelectorAll('.chat-quick-btn').forEach(btn => {
    btn.addEventListener('click', () => sendMsg(btn.textContent));
  });
}

// â”€â”€ INIT ALL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initReveal();
  initChat();
});

