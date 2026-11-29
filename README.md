# Pizarra · GitHub Pages · 2.2.0

Pizarra premium para eventos y TV de 55 pulgadas, con letras de tiza, textos editables, ilustraciones animadas, carta de productos, cuenta atrás, nominaciones a premios y edición desde el móvil.

## Qué contiene

Esta es la web estática para GitHub Pages. Conserva el servidor de Pizarra para guardar los cambios, subir las imágenes y sincronizar la TV. GitHub Pages sirve la web pública; el servidor protege el acceso de edición. La TV solo necesita el código de seis dígitos, sin cuenta de ChatGPT.

No hay claves privadas, contraseñas ni datos de eventos dentro de este repositorio. `public/pizarra-config.json` contiene únicamente la dirección pública del servidor.

## Publicar en GitHub Pages

1. Crea un repositorio público, por ejemplo `pizarra-eventos`, y sube el contenido de esta carpeta a su raíz, incluida `.github`.
2. En **Settings → Pages → Build and deployment → Source**, selecciona **GitHub Actions**.
3. La acción incluida compila y publica al subir cambios a `main`. También puedes ejecutarla desde **Actions → Publicar Pizarra en GitHub Pages → Run workflow**.
4. Espera a que aparezca la dirección real de GitHub Pages en la acción completada. No se necesita configurar a mano el nombre de la carpeta: el flujo obtiene la ruta de Pages.

## Actualizar una web existente

1. Descomprime el ZIP y sube su contenido a la raíz del mismo repositorio. Sustituye los archivos existentes e incluye la carpeta `.github`.
2. Comprueba que **Settings → Pages → Source** está en **GitHub Actions**.
3. Al guardar en `main`, la acción compila y publica la actualización. Si ya estaba configurada, no hace falta repetir la primera conexión del editor.
4. Cuando termine la acción, recarga el estudio y la vista TV para cargar la nueva versión.

## Nueva pantalla de Premios

En el estudio pulsa **Añadir pantalla → Premios**. Edita la categoría, añade entre uno y ocho nominados y escribe un motivo opcional para cada persona. Puedes duplicar la pantalla para crear otra categoría. Elige tu estilo y pulsa **Publicar en la TV** cuando quieras enviar los cambios.

## Primera conexión del editor

Abre tu dirección de GitHub Pages y pulsa **Entrar al estudio**. El servidor te pedirá entrar con la cuenta propietaria de Pizarra. La primera vez, comprueba que la dirección mostrada es tu GitHub Pages y pulsa **Conectar mi estudio**. La sesión de edición dura ocho horas y solo se conserva en esa pestaña del navegador. Nadie que vea la web pública obtiene permiso de edición.

La conexión funciona una vez que el servidor de Pizarra está actualizado y preparado para acceso público. Antes de anunciar el enlace, confirma la conexión del editor y de la TV.

## Uso durante un evento

1. Desde el móvil, entra al estudio y edita los textos, la letra y la animación.
2. Pulsa **Conectar TV** y abre la dirección indicada en el navegador de la TV, o usa el archivo `tv.html` de esta web.
3. En la TV introduce los seis dígitos del estudio. No necesita iniciar sesión.
4. Pulsa **Publicar en la TV** en el móvil. La pantalla recibe los cambios en unos segundos.
5. Activa pantalla completa y evita que se suspenda el dispositivo de TV. Ambos dispositivos necesitan internet para recibir cambios nuevos.

Puedes usar también un ordenador conectado a la TV por HDMI. Las fuentes de tiza se sirven desde GitHub Pages e incluyen sus licencias.

## Desarrollo

Requiere Node.js 22.13 o posterior; el flujo de publicación utiliza Node 24.

```sh
npm ci
npm run dev
npm run build
```

La salida es `dist/`, con `index.html`, `tv.html`, fuentes y recursos. No necesitas Vercel ni un servidor de Node en GitHub Pages. La API de sincronización sigue siendo un servicio externo a GitHub.

## Acceso al servidor

El servidor debe tener una clave privada de firma y la cuenta propietaria configuradas. Esas variables viven exclusivamente en el servidor; nunca deben copiarse al repositorio. Tras confirmar por primera vez tu dirección de GitHub Pages, el servidor registra su origen para permitir las peticiones del navegador. Los códigos de TV solo dan acceso de lectura; el guardado y la subida de imágenes exigen una sesión de edición firmada.
