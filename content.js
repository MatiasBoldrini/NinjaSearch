// Ninja Search - Extensión para navegar rápidamente por resultados de Google
(function () {
    'use strict';

    let lastKeyWasTab = false;
    let currentFocusIndex = -1;
    let searchResults = [];

    // Función para obtener todos los elementos h3 de resultados de búsqueda
    function getSearchResultLinks() {
        const h3Elements = document.querySelectorAll('h3');

        let links = [];
        h3Elements.forEach(h3 => {
            const rect = h3.getBoundingClientRect();
            const style = window.getComputedStyle(h3);

            // Verificaciones básicas de visibilidad
            const isVisible = rect.width > 0 &&
                rect.height > 0 &&
                style.display !== 'none' &&
                style.visibility !== 'hidden';

            if (isVisible) {
                const linkElement = h3.closest('a[href]');
                if (linkElement) {
                    const href = linkElement.getAttribute('href');
                    if (href && (href.startsWith('/url?') || href.startsWith('http'))) {
                        links.push(h3);
                    }
                }
            }
        });

        return links;
    }

    // Función para hacer focus en el siguiente resultado
    function focusNextResult() {
        searchResults = getSearchResultLinks();

        if (searchResults.length === 0) {
            return false;
        }

        currentFocusIndex = (currentFocusIndex + 1) % searchResults.length;
        const currentElement = searchResults[currentFocusIndex];

        // Remover focus anterior
        searchResults.forEach(el => {
            el.style.outline = '';
        });

        // Aplicar focus visual - solo recuadro sin relleno
        currentElement.style.outline = '2px solid #4285f4';
        currentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

        return true;
    }

    // Función para hacer focus en el resultado anterior
    function focusPreviousResult() {
        searchResults = getSearchResultLinks();

        if (searchResults.length === 0) {
            return false;
        }

        // Si es el primer elemento, ir al último
        if (currentFocusIndex <= 0) {
            currentFocusIndex = searchResults.length - 1;
        } else {
            currentFocusIndex = currentFocusIndex - 1;
        }

        const currentElement = searchResults[currentFocusIndex];

        // Remover focus anterior
        searchResults.forEach(el => {
            el.style.outline = '';
        });

        // Aplicar focus visual - solo recuadro sin relleno
        currentElement.style.outline = '2px solid #4285f4';
        currentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

        return true;
    }

    // Función para abrir el enlace actual en nueva pestaña
    function openCurrentLinkInNewTab() {
        if (currentFocusIndex >= 0 && currentFocusIndex < searchResults.length) {
            const currentElement = searchResults[currentFocusIndex];
            // Buscar el enlace padre del h3
            const linkElement = currentElement.closest('a[href]');

            if (linkElement) {
                const href = linkElement.getAttribute('href');

                if (href) {
                    // Si es un enlace de Google, extraer la URL real
                    let realUrl = href;
                    if (href.startsWith('/url?')) {
                        const urlParams = new URLSearchParams(href.substring(5));
                        realUrl = urlParams.get('q') || urlParams.get('url') || href;
                    }

                    // Abrir en nueva pestaña en segundo plano sin hacer foco
                    // Crear un enlace temporal y simular Ctrl+Click para forzar segundo plano
                    const tempLink = document.createElement('a');
                    tempLink.href = realUrl;
                    tempLink.target = '_blank';
                    tempLink.rel = 'noopener noreferrer';

                    // Crear evento de click con metaKey (Cmd en Mac) o ctrlKey (Ctrl en PC)
                    const clickEvent = new MouseEvent('click', {
                        bubbles: true,
                        cancelable: true,
                        metaKey: navigator.platform.includes('Mac'), // Cmd en Mac
                        ctrlKey: !navigator.platform.includes('Mac'), // Ctrl en PC
                        button: 0
                    });

                    // Agregar temporalmente al DOM para que funcione el click
                    tempLink.style.display = 'none';
                    document.body.appendChild(tempLink);

                    // Simular el click
                    tempLink.dispatchEvent(clickEvent);

                    // Limpiar el elemento temporal
                    document.body.removeChild(tempLink);

                    return true;
                }
            }
        }
        return false;
    }

    // Función para hacer click en un elemento de la barra de herramientas por número
    function clickToolbarByNumber(number) {
        // Selectores para elementos de la barra de herramientas de Google
        const toolbarSelectors = [
            'a[data-ved]', // Enlaces con data-ved (común en la barra)
            'div[role="list"] a', // Enlaces en listas de navegación
            '.hdtb-mitem a', // Elementos del menú superior clásico
            '[jsname] a', // Enlaces con jsname
            'div[jscontroller] a' // Enlaces en contenedores con jscontroller
        ];

        let toolbarLinks = [];

        // Buscar enlaces de la barra de herramientas
        toolbarSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                const rect = element.getBoundingClientRect();

                // Solo elementos en la parte superior de la página (barra de herramientas)
                if (rect.top >= 0 && rect.top <= 200 && rect.width > 0 && rect.height > 0) {
                    const text = element.textContent.trim().toLowerCase();

                    // Filtrar por texto típico de herramientas (español e inglés)
                    if (text.includes('imágenes') || text.includes('images') ||
                        text.includes('shopping') || text.includes('compras') ||
                        text.includes('videos') || text.includes('vídeos') ||
                        text.includes('noticias') || text.includes('news') ||
                        text.includes('maps') || text.includes('mapas') ||
                        text.includes('libros') || text.includes('books') ||
                        text.includes('flights') || text.includes('vuelos') ||
                        text.includes('finance') || text.includes('finanzas') ||
                        text.includes('todo') || text.includes('all') ||
                        text.includes('más') || text.includes('more')) {

                        toolbarLinks.push(element);
                    }
                }
            });
        });

        // Remover duplicados y ordenar por posición horizontal
        const uniqueLinks = [...new Set(toolbarLinks)];
        uniqueLinks.sort((a, b) => {
            const rectA = a.getBoundingClientRect();
            const rectB = b.getBoundingClientRect();
            return rectA.left - rectB.left;
        });

        // Hacer click en el elemento correspondiente
        if (number >= 1 && number <= uniqueLinks.length) {
            const targetElement = uniqueLinks[number - 1];
            targetElement.click();
            console.log(`Ninja Search: Click en herramienta ${number}: "${targetElement.textContent.trim()}"`);
            return true;
        }

        return false;
    }

    // Manejador de eventos de teclado
    function handleKeyDown(event) {
        // Solo procesar si estamos en Google
        if (!window.location.hostname.includes('google.com')) {
            return;
        }

        // Verificar si es un número del 1 al 9
        if (event.key >= '1' && event.key <= '9') {
            // Solo si no hay modificadores activos (Ctrl, Alt, etc.)
            if (!event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey) {
                event.preventDefault();
                const number = parseInt(event.key);

                if (clickToolbarByNumber(number)) {
                    // Resetear el estado después de usar número
                    lastKeyWasTab = false;
                    currentFocusIndex = -1;

                    // Limpiar focus visual si existe
                    const results = getSearchResultLinks();
                    results.forEach(el => {
                        el.style.outline = '';
                    });
                }
                return;
            }
        }

        if (event.key === 'Tab') {
            event.preventDefault();
            lastKeyWasTab = true;

            if (event.shiftKey) {
                // Shift + Tab: navegar hacia atrás
                if (focusPreviousResult()) {
                    console.log('Ninja Search: Focus en resultado anterior', currentFocusIndex + 1);
                }
            } else {
                // Tab normal: navegar hacia adelante
                if (focusNextResult()) {
                    console.log('Ninja Search: Focus en resultado', currentFocusIndex + 1);
                }
            }
        } else if (event.key === 'Enter' && lastKeyWasTab) {
            event.preventDefault();
            lastKeyWasTab = false;

            if (openCurrentLinkInNewTab()) {
                console.log('Ninja Search: Enlace abierto en nueva pestaña (segundo plano)');
            }
        } else {
            // Resetear el estado si se presiona otra tecla
            lastKeyWasTab = false;
        }
    }

    // Inicializar la extensión
    function init() {
        console.log('Ninja Search: Extensión cargada');

        // Agregar listener de teclado
        document.addEventListener('keydown', handleKeyDown, true);

        // Resetear focus cuando hay scroll manual (básico)
        window.addEventListener('wheel', () => {
            if (currentFocusIndex >= 0) {
                searchResults.forEach(el => {
                    el.style.outline = '';
                });
                currentFocusIndex = -1;
                lastKeyWasTab = false;
            }
        }, { passive: true });
    }

    // Esperar a que el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Reinicializar cuando se navega en Google (SPA)
    let lastUrl = location.href;
    new MutationObserver(() => {
        const url = location.href;
        if (url !== lastUrl) {
            lastUrl = url;
            currentFocusIndex = -1;
            searchResults = [];
            lastKeyWasTab = false;
            isAutoScrolling = false;

            // Limpiar estilos de focus
            document.querySelectorAll('[style*="outline"]').forEach(el => {
                el.style.outline = '';
            });
        }
    }).observe(document, { subtree: true, childList: true });

})(); 