/**
 * JM Bautista - Game Developer Portfolio & The Project Archive
 * 60FPS Smooth Interactive Title Screen & Fluid Painted Paper Archive
 * Real Projects Only - Zero Mockup Artifacts
 */

// ==========================================================================
// 1. CONFIG, DATA & ELEMENTS
// ==========================================================================
const PROJECTS_DATA = [
  {
    "slug": "arcane-ale",
    "name": "Arcane Ale",
    "category": "Games",
    "cover": "assets/images/Projects/Game Hub/Arcane Ale.png",
    "images": [
      "assets/images/Projects/Game Hub/Arcane Ale.png",
      "assets/images/Projects/Game Hub/PopUp Window/Arcane Ale/ScreenShots/Screenshot 2026-04-08 124948.png",
      "assets/images/Projects/Game Hub/PopUp Window/Arcane Ale/ScreenShots/Screenshot 2026-04-08 125002.png",
      "assets/images/Projects/Game Hub/PopUp Window/Arcane Ale/ScreenShots/Screenshot 2026-04-08 125024.png",
      "assets/images/Projects/Game Hub/PopUp Window/Arcane Ale/ScreenShots/Screenshot 2026-04-08 125047.png"
    ],
    "video": "assets/images/Projects/Game Hub/PopUp Window/Arcane Ale/Gameplay.mp4",
    "description": "A fantasy tavern brewing simulator blending spellcraft, resource management, and patron diplomacy.",
    "longDescription": "",
    "tags": [
      "Unity",
      "C#",
      "Simulation"
    ],
    "role": "Solo Developer & Game Designer",
    "year": "2025",
    "engine": "Unity"
  },
  {
    "slug": "defuse-the-maze",
    "name": "Defuse the Maze",
    "category": "Games",
    "cover": "assets/images/Projects/Game Hub/Defuse the Maze.png",
    "images": [
      "assets/images/Projects/Game Hub/Defuse the Maze.png",
      "assets/images/Projects/Game Hub/PopUp Window/Defuse the Maze/ScreenShots/Screenshot 2026-04-08 124853.png",
      "assets/images/Projects/Game Hub/PopUp Window/Defuse the Maze/ScreenShots/Screenshot 2026-04-08 124911.png",
      "assets/images/Projects/Game Hub/PopUp Window/Defuse the Maze/ScreenShots/Screenshot 2026-04-08 124923.png"
    ],
    "video": "assets/images/Projects/Game Hub/PopUp Window/Defuse the Maze/GamePlay.mp4",
    "description": "A high-tension first-person puzzle game navigating claustrophobic labyrinth corridors under a ticking bomb timer.",
    "longDescription": "",
    "tags": [
      "Unity",
      "C#",
      "Puzzle/Horror"
    ],
    "role": "Game Developer & Level Designer",
    "year": "2024",
    "engine": "Unity"
  },
  {
    "slug": "mask-a-raid",
    "name": "Mask-A-Raid",
    "category": "Games",
    "cover": "assets/images/Projects/Game Hub/Mask-A-Raid.png",
    "images": [
      "assets/images/Projects/Game Hub/Mask-A-Raid.png",
      "assets/images/Projects/Game Hub/PopUp Window/Mask-A-Raid/ScreenShots/Screenshot 2026-04-08 124705.png",
      "assets/images/Projects/Game Hub/PopUp Window/Mask-A-Raid/ScreenShots/Screenshot 2026-04-08 124723.png",
      "assets/images/Projects/Game Hub/PopUp Window/Mask-A-Raid/ScreenShots/Screenshot 2026-04-08 124756.png",
      "assets/images/Projects/Game Hub/PopUp Window/Mask-A-Raid/ScreenShots/Screenshot 2026-04-08 124825.png"
    ],
    "video": "assets/images/Projects/Game Hub/PopUp Window/Mask-A-Raid/Gameplay.mp4",
    "description": "A stealth masquerade heist where identity disguises and social stealth are key to infiltrating high society.",
    "longDescription": "",
    "tags": [
      "Unity",
      "C#",
      "Stealth Action"
    ],
    "role": "Gameplay Programmer & Tech Artist",
    "year": "2024",
    "engine": "Unity"
  },
  {
    "slug": "questy",
    "name": "QUESTY",
    "category": "Games",
    "cover": "assets/images/Projects/Game Hub/QUESTY.png",
    "images": [
      "assets/images/Projects/Game Hub/QUESTY.png",
      "assets/images/Projects/Game Hub/PopUp Window/QUESTY/ScreenShots/Screenshot 2026-04-08 124542.png",
      "assets/images/Projects/Game Hub/PopUp Window/QUESTY/ScreenShots/Screenshot 2026-04-08 124547.png",
      "assets/images/Projects/Game Hub/PopUp Window/QUESTY/ScreenShots/Screenshot 2026-04-08 124607.png",
      "assets/images/Projects/Game Hub/PopUp Window/QUESTY/ScreenShots/Screenshot 2026-04-08 124618.png",
      "assets/images/Projects/Game Hub/PopUp Window/QUESTY/ScreenShots/Screenshot 2026-04-08 124639.png"
    ],
    "video": "assets/images/Projects/Game Hub/PopUp Window/QUESTY/Gameplay.mp4",
    "description": "An isometric adventure RPG following a quirky protagonist on dynamic quests through hand-painted dungeons.",
    "longDescription": "",
    "tags": [
      "Unity",
      "C#",
      "Action RPG"
    ],
    "role": "Lead Developer & System Architect",
    "year": "2024",
    "engine": "Unity"
  },
  {
    "slug": "the-apothecarys-tavern",
    "name": "The Apothecary's Tavern",
    "category": "Games",
    "cover": "assets/images/Projects/Game Hub/The Apothecary's Tavern.png",
    "images": [
      "assets/images/Projects/Game Hub/The Apothecary's Tavern.png",
      "assets/images/Projects/Game Hub/PopUp Window/The Apothecary's Tavern/ScreenShots/Screenshot 2026-04-08 125353.png",
      "assets/images/Projects/Game Hub/PopUp Window/The Apothecary's Tavern/ScreenShots/Screenshot 2026-04-08 125402.png",
      "assets/images/Projects/Game Hub/PopUp Window/The Apothecary's Tavern/ScreenShots/Screenshot 2026-04-08 125413.png",
      "assets/images/Projects/Game Hub/PopUp Window/The Apothecary's Tavern/ScreenShots/Screenshot 2026-04-08 125429.png",
      "assets/images/Projects/Game Hub/PopUp Window/The Apothecary's Tavern/ScreenShots/Screenshot 2026-04-08 125449.png",
      "assets/images/Projects/Game Hub/PopUp Window/The Apothecary's Tavern/ScreenShots/Screenshot 2026-04-08 125516.png"
    ],
    "video": "assets/images/Projects/Game Hub/PopUp Window/The Apothecary's Tavern/Gameplay.mp4",
    "description": "A cozy 3D simulation game where you brew potions, serve customers, and survive dynamic events.",
    "longDescription": "",
    "tags": [
      "3D",
      "Simulation",
      "Unity"
    ],
    "role": "Lead Game Developer & Technical Artist",
    "year": "2025",
    "engine": "Unity 6"
  },
  {
    "slug": "apollos-arrow",
    "name": "Apollo's Arrow",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Videos/Apollos Arrow.mp4",
    "images": [
      "assets/images/Projects/3D Dimension/Videos/Apollos Arrow.mp4"
    ],
    "video": "assets/images/Projects/3D Dimension/Videos/Apollos Arrow.mp4",
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "destruction",
    "name": "Destruction System",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Videos/Destruction.mp4",
    "images": [
      "assets/images/Projects/3D Dimension/Videos/Destruction.mp4"
    ],
    "video": "assets/images/Projects/3D Dimension/Videos/Destruction.mp4",
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "fallen-city",
    "name": "Fallen City",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Videos/Fallen City.mp4",
    "images": [
      "assets/images/Projects/3D Dimension/Videos/Fallen City.mp4"
    ],
    "video": "assets/images/Projects/3D Dimension/Videos/Fallen City.mp4",
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "gemini",
    "name": "Gemini",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Images/Gemini.png",
    "images": [
      "assets/images/Projects/3D Dimension/Images/Gemini.png"
    ],
    "video": "assets/images/Projects/3D Dimension/Videos/Gemini.mp4",
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "the-king",
    "name": "The King",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Images/King.png",
    "images": [
      "assets/images/Projects/3D Dimension/Images/King.png"
    ],
    "video": "assets/images/Projects/3D Dimension/Videos/The King.mp4",
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "second-coming-of-greed",
    "name": "Second Coming of Greed",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Images/Second coming of Greed.png",
    "images": [
      "assets/images/Projects/3D Dimension/Images/Second coming of Greed.png"
    ],
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "the-forest",
    "name": "The Forest Environment",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Images/The Forest.jpg",
    "images": [
      "assets/images/Projects/3D Dimension/Images/The Forest.jpg"
    ],
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "tree-of-life",
    "name": "Tree of Life",
    "category": "3D Projects",
    "cover": "assets/images/Projects/3D Dimension/Images/Tree of Life.png",
    "images": [
      "assets/images/Projects/3D Dimension/Images/Tree of Life.png"
    ],
    "description": "3D art and animation project crafted in Blender, focusing on lighting, atmosphere, and visual storytelling.",
    "longDescription": "",
    "tags": [
      "3D",
      "Blender",
      "Animation"
    ],
    "role": "3D Artist & Animator",
    "year": "2024-2025",
    "engine": "Blender"
  },
  {
    "slug": "mage-eyeofthestorm",
    "name": "Mage: Eye of the Storm",
    "category": "Skill VFX",
    "cover": "assets/images/Projects/Skill VFX/Mage_EyeOfTheStorm.mp4",
    "images": [
      "assets/images/Projects/Skill VFX/Mage_EyeOfTheStorm.mp4"
    ],
    "video": "assets/images/Projects/Skill VFX/Mage_EyeOfTheStorm.mp4",
    "description": "High-impact tempest spell VFX combining geometric lightning arcs, particle bursts, and dynamic screen distortion.",
    "longDescription": "",
    "tags": [
      "VFX",
      "Skill VFX",
      "HLSL / Niagara"
    ],
    "role": "VFX Artist & Technical Artist",
    "year": "2025",
    "engine": "Unity URP / HLSL"
  },
  {
    "slug": "mage-flametornado",
    "name": "Mage: Flame Tornado",
    "category": "Skill VFX",
    "cover": "assets/images/Projects/Skill VFX/Mage_FlameTornado.mp4",
    "images": [
      "assets/images/Projects/Skill VFX/Mage_FlameTornado.mp4"
    ],
    "video": "assets/images/Projects/Skill VFX/Mage_FlameTornado.mp4",
    "description": "Volumetric fire vortex shader with turbulent vertex displacement and swirling embers simulation.",
    "longDescription": "",
    "tags": [
      "VFX",
      "Skill VFX",
      "Fire Simulation"
    ],
    "role": "VFX Artist & Technical Artist",
    "year": "2025",
    "engine": "Unity URP / HLSL"
  },
  {
    "slug": "mage-frostvortex",
    "name": "Mage: Frost Vortex",
    "category": "Skill VFX",
    "cover": "assets/images/Projects/Skill VFX/Mage_FrostVortex.mp4",
    "images": [
      "assets/images/Projects/Skill VFX/Mage_FrostVortex.mp4"
    ],
    "video": "assets/images/Projects/Skill VFX/Mage_FrostVortex.mp4",
    "description": "Crystalline blizzard VFX utilizing icy refraction shaders, frost decals, and swirling sub-zero particles.",
    "longDescription": "",
    "tags": [
      "VFX",
      "Skill VFX",
      "Refraction"
    ],
    "role": "VFX Artist & Technical Artist",
    "year": "2025",
    "engine": "Unity URP / HLSL"
  },
  {
    "slug": "cat-in-a-box",
    "name": "Cat In A Box",
    "category": "Web Development",
    "cover": "assets/images/Projects/Web Development/Cat In A Box.png",
    "images": [
      "assets/images/Projects/Web Development/Cat In A Box.png"
    ],
    "description": "A cafe ordering and checkout website built for youth and young professionals, offering affordable prices and a personal nook for your career.",
    "longDescription": "Cat In A Box is a cafe ordering and checkout web platform tailored for youth and young professionals, combining budget-friendly menu options with a cozy personal workspace nook to support their daily work and career growth.",
    "tags": [
      "Web Development",
      "Business",
      "Food"
    ],
    "role": "Web Developer",
    "year": "2024",
    "engine": "Web Development"
  },
  {
    "slug": "kinetix",
    "name": "Kinetix",
    "category": "Web Development",
    "cover": "assets/images/Projects/Web Development/Kinetix.png",
    "images": [
      "assets/images/Projects/Web Development/Kinetix.png"
    ],
    "description": "A gamified health and fitness website that helps users track their food intake and manage exercises with motivating rewards.",
    "longDescription": "Kinetix is a wellness web application designed to help users log their daily food intake and manage workout routines, using a gamified reward system to keep them inspired and consistent with their fitness goals.",
    "tags": [
      "Health",
      "Exercise",
      "Web Development"
    ],
    "role": "Web Developer",
    "year": "2024",
    "engine": "Web Development"
  },
  {
    "slug": "locus",
    "name": "Locus",
    "category": "Web Development",
    "cover": "assets/images/Projects/Web Development/Locus.png",
    "images": [
      "assets/images/Projects/Web Development/Locus.png"
    ],
    "description": "An all-in-one Manila hotel booking, condo/apartment rental, and dorm-finding website with direct owner contacts and daily promos.",
    "longDescription": "Locus brings hotels, dormitories, condos, and apartments across Manila together in one convenient platform. Users can browse listings, view direct contact details for property owners or managers, and take advantage of daily promos on available units.",
    "tags": [
      "Web Development",
      "Rental",
      "Hotel Management",
      "Business"
    ],
    "role": "Web Developer",
    "year": "2024",
    "engine": "Web Development"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 0. CONTENT & MEDIA PROTECTION (NO HIGHLIGHT, NO DRAG, NO RIGHT-CLICK)
  // ==========================================================================
  const isEditableField = (target) => {
    if (!target || !target.tagName) return false;
    const tag = target.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || target.isContentEditable;
  };

  document.addEventListener('contextmenu', (e) => {
    if (!isEditableField(e.target)) {
      e.preventDefault();
    }
  }, { capture: true });

  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
  }, { capture: true });

  document.addEventListener('selectstart', (e) => {
    if (!isEditableField(e.target)) {
      e.preventDefault();
    }
  }, { capture: true });

  document.addEventListener('copy', (e) => {
    if (!isEditableField(e.target)) {
      e.preventDefault();
    }
  }, { capture: true });

  document.addEventListener('cut', (e) => {
    if (!isEditableField(e.target)) {
      e.preventDefault();
    }
  }, { capture: true });

  window.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;
    const inField = isEditableField(e.target);
    if (inField && ctrlOrMeta && ['a', 'c', 'x', 'v', 'z', 'y'].includes(key)) {
      return;
    }
    if (
      e.key === 'F12' ||
      (ctrlOrMeta && ['s', 'u', 'c', 'a', 'p'].includes(key)) ||
      (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c', 's'].includes(key))
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, { capture: true });

  document.querySelectorAll('img, video, a').forEach(el => {
    el.setAttribute('draggable', 'false');
  });

  // Navigation & Shell Elements
  const body = document.body;
  const bgAudio = document.getElementById('bg-audio');
  const audioToggle = document.getElementById('audio-toggle');
  
  // Home elements
  const homeView = document.getElementById('view-home');
  const homeMenuLinks = Array.from(document.querySelectorAll('#view-home .menu-link'));
  
  // Archive elements
  const archiveView = document.getElementById('view-archive');
  const railLinks = Array.from(document.querySelectorAll('.rail-link'));
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const projectsGrid = document.getElementById('projects-grid');

  // About view elements
  const aboutView = document.getElementById('view-about');
  const aboutJournal = document.getElementById('about-journal');
  const aboutReturnBtn = document.getElementById('about-return-btn');

  // Contact view elements
  const contactView = document.getElementById('view-contact');
  const contactJournal = document.getElementById('contact-journal');
  const contactReturnBtn = document.getElementById('contact-return-btn');
  const contactForm = document.getElementById('contact-form');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');
  const contactSubmitText = document.getElementById('contact-submit-text');
  const contactStatus = document.getElementById('contact-status');

  const viewHistoryStack = [];
  let isReturningViaButton = false;
  let journalRevealTimer = null;
  
  // Fullscreen liquid ink content-morph transition refs
  const pagePaintCanvas = document.getElementById('page-paint-canvas');
  const inkOutTurb = document.getElementById('ink-out-turb');
  const inkOutDisp = document.getElementById('ink-out-disp');
  const inkOutBlur = document.getElementById('ink-out-blur');
  const inkInTurb = document.getElementById('ink-in-turb');
  const inkInDisp = document.getElementById('ink-in-disp');
  const inkInBlur = document.getElementById('ink-in-blur');
  let pagePaintActive = false;
  let pagePaintAnim = null;
  let currentPageView = body.classList.contains('page-archive') ? 'archive' : 'home';

  const projectModal = document.getElementById('project-modal');
  const paperSheet = document.getElementById('paper-sheet');
  const paperVeil = document.getElementById('paper-veil');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const skipRevealBtn = document.getElementById('skip-reveal-btn');
  const modalMediaWrap = document.getElementById('modal-media-wrap');
  
  const stubModal = document.getElementById('stub-modal');
  const stubTitle = document.getElementById('stub-title');
  const stubDesc = document.getElementById('stub-desc');
  const stubCloseBtn = document.getElementById('stub-close-btn');
  const stubCloseX = document.getElementById('stub-close-x');

  // Media preferences
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // State
  let currentFilter = 'all';
  let lastActiveElement = null;
  let homeSelectedIndex = 0;
  let audioUserInteracted = false;
  let veilGL = null;
  let veilAnimFrame = null;
  let veilActive = false;
  let veilSafetyTimer = null;

  // Preload paper blank texture with crossOrigin set
  const paperTextureImg = new Image();
  paperTextureImg.crossOrigin = 'anonymous';
  paperTextureImg.src = 'assets/images/ui/paper-blank.png';

  // ==========================================================================
  // 2. AUDIO CONTROLLER
  // ==========================================================================
  function updateAudioUI(isPlaying) {
    if (!audioToggle) return;
    audioToggle.classList.toggle('is-muted', !isPlaying);
    audioToggle.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
  }

  function playAudio() {
    if (!bgAudio) return;
    bgAudio.play().then(() => updateAudioUI(true)).catch(() => updateAudioUI(false));
  }

  function pauseAudio() {
    if (!bgAudio) return;
    bgAudio.pause();
    updateAudioUI(false);
  }

  if (audioToggle) {
    audioToggle.addEventListener('click', (e) => {
      e.preventDefault();
      audioUserInteracted = true;
      if (bgAudio.paused) {
        playAudio();
      } else {
        pauseAudio();
      }
    });
  }

  window.addEventListener('click', () => {
    if (!audioUserInteracted && bgAudio && bgAudio.paused) {
      playAudio();
    }
  }, { once: true });

  // ==========================================================================
  // 3. HOME MENU STATE & INPUT
  // ==========================================================================
  function selectHomeMenuItem(index, shouldFocus = false) {
    if (index < 0 || index >= homeMenuLinks.length) return;
    homeMenuLinks.forEach((link, idx) => {
      const isSelected = idx === index;
      link.classList.toggle('is-selected', isSelected);
      link.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      if (isSelected && shouldFocus) {
        link.focus();
      }
    });
    homeSelectedIndex = index;
  }

  homeMenuLinks.forEach((link, index) => {
    link.addEventListener('mouseenter', () => {
      if (body.classList.contains('page-home')) {
        selectHomeMenuItem(index, false);
      }
    });

    link.addEventListener('focus', () => {
      if (body.classList.contains('page-home')) {
        selectHomeMenuItem(index, false);
      }
    });

    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        window.location.hash = href.replace(/^#/, '');
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (projectModal && projectModal.classList.contains('is-open')) {
      if (e.key === 'Escape') {
        closeModals(true);
      }
      return;
    }

    if (stubModal && stubModal.classList.contains('is-open')) {
      if (e.key === 'Escape') {
        closeModals(true);
      }
      return;
    }

    if (body.classList.contains('page-home')) {
      if (['ArrowDown', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        selectHomeMenuItem((homeSelectedIndex + 1) % homeMenuLinks.length, true);
      } else if (['ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        selectHomeMenuItem((homeSelectedIndex - 1 + homeMenuLinks.length) % homeMenuLinks.length, true);
      } else if (['Enter', 'Space'].includes(e.code)) {
        const link = homeMenuLinks[homeSelectedIndex];
        if (link) link.click();
      }
    }
  });

  // 60FPS Smooth Parallax
  let mouseTargetX = 0;
  let mouseTargetY = 0;
  let currentPx = 0;
  let currentPy = 0;

  window.addEventListener('mousemove', (e) => {
    if (!body.classList.contains('page-home')) return;
    if (prefersReducedMotion.matches || !hasFinePointer.matches) return;
    const nx = (e.clientX / window.innerWidth) - 0.5;
    const ny = (e.clientY / window.innerHeight) - 0.5;
    mouseTargetX = nx * 14;
    mouseTargetY = ny * 10;
  });

  function updateParallax() {
    if (body.classList.contains('page-home') && !prefersReducedMotion.matches && hasFinePointer.matches) {
      currentPx += (mouseTargetX - currentPx) * 0.12;
      currentPy += (mouseTargetY - currentPy) * 0.12;
      document.documentElement.style.setProperty('--px', `${currentPx.toFixed(2)}px`);
      document.documentElement.style.setProperty('--py', `${currentPy.toFixed(2)}px`);
    }
    requestAnimationFrame(updateParallax);
  }
  requestAnimationFrame(updateParallax);

  // ==========================================================================
  // 4. ROUTER & VIEW SWITCHER
  // ==========================================================================
  function normalizeSlug(str) {
    if (!str) return '';
    return str.toLowerCase().replace(/['"’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function findProject(slug) {
    if (!slug) return null;
    const clean = normalizeSlug(slug);
    return PROJECTS_DATA.find(p => {
      return normalizeSlug(p.slug) === clean || normalizeSlug(p.name) === clean;
    }) || null;
  }

  // ==========================================================================
  // 3.5 STORYBOOK LIQUID INK CONTENT MORPH TRANSITION
  //     (Letters & UI melt into flowing liquid ink -> reform as the next page)
  // ==========================================================================
  function getViewElement(viewName) {
    if (viewName === 'archive') return archiveView;
    if (viewName === 'about') return aboutView;
    if (viewName === 'contact') return contactView;
    return homeView;
  }

  function triggerJournalBrushReveal(journalEl) {
    if (!journalEl) return;
    if (journalRevealTimer) {
      clearTimeout(journalRevealTimer);
      journalRevealTimer = null;
    }
    journalEl.classList.remove('is-brush-revealing');
    if (prefersReducedMotion.matches) return;
    void journalEl.offsetWidth;
    journalEl.classList.add('is-brush-revealing');
    journalRevealTimer = setTimeout(() => {
      journalEl.classList.remove('is-brush-revealing');
      journalRevealTimer = null;
    }, 1180);
  }

  function collectContentAnchors(viewEl, w, h) {
    const anchors = [];
    if (!viewEl) return anchors;

    let selectors = '.title-container, .subtitle-container, .menu-link, .breadcrumb-container, .tagline-container';
    if (viewEl === archiveView) {
      selectors = '.rail-title, .rail-subtitle, .rail-link, .archive-eyebrow, .archive-intro, .filter-pill, .project-card';
    } else if (viewEl === aboutView) {
      selectors = '.about-return-btn, .about-portrait-frame, .about-heading, .about-lead, .about-section-heading, .about-seal-item, .about-btn-primary';
    } else if (viewEl === contactView) {
      selectors = '.about-return-btn, .about-heading, .contact-portrait-wrap, .contact-field, .contact-submit-btn';
    }

    const els = Array.from(viewEl.querySelectorAll(selectors));
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (r.bottom < 0 || r.top > h || r.right < 0 || r.left > w) continue;
      anchors.push({
        x: r.left,
        y: r.top,
        w: r.width,
        h: r.height
      });
    }
    return anchors;
  }

  function resetInkMorphStyles() {
    if (inkOutDisp) inkOutDisp.setAttribute('scale', '0');
    if (inkOutBlur) inkOutBlur.setAttribute('stdDeviation', '0');
    if (inkOutTurb) inkOutTurb.setAttribute('baseFrequency', '0.014 0.010');

    if (inkInDisp) inkInDisp.setAttribute('scale', '0');
    if (inkInBlur) inkInBlur.setAttribute('stdDeviation', '0');
    if (inkInTurb) inkInTurb.setAttribute('baseFrequency', '0.014 0.010');

    body.classList.remove('is-morphing-views');
    [homeView, archiveView, aboutView, contactView].forEach(v => {
      if (!v) return;
      v.classList.remove('is-ink-morphing');
      v.style.filter = '';
      v.style.opacity = '';
      v.style.transform = '';
    });
  }

  function startPagePaintTransition(fromView, targetView, onMidpoint, onComplete) {
    if (prefersReducedMotion.matches || !pagePaintCanvas) {
      if (onMidpoint) onMidpoint();
      if (onComplete) onComplete();
      return;
    }

    if (pagePaintAnim) {
      cancelAnimationFrame(pagePaintAnim);
      pagePaintAnim = null;
    }
    resetInkMorphStyles();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    pagePaintCanvas.width = Math.floor(w * dpr);
    pagePaintCanvas.height = Math.floor(h * dpr);
    pagePaintCanvas.style.width = w + 'px';
    pagePaintCanvas.style.height = h + 'px';

    const ctx = pagePaintCanvas.getContext('2d');
    const outgoingView = getViewElement(fromView);
    const incomingView = getViewElement(targetView);

    // Mount both views simultaneously so we can measure BOTH outgoing and incoming elements
    // and smoothly morph the liquid ink directly from old content into new content
    body.classList.add('is-morphing-views', 'page-transitioning');
    if (outgoingView) {
      outgoingView.classList.add('is-ink-morphing');
      outgoingView.style.opacity = '1';
    }
    if (incomingView) {
      incomingView.classList.add('is-ink-morphing');
      incomingView.style.opacity = '0';
    }

    // Force layout read of both views' real content bounding boxes
    const sourceAnchors = collectContentAnchors(outgoingView, w, h);
    const destAnchors = collectContentAnchors(incomingView, w, h);
    const fallbackRect = { x: w * 0.14, y: h * 0.22, w: w * 0.55, h: h * 0.48 };

    // Spawn viscous gooey liquid-ink globules directly on outgoing elements,
    // each mapped directly to an incoming element on the destination page
    const globuleCount = 88;
    const inkColors = ['#1b0d06', '#281409', '#381e0e', '#211007'];
    const globules = [];

    for (let i = 0; i < globuleCount; i++) {
      const src = sourceAnchors.length > 0
        ? sourceAnchors[i % sourceAnchors.length]
        : fallbackRect;
      const dst = destAnchors.length > 0
        ? destAnchors[i % destAnchors.length]
        : fallbackRect;

      // Distribute points across the text/card shapes
      const sx = src.x + (0.08 + Math.random() * 0.84) * src.w;
      const sy = src.y + (0.12 + Math.random() * 0.76) * src.h;
      const tx = dst.x + (0.08 + Math.random() * 0.84) * dst.w;
      const ty = dst.y + (0.12 + Math.random() * 0.76) * dst.h;

      // Fluid swirling control points so ink flows in organic liquid rivers
      const midX = (sx + tx) * 0.5;
      const midY = (sy + ty) * 0.5;
      const spreadX = (Math.random() - 0.5) * 240;
      const spreadY = (Math.random() - 0.5) * 200;

      globules.push({
        sx,
        sy,
        tx,
        ty,
        cx1: sx + (midX - sx) * 0.5 + spreadX * 0.65,
        cy1: sy + (midY - sy) * 0.5 + spreadY * 0.65,
        cx2: tx + (midX - tx) * 0.5 - spreadX * 0.55,
        cy2: ty + (midY - ty) * 0.5 + spreadY * 0.55,
        // Staggered flow timing so ink pulls off organically and arrives into new letters
        flowStart: 0.16 + Math.random() * 0.14,
        flowEnd: 0.66 + Math.random() * 0.16,
        radius: 11 + Math.random() * 16,
        color: inkColors[i % inkColors.length],
        swirlPhase: Math.random() * Math.PI * 2,
        swirlAmp: 8 + Math.random() * 16
      });
    }

    pagePaintCanvas.classList.add('is-active');
    const seed = Math.floor(Math.random() * 80) + 1;
    if (inkOutTurb) inkOutTurb.setAttribute('seed', String(seed));
    if (inkInTurb) inkInTurb.setAttribute('seed', String(seed + 17));

    pagePaintActive = true;
    const startTime = performance.now();
    const totalDuration = 1350; // 1.35s fluid storybook transformation
    let bgSwitched = false;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function bezierPoint(g, t) {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      const uuu = uu * u;
      const ttt = tt * t;
      const x = uuu * g.sx + 3 * uu * t * g.cx1 + 3 * u * tt * g.cx2 + ttt * g.tx;
      const y = uuu * g.sy + 3 * uu * t * g.cy1 + 3 * u * tt * g.cy2 + ttt * g.ty;
      const wave = Math.sin(t * Math.PI * 2.5 + g.swirlPhase) * g.swirlAmp * Math.sin(t * Math.PI);
      return { x: x + wave * 0.55, y: y + wave };
    }

    function renderInkMorph(now) {
      if (!pagePaintActive) return;
      const progress = Math.min(1.0, (now - startTime) / totalDuration);

      // Switch page class at 0.38 so backgrounds cross-fade smoothly while ink is in motion
      if (!bgSwitched && progress >= 0.38) {
        bgSwitched = true;
        if (onMidpoint) onMidpoint();
      }

      // 1. OUTGOING PAGE: Melts into dark liquid ink (0.00 -> 0.50)
      if (outgoingView) {
        if (progress < 0.52) {
          const tOut = Math.min(1.0, progress / 0.48);
          const eOut = easeInOutCubic(tOut);
          const scaleOut = Math.pow(tOut, 1.45) * 82.0;
          const blurOut = Math.pow(tOut, 1.65) * 4.2;
          const fx = (0.013 + eOut * 0.013).toFixed(4);
          const fy = (0.010 + eOut * 0.011).toFixed(4);

          if (inkOutDisp) inkOutDisp.setAttribute('scale', scaleOut.toFixed(2));
          if (inkOutBlur) inkOutBlur.setAttribute('stdDeviation', blurOut.toFixed(2));
          if (inkOutTurb) inkOutTurb.setAttribute('baseFrequency', `${fx} ${fy}`);

          // Turn outgoing content into dark wet ink before fading into the gooey ink blobs
          const bright = 1.0 - eOut * 0.76;
          const sepia = eOut * 0.9;
          const contrast = 1.0 + eOut * 0.75;
          const opOut = progress < 0.28 ? 1.0 : Math.max(0, 1.0 - (progress - 0.28) / 0.22);

          outgoingView.style.filter = `url(#ink-melt-out) brightness(${bright.toFixed(2)}) sepia(${sepia.toFixed(2)}) contrast(${contrast.toFixed(2)})`;
          outgoingView.style.opacity = opOut.toFixed(3);
          outgoingView.style.transform = `scale(${(1 - eOut * 0.012).toFixed(4)})`;
        } else {
          outgoingView.style.opacity = '0';
        }
      }

      // 2. INCOMING PAGE: Materializes directly out of the arriving dark liquid ink (0.44 -> 1.00)
      if (incomingView) {
        if (progress > 0.44) {
          const tIn = Math.min(1.0, (progress - 0.44) / 0.56);
          const eIn = 1.0 - Math.pow(1.0 - tIn, 2.7);
          const inv = 1.0 - eIn;

          const scaleIn = Math.pow(inv, 1.35) * 82.0;
          const blurIn = Math.pow(inv, 1.6) * 4.2;
          const fx = (0.026 - eIn * 0.013).toFixed(4);
          const fy = (0.021 - eIn * 0.011).toFixed(4);

          if (inkInDisp) inkInDisp.setAttribute('scale', scaleIn.toFixed(2));
          if (inkInBlur) inkInBlur.setAttribute('stdDeviation', blurIn.toFixed(2));
          if (inkInTurb) inkInTurb.setAttribute('baseFrequency', `${fx} ${fy}`);

          // Fade in while still dark wet liquid ink, then bloom into true sharp colors
          const bright = 0.24 + eIn * 0.76;
          const sepia = inv * 0.9;
          const contrast = 1.0 + inv * 0.75;
          const opIn = Math.min(1.0, (progress - 0.44) / 0.22);

          incomingView.style.filter = `url(#ink-melt-in) brightness(${bright.toFixed(2)}) sepia(${sepia.toFixed(2)}) contrast(${contrast.toFixed(2)})`;
          incomingView.style.opacity = opIn.toFixed(3);
          incomingView.style.transform = `scale(${(1 + inv * 0.012).toFixed(4)})`;
        } else {
          incomingView.style.opacity = '0';
        }
      }

      // 3. GOOEY LIQUID INK LAYER: Swells out of outgoing letters, flows & fuses into incoming letters
      if (ctx) {
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Global envelope: swell in as old page melts (0.06->0.26), hold while flowing, absorb into new page (0.68->0.94)
        let sizeEnv = 0;
        if (progress < 0.06) {
          sizeEnv = 0;
        } else if (progress < 0.28) {
          sizeEnv = easeInOutCubic((progress - 0.06) / 0.22);
        } else if (progress < 0.66) {
          sizeEnv = 1.0;
        } else if (progress < 0.95) {
          sizeEnv = 1.0 - easeInOutCubic((progress - 0.66) / 0.29);
        }

        if (sizeEnv > 0.01) {
          for (let i = 0; i < globules.length; i++) {
            const g = globules[i];
            const rawFlow = Math.max(0, Math.min(1.0, (progress - g.flowStart) / (g.flowEnd - g.flowStart)));
            const flowT = easeInOutCubic(rawFlow);

            const pos = bezierPoint(g, flowT);
            const r = g.radius * sizeEnv;

            // Draw trailing liquid drops so the #ink-goo-filter fuses them into stretching liquid tendrils
            if (rawFlow > 0.02 && rawFlow < 0.98) {
              const tail1 = bezierPoint(g, Math.max(0, flowT - 0.07));
              const tail2 = bezierPoint(g, Math.max(0, flowT - 0.14));
              ctx.fillStyle = g.color;

              ctx.beginPath();
              ctx.arc(tail2.x, tail2.y, r * 0.52, 0, Math.PI * 2);
              ctx.fill();

              ctx.beginPath();
              ctx.arc(tail1.x, tail1.y, r * 0.78, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.fillStyle = g.color;
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      if (progress < 1.0) {
        pagePaintAnim = requestAnimationFrame(renderInkMorph);
      } else {
        pagePaintActive = false;
        resetInkMorphStyles();
        if (ctx) ctx.clearRect(0, 0, pagePaintCanvas.width, pagePaintCanvas.height);
        pagePaintCanvas.classList.remove('is-active');
        body.classList.remove('page-transitioning');
        if (onComplete) onComplete();
      }
    }

    pagePaintAnim = requestAnimationFrame(renderInkMorph);
  }

  function getViewHash(viewName) {
    if (viewName === 'archive') return '#/projects';
    if (viewName === 'about') return '#about';
    if (viewName === 'contact') return '#contact';
    return '#/';
  }

  function handleRoute() {
    const rawHash = window.location.hash || '';
    const cleanHash = rawHash.replace(/^#\/?/, '').toLowerCase();
    let targetView = 'home';

    if (cleanHash.startsWith('projects')) {
      targetView = 'archive';
    } else if (cleanHash === 'about') {
      targetView = 'about';
    } else if (cleanHash === 'contact') {
      targetView = 'contact';
    }

    // Maintain navigation stack so Return unwinds cleanly (Home <- About <- Contact) instead of ping-ponging
    if (currentPageView !== targetView) {
      if (isReturningViaButton) {
        isReturningViaButton = false;
      } else {
        const prevHash = getViewHash(currentPageView);
        if (viewHistoryStack[viewHistoryStack.length - 1] !== prevHash) {
          viewHistoryStack.push(prevHash);
        }
      }
    }

    // Helper to actually apply the view changes
    const applyViewSwitch = () => {
      if (!cleanHash || cleanHash === '') {
        body.classList.remove('page-archive', 'page-about', 'page-contact');
        body.classList.add('page-home');
        currentPageView = 'home';
        closeModals(false);
        selectHomeMenuItem(homeSelectedIndex, false);
        return;
      }

      if (cleanHash.startsWith('projects')) {
        const rawClean = rawHash.replace(/^#\/?/, '');
        const [routePath, queryString] = rawClean.split('?');
        body.classList.remove('page-home', 'page-about', 'page-contact');
        body.classList.add('page-archive');
        currentPageView = 'archive';
        updateRailNav('projects');

        if (queryString) {
          const params = new URLSearchParams(queryString);
          const filterParam = params.get('filter') || params.get('category');
          if (filterParam) {
            applyFilter(filterParam);
          }
        }

        if (routePath.toLowerCase().startsWith('projects/')) {
          const slug = routePath.replace(/^projects\//i, '');
          openProjectModal(slug);
          return;
        }

        closeModals(false);
        return;
      }

      if (cleanHash === 'about') {
        body.classList.remove('page-home', 'page-archive', 'page-contact');
        body.classList.add('page-about');
        currentPageView = 'about';
        closeModals(false);
        if (aboutView) aboutView.scrollTop = 0;
        return;
      }

      if (cleanHash === 'contact') {
        body.classList.remove('page-home', 'page-archive', 'page-about');
        body.classList.add('page-contact');
        currentPageView = 'contact';
        closeModals(false);
        if (contactView) contactView.scrollTop = 0;
        return;
      }
    };

    // If switching between primary pages (home <-> archive <-> about <-> contact), trigger the liquid ink transition!
    if (currentPageView !== targetView) {
      const fromView = currentPageView;
      startPagePaintTransition(fromView, targetView, () => {
        applyViewSwitch();
      }, () => {
        if (targetView === 'about') {
          triggerJournalBrushReveal(aboutJournal);
        } else if (targetView === 'contact') {
          triggerJournalBrushReveal(contactJournal);
        }
      });
    } else {
      applyViewSwitch();
      if (targetView === 'about') {
        triggerJournalBrushReveal(aboutJournal);
      } else if (targetView === 'contact') {
        triggerJournalBrushReveal(contactJournal);
      }
    }
  }

  function handleReturnClick() {
    isReturningViaButton = true;
    const targetHash = viewHistoryStack.pop() || '#/';
    window.location.hash = targetHash;
  }

  if (aboutReturnBtn) {
    aboutReturnBtn.addEventListener('click', handleReturnClick);
  }

  if (contactReturnBtn) {
    contactReturnBtn.addEventListener('click', handleReturnClick);
  }

  // ==========================================================================
  // 4.5 CONTACT FORM SUBMISSION (FORMSPREE)
  // ==========================================================================
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameVal = (contactForm.elements.name?.value || '').trim();
      const emailVal = (contactForm.elements.email?.value || '').trim();
      const messageVal = (contactForm.elements.message?.value || '').trim();

      if (contactStatus) {
        contactStatus.className = 'contact-status';
        contactStatus.textContent = '';
      }

      if (!nameVal || !emailVal || !messageVal) {
        if (contactStatus) {
          contactStatus.className = 'contact-status is-error';
          contactStatus.textContent = 'Please fill in your name, email address, and message before sending.';
        }
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        if (contactStatus) {
          contactStatus.className = 'contact-status is-error';
          contactStatus.textContent = 'Please enter a valid email address.';
        }
        return;
      }

      if (contactSubmitBtn) contactSubmitBtn.disabled = true;
      if (contactSubmitText) contactSubmitText.textContent = 'Sending...';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: {
            Accept: 'application/json'
          }
        });

        if (response.ok) {
          contactForm.reset();
          if (contactStatus) {
            contactStatus.className = 'contact-status is-success';
            contactStatus.textContent = 'Message sent! Thank you for reaching out — I will get back to you soon.';
          }
        } else {
          const data = await response.json().catch(() => null);
          const errMsg = data && Array.isArray(data.errors) && data.errors.length > 0
            ? data.errors.map(err => err.message).join(', ')
            : 'Something went wrong while sending your message. Please try again.';
          if (contactStatus) {
            contactStatus.className = 'contact-status is-error';
            contactStatus.textContent = errMsg;
          }
        }
      } catch (err) {
        if (contactStatus) {
          contactStatus.className = 'contact-status is-error';
          contactStatus.textContent = 'Unable to send right now. Please check your connection and try again.';
        }
      } finally {
        if (contactSubmitBtn) contactSubmitBtn.disabled = false;
        if (contactSubmitText) contactSubmitText.textContent = 'Send Message';
      }
    });
  }

  window.addEventListener('hashchange', handleRoute);

  function updateRailNav(activeId) {
    railLinks.forEach(link => {
      const id = link.id.replace('rail-nav-', '');
      const isActive = id === activeId;
      link.classList.toggle('is-active', isActive);
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  railLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        window.location.hash = href.replace(/^#/, '');
      }
    });
  });

  // ==========================================================================
  // 5. MEDIA HELPERS & FALLBACKS (NO BROKEN IMAGES EVER)
  // ==========================================================================
  function isVideoFile(path) {
    if (!path) return false;
    return /\.(mp4|webm|ogg|mov)$/i.test(path);
  }

  function getCategoryIcon(category) {
    switch ((category || '').toLowerCase()) {
      case 'games':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="fallback-icon">
          <rect x="2" y="6" width="20" height="12" rx="4"></rect>
          <path d="M6 12h4m-2-2v4m8-2h.01m3 0h.01"></path>
        </svg>`;
      case '3d projects':
      case 'systems':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="fallback-icon">
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 17l10 5 10-5"></path>
          <path d="M2 12l10 5 10-5"></path>
        </svg>`;
      case 'skill vfx':
      case 'shaders':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="fallback-icon">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>`;
      default:
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="fallback-icon">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>`;
    }
  }

  function renderCardCover(project) {
    const thumbPath = `assets/images/ui/thumbnails/${project.slug}.webp`;
    const staticFallback = [project.cover, project.image, ...(project.images || [])].find(p => p && !isVideoFile(p));
    const videoSrc = project.video || (project.cover && isVideoFile(project.cover) ? project.cover : null);

    const imgHtml = `
      <img src="${thumbPath}" alt="${project.name}" class="card-cover-img" loading="lazy" decoding="async" draggable="false"
           onload="const fb = this.parentElement && this.parentElement.querySelector('.card-cover-fallback'); if (fb) fb.style.display='none';"
           onerror="if (this.src.endsWith('.webp')) { this.src='assets/images/ui/thumbnails/${project.slug}.png'; } else if ('${staticFallback || ''}') { this.src='${staticFallback || ''}'; } else { this.style.display='none'; }">
    `;

    const fallbackHtml = `
      <div class="card-cover-fallback">
        ${getCategoryIcon(project.category)}
        <span class="fallback-cat">${project.category}</span>
        <span class="fallback-title">${project.name}</span>
      </div>
    `;

    if (videoSrc) {
      return `
        ${imgHtml}
        <video class="card-cover-video" data-src="${videoSrc}" poster="${thumbPath}" loop muted playsinline preload="none" disablepictureinpicture controlslist="nodownload noplaybackrate noremoteplayback" draggable="false" oncontextmenu="return false;"></video>
        <div class="card-cover-video-badge" aria-hidden="true" title="Video preview">
          <svg viewBox="0 0 24 24"><polygon points="6,4 20,12 6,20"></polygon></svg>
        </div>
        ${fallbackHtml}
      `;
    }

    return `${imgHtml}${fallbackHtml}`;
  }

  // Lazy-play visible card videos so thumbnails show instantly and videos smoothly autoplay when in view
  let cardVideoObserver = null;
  function observeCardVideos() {
    if (cardVideoObserver) {
      cardVideoObserver.disconnect();
    }
    const videos = Array.from(projectsGrid.querySelectorAll('.card-cover-video'));
    if (videos.length === 0) return;

    const startVideo = (vid) => {
      if (!vid.src && vid.dataset.src) {
        vid.src = vid.dataset.src;
      }
      if (!vid.dataset.boundPlaying) {
        vid.dataset.boundPlaying = '1';
        vid.addEventListener('playing', () => {
          vid.classList.add('is-playing');
        });
      }
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };

    if ('IntersectionObserver' in window) {
      cardVideoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            startVideo(vid);
          } else {
            vid.pause();
          }
        });
      }, { rootMargin: '120px 0px' });

      videos.forEach(v => cardVideoObserver.observe(v));
    } else {
      videos.forEach(startVideo);
    }
  }

  // ==========================================================================
  // 6. PROJECT GRID & 60FPS FILTERING
  // ==========================================================================
  function renderProjectCards(category = 'all') {
    projectsGrid.innerHTML = '';

    const filtered = category === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter(p => p.category.toLowerCase() === category.toLowerCase());

    filtered.forEach((project, index) => {
      const card = document.createElement('a');
      const variant = (index % 3) + 1;
      card.className = `project-card card-variant-${variant}`;
      card.href = `#/projects/${project.slug}`;
      card.setAttribute('role', 'article');
      card.setAttribute('aria-label', `${project.name} - ${project.category}`);
      card.setAttribute('data-slug', project.slug);
      card.setAttribute('data-category', project.category);
      card.setAttribute('draggable', 'false');

      const tagsHtml = (project.tags || []).slice(0, 3)
        .map(tag => `<li class="card-tag">${tag}</li>`).join('');

      const hasVid = Boolean(project.video || (project.cover && isVideoFile(project.cover)));

      card.innerHTML = `
        <div class="card-cover-wrap${hasVid ? ' has-video' : ''}">
          ${renderCardCover(project)}
        </div>
        <div class="card-content">
          <h3 class="card-title">${project.name}</h3>
          <p class="card-desc">${project.description}</p>
          <div class="card-bottom">
            <ul class="card-tags">${tagsHtml}</ul>
            <span class="card-arrow" aria-hidden="true">
              <img src="assets/images/ui/arrow.svg" alt="" width="24" height="14" draggable="false">
            </span>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        e.preventDefault();
        lastActiveElement = card;
        window.location.hash = `#/projects/${project.slug}`;
      });

      projectsGrid.appendChild(card);
    });

    observeCardVideos();
  }

  // Smooth 60FPS Filter Pill Handlers
  function applyFilter(filterName) {
    const target = (filterName || 'all').toLowerCase();
    currentFilter = target;
    filterPills.forEach(p => {
      const pillFilter = (p.getAttribute('data-filter') || '').toLowerCase();
      const isActive = pillFilter === target;
      p.classList.toggle('is-active', isActive);
      p.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
    renderProjectCards(target);
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');
      if (filter === currentFilter) return;
      applyFilter(filter);
    });
  });

  // ==========================================================================
  // 7. PAINTED-PAPER PROJECT MODAL (ROBUST & INSTANT CONTENT DELIVERY)
  // ==========================================================================
  function openProjectModal(slug) {
    const project = findProject(slug);
    if (!project) {
      window.location.hash = '#/projects';
      return;
    }

    // Set modal parchment variation based on project index
    const projectIndex = PROJECTS_DATA.findIndex(p => p.slug === project.slug);
    const modalVariant = ((projectIndex >= 0 ? projectIndex : 0) % 3) + 1;
    if (paperSheet) {
      paperSheet.className = `paper paper-variant-${modalVariant}`;
    }

    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalRole = document.getElementById('modal-role');
    const modalYear = document.getElementById('modal-year');
    const modalEngine = document.getElementById('modal-engine');
    const modalTags = document.getElementById('modal-tags');
    const modalLinks = document.getElementById('modal-links');

    modalTitle.textContent = project.name;

    // Collect all media items (video + all images/screenshots) without duplicates
    const allMedia = [];
    if (project.video) {
      allMedia.push({ type: 'video', src: project.video, label: 'Gameplay Video' });
    }
    const seenMedia = new Set();
    if (project.video) seenMedia.add(project.video);

    (project.images || []).forEach(img => {
      if (img && !seenMedia.has(img)) {
        seenMedia.add(img);
        allMedia.push({
          type: isVideoFile(img) ? 'video' : 'image',
          src: img,
          label: 'Screenshot'
        });
      }
    });

    if (project.cover && !seenMedia.has(project.cover)) {
      seenMedia.add(project.cover);
      allMedia.push({
        type: isVideoFile(project.cover) ? 'video' : 'image',
        src: project.cover,
        label: 'Cover Art'
      });
    }

    const initialMedia = allMedia.length > 0 ? allMedia[0] : null;
    const stillFallbackMedia = allMedia.find(m => m.type === 'image') || null;

    function renderHeroFrame(mediaItem) {
      if (!mediaItem) {
        return `
          <div class="card-cover-fallback modal-fallback">
            ${getCategoryIcon(project.category)}
            <span class="fallback-cat">${project.category}</span>
            <span class="fallback-title">${project.name}</span>
          </div>
        `;
      }
      if (mediaItem.type === 'video') {
        const stillImgSrc = stillFallbackMedia ? stillFallbackMedia.src : `assets/images/ui/thumbnails/${project.slug}.webp`;
        return `
          <div class="modal-hero-frame has-hover-still">
            <video class="modal-hero-video" src="${mediaItem.src}" poster="assets/images/ui/thumbnails/${project.slug}.webp" controls autoplay loop muted playsinline preload="auto" controlslist="nodownload noplaybackrate noremoteplayback" disablepictureinpicture draggable="false" oncontextmenu="return false;"></video>
            <img src="${stillImgSrc}" alt="${project.name} still" class="modal-hero-still-overlay" loading="lazy" draggable="false">
          </div>
        `;
      }
      return `
        <div class="modal-hero-frame">
          <img src="${mediaItem.src}" alt="${project.name}" class="modal-hero-img" draggable="false"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="card-cover-fallback modal-fallback" style="display: none;">
            ${getCategoryIcon(project.category)}
            <span class="fallback-cat">${project.category}</span>
            <span class="fallback-title">${project.name}</span>
          </div>
        </div>
      `;
    }

    let galleryMarkup = '';
    if (allMedia.length > 1) {
      const thumbs = allMedia.map((m, idx) => {
        const isActive = idx === 0 ? ' is-active' : '';
        if (m.type === 'video') {
          return `
            <button type="button" class="modal-gallery-thumb${isActive}" data-type="video" data-src="${m.src}" aria-label="Play ${m.label}">
              <img src="assets/images/ui/thumbnails/${project.slug}.webp" alt="Video thumbnail" loading="lazy">
              <div class="modal-gallery-video-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24"><polygon points="6,4 20,12 6,20"></polygon></svg>
              </div>
            </button>
          `;
        }
        return `
          <button type="button" class="modal-gallery-thumb${isActive}" data-type="image" data-src="${m.src}" aria-label="View screenshot ${idx + 1}">
            <img src="${m.src}" alt="Screenshot" loading="lazy">
          </button>
        `;
      }).join('');
      galleryMarkup = `<div class="modal-gallery-strip">${thumbs}</div>`;
    }

    modalMediaWrap.innerHTML = `<div id="modal-hero-slot">${renderHeroFrame(initialMedia)}</div>` + galleryMarkup;

    // Attach click events to gallery thumbnails
    const heroSlot = modalMediaWrap.querySelector('#modal-hero-slot');
    modalMediaWrap.querySelectorAll('.modal-gallery-thumb').forEach(thumb => {
      thumb.addEventListener('click', (e) => {
        e.preventDefault();
        const src = thumb.getAttribute('data-src');
        const type = thumb.getAttribute('data-type');
        
        modalMediaWrap.querySelectorAll('.modal-gallery-thumb').forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');

        if (heroSlot) {
          heroSlot.innerHTML = renderHeroFrame({ type, src, label: 'Media' });
        }
      });
    });

    modalDesc.innerHTML = `
      <p style="font-size:1.15em; font-weight:700; margin-bottom:10px; color:var(--ink);">${project.description}</p>
      <p style="line-height:1.45;">${project.longDescription || 'Explored mechanics, technical artistry, and interactive game feel to deliver a distinct and memorable player experience. Built with focus on responsiveness, atmosphere, and visual clarity.'}</p>
    `;

    modalRole.textContent = project.role || 'Developer & Technical Artist';
    modalYear.textContent = project.year || '2024-2025';
    modalEngine.textContent = project.engine || 'Unity / C#';

    modalTags.innerHTML = (project.tags || []).map(tag => `<li>${tag}</li>`).join('');

    modalLinks.innerHTML = `
      <a href="https://gradiel.itch.io/" target="_blank" rel="noopener noreferrer" class="modal-btn">
        <span>Play on Itch.io</span>
        <img src="assets/images/ui/arrow.svg" alt="" width="18" height="10" style="filter: brightness(2);">
      </a>
    `;

    projectModal.classList.remove('is-closing');
    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');

    if (skipRevealBtn) {
      skipRevealBtn.style.display = 'block';
    }

    initVeilShader();
  }

  function initVeilShader() {
    if (prefersReducedMotion.matches) {
      finishVeilReveal();
      return;
    }

    // Safety timeout: Veil CANNOT stay longer than 0.9s under any conditions
    if (veilSafetyTimer) clearTimeout(veilSafetyTimer);
    veilSafetyTimer = setTimeout(() => {
      finishVeilReveal();
    }, 900);

    try {
      const gl = paperVeil.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false
      });

      if (!gl) {
        finishVeilReveal();
        return;
      }

      veilGL = gl;
      veilActive = true;
      paperVeil.style.display = 'block';

      const rect = paperSheet.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      paperVeil.width = (rect.width || 800) * dpr;
      paperVeil.height = (rect.height || 600) * dpr;
      gl.viewport(0, 0, paperVeil.width, paperVeil.height);

      const vsSource = `#version 300 es
        in vec2 aPos;
        out vec2 vUv;
        void main() {
          vUv = vec2((aPos.x + 1.0) * 0.5, (1.0 - aPos.y) * 0.5);
          gl_Position = vec4(aPos, 0.0, 1.0);
        }
      `;

      const fsSource = `#version 300 es
        precision highp float;
        uniform sampler2D uPaper;
        uniform vec2  uRes;
        uniform float uSeed;
        uniform float uTime;
        uniform int   uCount;
        uniform vec4  uRegions[8];
        uniform float uDelay[8];
        uniform float uDur[8];

        in vec2 vUv;
        out vec4 outColor;

        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                     mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p){
          float v = 0.0, a = 0.5;
          for(int i = 0; i < 4; i++){ v += a * noise(p); p *= 2.03; a *= 0.5; }
          return v;
        }

        void main(){
          vec3 paper = texture(uPaper, vUv).rgb;
          float veil = 0.0;
          float wet  = 0.0;

          for(int i = 0; i < 8; i++){
            if(i >= uCount) break;
            vec4 r = uRegions[i];
            vec2 lp = (vUv - r.xy) / r.zw;
            if(lp.x < -0.02 || lp.x > 1.02 || lp.y < -0.02 || lp.y > 1.02) continue;

            float p = clamp((uTime - uDelay[i]) / uDur[i], 0.0, 1.0);
            float streak = fbm(vec2(lp.x * 3.0, lp.y * 55.0) + uSeed * 7.13);
            float front  = lp.x * 0.75 + (streak - 0.5) * 0.55 + fbm(lp * 6.0 + uSeed) * 0.15;
            float reveal = smoothstep(front - 0.02, front + 0.02, p * 1.35 - 0.1);

            float covered = 1.0 - reveal;
            float edge = smoothstep(0.0, 0.05, reveal) * (1.0 - smoothstep(0.05, 0.16, reveal));
            veil = max(veil, covered);
            wet  = max(wet, edge * step(0.001, p) * (1.0 - step(0.999, p)));
          }

          vec3 col = mix(paper, paper * vec3(0.78, 0.68, 0.52), wet * 0.6);
          outColor = vec4(col, max(veil, wet * 0.5));
        }
      `;

      function compileShader(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          throw new Error(gl.getShaderInfoLog(s));
        }
        return s;
      }

      const program = gl.createProgram();
      gl.attachShader(program, compileShader(gl.VERTEX_SHADER, vsSource));
      gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, fsSource));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program));
      }
      gl.useProgram(program);

      const quadBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1,  1, -1, -1,  1,
        -1,  1,  1, -1,  1,  1
      ]), gl.STATIC_DRAW);

      const aPos = gl.getAttribLocation(program, 'aPos');
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      // Always initialize with 1x1 parchment color pixel so sampler is NEVER incomplete
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([242, 226, 199, 255]));

      try {
        if (paperTextureImg.complete && paperTextureImg.naturalWidth > 0) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paperTextureImg);
        } else {
          paperTextureImg.onload = () => {
            if (veilGL && texture) {
              try {
                veilGL.bindTexture(veilGL.TEXTURE_2D, texture);
                veilGL.texImage2D(veilGL.TEXTURE_2D, 0, veilGL.RGBA, veilGL.RGBA, veilGL.UNSIGNED_BYTE, paperTextureImg);
              } catch (e) {}
            }
          };
        }
      } catch (texErr) {
        // Fallback to the 1x1 warm parchment pixel
      }

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const revealEls = Array.from(paperSheet.querySelectorAll('[data-reveal]'));
      const regions = [];
      const delays = [0.0, 0.15, 0.40, 0.60, 0.70, 0.75];
      const durs = [0.4, 0.6, 0.5, 0.4, 0.35, 0.35];

      const pW = rect.width || 800;
      const pH = rect.height || 600;

      revealEls.forEach((el) => {
        const eRect = el.getBoundingClientRect();
        const rx = (eRect.left - rect.left) / pW;
        const ry = (eRect.top - rect.top) / pH;
        const rw = eRect.width / pW;
        const rh = eRect.height / pH;

        const bleedX = 14 / pW;
        const bleedY = 10 / pH;
        regions.push([
          Math.max(0, rx - bleedX),
          Math.max(0, ry - bleedY),
          Math.min(1.0, rw + bleedX * 2),
          Math.min(1.0, rh + bleedY * 2)
        ]);
      });

      const uResLoc = gl.getUniformLocation(program, 'uRes');
      const uSeedLoc = gl.getUniformLocation(program, 'uSeed');
      const uTimeLoc = gl.getUniformLocation(program, 'uTime');
      const uCountLoc = gl.getUniformLocation(program, 'uCount');
      const uRegionsLoc = gl.getUniformLocation(program, 'uRegions');
      const uDelayLoc = gl.getUniformLocation(program, 'uDelay');
      const uDurLoc = gl.getUniformLocation(program, 'uDur');

      gl.uniform2f(uResLoc, paperVeil.width, paperVeil.height);
      gl.uniform1i(uCountLoc, regions.length);

      const flatRegions = [];
      regions.forEach(r => flatRegions.push(...r));
      while (flatRegions.length < 32) flatRegions.push(0, 0, 0, 0);

      const flatDelays = [...delays];
      while (flatDelays.length < 8) flatDelays.push(0);

      const flatDurs = [...durs];
      while (flatDurs.length < 8) flatDurs.push(1);

      gl.uniform4fv(uRegionsLoc, new Float32Array(flatRegions));
      gl.uniform1fv(uDelayLoc, new Float32Array(flatDelays));
      gl.uniform1fv(uDurLoc, new Float32Array(flatDurs));

      const startTime = performance.now();

      function renderLoop(now) {
        if (!veilActive || !veilGL) return;

        const elapsed = (now - startTime) / 1000.0;
        const seed = ((Math.sin(elapsed * 24.0) * 43758.5453) % 1.0 + 1.0) % 1.0;

        gl.uniform1f(uTimeLoc, elapsed);
        gl.uniform1f(uSeedLoc, seed);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (elapsed > 1.1) {
          finishVeilReveal();
          return;
        }

        veilAnimFrame = requestAnimationFrame(renderLoop);
      }

      veilAnimFrame = requestAnimationFrame(renderLoop);
    } catch (shaderErr) {
      console.warn('WebGL veil disabled, using smooth CSS reveal:', shaderErr);
      finishVeilReveal();
    }
  }

  function finishVeilReveal() {
    veilActive = false;
    if (veilSafetyTimer) {
      clearTimeout(veilSafetyTimer);
      veilSafetyTimer = null;
    }
    if (veilAnimFrame) {
      cancelAnimationFrame(veilAnimFrame);
      veilAnimFrame = null;
    }
    if (veilGL) {
      try {
        veilGL.getExtension('WEBGL_lose_context')?.loseContext();
      } catch (err) {}
      veilGL = null;
    }
    if (paperVeil) {
      paperVeil.style.display = 'none';
    }
    if (skipRevealBtn) {
      skipRevealBtn.style.display = 'none';
    }
  }

  if (skipRevealBtn) {
    skipRevealBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      finishVeilReveal();
    });
  }

  if (paperSheet) {
    paperSheet.addEventListener('click', () => {
      if (veilActive) finishVeilReveal();
    });
  }

  function closeModals(updateHash = true) {
    finishVeilReveal();

    if (projectModal && projectModal.classList.contains('is-open')) {
      projectModal.classList.add('is-closing');
      setTimeout(() => {
        projectModal.classList.remove('is-open', 'is-closing');
        projectModal.setAttribute('aria-hidden', 'true');
      }, 200);
    }

    if (stubModal && stubModal.classList.contains('is-open')) {
      stubModal.classList.add('is-closing');
      setTimeout(() => {
        stubModal.classList.remove('is-open', 'is-closing');
        stubModal.setAttribute('aria-hidden', 'true');
      }, 200);
    }

    if (lastActiveElement) {
      lastActiveElement.focus();
      lastActiveElement = null;
    }

    if (updateHash) {
      if (body.classList.contains('page-archive') && window.location.hash !== '#/projects') {
        window.location.hash = '#/projects';
      } else if (body.classList.contains('page-about') && window.location.hash !== '#about') {
        window.location.hash = '#about';
      } else if (body.classList.contains('page-home') && window.location.hash !== '#/' && window.location.hash !== '') {
        window.location.hash = '#/';
      }
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => closeModals(true));
  }
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeModals(true);
    });
  }

  function openStubModal(title, contentHtml) {
    if (!stubTitle || !stubDesc || !stubModal) return;
    stubTitle.textContent = title;
    stubDesc.innerHTML = contentHtml;

    stubModal.classList.remove('is-closing');
    stubModal.classList.add('is-open');
    stubModal.setAttribute('aria-hidden', 'false');
  }

  if (stubCloseBtn) stubCloseBtn.addEventListener('click', () => closeModals(true));
  if (stubCloseX) stubCloseX.addEventListener('click', () => closeModals(true));
  if (stubModal) {
    stubModal.addEventListener('click', (e) => {
      if (e.target === stubModal) closeModals(true);
    });
  }

  // Initial Project Cards Render
  renderProjectCards('all');

  // Initial Route Check (Skip liquid ink morph on direct initial load)
  const initialCleanHash = (window.location.hash || '').replace(/^#\/?/, '').toLowerCase();
  if (initialCleanHash.startsWith('projects')) {
    currentPageView = 'archive';
  } else if (initialCleanHash === 'about') {
    currentPageView = 'about';
  } else if (initialCleanHash === 'contact') {
    currentPageView = 'contact';
  } else {
    currentPageView = 'home';
  }
  handleRoute();
});
