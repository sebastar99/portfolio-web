# Portfolio — Sebastian Staropoli

Portfolio profesional: **Web Developer | IT Support | Técnico Electrónico**.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Desarrollo

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm start
```

## CV

El botón "Descargar CV" apunta a `/CV-Sebastian-Staropoli.pdf`.

**Colocá tu CV en:** `public/CV-Sebastian-Staropoli.pdf`

Si el archivo no existe, el botón devolverá 404 hasta que lo agregues.

## Imágenes de proyectos

Las tarjetas de proyectos usan un placeholder visual generado por CSS.
Para usar capturas reales, agregá las imágenes en `public/projects/` y completá
el campo `image` del proyecto correspondiente en `data/projects.ts`, por ejemplo:

```ts
image: "/projects/quasar.png",
```

## Formulario de contacto

El formulario no envía correos por sí mismo: al enviarlo abre el cliente de
email del visitante (mailto) con los datos precargados. Para integrarlo con un
servicio real (Formspree, Resend, EmailJS, etc.), reemplazar el `handleSubmit`
en `sections/Contact.tsx`.

## Estructura

```
app/          Layout, página principal, estilos globales, SEO
components/   Navbar, Footer, ProjectCard, ProjectModal, etc.
sections/     Hero, About, Skills, ITSupport, WebDevelopment, Experience,
              Education, Projects, CTA, Contact
data/         projects.ts, experience.ts, profile.ts, translations.ts
lib/          i18n (ES/EN), variantes de animación
types/        Tipos compartidos
public/       Favicon, CV, imágenes de proyectos
```

## Idiomas

Selector ES | EN en la navbar. Los textos viven en `data/translations.ts` y el
contenido de proyectos/experiencia en sus archivos de datos con campos `es`/`en`.
