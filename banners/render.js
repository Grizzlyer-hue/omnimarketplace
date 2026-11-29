// Uso (a partir da raiz do projeto): node banners/render.js
// Gera os PNG/JPG em banners/out a partir de banners/src/banner.html
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");
const src = "file://" + path.resolve(__dirname, "src/banner.html");
const out = path.resolve(__dirname, "out");
fs.mkdirSync(out, { recursive: true });
const sizes = { wide: [1920, 1080, "whatsapp-business-banner-v2-1920x1080"], square: [1080, 1080, "whatsapp-business-banner-v2-1080x1080"] };
(async () => {
  const b = await chromium.launch();
  for (const [v, [w, h, name]] of Object.entries(sizes)) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.goto(`${src}?v=${v}`);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, name + ".png"), clip: { x: 0, y: 0, width: w, height: h } });
    await p.screenshot({ path: path.join(out, name + ".jpg"), type: "jpeg", quality: 90, clip: { x: 0, y: 0, width: w, height: h } });
    await p.close();
  }
  await b.close();
})();
