const terminalLog = document.getElementById('boot-log');
const appRoot = document.getElementById('app-root');
const terminalOverlay = document.getElementById('terminal-overlay');

const bootSequence = [
    "> INICIALIZANDO SISTEMA DE DISEÑO GÓTICO-Y2K...",
    "> CARGANDO PROTOCOLOS DE IDENTIDAD VISUAL...",
    "> ESCANEANDO ARCHIVOS TRIBALES Y ASSETS...",
    "> FOUND: tribal_1.png, tribal_2.png, tribal_4.png...",
    "> ACCEDIENDO AL PORTAFOLIO DE SERGIO SANCHEZ-DAZER...",
    "> CARGANDO PROYECTOS DE ALTA RESOLUCIÓN...",
    "> APLICANDO TIPOGRAFÍA NOBNOKS METAL...",
    "> DESBLOQUEANDO EL LEGADO DE DISEÑO...",
    "> SISTEMA LISTO. BIENVENIDO USUARIO."
];

let logIndex = 0;

function typeLog() {
    if (logIndex < bootSequence.length) {
        const line = document.createElement('div');
        line.textContent = bootSequence[logIndex];
        terminalLog.appendChild(line);
        logIndex++;
        setTimeout(typeLog, 400);
    } else {
        setTimeout(bootComplete, 1000);
    }
}

function bootComplete() {
    terminalOverlay.style.transition = 'opacity 1s ease';
    terminalOverlay.style.opacity = '0';
    setTimeout(() => {
        terminalOverlay.style.display = 'none';
        appRoot.style.display = 'block';
        injectContent();
    }, 1000);
}

const portfolioData = [
    {
        name: "IDENTIDAD CORPORATIVA",
        img: "img/logo 1 (1).png",
        desc: "Desarrollo de marcas con un enfoque radical y estéticas oscuras. Sistemas visuales que desafían el statu quo y perduran en el tiempo.",
        images: ["img/logo 1 (1).png", "img/logo 2.jpg", "img/logo 3.jpg"]
    },
    { name: "DISEÑO EDITORIAL", img: "img/editorial.jpg", desc: "Maquetación y dirección de arte para publicaciones impresas y digitales. Tipografía transgresora y layouts arquitectónicos." },
    {
        name: "RETRATOS MANUALES",
        img: "img/love.jpg",
        desc: "Ilustración tradicional y rostros que capturan la esencia pura. Trazos meticulosos que desafían la inmediatez de la era digital.",
        images: ["img/love.jpg", "img/retrato.jpg", "img/retrato 2.jpg"]
    },
    { name: "DISEÑO WEB Y UI", img: "img/pagina.PNG", desc: "Interfaces brutales y experimentales. Experiencias de usuario que rompen las reglas establecidas manteniendo la funcionalidad absoluta." },
    {
        name: "FOTOGRAFÍA",
        img: "img/moon.jpg",
        desc: "Captura de atmósferas oscuras y momentos sin filtrar. Lentes que documentan la realidad desde ángulos anarquistas y crudos.",
        images: [
            "img/moon.jpg", "img/fotos (1).jpg", "img/fotos (2).jpg", "img/fotos (3).jpg",
            "img/fotos (4).jpg", "img/fotos (5).jpg", "img/fotos (6).jpg", "img/fotos (7).jpg",
            "img/fotos (8).jpg", "img/fotos (9).jpg", "img/fotos (10).jpg", "img/fotos (11).jpg",
            "img/fotos (12).jpg", "img/fotos (13).jpg", "img/fotos (14).jpg"
        ]
    },
    {
        name: "DIRECCIÓN CREATIVA",
        img: "img/titulo.jpg",
        desc: "Liderazgo en la concepción visual de campañas con impacto garantizado. Visión panorámica para cada ecosistema estético.",
        images: ["img/titulo.jpg", "img/creativa (1).jpg", "img/creativa (2).jpg", "img/creativa (3).jpg", "img/creativa (4).jpg"]
    }
];

function injectContent() {
    appRoot.innerHTML = `
        <header class="gothic-container">
            <img src="gif/araña 6.gif" alt="" style="position: absolute; top: 10%; right: -2%; width: 250px; z-index: 5; opacity: 0.7; pointer-events: none; transform: rotate(-20deg);">
            <div class="tribal-bg tb-top-left"><img src="img/tribal 1.png" alt=""></div>
            <h1 class="float">SERGIO SANCHEZ<br>DAZER</h1>
            <h3 style="text-align: center; color: var(--primary); letter-spacing: 10px; font-size: 2.5rem; -webkit-text-stroke: 1px white; text-shadow: 0 0 15px var(--secondary); margin-bottom: 3rem;">PORTAFOLIO DISEÑADOR</h3>
            <style>
                .lightning-btn {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 280px;
                    height: 70px;
                    background-color: white;
                    color: black;
                    text-decoration: none;
                    font-family: var(--font-ui);
                    font-weight: bold;
                    font-size: 1.4rem;
                    text-align: center;
                    /* Horizontal Lightning bolt shape */
                    clip-path: polygon(10% 0%, 100% 0%, 93% 50%, 100% 50%, 90% 100%, 0% 100%, 7% 50%, 0% 50%);
                    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.3s ease;
                    filter: drop-shadow(0 0 10px var(--secondary));
                    padding: 0;
                }
                .lightning-btn:hover {
                    transform: scale(1.1) rotate(2deg);
                    filter: drop-shadow(0 0 20px var(--primary));
                    color: var(--primary);
                }
            </style>
            <div style="display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap; margin-bottom: 2rem;">
                <a href="#quien-soy" class="lightning-btn">¿QUIÉN SOY?</a>
                <a href="#herramientas" class="lightning-btn" style="font-size: 1.2rem;">HERRAMIENTAS</a>
                <a href="#mis-proyectos" class="lightning-btn" style="font-size: 1.2rem;">MIS PROYECTOS</a>
            </div>
        </header>

        <main class="container-fluid gothic-container px-4 px-lg-5">
            <div class="row g-5">
                <!-- Sidebar (Left Column) -->
                <aside class="col-lg-4 sidebar-panel" id="quien-soy">
                    <div id="perfil-container-box" class="glass-panel text-center perfil-container" style="margin-bottom: 2rem; padding: 2rem; cursor: pointer;">
                        <div class="tribal-bg tb-top-left" style="transform: scale(0.6) translate(-50%, -50%);"><img src="img/tribal 11.png" alt=""></div>
                        <img src="img/yo.jpg" alt="Sergio Sanchez Dazer" style="width: 100%; max-width: 250px; border: 2px solid var(--border); border-radius: 20px; filter: drop-shadow(0 0 20px var(--secondary)); margin-bottom: 2rem;">
                        <style>
                            .perfil-container {
                                transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
                                transform-origin: center center;
                            }
                            .perfil-container:hover {
                                transform: scale(1.03);
                                box-shadow: 0 0 30px rgba(255, 0, 0, 0.3);
                            }
                            .perfil-text {
                                cursor: pointer;
                            }
                            .perfil-text:hover {
                                text-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
                            }
                        </style>
                        <h2 style="font-size: 1.8rem; margin-bottom: 1rem; border-bottom: none; padding-bottom: 0;">PERFIL TÁCTICO</h2>
                        <div id="perfil-preview" class="perfil-text">
                            <p style="font-size: 1.15rem; text-align: justify; color: #fff; margin-bottom: 0; font-family: var(--font-ui); letter-spacing: 0.5px;">
                                Operando desde las sombras del diseño, construyo marcas y experiencias que se niegan a ser ignoradas... <br><span style="color: var(--primary); font-size: 1.1rem; font-family: var(--font-heading); letter-spacing: 2px; margin-top: 15px; display: inline-block;">[ CLICK PARA EXPANDIR EXPEDIENTE ]</span>
                            </p>
                        </div>
                        <div id="perfil-full" class="perfil-text" style="display: none; opacity: 0; transition: opacity 0.5s ease; margin-top: 1rem; border-top: 1px solid var(--border); padding-top: 1rem; cursor: pointer;">
                            <p style="font-size: 1.15rem; text-align: justify; color: #fff; margin-bottom: 1rem; font-family: var(--font-ui); letter-spacing: 0.5px;">
                                Tengo 21 años y el dibujo siempre ha sido mi instinto más primario. Mi visión del diseño no es simplemente adornar, sino crear proyectos que respiren, que griten y que jamás permitan que se pierda la identidad propia de quien los porta.
                            </p>
                            <p style="font-size: 1.15rem; text-align: justify; color: #fff; margin-bottom: 1rem; font-family: var(--font-ui); letter-spacing: 0.5px;">
                                Veo mucho más allá de las métricas de lo superficial. Me niego rotundamente a limitarme a seguir las reglas fijas de una industria que premia lo genérico.
                            </p>
                            <p style="font-size: 1.3rem; text-align: justify; margin-bottom: 0; font-weight: bold; color: #ffffff; font-family: var(--font-heading); letter-spacing: 1px; text-shadow: 0 0 5px var(--secondary);">
                                Soy un alma libre que no le tiene miedo a nada ni a expresarse. Un anarquista visual en estado puro.
                            </p>
                            <div style="text-align: center; margin-top: 20px;">
                                <span style="color: var(--primary); font-size: 1.1rem; font-family: var(--font-heading); letter-spacing: 2px;">[ OCULTAR EXPEDIENTE ]</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="glass-panel" style="padding: 2rem; margin-bottom: 2rem;">
                        <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem; text-align: left;">COMPETENCIAS CLAVE</h2>
                        <ul class="skills-list" style="list-style: none; padding-left: 0;">
                            ${portfolioData.map((p, index) => `
                                <li style="margin-bottom: 15px; cursor: pointer; transition: color 0.3s; color: #fff; font-size: 1.1rem; font-weight: bold; letter-spacing: 1px;" 
                                    onmouseover="this.style.color='var(--primary)'; this.style.textShadow='0 0 10px var(--primary)'" 
                                    onmouseout="this.style.color='#fff'; this.style.textShadow='none'" 
                                    onclick="openGallery(${index})">
                                    > ${p.name}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <div class="glass-panel" style="padding: 2rem;" id="herramientas">
                        <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem; text-align: left;">SOFTWARE / HERRAMIENTAS</h2>
                        <ul class="skills-list" style="list-style: none; padding-left: 0;">
                            <li style="display: flex; align-items: center; gap: 10px;">
                                <img src="img/ilustrator.jpg" alt="Ai" style="width: 24px; height: 24px; border-radius: 5px; filter: drop-shadow(0 0 5px var(--primary));"> 
                                > Adobe Illustrator
                            </li>
                            <li style="display: flex; align-items: center; gap: 10px;">
                                <img src="img/photo.jpg" alt="Ps" style="width: 24px; height: 24px; border-radius: 5px; filter: drop-shadow(0 0 5px var(--primary));"> 
                                > Adobe Photoshop
                            </li>
                            <li style="display: flex; align-items: center; gap: 10px;">
                                <img src="img/ibis paint.jpg" alt="Ibis" style="width: 24px; height: 24px; border-radius: 5px; filter: drop-shadow(0 0 5px var(--primary));">
                                > Ibis Paint
                            </li>
                            <li style="display: flex; align-items: center; gap: 10px;">
                                <img src="img/canva.jpg" alt="Canva" style="width: 24px; height: 24px; border-radius: 5px; filter: drop-shadow(0 0 5px var(--primary));"> 
                                > Canva (Pro)
                            </li>
                            <li style="display: flex; align-items: center; gap: 10px;">
                                <img src="img/office.jpg" alt="Office" style="width: 24px; height: 24px; border-radius: 5px; filter: drop-shadow(0 0 5px var(--primary));">
                                > Microsoft Office
                            </li>
                        </ul>
                    </div>

                    <div class="glass-panel" style="padding: 2rem; margin-top: 2rem;">
                        <img src="gif/araña 2.gif" alt="" style="position: absolute; bottom: -40px; right: -40px; width: 180px; z-index: 5; opacity: 0.7; pointer-events: none; transform: rotate(-20deg);">
                        <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem; text-align: left;">CONTACTOS</h2>
                        <ul class="skills-list" style="list-style: none; padding-left: 0;">
                            <li style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                                <span style="font-weight: bold; color: var(--primary); font-size: 1.5rem; line-height: 1;">></span> 
                                <a href="mailto:dazer0929@gmail.com" style="color: #fff; text-decoration: none; font-size: 1.1rem; transition: color 0.3s;" onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='#fff'">dazer0929@gmail.com</a>
                            </li>
                            <li style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                                <img src="img/wasa.jpg" alt="WhatsApp" style="width: 24px; height: 24px; border-radius: 5px; filter: drop-shadow(0 0 5px var(--primary));"> 
                                <span style="color: #fff; font-size: 1.1rem;">3208274528</span>
                            </li>
                            <li style="display: flex; align-items: center; gap: 10px;">
                                <img src="img/insta.jpg" alt="Instagram" style="width: 24px; height: 24px; border-radius: 5px; filter: drop-shadow(0 0 5px var(--primary));"> 
                                <a href="https://instagram.com/Dazer_EX" target="_blank" style="color: #fff; text-decoration: none; font-size: 1.1rem; transition: color 0.3s;" onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='#fff'">Dazer_EX</a>
                            </li>
                        </ul>
                    </div>

                    <div class="glass-panel" style="padding: 2rem; margin-top: 2rem; text-align: center;">
                        <h2 style="font-size: 1.8rem; margin-bottom: 1.5rem; text-align: left;">MÁS DE MÍ</h2>
                        <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 15px;">
                            <img src="img/insta.jpg" alt="Instagram" style="width: 35px; height: 35px; border-radius: 8px;">
                            <span style="font-size: 2rem; font-weight: bold; color: white;">:</span>
                        </div>
                        <img src="img/qrcode_www.instagram.com.png" alt="Código QR" style="width: 100%; max-width: 250px; border-radius: 10px; border: 2px solid var(--border); filter: drop-shadow(0 0 10px var(--primary));">
                    </div>
                </aside>

                <!-- Main Content (Right Column) -->
                <div class="col-lg-8 main-content-panel">
                    <!-- Sección 1: Marca Personal -->
                    <section class="glass-panel" id="marca-personal">
                        <img src="gif/araña 1.gif" alt="" style="position: absolute; top: -50px; right: -40px; width: 300px; z-index: 5; opacity: 0.8; pointer-events: none; transform: rotate(15deg);">
                        <div class="tribal-bg tb-bottom-right"><img src="img/tribal 2.png" alt=""></div>
                        <h2 style="text-align: left;">MARCA PERSONAL</h2>
                        <p style="font-size: 1.3rem; text-align: justify; margin-bottom: 1.5rem;">
                            La creatividad no es un evento fortuito, es una metodología agresiva. En un entorno digital saturado de estéticas genéricas, mi enfoque se centra en la disrupción visual y la expresión pura. La influencia del estilo gótico, la estética Y2K y el brutalismo convergen para crear identidades que no solo comunican, sino que dominan el espacio que ocupan.
                        </p>
                        <p style="font-size: 1.2rem; text-align: justify; color: #aaa; border-left: 3px solid var(--primary); padding-left: 1.5rem; margin-bottom: 2rem; font-style: italic;">
                            "El buen diseño no es invisible; el buen diseño golpea los sentidos, subvierte las expectativas y deja una cicatriz en la memoria."
                        </p>
                        <div style="text-align: center; margin-bottom: 2rem;">
                            <img src="img/dazer logo.jpg" alt="Dazer Logo" style="width: 100%; max-width: 600px; border: 2px solid var(--border); border-radius: 20px; filter: drop-shadow(0 0 15px var(--secondary));">
                        </div>
                    </section>

                    <!-- Sección: Metodología -->
                    <section class="glass-panel">
                        <img src="gif/araña 4.gif" alt="" style="position: absolute; bottom: 10px; left: -40px; width: 220px; z-index: 5; opacity: 0.6; pointer-events: none; transform: rotate(80deg);">
                        <h2 style="text-align: left;">ARQUITECTURA DEL DISEÑO</h2>
                        <p style="font-size: 1.3rem; text-align: justify; margin-bottom: 2rem;">
                            Cualquier ecosistema visual duradero nace del trazo desnudo. La creación de una identidad desde cero exige un proceso meticuloso de bocetación arquitectónica donde se exploran las formas y la tensión visual antes de tocar un entorno digital. Desde las ideas más caóticas en papel hasta el refinamiento de la geometría final, cada proyecto es esculpido para ser irrepetible.
                        </p>
                        <div style="text-align: center; margin: 2rem 0;">
                            <img src="img/bocetos.jpg" alt="Bocetos de Diseño" style="width: 100%; max-width: 500px; border: 2px solid var(--border); border-radius: 20px; filter: drop-shadow(0 0 15px var(--primary));">
                        </div>
                    </section>

                    <!-- Galería de Proyectos -->
                    <section class="pokemon-showcase glass-panel" style="padding: 3rem 2rem;" id="mis-proyectos">
                        <img src="gif/araña 3.gif" alt="" style="position: absolute; top: -60px; right: -10px; width: 280px; z-index: 5; opacity: 0.8; pointer-events: none; transform: rotate(-45deg);">
                        <img src="gif/srsñs 7.gif" alt="" style="position: absolute; bottom: -80px; left: -40px; width: 350px; z-index: 5; opacity: 0.5; pointer-events: none; transform: rotate(30deg);">
                        <h2 style="text-align: left; margin-bottom: 3rem;">TIPOS DE PROYECTOS</h2>
                        <div class="projects-grid">
                            ${portfolioData.map((p, index) => `
                                <div class="pokemon-large-card h-100" style="margin-bottom: 0; ${p.images ? 'cursor: pointer;' : ''}" ${p.images ? `onclick="openGallery(${index})"` : ''}>
                                    <img src="${p.img}" alt="${p.name}">
                                    <div class="pokemon-info" style="font-size: 1.5rem;">${p.name}</div>
                                    <p class="pokemon-desc" style="font-size: 1rem;">${p.desc}</p>
                                    ${p.images ? '<p style="color: var(--primary); font-family: var(--font-ui); font-size: 0.8rem; margin-top: 15px; letter-spacing: 1px;">[ VER EXPEDIENTE COMPLETO ]</p>' : ''}
                                </div>
                            `).join('')}
                        </div>
                    </section>
                    
                    <!-- Título Final -->
                    <section style="text-align: center; margin: 6rem 0 4rem 0;">
                        <h2 style="font-size: 3rem; text-shadow: 0 0 30px var(--primary); -webkit-text-stroke: 1.5px white; line-height: 1.2; border: none;">
                            INICIA TU PROYECTO CON<br>SISTEMA DAZER
                        </h2>
                        <div class="tribal-separator" style="margin-top: 3rem;">
                            <img src="img/tribal 12.png" alt="" style="height: 80px; opacity: 0.8;">
                        </div>
                    </section>
                </div>
            </div>
        </main>

        <footer class="footer-tribal">
            <h2 style="font-size: 2rem;">DAZER SYSTEM v2.0</h2>
            <div class="tribal-row">
                <img src="img/tribal 3.png" alt="">
                <img src="img/tribal 4.png" alt="">
                <img src="img/tribal 5.png" alt="">
            </div>
            <p style="margin-top: 2rem; color: var(--secondary); font-family: var(--font-ui);">&copy; 2026 SERGIO SANCHEZ-DAZER</p>
        </footer>

        <!-- Gallery Modal -->
        <div id="gallery-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.95); z-index: 9000; flex-direction: column; justify-content: center; align-items: center; backdrop-filter: blur(10px);">
            <div style="position: absolute; top: 20px; right: 40px; color: var(--primary); font-family: var(--font-heading); font-size: 3rem; cursor: pointer; text-shadow: 0 0 10px var(--primary);" onclick="closeGallery()">X</div>
            <h2 id="gallery-title" style="margin-bottom: 2rem; border: none; font-size: 2.5rem;"></h2>
            <div id="gallery-content" style="display: flex; gap: 2rem; overflow-x: auto; max-width: 90vw; padding: 2rem; scroll-behavior: smooth; border: 1px solid var(--border); border-radius: 20px; background: rgba(255,0,0,0.05);">
                <!-- Images injected here -->
            </div>
            <p style="color: #666; font-family: var(--font-ui); margin-top: 1rem;"><< SCROLL >></p>
        </div>
    `;



    // Custom Cursor Logic
    const cursor = document.createElement('img');
    cursor.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><path fill="red" stroke="white" stroke-width="1.5" d="M3 3l10.5 23.5L16 18l6.5 7 2.5-2.5-6.5-7h8.5L3 3z"/></svg>';
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.display = 'block';
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Interactive Perfil Tactico logic
    const perfilContainerBox = document.getElementById('perfil-container-box');
    const perfilPreview = document.getElementById('perfil-preview');
    const perfilFull = document.getElementById('perfil-full');
    let isExpanded = false;

    perfilContainerBox.addEventListener('click', () => {
        if (!isExpanded) {
            perfilPreview.style.display = 'none';
            perfilFull.style.display = 'block';
            setTimeout(() => {
                perfilFull.style.opacity = '1';
                isExpanded = true;
            }, 50);
        } else {
            perfilFull.style.opacity = '0';
            setTimeout(() => {
                perfilFull.style.display = 'none';
                perfilPreview.style.display = 'block';
                isExpanded = false;
            }, 500); // Wait for fade out
        }
    });

    // Handle clicks for visual feedback (optional Y2K effect)
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-2px, -2px) scale(0.8)';
    });
    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-2px, -2px) scale(1)';
    });

    // Smooth scroll and animations
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Global Gallery Functions
window.openGallery = function (index) {
    const project = portfolioData[index];
    if (!project) return;

    const imagesToDisplay = project.images || [project.img];

    const modal = document.getElementById('gallery-modal');
    const title = document.getElementById('gallery-title');
    const content = document.getElementById('gallery-content');

    title.textContent = project.name;
    content.innerHTML = imagesToDisplay.map(img => `
        <img src="${img}" style="height: 60vh; width: auto; max-width: 80vw; object-fit: contain; border: 2px solid var(--border); border-radius: 10px; filter: drop-shadow(0 0 15px var(--secondary)); flex-shrink: 0;">
    `).join('');

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // prevent background scroll
};

window.closeGallery = function () {
    const modal = document.getElementById('gallery-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
};

// Start Boot
window.onload = typeLog;

// ====== BACKGROUND SPIDERS CANVAS ======
(function initSpiderCanvas() {
    const canvas = document.createElement('canvas');
    canvas.id = 'spider-canvas';
    // Insert before everything to keep it in the background
    document.body.insertBefore(canvas, document.body.firstChild);
    const ctx = canvas.getContext('2d');

    let width, height;
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Spider {
        constructor(isGiantWidow = false) {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.angle = Math.random() * Math.PI * 2;

            if (isGiantWidow) {
                this.species = 'giant_widow';
                this.size = 18; // Massive "Boss" size
                this.baseSpeed = 2.5; // Moves much faster
            } else {
                // Randomly select species: 40% jumping, 40% widow, 20% tarantula
                const rand = Math.random();
                if (rand < 0.4) {
                    this.species = 'jumping';
                    this.size = Math.random() * 1.5 + 1.5; // Small and stout
                    this.baseSpeed = Math.random() * 0.8 + 0.8;
                } else if (rand < 0.8) {
                    this.species = 'widow';
                    this.size = Math.random() * 2 + 2; // Medium
                    this.baseSpeed = Math.random() * 1.0 + 0.5;
                } else {
                    this.species = 'tarantula';
                    this.size = Math.random() * 3 + 4.5; // Large and hairy
                    this.baseSpeed = Math.random() * 0.5 + 0.2; // Slow
                }
            }

            this.vx = Math.cos(this.angle) * this.baseSpeed;
            this.vy = Math.sin(this.angle) * this.baseSpeed;
            this.legPhase = Math.random() * Math.PI * 2;
            this.legSpeed = this.baseSpeed * 0.4;

            this.jumpTimer = 0; // For jumping spiders
        }

        update() {
            // Jumping spider special movement
            if (this.species === 'jumping' || this.species === 'giant_widow') {
                this.jumpTimer--;
                if (this.jumpTimer <= 0) {
                    const jumpChance = this.species === 'giant_widow' ? 0.08 : 0.05;
                    const burstMult = this.species === 'giant_widow' ? 8 : 5;
                    const jumpDur = this.species === 'giant_widow' ? 20 : 15;

                    if (Math.random() < jumpChance) {
                        // Sudden jump
                        this.angle += (Math.random() - 0.5) * 2.5;
                        const burst = this.baseSpeed * burstMult;
                        this.vx = Math.cos(this.angle) * burst;
                        this.vy = Math.sin(this.angle) * burst;
                        this.jumpTimer = jumpDur; // jump duration
                        this.legSpeed = burst * 0.4;
                    } else if (this.jumpTimer < -60) {
                        // Stop and observe
                        this.vx = 0;
                        this.vy = 0;
                        this.legSpeed = 0;

                        // Turn more frequently for the giant widow
                        const turnChance = this.species === 'giant_widow' ? 0.08 : 0.05;
                        if (Math.random() < turnChance) {
                            this.angle += (Math.random() - 0.5) * 1.5;
                        }
                    }
                } else if (this.jumpTimer === 1) {
                    // Return to normal walking
                    this.vx = Math.cos(this.angle) * this.baseSpeed;
                    this.vy = Math.sin(this.angle) * this.baseSpeed;
                    this.legSpeed = this.baseSpeed * 0.4;
                }
            } else {
                // Normal turn slightly
                if (Math.random() < 0.02) {
                    this.angle += (Math.random() - 0.5) * 1.0;
                    this.vx = Math.cos(this.angle) * this.baseSpeed;
                    this.vy = Math.sin(this.angle) * this.baseSpeed;
                }
            }

            this.x += this.vx;
            this.y += this.vy;

            // Wrap around screen
            if (this.x < -30) this.x = width + 30;
            if (this.x > width + 30) this.x = -30;
            if (this.y < -30) this.y = height + 30;
            if (this.y > height + 30) this.y = -30;

            this.legPhase += this.legSpeed;
        }

        draw(ctx) {
            ctx.save();
            ctx.translate(this.x, this.y);
            // Rotated to direction of movement
            ctx.rotate(this.angle + Math.PI / 2);

            // Shadow for gothic theme (white glow)
            if (this.species === 'giant_widow') {
                ctx.shadowColor = 'rgba(255, 0, 0, 0.8)';
                ctx.shadowBlur = 15;
                ctx.fillStyle = '#ffffff';
                ctx.strokeStyle = '#ff0000';
                ctx.lineWidth = 3.5;
            } else {
                ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
                ctx.shadowBlur = this.species === 'tarantula' ? 10 : 5;
                ctx.fillStyle = '#ffffff';
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = this.species === 'tarantula' ? 2.5 : 1.5;
            }

            const legCount = 4;
            let legLength;
            if (this.species === 'jumping') legLength = this.size * 3.5;
            else if (this.species === 'tarantula') legLength = this.size * 4;
            else if (this.species === 'giant_widow') legLength = this.size * 6;
            else legLength = this.size * 5.5; // widow has longer legs

            for (let i = 0; i < legCount; i++) {
                const offsetY = -this.size * 1.5 + i * (this.size * 1.2);
                const spreadX = 1 + Math.sin((i / (legCount - 1)) * Math.PI) * 0.5;

                // Right leg
                const swing = Math.sin(this.legPhase + i * Math.PI * 0.8) * legLength * 0.4;
                ctx.beginPath();
                ctx.moveTo(this.size * 0.6, offsetY);
                if (this.species === 'giant_widow') {
                    // Angular, spiky legs for the boss
                    const midX = this.size + legLength * 0.5 * spreadX;
                    const midY = offsetY - legLength * 0.5;
                    const endX = this.size + legLength * 0.9 * spreadX;
                    const endY = offsetY + swing;
                    ctx.lineTo(midX, midY);
                    ctx.lineTo(endX, endY);
                    // Single sharp spike on knee
                    ctx.moveTo(midX, midY);
                    ctx.lineTo(midX + this.size * 0.3, midY - this.size * 0.5);
                } else {
                    ctx.quadraticCurveTo(
                        this.size + legLength * 0.5 * spreadX, offsetY - legLength * 0.3,
                        this.size + legLength * (this.species === 'tarantula' ? 0.7 : 0.9) * spreadX, offsetY + swing
                    );
                }
                ctx.stroke();

                // Left leg (opposite swing)
                const swingL = Math.sin(this.legPhase + i * Math.PI * 0.8 + Math.PI) * legLength * 0.4;
                ctx.beginPath();
                ctx.moveTo(-this.size * 0.6, offsetY);
                if (this.species === 'giant_widow') {
                    // Angular, spiky legs for the boss
                    const midX = -(this.size + legLength * 0.5 * spreadX);
                    const midY = offsetY - legLength * 0.5;
                    const endX = -(this.size + legLength * 0.9 * spreadX);
                    const endY = offsetY + swingL;
                    ctx.lineTo(midX, midY);
                    ctx.lineTo(endX, endY);
                    // Single sharp spike on knee
                    ctx.moveTo(midX, midY);
                    ctx.lineTo(midX - this.size * 0.3, midY - this.size * 0.5);
                } else {
                    ctx.quadraticCurveTo(
                        -(this.size + legLength * 0.5 * spreadX), offsetY - legLength * 0.3,
                        -(this.size + legLength * (this.species === 'tarantula' ? 0.7 : 0.9) * spreadX), offsetY + swingL
                    );
                }
                ctx.stroke();
            }

            // Draw Body
            ctx.beginPath();
            if (this.species === 'jumping') {
                // Stout body
                ctx.ellipse(0, -this.size * 0.4, this.size * 1.2, this.size * 1.0, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(0, this.size * 1.0, this.size * 1.3, this.size * 1.4, 0, 0, Math.PI * 2);
                ctx.fill();

                // Big eyes
                ctx.fillStyle = '#0a0a0a'; // dark eyes
                ctx.shadowColor = 'transparent';
                ctx.beginPath();
                ctx.arc(-this.size * 0.4, -this.size * 0.9, this.size * 0.4, 0, Math.PI * 2);
                ctx.arc(this.size * 0.4, -this.size * 0.9, this.size * 0.4, 0, Math.PI * 2);
                ctx.fill();
            }
            else if (this.species === 'tarantula') {
                // Large, hairy body
                ctx.ellipse(0, -this.size * 0.6, this.size * 1.4, this.size * 1.2, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(0, this.size * 1.5, this.size * 1.8, this.size * 2.2, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            else if (this.species === 'giant_widow') {
                // Giant Widow - jagged/sharp gothic body, white with red outline
                // Cephalothorax (head/chest) - sharp diamond-like
                ctx.beginPath();
                ctx.moveTo(0, -this.size * 2.5); // Pointy head
                ctx.lineTo(this.size * 1.2, -this.size * 0.8);
                ctx.lineTo(this.size * 0.8, -this.size * 0.2);
                ctx.lineTo(-this.size * 0.8, -this.size * 0.2);
                ctx.lineTo(-this.size * 1.2, -this.size * 0.8);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Abdomen - massive spiky geometric shape
                ctx.beginPath();
                ctx.moveTo(0, -this.size * 0.2); // connect to head
                ctx.lineTo(this.size * 1.8, this.size * 1.0); // widen out
                ctx.lineTo(this.size * 1.5, this.size * 2.0); // angle down
                ctx.lineTo(0, this.size * 3.7); // sharp tail point
                ctx.lineTo(-this.size * 1.5, this.size * 2.0);
                ctx.lineTo(-this.size * 1.8, this.size * 1.0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Red glowing eyes (multiple)
                ctx.fillStyle = '#ff0000';
                ctx.shadowColor = 'rgba(255, 0, 0, 1)';
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(-this.size * 0.4, -this.size * 1.5, this.size * 0.25, 0, Math.PI * 2);
                ctx.arc(this.size * 0.4, -this.size * 1.5, this.size * 0.25, 0, Math.PI * 2);
                ctx.arc(-this.size * 0.8, -this.size * 1.1, this.size * 0.15, 0, Math.PI * 2);
                ctx.arc(this.size * 0.8, -this.size * 1.1, this.size * 0.15, 0, Math.PI * 2);
                ctx.fill();

                // Pica (Spade) on the abdomen
                ctx.shadowColor = 'rgba(255, 0, 0, 0.8)';
                ctx.beginPath();
                const sy = this.size * 1.5;
                const ss = this.size * 0.8; // larger spade

                // Spade top
                ctx.moveTo(0, sy - ss);
                ctx.bezierCurveTo(ss * 1.5, sy - ss * 0.5, ss * 1.5, sy + ss * 0.8, 0, sy + ss * 0.4);
                ctx.bezierCurveTo(-ss * 1.5, sy + ss * 0.8, -ss * 1.5, sy - ss * 0.5, 0, sy - ss);
                ctx.fill();

                // Spade stem
                ctx.beginPath();
                ctx.moveTo(0, sy + ss * 0.2);
                ctx.lineTo(ss * 0.4, sy + ss * 1.1);
                ctx.lineTo(-ss * 0.4, sy + ss * 1.1);
                ctx.closePath();
                ctx.fill();

                // Extra inner detail for the pica to make it "tribal/gothic"
                ctx.fillStyle = '#0a0a0a'; // dark void in the middle of the red spade
                ctx.beginPath();
                ctx.moveTo(0, sy - ss * 0.4);
                ctx.lineTo(ss * 0.3, sy + ss * 0.3);
                ctx.lineTo(-ss * 0.3, sy + ss * 0.3);
                ctx.closePath();
                ctx.fill();
            }
            else {
                // Regular Widow - sleek body
                ctx.ellipse(0, -this.size * 0.8, this.size * 0.9, this.size * 1.1, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(0, this.size * 1.2, this.size * 1.4, this.size * 1.8, 0, 0, Math.PI * 2);
                ctx.fill();

                // Red hourglass (requires switching fill style to red and removing shadow to pop)
                ctx.fillStyle = '#ff0000';
                ctx.shadowColor = 'rgba(255,0,0,0.8)';
                ctx.beginPath();
                ctx.moveTo(-this.size * 0.4, this.size * 0.6);
                ctx.lineTo(this.size * 0.4, this.size * 0.6);
                ctx.lineTo(-this.size * 0.4, this.size * 1.4);
                ctx.lineTo(this.size * 0.4, this.size * 1.4);
                ctx.closePath();
                ctx.fill();
            }

            // Mandibles
            if (this.species === 'giant_widow') {
                ctx.strokeStyle = '#ff0000';
                ctx.lineWidth = 4;
                ctx.shadowColor = 'rgba(255, 0, 0, 0.8)';
                ctx.beginPath();
                ctx.moveTo(-this.size * 0.4, -this.size * 2.2);
                ctx.lineTo(-this.size * 0.8, -this.size * 3.5);
                ctx.lineTo(-this.size * 0.3, -this.size * 4.0);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(this.size * 0.4, -this.size * 2.2);
                ctx.lineTo(this.size * 0.8, -this.size * 3.5);
                ctx.lineTo(this.size * 0.3, -this.size * 4.0);
                ctx.stroke();
            } else {
                ctx.strokeStyle = '#ffffff';
                ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
                ctx.beginPath();
                ctx.moveTo(-this.size * 0.4, -this.size * 1.5);
                ctx.lineTo(-this.size * 0.2, -this.size * (this.species === 'tarantula' ? 2.5 : 2.0));
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(this.size * 0.4, -this.size * 1.5);
                ctx.lineTo(this.size * 0.2, -this.size * (this.species === 'tarantula' ? 2.5 : 2.0));
                ctx.stroke();
            }

            ctx.restore();
        }
    }

    const spiders = [];
    const numSpiders = window.innerWidth < 768 ? 15 : 30; // responsive count
    for (let i = 0; i < numSpiders; i++) {
        spiders.push(new Spider());
    }

    // Add the specific giant black widow with a spade
    spiders.push(new Spider(true));

    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let spider of spiders) {
            spider.update();
            spider.draw(ctx);
        }
        requestAnimationFrame(animate);
    }

    animate();
})();
