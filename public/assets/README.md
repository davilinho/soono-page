# Soono — public assets

Coloca aquí los archivos reales antes de publicar. La página usa rutas relativas a `/soono-page/assets/...` cuando se compila.

## Estructura esperada

```
public/assets/
├── screenshots/
│   ├── hero.png              # Hero shot principal (≥ 1080×2340, formato 9:19)
│   ├── ios/
│   │   ├── 01.png            # Pantalla principal iOS
│   │   ├── 02.png            # Detalle countdown iOS
│   │   └── 03.png            # Widgets iOS
│   ├── android/
│   │   ├── 01.png            # Pantalla principal Android
│   │   └── 02.png            # Detalle countdown Android
│   └── watch/
│       └── 01.png            # Apple Watch
├── video/
│   ├── soono-demo.mp4        # H.264, ≤ 8 MB, 1080p o 720p
│   ├── soono-demo.webm       # opcional
│   └── poster.jpg            # frame estático para `<video poster>`
└── og/
    └── og-default.png        # 1200×630, social share
```

## Notas

- Las imágenes faltantes muestran un placeholder "Pendiente" automáticamente.
- Optimiza las capturas a PNG sin metadata (p.ej. `oxipng -o 4 *.png`).
- El vídeo se sirve estático; si pesa > 10 MB, considera subirlo a YouTube y cambiar `VideoDemo.astro` por un iframe.
