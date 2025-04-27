### Ejecución de la herramienta

Para ejecutar el Ripper (`ripuppet`) se debe seguir el siguiente procedimiento (desde la raíz):

- Instalar las dependencias del workspace `ripuppet`:

```
npm install -w ripuppet
```
- Si al ejecutar aparece un error relacionado con los navegadores de Playwright, es necesario instalar los binarios correspondientes:

```
npx --workspace=ripuppet playwright install
```

- Ejecutar la herramienta Ripper:

```
npm run start --workspace=ripuppet
```

### Cambios realizados

Se implementó un proceso de cold-start para que, al iniciar la exploración, el bot realice automáticamente el login en el panel de entrada de Ghost y quede ubicado en el Dashboard.  
Esto asegura que la exploración comience en el punto de entrada esperado, evitando inconsistencias por páginas previas al login.

```
await page.goto(`${baseUrl}/#/signin`, { waitUntil: 'networkidle' });

await page.waitForSelector('input[name="identification"]', { timeout: 10000 });

await page.fill('input[name="identification"]', 'equipo-4@email.com');
await page.fill('input[name="password"]', 'Uniandes123.');

await Promise.all([
page.waitForNavigation({ waitUntil: 'networkidle' }),
page.click('button.login')
]);
await recursiveExploration(page, baseUrl, 0, -1); 
```

Adicionalmente, se implementó un filtro en el Ripper para restringir la exploración únicamente a enlaces dentro de la URL base (localhost).
Esto evita que el bot navegue hacia páginas externas como documentación, foros o integraciones de Ghost, y mantiene el recorrido enfocado exclusivamente en nuestra instancia local de Ghost Admin.

Antes estaba como 

```
const stories = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a'));
    const links = anchors.map(anchor => anchor.href);
    const webLinks = links.filter(link => link.toString().includes('http'));
    return uniqueLinks = [...new Set(webLinks)];
});

return stories;
```

Esto se pasó a 

```
const stories = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a'));
    return anchors.map(a => a.href);
});

const internalLinks = [...new Set(stories)].filter(link => link.startsWith(baseUrl));
return internalLinks;
```