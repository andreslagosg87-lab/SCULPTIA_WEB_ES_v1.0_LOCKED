# SCULPTIA WEB ES v1.0 — LOCKED

## Estado

- Canon visual: sellado.
- Idioma: español (Chile).
- Arquitectura: HTML/CSS/JS estático + endpoint Vercel `/api/intake`.
- Dependencias de frontend: ninguna.
- Build step: ninguno.

## Publicación en Vercel

1. Importar esta carpeta como proyecto.
2. Framework Preset: **Other**.
3. Build Command: dejar vacío.
4. Output Directory: `.`
5. Configurar variables de entorno:

```text
RESEND_API_KEY=<api_key>
INTAKE_TO=contacto@sculptia.cl
INTAKE_FROM=Sculptia Web <web@sculptia.cl>
ALLOWED_ORIGINS=https://www.sculptia.cl,https://sculptia.cl
```

6. Verificar en Resend el dominio `sculptia.cl` y la dirección usada en `INTAKE_FROM`.
7. Desplegar y asociar `www.sculptia.cl`.

## Prueba mínima antes de producción

```text
[ ] Carga desktop y móvil
[ ] Navegación por teclado
[ ] CTA abre formulario
[ ] Envío real llega a contacto@sculptia.cl
[ ] Reply-To corresponde al correo del prospecto
[ ] Canonical y OG apuntan a www.sculptia.cl
[ ] /robots.txt y /sitemap.xml responden 200
[ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
```

## Restricción de canon

No modificar copy, arquitectura visual, paleta o jerarquía sin generar una nueva versión y un nuevo manifiesto de hashes.
