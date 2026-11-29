// node favicon-new/render.js  → gera PNG a partir dos SVG
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
(async () => {
  const b = await chromium.launch();
  for (const [file, out] of [["favicon.svg","icon-512.png"],["favicon-square.svg","apple-512.png"]]) {
    const svg = fs.readFileSync(path.join(__dirname, file), "utf8");
    const p = await b.newPage({ viewport: { width: 512, height: 512 } });
    await p.setContent(`<body style="margin:0;background:transparent">${svg}</body>`);
    await p.screenshot({ path: path.join(__dirname, out), omitBackground: true, clip: { x:0, y:0, width:512, height:512 } });
    await p.close();
  }
  await b.close();
})();
