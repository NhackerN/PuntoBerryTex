# Punto Berry Texcoco

Landing page para Punto Berry, tienda de postres con fresas, frutas, crema y toppings en Texcoco.

## Stack

- React
- TypeScript
- Vite
- CSS propio

## Desarrollo

```bash
npm install
npm run dev
```

## Validación

```bash
npm run lint
npm run build
```

## Imágenes

La imagen principal está en:

```text
src/assets/punto-berry-hero.png
```

Para reemplazarla, agrega tus fotos reales en `src/assets` y actualiza el import en `src/App.tsx`.
La galería reutiliza ese asset como referencia temporal para que sea fácil sustituir cada imagen por fotos reales.

## Deploy en Vercel

1. Sube el proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. Usa la configuración automática de Vite.
4. Verifica que el comando de build sea `npm run build` y la carpeta de salida sea `dist`.
