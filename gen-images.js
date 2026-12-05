// Generates 6 photorealistic article photos for the JJ Holmes site.
// Reads GEMINI_API_KEY / OPENAI_API_KEY from the environment (inherited by child CLI).
// Usage: GEMINI_API_KEY=... node gen-images.js
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const CLI = "C:/Users/User/AppData/Local/Claude-3p/local-agent-mode-sessions/552153c1/00000000/cowork_plugins/uploads/local-desktop-app-uploads/media-pipeline/mcp-server/build/cli.bundle.js";
const GEN_DIR = path.join(__dirname, 'generated-images');
const IMG_DIR = path.join(__dirname, 'images');
fs.mkdirSync(GEN_DIR, { recursive: true });
fs.mkdirSync(IMG_DIR, { recursive: true });

// Free/lightweight tier model on Gemini; gpt-image-2 is the only OpenAI image model available.
const MODEL = process.env.IMAGE_MODEL || 'gemini-3.1-flash-lite-image';

const IMAGES = [
  {
    file: 'article-testing.png',
    prompt: 'Photorealistic photograph of a borehole pump testing site on a South African farm: steel borehole headworks with a flow meter and discharge pipe pouring clear water into a rectangular measuring weir tank, a technician in a hi-vis vest and hard hat kneeling with a clipboard recording readings, water level staff gauge visible, a bakkie truck parked nearby, golden afternoon light, dust in the air, dry grassland and distant koppies on the horizon, shot on a DSLR with shallow depth of field, documentary industrial photography style, earthy warm tones with blue accents on equipment labels, 8k, highly detailed, professional commercial photography'
  },
  {
    file: 'article-solar.png',
    prompt: 'Photorealistic photograph of a solar-powered borehole pump installation: a neat array of blue photovoltaic solar panels tilted on a steel frame next to a borehole pump house with a stainless steel pump controller box mounted on the wall, a white water tank on a stand, black LDPE piping running across red dirt ground, clear deep blue sky with a few clouds, harsh midday African sun casting crisp shadows, rural farm setting with fence line, full-frame camera look, clean field-documentary style, vivid saturated colors, 8k, highly detailed'
  },
  {
    file: 'article-drilling.png',
    prompt: 'Photorealistic photograph of a large truck-mounted borehole drilling rig actively drilling: tall mast with drill rods stacked, hydraulic rotation head, clouds of dust and drill cuttings around the rig, two drillers in orange hi-vis overalls and yellow hard hats operating controls, mud pump and compressor hoses snaking across the site, red dirt ground, dramatic late-afternoon storm light with dark clouds breaking to sunlight, industrial documentary photography, gritty realistic textures, shot wide with a 24mm lens, 8k, highly detailed'
  },
  {
    file: 'article-pumps.png',
    prompt: 'Photorealistic close-up photograph of an industrial pump station control panel: an open VFD variable frequency drive electrical cabinet with a digital display showing kWh and frequency readings in glowing green digits, rows of neatly bundled orange and black cables, contactors and terminal blocks, a stainless steel centrifugal pump with pressure gauges in the foreground, cool blue-white fluorescent lighting with an amber warning indicator, clean industrial environment, shallow depth of field on the display, technical engineering photography, crisp and precise, 8k, highly detailed'
  },
  {
    file: 'article-water-quality.png',
    prompt: 'Photorealistic photograph of a water treatment plant for iron and manganese removal: large cylindrical steel pressure filter vessels with aeration nozzles, galvanized steel pipes and valves, a glass beaker in the foreground showing crystal-clear treated water next to a murky brown-orange untreated sample, a technician in a white lab coat and safety glasses taking a pH reading, bright clean laboratory-meets-plant environment, white and blue tones with stainless steel, clinical precise photography, soft diffused lighting, 8k, highly detailed, professional scientific photography'
  },
  {
    file: 'article-maintenance.png',
    prompt: 'Photorealistic photograph of borehole rehabilitation work in progress: a truck-mounted crane with an extendable boom lifting an old rusty submersible pump and column pipe out of a steel-cased borehole, a worker in greasy overalls and hard hat guiding the load with gloved hands, another worker with a camera inspecting the casing interior, scattered tools and new PVC casing pipes on the ground, overcast daylight, dusty industrial yard, documentary photojournalism style, gritty realistic textures, warm earth tones, 8k, highly detailed, shot on a 35mm lens'
  }
];

let done = 0, failed = 0;
for (const img of IMAGES) {
  const out = path.join(GEN_DIR, img.file);
  console.log(`[${done + failed + 1}/${IMAGES.length}] Generating ${img.file} (model: ${MODEL}) ...`);
  try {
    const res = execFileSync('node', [
      CLI,
      '--prompt', img.prompt,
      '--output', out,
      '--aspect-ratio', '3:4',
      '--model', MODEL
    ], { stdio: 'pipe', timeout: 230000, maxBuffer: 10 * 1024 * 1024 });
    const parsed = JSON.parse(res.toString().trim().split('\n').pop());
    if (!parsed.success) throw new Error(parsed.error || 'CLI reported failure');
    // Copy into the web-served images dir
    fs.copyFileSync(parsed.filePath || out, path.join(IMG_DIR, img.file));
    console.log(`  OK -> ${parsed.filePath}`);
    done++;
  } catch (e) {
    console.error(`  FAILED: ${e.message}`);
    if (e.stdout) console.error('  stdout:', e.stdout.toString().slice(-400));
    if (e.stderr) console.error('  stderr:', e.stderr.toString().slice(-400));
    failed++;
  }
}
console.log(`\nDone. ${done} succeeded, ${failed} failed. Model: ${MODEL}`);
