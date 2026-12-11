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
  
  // Page transition refs (pure CSS composited cross-fade — zero canvas pixel uploads)
  const bgHome = document.getElementById('bg-home');
  let pagePaintActive = false;
  let pageTransitionTimer = null;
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
  let modalRevealTimer = null;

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

  // 60FPS On-Demand Parallax (stops RAF when idle; updates bgHome directly without :root style recalc)
  let mouseTargetX = 0;
  let mouseTargetY = 0;
  let currentPx = 0;
  let currentPy = 0;
  let parallaxRafId = null;

  function updateParallax() {
    parallaxRafId = null;
    if (!body.classList.contains('page-home') || pagePaintActive || prefersReducedMotion.matches || !hasFinePointer.matches) {
      return;
    }

    const dx = mouseTargetX - currentPx;
    const dy = mouseTargetY - currentPy;
    currentPx += dx * 0.14;
    currentPy += dy * 0.14;

    if (bgHome) {
      bgHome.style.transform = `translate3d(${currentPx.toFixed(2)}px, ${currentPy.toFixed(2)}px, 0)`;
    }

    if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
      parallaxRafId = requestAnimationFrame(updateParallax);
    }
  }

  window.addEventListener('mousemove', (e) => {
    if (!body.classList.contains('page-home') || pagePaintActive) return;
    if (prefersReducedMotion.matches || !hasFinePointer.matches) return;
    const nx = (e.clientX / window.innerWidth) - 0.5;
    const ny = (e.clientY / window.innerHeight) - 0.5;
    mouseTargetX = nx * 14;
    mouseTargetY = ny * 10;
    if (!parallaxRafId) {
      parallaxRafId = requestAnimationFrame(updateParallax);
    }
  }, { passive: true });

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

  function resetInkMorphStyles() {
    body.classList.remove('is-morphing-views', 'page-transitioning');
    [homeView, archiveView, aboutView, contactView].forEach(v => {
      if (!v) return;
      v.classList.remove('is-ink-morphing');
      v.style.opacity = '';
      v.style.transform = '';
    });
  }

  function startPagePaintTransition(fromView, targetView, onMidpoint, onComplete) {
    if (prefersReducedMotion.matches) {
      if (onMidpoint) onMidpoint();
      if (onComplete) onComplete();
      return;
    }

    if (pageTransitionTimer) {
      clearTimeout(pageTransitionTimer);
      pageTransitionTimer = null;
    }
    pauseAllCardVideos();
    resetInkMorphStyles();

    const outgoingView = getViewElement(fromView);
    const incomingView = getViewElement(targetView);

    pagePaintActive = true;
    body.classList.add('is-morphing-views', 'page-transitioning');

    if (outgoingView) {
      outgoingView.classList.add('is-ink-morphing');
      outgoingView.style.opacity = '1';
      outgoingView.style.transform = 'scale3d(1, 1, 1)';
    }
    if (incomingView) {
      incomingView.classList.add('is-ink-morphing');
      incomingView.style.opacity = '0';
      incomingView.style.transform = 'scale3d(1.012, 1.012, 1)';
    }

    // Trigger pure CSS composited cross-fade on next frame (zero per-frame JS or canvas blits)
    requestAnimationFrame(() => {
      if (onMidpoint) onMidpoint();
      if (outgoingView) {
        outgoingView.style.opacity = '0';
        outgoingView.style.transform = 'scale3d(0.988, 0.988, 1)';
      }
      if (incomingView) {
        incomingView.style.opacity = '1';
        incomingView.style.transform = 'scale3d(1, 1, 1)';
      }
    });

    pageTransitionTimer = setTimeout(() => {
      pageTransitionTimer = null;
      pagePaintActive = false;
      resetInkMorphStyles();
      if (onComplete) onComplete();
    }, 340);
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
        pauseAllCardVideos();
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
        resumeVisibleCardVideos();
        return;
      }

      if (cleanHash === 'about') {
        body.classList.remove('page-home', 'page-archive', 'page-contact');
        body.classList.add('page-about');
        currentPageView = 'about';
        pauseAllCardVideos();
        closeModals(false);
        if (aboutView) aboutView.scrollTop = 0;
        return;
      }

      if (cleanHash === 'contact') {
        body.classList.remove('page-home', 'page-archive', 'page-about');
        body.classList.add('page-contact');
        currentPageView = 'contact';
        pauseAllCardVideos();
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

  // Hover-only card video previews: zero background MP4 decoding while scrolling or transitioning
  function pauseAllCardVideos() {
    if (!projectsGrid) return;
    projectsGrid.querySelectorAll('.card-cover-video').forEach(v => {
      if (!v.paused) v.pause();
      v.classList.remove('is-playing');
    });
  }

  function resumeVisibleCardVideos() {
    // No-op: card videos only play on explicit hover so Archive scrolling stays 60fps
  }

  function observeCardVideos() {
    const cards = Array.from(projectsGrid.querySelectorAll('.project-card'));
    cards.forEach(card => {
      const vid = card.querySelector('.card-cover-video');
      if (!vid || vid.dataset.hoverBound) return;
      vid.dataset.hoverBound = '1';

      card.addEventListener('mouseenter', () => {
        if (!body.classList.contains('page-archive') || pagePaintActive) return;
        if (!vid.src && vid.dataset.src) {
          vid.src = vid.dataset.src;
        }
        if (!vid.dataset.boundPlaying) {
          vid.dataset.boundPlaying = '1';
          vid.addEventListener('playing', () => {
            if (card.matches(':hover')) vid.classList.add('is-playing');
          });
        }
        const p = vid.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      });

      card.addEventListener('mouseleave', () => {
        if (!vid.paused) vid.pause();
        vid.classList.remove('is-playing');
      });
    });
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
    pauseAllCardVideos();

    if (paperVeil) {
      paperVeil.style.display = 'none';
    }
    if (skipRevealBtn) {
      skipRevealBtn.style.display = 'none';
    }

    triggerModalReveal();
  }

  function triggerModalReveal() {
    if (!paperSheet) return;
    if (modalRevealTimer) {
      clearTimeout(modalRevealTimer);
      modalRevealTimer = null;
    }
    paperSheet.classList.remove('is-revealing');
    if (prefersReducedMotion.matches) return;
    void paperSheet.offsetWidth;
    paperSheet.classList.add('is-revealing');
    modalRevealTimer = setTimeout(() => {
      paperSheet.classList.remove('is-revealing');
      modalRevealTimer = null;
    }, 620);
  }

  function finishVeilReveal() {
    if (modalRevealTimer) {
      clearTimeout(modalRevealTimer);
      modalRevealTimer = null;
    }
    if (paperSheet) {
      paperSheet.classList.remove('is-revealing');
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

  function closeModals(updateHash = true) {
    finishVeilReveal();

    // Pause any playing video inside the modal so decoding stops immediately
    if (modalMediaWrap) {
      modalMediaWrap.querySelectorAll('video').forEach(v => {
        try { v.pause(); } catch (e) {}
      });
    }

    if (projectModal && projectModal.classList.contains('is-open')) {
      projectModal.classList.add('is-closing');
      setTimeout(() => {
        projectModal.classList.remove('is-open', 'is-closing');
        projectModal.setAttribute('aria-hidden', 'true');
        resumeVisibleCardVideos();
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
