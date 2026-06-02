// ===== NAVBAR MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', !isOpen);
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Cerrar menú cuando se hace click en un link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (!link.classList.contains('dropdown-toggle')) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });
});

// ===== CARRUSEL DE IMÁGENES =====
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

function showSlide(index) {
  // Remover clase active de todos los slides
  slides.forEach(slide => slide.classList.remove('active'));
  indicators.forEach(indicator => indicator.classList.remove('active'));

  // Agregar clase active al slide actual
  slides[index].classList.add('active');
  indicators[index].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  showSlide(currentSlide);
}

// Auto-advance carousel every 4 seconds
setInterval(nextSlide, 4000);

// Click en indicators
indicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    currentSlide = index;
    showSlide(currentSlide);
  });
});

function addSwipeSupport(element, onSwipeLeft, onSwipeRight) {
  let startX = 0;
  let startY = 0;
  let isSwiping = false;
  const threshold = 40;

  element.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isSwiping = true;
    }
  }, { passive: true });

  element.addEventListener('touchend', (e) => {
    if (!isSwiping) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = endX - startX;
    const diffY = endY - startY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > threshold) {
      if (diffX < 0) {
        onSwipeLeft();
      } else {
        onSwipeRight();
      }
    }

    isSwiping = false;
  }, { passive: true });
}

const carouselContainer = document.querySelector('.carousel');
if (carouselContainer) {
  addSwipeSupport(carouselContainer, nextSlide, () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
  });
}

// ===== GESTIÓN DEL CONOCIMIENTO VIDEO CAROUSEL =====
const gestionVideos = [
  {
    title: 'INTRODUCCIÓN A LA IA',
    description: 'En la Región 3, donde existe una tensión entre lo creativo y lo administrativo, la formación en Inteligencia Artificial se vuelve una necesidad estratégica. La IA permite simplificar procesos y reducir la carga administrativa, liberando tiempo y recursos para fortalecer el impacto social.',
    thumbnail: 'https://img.youtube.com/vi/s3DA3Ta7jSA/maxresdefault.jpg',
    link: 'https://youtu.be/s3DA3Ta7jSA?si=3leBWtju8H2Pz3l_',
  },
  {
    title: 'LECTOESCRITURA Y EXCEL 1',
    description: 'La profesionalización de la gestión cultural no depende solo de la tecnología, sino del dominio de competencias para organizar y dar sentido a la información. La formación en lectoescritura propositiva y Excel convierte la carga administrativa en una ventaja estratégica. Para los AF/AS, escribir no es llenar formatos, sino traducir realidades.',
    thumbnail: 'https://img.youtube.com/vi/eGnrHuH4Cys/maxresdefault.jpg',
    link: 'https://youtu.be/eGnrHuH4Cys?si=sc2Di_D65X3YwT8f',
  },
  {
    title: 'LECTOESCRITURA Y EXCEL 2',
    description: 'Para transformar la gestión cultural en la Región 3, no basta con tecnología; es clave dominar la lectoescritura y Excel como herramientas estratégicas. Estas competencias convierten al equipo en gestor de soluciones, capaz de transformar reportes en influencia y visión. El uso de bases de datos y tablas dinámicas permite analizar información en tiempo real y tomar decisiones con autonomía.',
    thumbnail: 'https://img.youtube.com/vi/b1m6RvR--bc/maxresdefault.jpg',
    link: 'https://youtu.be/b1m6RvR--bc?si=RoFx7xSA0G_koBEr',
  },
  {
    title: 'INICIACIÓN A LA GESTIÓN DE PROYECTOS ARTÍSTICOS',
    description: 'La formación en gestión de proyectos artísticos busca conectar el talento creativo con la planeación técnica, enseñando a organizar tiempos, diseñar rutas de trabajo y prevenir riesgos. Su objetivo es mejorar la ejecución de proyectos y evitar problemas derivados de una planificación deficiente.',
    thumbnail: 'https://img.youtube.com/vi/3LCWvrEw_OQ/maxresdefault.jpg',
    link: 'https://youtu.be/3LCWvrEw_OQ?si=Svn8ZIlp6uaCi6zS',
  },
  {
    title: 'PRINCIPIOS ESENCIALES DE LA PROPIEDAD INTELECTUAL',
    description: 'La propiedad intelectual protege los saberes y expresiones culturales usados en procesos de paz, evitando su explotación informal. Además, ayuda a los artistas a comprender derechos de autor, licencias e industrias culturales para generar ingresos sostenibles sin perder el enfoque social.',
    thumbnail: 'https://img.youtube.com/vi/xrVEGEJ0tD8/maxresdefault.jpg',
    link: 'https://youtu.be/xrVEGEJ0tD8?si=2k78V9S1YC6yq1dx',
  },
  {
    title: 'EXCEL BÁSICO APLICADO A LOS CAMINOS PEDAGÓGICOS',
    description: 'La capacitación en Excel propone usar hojas de cálculo para organizar trayectorias de aprendizaje, experiencias e indicadores de impacto social. Más allá de los datos, busca fortalecer el seguimiento pedagógico y dar soporte técnico al trabajo realizado en el aula y la comunidad.',
    thumbnail: 'https://img.youtube.com/vi/3v420isOvw4/maxresdefault.jpg',
    link: 'https://youtu.be/3v420isOvw4?si=Y0rys8iyt8GCgz7E',
  },
];

let currentGestionIndex = 0;
const gestionPrev = document.getElementById('gestionPrev');
const gestionNext = document.getElementById('gestionNext');
const gestionVideoLink = document.getElementById('gestionVideoLink');
const gestionVideoThumb = document.getElementById('gestionVideoThumb');
const gestionVideoTitle = document.getElementById('gestionVideoTitle');
const gestionVideoDescription = document.getElementById('gestionVideoDescription');
const gestionDots = document.getElementById('gestionDots');

function updateGestionVideo(index) {
  const video = gestionVideos[index];
  if (!video) return;
  gestionVideoLink.href = video.link;
  gestionVideoThumb.src = video.thumbnail;
  gestionVideoThumb.alt = video.title;
  gestionVideoTitle.textContent = video.title;
  gestionVideoDescription.textContent = video.description;

  if (gestionDots) {
    const dots = gestionDots.querySelectorAll('.circulacion-dot');
    dots.forEach(dot => dot.classList.remove('active'));
    const activeDot = gestionDots.querySelector(`.circulacion-dot[data-index="${index}"]`);
    if (activeDot) activeDot.classList.add('active');
  }
}

gestionPrev.addEventListener('click', () => {
  currentGestionIndex = (currentGestionIndex - 1 + gestionVideos.length) % gestionVideos.length;
  updateGestionVideo(currentGestionIndex);
});

gestionNext.addEventListener('click', () => {
  currentGestionIndex = (currentGestionIndex + 1) % gestionVideos.length;
  updateGestionVideo(currentGestionIndex);
});

if (gestionDots) {
  gestionDots.querySelectorAll('.circulacion-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      currentGestionIndex = Number(dot.dataset.index);
      updateGestionVideo(currentGestionIndex);
    });
  });
}

updateGestionVideo(currentGestionIndex);

// ===== CIRCULACIÓN DE SABERES CAROUSEL =====
const circulacionItems = [
  {
    title: 'Procesos creativos, música y composición con relación al territorio – Ender Lezama:',
    description: 'En este encuentro, el territorio deja de ser el escenario de la música para convertirse en su materia prima. Componer con relación al territorio implica aprender a leer el paisaje —urbano o rural— como una fuente de estímulos sonoros. Se busca que los participantes identifiquen la "identidad sonora" de su entorno, reconociendo que cada comunidad posee un pulso rítmico y una narrativa melódica única.',
    photo: 'img/foto-Ender.png',
    link: 'https://youtu.be/2cn1rVgffwQ?si=Dh6IcxNcoPHC2nbY',
  },
  {
    title: 'Profes de arte como ventana al mundo. Hablemos de procesos de pedagogía y restauración – Mateo Rendón:',
    description: 'El espacio "Profes de arte como ventana al mundo: procesos de pedagogía y restauración", facilitado por Mateo Rendón, se propone como un lugar de reflexión profunda sobre el rol ético y social del educador artístico. Ser "ventana al mundo" implica que el docente de arte tiene la responsabilidad de expandir el imaginario de sus estudiantes.',
    photo: 'img/foto-mateo.png',
    link: 'https://youtu.be/lf5n4m5K1Qg?si=kMlp1Vyn-BnxXJLU',
  },
  {
    title: 'Esas no son penas. Recursos pedagógicos para la enseñanza del ritmo musical – Clara Lloreda:',
    description: 'Este espacio busca acercar a los participantes al ritmo musical como herramienta de conexión, cohesión grupal y expresión emocional. La formación pretende eliminar el miedo a enseñar música y utilizar el ritmo como estrategia pedagógica para dinamizar el aula, fortalecer el diálogo y promover el bienestar en el territorio.',
    photo: 'img/foto-clara.png',
    link: 'https://youtu.be/gwRSiyU1oiw?si=dn_xvZwZlapuM0t6',
  },
  {
    title: 'Etnoeducación: Arte, territorio y paz – Jimmy Molano:',
    description: 'Este espacio promueve el vínculo entre arte, identidad cultural y paz, resaltando la importancia de respetar las cosmovisiones de las comunidades. Su objetivo es brindar herramientas para usar el arte como medio de visibilización étnica, fortalecimiento comunitario e incidencia social y política desde el territorio.',
    photo: 'img/foto-jim.png',
    link: 'https://youtu.be/l6k1ThGMUd4?si=b7ngUakgwCbJzmbW',
  },
  {
    title: 'El cuerpo en la escena artística. Territorio y creación para la paz – Evelyn Loaiza:',
    description: 'El espacio "El cuerpo en la escena artística: Territorio y creación para la paz", orientado por Evelyn Loaiza, invita a los participantes a reconocer su propia corporalidad como el escenario principal donde se gesta la transformación social. En contextos de construcción de paz, el cuerpo no solo habita el territorio; el cuerpo es territorio.',
    photo: 'img/foto-eve.png',
    link: 'https://youtu.be/LvJ-u_v_MOo?si=AJeIz0GWroTl7PUF',
  },
];

let currentCirculacionIndex = 3;
const circulacionPrev = document.getElementById('circulacionPrev');
const circulacionNext = document.getElementById('circulacionNext');
const circulacionSpeakerPhoto = document.getElementById('circulacionSpeakerPhoto');
const circulacionCardTitle = document.getElementById('circulacionCardTitle');
const circulacionCardDescription = document.getElementById('circulacionCardDescription');
const circulacionCardLink = document.getElementById('circulacionCardLink');
const circulacionDots = document.getElementById('circulacionDots');

function updateCirculacionCard(index) {
  const item = circulacionItems[index];
  if (!item) return;
  circulacionSpeakerPhoto.src = item.photo;
  circulacionSpeakerPhoto.alt = item.title;
  circulacionCardTitle.textContent = item.title;
  circulacionCardDescription.textContent = item.description;
  circulacionCardLink.href = item.link;

  const dots = circulacionDots.querySelectorAll('.circulacion-dot');
  dots.forEach(dot => dot.classList.remove('active'));
  const activeDot = circulacionDots.querySelector(`.circulacion-dot[data-index="${index}"]`);
  if (activeDot) activeDot.classList.add('active');
}

circulacionPrev.addEventListener('click', () => {
  currentCirculacionIndex = (currentCirculacionIndex - 1 + circulacionItems.length) % circulacionItems.length;
  updateCirculacionCard(currentCirculacionIndex);
});

circulacionNext.addEventListener('click', () => {
  currentCirculacionIndex = (currentCirculacionIndex + 1) % circulacionItems.length;
  updateCirculacionCard(currentCirculacionIndex);
});

circulacionDots.querySelectorAll('.circulacion-dot').forEach(dot => {
  dot.addEventListener('click', () => {
    currentCirculacionIndex = Number(dot.dataset.index);
    updateCirculacionCard(currentCirculacionIndex);
  });
});

updateCirculacionCard(currentCirculacionIndex);

const gestionCarousel = document.querySelector('.gestion-video-carousel');
if (gestionCarousel) {
  addSwipeSupport(gestionCarousel, () => {
    currentGestionIndex = (currentGestionIndex + 1) % gestionVideos.length;
    updateGestionVideo(currentGestionIndex);
  }, () => {
    currentGestionIndex = (currentGestionIndex - 1 + gestionVideos.length) % gestionVideos.length;
    updateGestionVideo(currentGestionIndex);
  });
}

const circulacionCarousel = document.querySelector('.circulacion-carousel-wrapper');
if (circulacionCarousel) {
  addSwipeSupport(circulacionCarousel, () => {
    currentCirculacionIndex = (currentCirculacionIndex + 1) % circulacionItems.length;
    updateCirculacionCard(currentCirculacionIndex);
  }, () => {
    currentCirculacionIndex = (currentCirculacionIndex - 1 + circulacionItems.length) % circulacionItems.length;
    updateCirculacionCard(currentCirculacionIndex);
  });
}

// ===== SMOOTH SCROLL PARA LINKS =====
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== GALERÍA: asegurar que las imágenes abran sus enlaces en nueva pestaña =====
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
  // Click en todo el item abre el enlace en nueva pestaña
  item.addEventListener('click', (e) => {
    const href = item.getAttribute('href');
    if (href && !href.startsWith('#')) {
      // Previene duplicar la navegación si el anchor ya lo hace
      e.preventDefault();
      window.open(href, '_blank', 'noopener');
    }
  });
  // Soporte de accesibilidad: Enter también abre
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const href = item.getAttribute('href');
      if (href && !href.startsWith('#')) {
        window.open(href, '_blank', 'noopener');
      }
    }
  });
});

// ===== NAVBAR STICKY EFFECT (opcional: agregar sombra al scroll) =====
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 10) {
    navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
  } else {
    navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
  }

  lastScrollTop = scrollTop;
});

