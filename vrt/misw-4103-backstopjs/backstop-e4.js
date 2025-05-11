const fs = require('fs');
const path = require('path');

const config = {
  baseDir: path.join(__dirname, '../../e2e/misw-4103-cypress-base/cypress/screenshots/manual-screenshots'),
  newDir: path.join(__dirname, '../../e2e/misw-4103-cypress-rc/cypress/screenshots/manual-screenshots'),
  backstopConfig: path.join(__dirname, 'backstop.json'),
  engineScriptsDir: path.join(__dirname, 'engine_scripts'),
  backstopDataDir: path.join(__dirname, 'backstop_data')
};

function setupDirectories() {
  const requiredDirs = [
    path.join(config.engineScriptsDir, 'puppet'),
    path.join(config.backstopDataDir, 'bitmaps_reference'),
    path.join(config.backstopDataDir, 'bitmaps_test')
  ];

  requiredDirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });

  const puppetScripts = {
    onBefore: path.join(config.engineScriptsDir, 'puppet', 'onBefore.js'),
    onReady: path.join(config.engineScriptsDir, 'puppet', 'onReady.js')
  };

  if (!fs.existsSync(puppetScripts.onBefore)) {
    fs.writeFileSync(puppetScripts.onBefore, 
      "module.exports = async (page, scenario) => {\n  await require('./onReady')(page, scenario);\n};");
  }

  if (!fs.existsSync(puppetScripts.onReady)) {
    fs.writeFileSync(puppetScripts.onReady, 
      "module.exports = async (page, scenario) => {\n  // No operation\n};");
  }
}

function processImages() {
  const scenarios = [];
  const errors = [];

  function processScenarioFolder(baseFolder, newFolder, scenarioName) {
    try {
      const baseFiles = fs.readdirSync(baseFolder);
      const newFiles = fs.readdirSync(newFolder);

      baseFiles.forEach(file => {
        if (file.match(/^e\d+-stp\d+\.png$/i)) {
          const baseImage = path.join(baseFolder, file);
          const newImage = path.join(newFolder, file);

          if (fs.existsSync(newImage)) {
            const step = file.match(/stp(\d+)\.png$/i)[1];
            const label = `${scenarioName} - Paso ${step}`;
            const safeLabel = label.replace(/[^a-zA-Z0-9-]/g, '_');

            scenarios.push({
              label: label,
              url: `file://${newImage}`,
              referenceUrl: `file://${baseImage}`,
              readySelector: "",
              delay: 1500, 
              misMatchThreshold: 0.1,
              requireSameDimensions: true
            });

            const refDest = path.join(config.backstopDataDir, 'bitmaps_reference', `${safeLabel}.png`);
            const testDest = path.join(config.backstopDataDir, 'bitmaps_test', `${safeLabel}.png`);
            
            fs.copyFileSync(baseImage, refDest);
            fs.copyFileSync(newImage, testDest);
          }
        }
      });
    } catch (error) {
      errors.push(`Error procesando ${scenarioName}: ${error.message}`);
    }
  }

  const baseScenarios = fs.readdirSync(config.baseDir);
  const newScenarios = fs.readdirSync(config.newDir);

  baseScenarios.forEach(scenario => {
    if (newScenarios.includes(scenario)) {
      const baseScenarioPath = path.join(config.baseDir, scenario);
      const newScenarioPath = path.join(config.newDir, scenario);

      if (fs.statSync(baseScenarioPath).isDirectory()) {
        processScenarioFolder(baseScenarioPath, newScenarioPath, scenario);
      }
    }
  });

  return { scenarios, errors };
}

function main() {
  try {
    console.log('Configurando directorios...');
    setupDirectories();

    console.log('Procesando imágenes...');
    const { scenarios, errors } = processImages();

    if (errors.length > 0) {
      console.warn('Advertencias durante el procesamiento:');
      errors.forEach(err => console.warn(`- ${err}`));
    }

    if (scenarios.length === 0) {
      throw new Error('No se encontraron pares de imágenes válidos para comparar');
    }

    console.log(`Generados ${scenarios.length} escenarios de prueba`);

    const backstopConfig = require(config.backstopConfig);
    
    const updatedConfig = {
      ...backstopConfig,  
      scenarios: scenarios  
    };

    fs.writeFileSync(config.backstopConfig, JSON.stringify(updatedConfig, null, 2));

    console.log('\nPasos siguientes:');
    console.log('1. Generar imágenes de referencia:');
    console.log('   backstop reference');
    console.log('2. Ejecutar pruebas:');
    console.log('   backstop test');
    console.log('3. Ver reporte:');
    console.log('   backstop openReport');

  } catch (error) {
    console.error('Error fatal:', error.message);
    process.exit(1);
  }
}

main();