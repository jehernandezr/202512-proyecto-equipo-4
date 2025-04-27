Cambios realizados

Se implementó un filtro en el Ripper para restringir la exploración únicamente a enlaces dentro de la URL base (localhost).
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