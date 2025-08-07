# Ninja Search - Extensión de Chrome

Una extensión simple para navegar rápidamente por los resultados de búsqueda de Google usando solo el teclado.

## Funcionalidades

- **TAB**: Navega al siguiente resultado de búsqueda con un indicador visual
- **SHIFT + TAB**: Navega al resultado anterior (hacia arriba)
- **ENTER**: Abre el resultado actual en una nueva pestaña en segundo plano sin cambiar foco (solo si la tecla anterior fue TAB)
- **Números 1-9**: Hace click en la barra de herramientas (Imágenes, Shopping, Videos, etc.)

## Instalación

1. Descarga o clona este repositorio
2. Abre Chrome y ve a `chrome://extensions/`
3. Activa el "Modo desarrollador" (toggle en la esquina superior derecha)
4. Haz clic en "Cargar descomprimida"
5. Selecciona la carpeta que contiene estos archivos
6. La extensión aparecerá en tu lista de extensiones

## Uso

1. Ve a Google y realiza una búsqueda
2. Presiona **TAB** para navegar hacia adelante entre los resultados
3. Presiona **SHIFT + TAB** para navegar hacia atrás (hacia arriba)
4. Presiona **ENTER** para abrir el resultado actual en una nueva pestaña en segundo plano sin cambiar foco
5. Presiona **números 1-9** para hacer click en la barra de herramientas (Imágenes, Shopping, etc.)
6. Si presionas cualquier otra tecla después de TAB, el comportamiento de ENTER vuelve a ser normal

## Características

- ✅ Navegación visual con recuadro azul (sin relleno)
- ✅ Navega solo por los títulos (h3) de los resultados visibles
- ✅ Ignora elementos ocultos en accordions o desplegables
- ✅ Scroll automático al resultado seleccionado
- ✅ Resetea el foco cuando haces scroll manual
- ✅ Funciona con diferentes tipos de resultados de Google
- ✅ Abre enlaces en nueva pestaña
- ✅ Compatible con la navegación SPA de Google
- ✅ No interfiere con el comportamiento normal del teclado

## Archivos

- `manifest.json`: Configuración de la extensión
- `content.js`: Lógica principal de navegación
- `README.md`: Este archivo

## Notas

- La extensión solo funciona en Google (google.com y www.google.com)
- El indicador visual se resetea cuando navegas a una nueva búsqueda
- Los enlaces se abren en nueva pestaña para mantener la búsqueda original abierta
