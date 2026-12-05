// Generates the 6 article photos for the JJ Holmes site via Pollinations.ai
// (keyless free image API - no API key required, unlike Gemini/OpenAI).
// Downloads to generated-images/ first, validates, then copies into images/.
// Usage: node gen-images-poly.js
const path = require('path');
const fs = require('fs');

const GEN_DIR = path.join(__dirname, 'generated-images');
const IMG_DIR = path.join(__dirname, 'images');
fs.mkdirSync(GEN_DIR, { recursive: true });
fs.mkdirSync(IMG_DIR, { recursive: true });

const W = 768, H = 1024; // 3:4, matches the gallery card aspect
const MODEL = process.env.IMAGE_MODEL || 'flux';

const IMAGES = [
  {
    file: 'article-testing.jpg',
    seed: 101,
    prompt: 'Photorealistic photograph of a borehole pump testing site on a South African farm: steel borehole headworks with a flow meter and discharge pipe pouring clear water into a rectangular measuring weir tank, a technician in a hi-vis vest and hard hat kneeling with a clipboard recording readings, water level staff gauge visible, a bakkie truck parked nearby, golden afternoon light, dust in the air, dry grassland and distant koppies on the horizon, shot on a DSLR with shallow depth of field, documentary industrial photography style, earthy warm tones with blue accents on equipment labels, highly detailed, professional commercial photography'
  },
  {
    file: 'article-solar.jpg',
    seed: 202,
    prompt: 'Photorealistic photograph of a solar-powered borehole pump installation: a neat array of blue photovoltaic solar panels tilted on a steel frame next to a borehole pump house with a stainless steel pump controller box mounted on the wall, a white water tank on a stand, black LDPE piping running across red dirt ground, clear deep blue sky with a few clouds, harsh midday African sun casting crisp shadows, rural farm setting with fence line, clean field-documentary style, vivid saturated colors, highly detailed'
  },
  {
    file: 'article-drilling.jpg',
    seed: 303,
    prompt: 'Photorealistic photograph of a large truck-mounted borehole drilling rig actively drilling: tall mast with drill rods stacked, hydraulic rotation head, clouds of dust and drill cuttings around the rig, two drillers in orange hi-vis overalls and yellow hard hats operating controls, mud pump and compressor hoses snaking across the site, red dirt ground, dramatic late-afternoon storm light with dark clouds breaking to sunlight, industrial documentary photography, gritty realistic textures, shot wide with a 24mm lens, highly detailed'
  },
  {
    file: 'article-pumps.jpg',
    seed: 404,
    prompt: 'Photorealistic close-up photograph of an industrial pump station control panel: an open VFD variable frequency drive electrical cabinet with a digital display showing kWh and frequency readings in glowing green digits, rows of neatly bundled orange and black cables, contactors and terminal blocks, a stainless steel centrifugal pump with pressure gauges in the foreground, cool blue-white fluorescent lighting with an amber warning indicator, clean industrial environment, shallow depth of field on the display, technical engineering photography, crisp and precise, highly detailed'
  },
  {
    file: 'article-water-quality.jpg',
    seed: 505,
    prompt: 'Photorealistic photograph of a water treatment plant for iron and manganese removal: large cylindrical steel pressure filter vessels with aeration nozzles, galvanized steel pipes and valves, a glass beaker in the foreground showing crystal-clear treated water next to a murky brown-orange untreated sample, a technician in a white lab coat and safety glasses taking a pH reading, bright clean laboratory-meets-plant environment, white and blue tones with stainless steel, clinical precise photography, soft diffused lighting, highly detailed, professional scientific photography'
  },
  {
    file: 'article-maintenance.jpg',
    seed: 606,
    prompt: 'Photorealistic photograph of borehole rehabilitation work in progress: a truck-mounted crane with an extendable boom lifting an old rusty submersible pump and column pipe out of a steel-cased borehole, a worker in greasy overalls and hard hat guiding the load with gloved hands, another worker with a camera inspecting the casing interior, scattered tools and new PVC casing pipes on the ground, overcast daylight, dusty industrial yard, documentary photojournalism style, gritty realistic textures, warm earth tones, highly detailed, shot on a 35mm lens'
  }
];

function isJpeg(buf) {
  return buf.length > 15000 && buf[0] === 0xFF && buf[1] === 0xD8;
}

(async () => {
  let done = 0, failed = 0;
  for (const img of IMAGES) {
    const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(img.prompt)
      + `?width=${W}&height=${H}&seed=${img.seed}&nologo=true&model=${MODEL}`;
    console.log(`[${done + failed + 1}/${IMAGES.length}] ${img.file} ...`);
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(240000) });
      if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (!isJpeg(buf)) throw new Error(`not a valid JPEG (${buf.length} bytes, ct=${res.headers.get('content-type')})`);
      const genPath = path.join(GEN_DIR, img.file);
      fs.writeFileSync(genPath, buf);
      fs.copyFileSync(genPath, path.join(IMG_DIR, img.file));
      console.log(`  OK -> ${genPath} (${(buf.length / 1024).toFixed(0)} KB) copied to images/${img.file}`);
      done++;
    } catch (e) {
      console.error(`  FAILED: ${e.message}`);
      failed++;
    }
  }
  console.log(`\nDone. ${done} succeeded, ${failed} failed. Model: ${MODEL} via Pollinations.ai`);
})();
