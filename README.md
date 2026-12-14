# Falando

Tu tutor de idiomas con IA: conversa contigo, te corrige, mide tu nivel, evalúa tu pronunciación y te llama a las 11:00 y 16:00.

Esta guía es para instalarlo **gratis** en tu Android. Tiempo: unos 20 minutos, una sola vez. Conviene hacerlo desde un computador, salvo los pasos 5 a 7, que son en el teléfono.

---

## 1. Crea tu cuenta de GitHub
Entra a **github.com** y crea una cuenta gratuita (si ya tienes, inicia sesión).

## 2. Crea el repositorio
1. Arriba a la derecha: **+** → **New repository**.
2. Nombre: `falando`.
3. Marca **Public** (GitHub Pages gratis solo funciona con repositorios públicos; tu clave de Gemini **no** queda ahí, vive solo en tu teléfono).
4. **Create repository**.

## 3. Sube los archivos
1. En el repositorio nuevo, haz clic en **uploading an existing file**.
2. Descomprime `Falando-repo.zip` y arrastra **todo su contenido** (no la carpeta, sino lo que hay dentro).
3. **Commit changes**.

> **Ojo con la carpeta `.github`:** en Mac y en algunos Windows está oculta y no se arrastra. Revisa que en GitHub aparezca la carpeta `.github`. Si no aparece: **Add file → Create new file**, escribe como nombre `.github/workflows/llamadas.yml`, pega el contenido del archivo `llamadas.yml` del zip y guarda. Haz lo mismo con `scripts/hora.mjs` y `scripts/llamar.mjs` si faltan.

## 4. Publica la app
1. En el repositorio: **Settings → Pages**.
2. En *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y **Save**.
3. Espera 1 o 2 minutos. Tu app queda en: `https://TU-USUARIO.github.io/falando/`

## 5. Instálala en tu Android
1. Abre esa dirección en **Chrome** en el teléfono.
2. Menú **⋮ → Instalar app** (o *Agregar a pantalla principal*).
3. Abre Falando desde el ícono.

## 6. Conecta Gemini
1. Primera vez: completa tus datos.
2. En *Clave de Gemini* pega tu clave de **aistudio.google.com → Get API key**.
3. Toca **Conectar y elegir modelo** y luego **Guardar y empezar**.

## 7. Activa las llamadas en el teléfono
1. En Falando: **Ajustes → Activar llamadas en este teléfono** y acepta las notificaciones.
2. Toca **Copiar código** y mándatelo al computador (por ejemplo, por WhatsApp o correo a ti mismo).

## 8. Guarda los secretos en GitHub
En el repositorio: **Settings → Secrets and variables → Actions → New repository secret**. Crea estos tres:

| Nombre | Valor |
|---|---|
| `VAPID_PUBLIC` | lo que está en `claves-para-github.txt` |
| `VAPID_PRIVATE` | lo que está en `claves-para-github.txt` |
| `PUSH_SUBSCRIPTION` | el código que copiaste en el paso 7 |

Opcional: en la pestaña **Variables** crea `CALL_HOURS` con las horas separadas por coma (por defecto `11,16`).

## 9. Prueba la llamada
1. Pestaña **Actions** → si te lo pide, **I understand… enable them**.
2. **Llamadas de Falando → Run workflow → Run workflow**.
3. En unos 30 segundos tu teléfono debería sonar con *"Tu tutora te está llamando"*. Tócala y contesta.

Desde ahí, te llamará solo todos los días a las 11:00 y 16:00, hora de Chile (se ajusta sola al horario de verano e invierno).

---

## Bueno saber
- **Retrasos:** GitHub a veces atrasa las tareas programadas unos minutos.
- **60 días:** GitHub pausa las tareas programadas de repositorios públicos sin cambios por 60 días. Si deja de llamarte, entra a **Actions** y reactívala con **Enable workflow**.
- **Ahorro de batería:** si Android retrasa la notificación, en Ajustes de Android → Apps → Chrome → Batería, elige *Sin restricciones*.
- **Si reinstalas la app o borras los datos de Chrome**, repite el paso 7 y actualiza el secreto `PUSH_SUBSCRIPTION`.
- **Respaldo:** en Ajustes de Falando, *Respaldo de tu progreso* → *Copiar respaldo*. Tu progreso vive solo en el teléfono.
- **Gemini gratis:** tiene un límite de consultas por minuto, y Google puede usar lo que le envías para mejorar sus productos.

## Créditos
Los avatares de los tutores usan el estilo **Lorelei** de Lisa Wischofsky (vía DiceBear), con licencia **CC0 1.0**: uso libre, sin atribución obligatoria.
