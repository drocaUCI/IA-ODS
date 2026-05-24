// ==================== DATOS ODS (fuente única) ====================
const odsData = [
    { id:1, name:"Fin de la pobreza", color:"#E5243B", adoption:58, impactExamples:"Uso de IA para mapeo de pobreza mediante imágenes satelitales, predicción de riesgos económicos y optimización de ayudas sociales.", risks:"Posible sesgo en datos históricos que excluye a poblaciones vulnerables." },
    { id:2, name:"Hambre cero", color:"#DDA63A", adoption:72, impactExamples:"Agricultura de precisión, detección temprana de plagas y optimización de cadenas de suministro alimentario.", risks:"Brecha digital en zonas rurales." },
    { id:3, name:"Salud y bienestar", color:"#4C9F38", adoption:85, impactExamples:"Diagnóstico por imágenes médicas, descubrimiento de fármacos, telemedicina predictiva.", risks:"Privacidad de datos clínicos y sesgos en diagnósticos." },
    { id:4, name:"Educación de calidad", color:"#C5192D", adoption:78, impactExamples:"Tutores personalizados, traducción automática para inclusión, análisis de deserción escolar.", risks:"Dependencia tecnológica y desigualdad de acceso." },
    { id:5, name:"Igualdad de género", color:"#FF3A21", adoption:35, impactExamples:"Detección de sesgos en textos, herramientas para equidad salarial.", risks:"Los algoritmos pueden perpetuar estereotipos si no se auditan." },
    { id:6, name:"Agua limpia", color:"#26BDE2", adoption:55, impactExamples:"Monitoreo de calidad del agua con sensores IoT + IA, predicción de sequías.", risks:"Infraestructura costosa." },
    { id:7, name:"Energía asequible", color:"#FCC30B", adoption:80, impactExamples:"Redes inteligentes, predicción de demanda energética, optimización renovable.", risks:"Consumo energético de la propia IA." },
    { id:8, name:"Trabajo decente", color:"#A21942", adoption:45, impactExamples:"Match de empleo, detección de automatización de puestos, formación adaptativa.", risks:"Destrucción de empleos por automatización." },
    { id:9, name:"Industria e innovación", color:"#FD6925", adoption:82, impactExamples:"Gemelos digitales, mantenimiento predictivo, diseño generativo.", risks:"Concentración tecnológica en pocas empresas." },
    { id:10, name:"Reducción desigualdades", color:"#DD1367", adoption:40, impactExamples:"Análisis de políticas inclusivas, detección de discriminación.", risks:"Algoritmos que amplifican desigualdades existentes." },
    { id:11, name:"Ciudades sostenibles", color:"#FD9D24", adoption:68, impactExamples:"Optimización de tráfico, gestión de residuos, eficiencia energética urbana.", risks:"Vigilancia masiva y pérdida de privacidad." },
    { id:12, name:"Producción responsable", color:"#BF8B2E", adoption:52, impactExamples:"Clasificación automática de residuos, trazabilidad de cadenas de suministro.", risks:"Greenwashing mediante IA." },
    { id:13, name:"Acción climática", color:"#3F7E44", adoption:75, impactExamples:"Modelos climáticos de alta resolución, optimización de emisiones.", risks:"Alta huella de carbono del entrenamiento." },
    { id:14, name:"Vida submarina", color:"#0A97D9", adoption:38, impactExamples:"Monitoreo de océanos con drones, detección de pesca ilegal.", risks:"Datos limitados en regiones remotas." },
    { id:15, name:"Vida terrestre", color:"#56C02B", adoption:48, impactExamples:"Detección de deforestación, seguimiento de especies en peligro.", risks:"Sesgo hacia zonas con más datos." },
    { id:16, name:"Paz y justicia", color:"#00689D", adoption:30, impactExamples:"Análisis de conflictos, detección de discursos de odio, justicia predictiva.", risks:"Sesgos raciales y legales." },
    { id:17, name:"Alianzas", color:"#19486A", adoption:50, impactExamples:"Plataformas de colaboración global, compartición de datos para ODS.", risks:"Falta de estándares de interoperabilidad." }
];

// Renderizar ODS con accesibilidad y modal
const container = document.getElementById('ods-container');
function renderODSCards() {
    container.innerHTML = '';
    odsData.forEach(ods => {
        const card = document.createElement('div');
        card.className = 'ods-card relative rounded-xl p-3 sm:p-4 text-white transition-all overflow-hidden min-h-auto py-4 flex flex-col justify-between';
        card.style.backgroundColor = ods.color;
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `ODS ${ods.id}: ${ods.name}, adopción de IA ${ods.adoption}%`);
        card.innerHTML = `
            <div class="absolute top-1 right-2 text-4xl font-black opacity-20">${ods.id}</div>
            <div><i class="fas fa-${ods.id===1?'users':ods.id===2?'leaf':ods.id===3?'heart':ods.id===4?'graduation-cap':ods.id===5?'venus-mars':ods.id===6?'tint':ods.id===7?'bolt':ods.id===8?'building':ods.id===9?'industry':ods.id===10?'scale-balanced':ods.id===11?'city':ods.id===12?'recycle':ods.id===13?'temperature-high':ods.id===14?'fish':ods.id===15?'tree':ods.id===16?'gavel':'handshake'} text-lg mb-1"></i>
            <span class="text-[10px] font-medium opacity-90">ODS ${ods.id}</span>
            <p class="text-xs sm:text-sm font-semibold leading-tight ods-text">${ods.name}</p></div>
            <div class="mt-2"><div class="flex justify-between text-[10px] mb-1"><span>Adopción IA</span><span>${ods.adoption}%</span></div>
            <div class="w-full h-2 bg-white/30 rounded-full"><div class="h-full rounded-full bg-white/80 progress-bar-animated" style="width:0%"></div></div></div>
        `;
        card.addEventListener('click', () => showODSModal(ods));
        card.addEventListener('keydown', (e) => { if(e.key === 'Enter') showODSModal(ods); });
        container.appendChild(card);
        // Intersection Observer para barra de progreso
        const bar = card.querySelector('.progress-bar-animated');
        const observerBar = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting && bar.style.width === '0%') {
                    bar.style.width = `${ods.adoption}%`;
                    observerBar.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        observerBar.observe(card);
    });
}
renderODSCards();

// Modal personalizado
const modal = document.getElementById('odsModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
function showODSModal(ods) {
    modalTitle.innerText = `ODS ${ods.id}: ${ods.name}`;
    modalBody.innerHTML = `
        <div class="border-b pb-2"><span class="font-bold">📊 Adopción de IA:</span> ${ods.adoption}%</div>
        <div><span class="font-bold">🤖 Impacto positivo:</span> ${ods.impactExamples}</div>
        <div><span class="font-bold">⚠️ Riesgos principales:</span> ${ods.risks}</div>
        <div class="text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded"><i class="fas fa-chart-line"></i> La IA puede acelerar el logro de este ODS, pero se requiere gobernanza ética.</div>
    `;
    modal.classList.add('active');
}
document.getElementById('closeModalBtn').addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => { if(e.target === modal) modal.classList.remove('active'); });

// Gráficos dinámicos sincronizados con odsData
const ctxBar = document.getElementById('barChart').getContext('2d');
new Chart(ctxBar, { type: 'bar', data: { labels: odsData.map(o=>`ODS ${o.id}`), datasets: [{ label: 'Adopción IA (%)', data: odsData.map(o=>o.adoption), backgroundColor: odsData.map(o=>o.color), borderRadius: 6 }] }, options: { responsive: true, maintainAspectRatio: true, scales: { y: { beginAtZero: true, max: 100 } } } });

// Radar dinámico usando datos de ODS específicos
const radarCtx = document.getElementById('radarChart').getContext('2d');
const radarLabels = ['Salud (ODS3)', 'Educación (ODS4)', 'Clima (ODS13)', 'Energía (ODS7)', 'Ciudades (ODS11)', 'Pobreza (ODS1)'];
const iaValues = [odsData[2].adoption, odsData[3].adoption, odsData[12].adoption, odsData[6].adoption, odsData[10].adoption, odsData[0].adoption];
const tradValues = [72, 45, 60, 65, 55, 40];
new Chart(radarCtx, { type: 'radar', data: { labels: radarLabels, datasets: [{ label: 'Con IA (%)', data: iaValues, backgroundColor: 'rgba(16,185,129,0.3)', borderColor: '#10b981' }, { label: 'Enfoques tradicionales', data: tradValues, backgroundColor: 'rgba(245,158,11,0.2)', borderColor: '#f59e0b' }] }, options: { responsive: true } });

// Pie chart por categorías
const catSocial = [1,2,3,4,5,16].reduce((acc,id) => acc + odsData.find(o=>o.id===id).adoption,0)/6;
const catAmbiental = [6,13,14,15].reduce((acc,id)=> acc + odsData.find(o=>o.id===id).adoption,0)/4;
const catEconomico = [7,8,9,12].reduce((acc,id)=> acc + odsData.find(o=>o.id===id).adoption,0)/4;
const catInstitucional = [10,11,17].reduce((acc,id)=> acc + odsData.find(o=>o.id===id).adoption,0)/3;
new Chart(document.getElementById('pieChart'), { type: 'pie', data: { labels: ['Social', 'Ambiental', 'Económico', 'Institucional'], datasets: [{ data: [catSocial, catAmbiental, catEconomico, catInstitucional], backgroundColor: ['#E5243B','#26BDE2','#FD6925','#19486A'] }] } });

// Mejoras dinámicas
const mejoras = [{ label: 'Precisión diagnóstica (ODS 3)', before:72, after:96 },{ label: 'Rendimiento agrícola (ODS 2)', before:55, after:82 },{ label: 'Predicción climática (ODS 13)', before:60, after:91 },{ label: 'Eficiencia energética (ODS 7)', before:65, after:89 },{ label: 'Acceso educativo (ODS 4)', before:45, after:73 }];
const improvementsDiv = document.getElementById('improvements-list');
mejoras.forEach(m => { const increase = ((m.after - m.before)/m.before*100).toFixed(0); improvementsDiv.innerHTML += `<div><div class="flex justify-between text-sm"><span>${m.label}</span><span class="font-bold text-emerald-600">+${increase}%</span></div><div class="flex gap-2"><div class="flex-1 h-3 bg-gray-200 rounded-full"><div class="h-full bg-amber-400 rounded-full" style="width:${m.before}%"></div></div><div class="flex-1 h-3 bg-gray-200 rounded-full"><div class="h-full bg-emerald-500 rounded-full" style="width:${m.after}%"></div></div></div><div class="flex gap-2 text-[10px] text-gray-500"><div>Antes: ${m.before}%</div><div>Con IA: ${m.after}%</div></div></div>`; });

// Partículas optimizadas (20 partículas)
const particlesDiv = document.getElementById('particles');
for(let i=0;i<20;i++) { const p = document.createElement('div'); p.className = 'particle'; const size = Math.random() * 6 + 2; p.style.width = size+'px'; p.style.height = size+'px'; p.style.left = Math.random() * 100 + '%'; p.style.top = Math.random() * 100 + '%'; p.style.animationDelay = Math.random() * 5 + 's'; p.style.animationDuration = Math.random() * 8 + 6 + 's'; particlesDiv.appendChild(p); }

// Intersection Observer para fade-up
const faders = document.querySelectorAll('.fade-up');
const observerFade = new IntersectionObserver(entries => { entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }); }, { threshold: 0.1 });
faders.forEach(f => observerFade.observe(f));

// Modo oscuro manual + localStorage
const darkToggle = document.getElementById('darkModeToggle');
const htmlTag = document.documentElement;
if(localStorage.getItem('theme') === 'dark') htmlTag.classList.add('dark');
else if(localStorage.getItem('theme') === 'light') htmlTag.classList.remove('dark');
else if(window.matchMedia('(prefers-color-scheme: dark)').matches) htmlTag.classList.add('dark');
darkToggle.addEventListener('click', () => { htmlTag.classList.toggle('dark'); localStorage.setItem('theme', htmlTag.classList.contains('dark') ? 'dark' : 'light'); });

// Menú hamburguesa
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => { mobileMenu.style.display = mobileMenu.style.display === 'flex' ? 'none' : 'flex'; });
document.querySelectorAll('.nav-link-mobile').forEach(link => { link.addEventListener('click', () => { mobileMenu.style.display = 'none'; }); });

// Scrollspy
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link, .nav-link-mobile');
function updateScrollspy() {
    let current = '';
    sections.forEach(section => { const sectionTop = section.offsetTop - 150; if(scrollY >= sectionTop) current = section.getAttribute('id'); });
    navLinks.forEach(link => { link.classList.remove('nav-link-active'); if(link.getAttribute('href') === `#${current}`) link.classList.add('nav-link-active'); });
}
window.addEventListener('scroll', updateScrollspy);
updateScrollspy();
