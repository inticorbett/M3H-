# M3H Field — Demo de Orden de Trabajo

Demo funcional de gestión de OT para mostrar a M3H Climatización. Construida con Next.js 14 + Tailwind + TypeScript.

## Funcionalidades

- Selección de cliente (5 clientes demo precargados)
- Inicio / pausa / reanudación / finalización de tiempo de trabajo
- Cronómetro en vivo con cálculo automático del tiempo total
- Carga de materiales utilizados (nombre, cantidad, unidad)
- Conformidad del cliente con firma digital en canvas (mouse o dedo)
- Comprobante final con todos los datos + imagen de firma

## Diseño

Paleta M3H: rojo corporativo `#E30613`, fondos claros, grises neutros.
Fuentes: Bricolage Grotesque (display) + Plus Jakarta Sans (body).

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

## Cómo deployarlo en Vercel

### Opción 1 — Por GitHub (recomendado)

1. Subí esta carpeta a un repo nuevo de GitHub:
   ```bash
   git init
   git add .
   git commit -m "M3H Field demo"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/m3h-ot.git
   git push -u origin main
   ```

2. Andá a [vercel.com/new](https://vercel.com/new) y conectá tu cuenta de GitHub.

3. Importá el repo. Vercel detecta Next.js automáticamente: dejá todo como viene y dale **Deploy**.

4. En 1-2 minutos tenés una URL pública lista para compartir con M3H.

### Opción 2 — Con Vercel CLI

```bash
npm install -g vercel
vercel
```

Te guía paso a paso. La primera vez te pide login.

## Notas

- Los datos viven solo en la sesión actual. Al refrescar, se reinicia.
- La firma se captura como PNG en el navegador (no se sube a ningún servidor todavía).
- Diseñado mobile-first: probalo en el celu para ver la firma con el dedo.
