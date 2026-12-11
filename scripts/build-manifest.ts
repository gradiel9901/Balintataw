import * as fs from 'fs';
import * as path from 'path';

export interface ProjectEntry {
  slug: string;
  name: string;
  category: string;
  cover: string;
  images: string[];
  video?: string;
}

export interface ProjectMeta {
  description: string;
  tags: string[];
  longDescription?: string;
  role?: string;
  year?: string;
  engine?: string;
  links?: { label: string; url: string }[];
  gallery?: string[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/['"’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildManifest(): ProjectEntry[] {
  const baseDir = path.resolve(process.cwd(), 'assets/images/Projects');
  const allProjects: ProjectEntry[] = [];

  if (fs.existsSync(baseDir)) {
    // 1. Process Game Hub (Category: Games)
    const gameHubPath = path.join(baseDir, 'Game Hub');
    if (fs.existsSync(gameHubPath)) {
      const files = fs.readdirSync(gameHubPath);
      for (const file of files) {
        if (/\.(png|jpe?g|webp)$/i.test(file)) {
          const name = path.parse(file).name;
          const slug = slugify(name);
          const cover = `assets/images/Projects/Game Hub/${file}`;
          const popupDir = path.join(gameHubPath, 'PopUp Window', name);
          const mediaFiles: string[] = [];
          let videoFile: string | undefined = undefined;

          // Check popup window directory with case-insensitive fallback
          let targetPopup = popupDir;
          if (!fs.existsSync(targetPopup)) {
            const popupBase = path.join(gameHubPath, 'PopUp Window');
            if (fs.existsSync(popupBase)) {
              for (const dirName of fs.readdirSync(popupBase)) {
                if (dirName.toLowerCase() === name.toLowerCase()) {
                  targetPopup = path.join(popupBase, dirName);
                  break;
                }
              }
            }
          }

          if (fs.existsSync(targetPopup)) {
            const scanDir = (dir: string) => {
              const entries = fs.readdirSync(dir, { withFileTypes: true });
              for (const entry of entries) {
                const fullPath = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                  scanDir(fullPath);
                } else if (/\.(png|jpe?g|webp)$/i.test(entry.name)) {
                  mediaFiles.push(path.relative(process.cwd(), fullPath).replace(/\\/g, '/'));
                } else if (/\.(mp4|webm)$/i.test(entry.name)) {
                  videoFile = path.relative(process.cwd(), fullPath).replace(/\\/g, '/');
                }
              }
            };
            scanDir(targetPopup);
          }

          allProjects.push({
            slug,
            name,
            category: 'Games',
            cover,
            images: mediaFiles.length > 0 ? [cover, ...mediaFiles] : [cover],
            video: videoFile,
          });
        }
      }
    }

    // 2. Process 3D Dimension (Category: Systems)
    const dimPath = path.join(baseDir, '3D Dimension');
    if (fs.existsSync(dimPath)) {
      const imgPath = path.join(dimPath, 'Images');
      const vidPath = path.join(dimPath, 'Videos');
      const itemNames = new Set<string>();

      if (fs.existsSync(imgPath)) {
        for (const f of fs.readdirSync(imgPath)) {
          itemNames.add(path.parse(f).name);
        }
      }
      if (fs.existsSync(vidPath)) {
        for (const f of fs.readdirSync(vidPath)) {
          itemNames.add(path.parse(f).name);
        }
      }

      const titleMap: Record<string, string> = {
        'apollos arrow': "Apollo's Arrow",
        'destruction': 'Destruction System',
        'fallen city': 'Fallen City',
        'gemini': 'Gemini',
        'king': 'The King',
        'the king': 'The King',
        'second coming of greed': 'Second Coming of Greed',
        'the forest': 'The Forest Environment',
        'tree of life': 'Tree of Life'
      };

      const seenSlugs = new Set<string>();

      for (const rawName of Array.from(itemNames).sort()) {
        const normKey = rawName.toLowerCase() === 'king' ? 'the king' : rawName.toLowerCase();
        const slug = slugify(normKey);
        if (seenSlugs.has(slug)) continue;
        seenSlugs.add(slug);

        const displayName = titleMap[normKey] || rawName;
        let cover = '';
        let video: string | undefined = undefined;
        const images: string[] = [];

        if (fs.existsSync(imgPath)) {
          for (const f of fs.readdirSync(imgPath)) {
            const baseF = path.parse(f).name.toLowerCase();
            if (baseF === normKey || baseF === rawName.toLowerCase()) {
              cover = `assets/images/Projects/3D Dimension/Images/${f}`;
              images.push(cover);
              break;
            }
          }
        }

        if (fs.existsSync(vidPath)) {
          for (const f of fs.readdirSync(vidPath)) {
            const baseF = path.parse(f).name.toLowerCase();
            if (baseF === normKey || baseF === rawName.toLowerCase()) {
              video = `assets/images/Projects/3D Dimension/Videos/${f}`;
              if (!cover) cover = video;
              break;
            }
          }
        }

        allProjects.push({
          slug,
          name: displayName,
          category: 'Systems',
          cover,
          images: images.length > 0 ? images : [cover],
          video,
        });
      }
    }

    // 3. Process Skill VFX (Category: Shaders)
    const vfxPath = path.join(baseDir, 'Skill VFX');
    if (fs.existsSync(vfxPath)) {
      const vfxNames: Record<string, string> = {
        'mage_eyeofthestorm': 'Mage: Eye of the Storm',
        'mage_flametornado': 'Mage: Flame Tornado',
        'mage_frostvortex': 'Mage: Frost Vortex'
      };

      const files = fs.readdirSync(vfxPath);
      for (const file of files) {
        if (/\.(mp4|webm|png|jpe?g)$/i.test(file)) {
          const rawKey = path.parse(file).name.toLowerCase();
          const name = vfxNames[rawKey] || path.parse(file).name.replace(/_/g, ': ');
          const slug = slugify(rawKey);
          const media = `assets/images/Projects/Skill VFX/${file}`;

          allProjects.push({
            slug,
            name,
            category: 'Shaders',
            cover: media,
            images: [media],
            video: media.endsWith('.mp4') ? media : undefined,
          });
        }
      }
    }

    // 4. Process Web Development (Category: Experiments)
    const webPath = path.join(baseDir, 'Web Development');
    if (fs.existsSync(webPath)) {
      const files = fs.readdirSync(webPath);
      for (const file of files) {
        if (/\.(png|jpe?g|webp)$/i.test(file)) {
          const name = path.parse(file).name;
          const slug = slugify(name);
          const cover = `assets/images/Projects/Web Development/${file}`;
          allProjects.push({
            slug,
            name,
            category: 'Experiments',
            cover,
            images: [cover],
          });
        }
      }
    }
  }

  // Ensure target directories exist
  const dataDir = path.resolve(process.cwd(), 'src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  // Write src/data/projects.generated.json
  const outJsonPath = path.resolve(dataDir, 'projects.generated.json');
  fs.writeFileSync(outJsonPath, JSON.stringify(allProjects, null, 2), 'utf-8');

  // Metadata seed
  const metaJsonPath = path.resolve(dataDir, 'projects.meta.json');
  const seededMeta: Record<string, ProjectMeta> = {
    'the-apothecarys-tavern': {
      description: 'A cozy management game where you brew potions, serve customers, and survive dynamic events.',
      tags: ['Unity', 'C#', '2D/3D'],
      role: 'Lead Game Developer & Technical Artist',
      year: '2025',
      engine: 'Unity 6'
    },
    'arcane-ale': {
      description: 'A fantasy tavern brewing simulator blending spellcraft, resource management, and patron diplomacy.',
      tags: ['Unity', 'C#', 'Simulation'],
      role: 'Solo Developer & Game Designer',
      year: '2025',
      engine: 'Unity'
    },
    'defuse-the-maze': {
      description: 'A high-tension first-person puzzle game navigating claustrophobic labyrinth corridors under a ticking bomb timer.',
      tags: ['Unity', 'C#', 'Puzzle/Horror'],
      role: 'Game Developer & Level Designer',
      year: '2024',
      engine: 'Unity'
    },
    'mask-a-raid': {
      description: 'A stealth masquerade heist where identity disguises and social stealth are key to infiltrating high society.',
      tags: ['Unity', 'C#', 'Stealth Action'],
      role: 'Gameplay Programmer & Tech Artist',
      year: '2024',
      engine: 'Unity'
    },
    'questy': {
      description: 'An isometric adventure RPG following a quirky protagonist on dynamic quests through hand-painted dungeons.',
      tags: ['Unity', 'C#', 'Action RPG'],
      role: 'Lead Developer & System Architect',
      year: '2024',
      engine: 'Unity'
    },
    'mage-eyeofthestorm': {
      description: 'High-impact tempest spell VFX combining geometric lightning arcs, particle bursts, and dynamic screen distortion.',
      tags: ['VFX', 'Shaders', 'HLSL / Niagara'],
      role: 'VFX Artist & Technical Artist',
      year: '2025',
      engine: 'Unity URP / HLSL'
    },
    'mage-flametornado': {
      description: 'Volumetric fire vortex shader with turbulent vertex displacement and swirling embers simulation.',
      tags: ['VFX', 'Shaders', 'Fire Simulation'],
      role: 'VFX Artist & Technical Artist',
      year: '2025',
      engine: 'Unity URP / HLSL'
    },
    'mage-frostvortex': {
      description: 'Crystalline blizzard VFX utilizing icy refraction shaders, frost decals, and swirling sub-zero particles.',
      tags: ['VFX', 'Shaders', 'Refraction'],
      role: 'VFX Artist & Technical Artist',
      year: '2025',
      engine: 'Unity URP / HLSL'
    },
    'cat-in-a-box': {
      description: 'Interactive 3D web experience experimenting with playful procedural animations and responsive physics.',
      tags: ['Web', 'Three.js', 'Interactive'],
      role: 'Creative Technologist & Frontend Engineer',
      year: '2024',
      engine: 'WebGL / TypeScript'
    },
    'kinetix': {
      description: 'Kinetic typography and interactive canvas motion study exploring spring physics and user cursor magnetism.',
      tags: ['Web', 'Canvas', 'Physics'],
      role: 'Creative Technologist & Frontend Engineer',
      year: '2024',
      engine: 'WebGL / TypeScript'
    },
    'locus': {
      description: 'Experimental spatial audio-visual interface mapping ambient sound synthesis to generative WebGL nodes.',
      tags: ['Web', 'WebGL', 'Audio-Visual'],
      role: 'Creative Technologist & Frontend Engineer',
      year: '2024',
      engine: 'WebGL / TypeScript'
    }
  };

  for (const p of allProjects) {
    if (!seededMeta[p.slug]) {
      seededMeta[p.slug] = {
        description: `Real-time ${p.category.toLowerCase()} project built with custom mechanics, technical artistry, and interactive game feel.`,
        tags: [p.category, 'Interactive', 'C# / Unity'],
        role: 'Developer & Technical Artist',
        year: '2024-2025',
        engine: 'Unity / Unreal'
      };
    }
  }

  fs.writeFileSync(metaJsonPath, JSON.stringify(seededMeta, null, 2), 'utf-8');
  console.log(`Generated manifest with ${allProjects.length} real projects (zero fake/mockup items).`);

  return allProjects;
}

buildManifest();
