const fs = require("fs");
const path = require("path");
const resemble = require("resemblejs");

const basePath = path.resolve(__dirname, "../../e2e/misw-4103-kraken-base/manual-screenshots");
const rcPath = path.resolve(__dirname, "../../e2e/misw-4103-kraken-rc/manual-screenshots");
const outputDir = path.resolve(__dirname, "./test-results/manual-report");

const scenarios = fs.readdirSync(basePath).filter(name => fs.lstatSync(path.join(basePath, name)).isDirectory());

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, {recursive: true});

async function generateReport() {
    let html = `
  <html>
    <head>
      <title>Resemble.js</title>
      <link href="index.css" type="text/css" rel="stylesheet">
    </head>
    <body>
      <h1>Resemble.js VRT Report</h1>
  `;

    const comparisons = [];
    const scenarioHtmlBlocks = {};

    for (const scenario of scenarios) {
        const scenarioOutput = path.join(outputDir, scenario);
        if (!fs.existsSync(scenarioOutput)) fs.mkdirSync(scenarioOutput, {recursive: true});

        const baseScenarioDir = path.join(basePath, scenario);
        const steps = fs.readdirSync(baseScenarioDir)
            .filter(f => f.endsWith('.png') && f.startsWith(`${scenario}-`))
            .map(f => f.split('-')[1].replace('.png', ''))
            .sort((a, b) => Number(a.replace('stp', '')) - Number(b.replace('stp', '')));

        scenarioHtmlBlocks[scenario] = `<div class="scenario"><h2>${scenario}</h2>`;

        for (const step of steps) {
            const fileName = `${scenario}-${step}.png`;
            const baseImgPath = path.join(basePath, scenario, fileName);
            const rcImgPath = path.join(rcPath, scenario, fileName);
            const diffImgPath = path.join(scenarioOutput, fileName);

            const baseExists = fs.existsSync(baseImgPath);
            const rcExists = fs.existsSync(rcImgPath);

            let stepHtml = `
      <div class="step-missing">
        <div class="side-by-side">
          <div><strong>Base</strong><br>${
                baseExists ? `<img src="${path.relative(outputDir, baseImgPath)}" />` : 'Missing base image'
            }</div>
          <div><strong>RC</strong><br>${
                rcExists ? `<img src="${path.relative(outputDir, rcImgPath)}" />` : 'Missing rc image'
            }</div>
        </div>
      `;

            if (baseExists && rcExists) {
                const baseImg = fs.readFileSync(baseImgPath);
                const rcImg = fs.readFileSync(rcImgPath);

                const promise = new Promise((resolve) => {
                    resemble(baseImg)
                        .compareTo(rcImg)
                        .ignoreAntialiasing()
                        .onComplete((data) => {
                            fs.writeFileSync(diffImgPath, data.getBuffer());

                            stepHtml = `
<div class="step" id="${scenario}-${step}">
  <div class="btitle">
    <h2>Scenario: ${scenario} - ${step}</h2>
    <p class="data-line">Data: ${JSON.stringify({
                                isSameDimensions: data.isSameDimensions,
                                dimensionDifference: data.dimensionDifference,
                                rawMisMatchPercentage: data.rawMisMatchPercentage,
                                misMatchPercentage: data.misMatchPercentage,
                                diffBounds: data.diffBounds,
                                analysisTime: data.analysisTime
                            })}</p>
  </div>
  <div class="imgline">
    <div class="imgcontainer">
      <span class="imgname">Base</span>
      <img class="img2" src="${path.relative(outputDir, baseImgPath)}" />
    </div>
    <div class="imgcontainer">
      <span class="imgname">Release Candidate</span>
      <img class="img2" src="${path.relative(outputDir, rcImgPath)}" />
    </div>
  </div>
  <div class="imgline">
    <div class="imgcontainer">
      <span class="imgname">Diff</span>
      <img class="imgfull" src="${path.relative(outputDir, diffImgPath)}" />
    </div>
  </div>
</div>
`;

                            scenarioHtmlBlocks[scenario] += stepHtml;
                            resolve();
                        });
                });

                comparisons.push(promise);
            } else {
                stepHtml += '</div>';
                scenarioHtmlBlocks[scenario] += stepHtml;
            }
        }

        scenarioHtmlBlocks[scenario] += `</div>`;
    }

    await Promise.all(comparisons);

    for (const scenario of scenarios) {
        html += scenarioHtmlBlocks[scenario];
    }

    html += `</body></html>`;
    fs.writeFileSync(path.join(outputDir, "index.html"), html);
    fs.copyFileSync(path.resolve(__dirname, './public/index.css'), path.join(outputDir, "index.css"));
}

generateReport();