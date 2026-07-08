# QA REPORT — SCULPTIA WEB ES v1.0 LOCKED

## Resultado

**PASS — publicable con configuración de canal de contacto.**

## Pruebas ejecutadas

- HTML parseable: PASS.
- Referencias locales y anchors: PASS.
- Copy canónico mínimo: PASS.
- JavaScript frontend (`node --check`): PASS.
- Endpoint `/api/intake` (`node --check`): PASS.
- API: método, validación y control de origen: PASS.
- Diseño responsive: reglas desktop, tablet y móvil incluidas.
- Accesibilidad base: skip link, foco visible, labels, dialog semántico y estados ARIA incluidos.
- SEO técnico: canonical, JSON-LD, Open Graph, Twitter Card, sitemap y robots incluidos.
- Seguridad base: CSP, anti-framing, referrer policy, honeypot y validación server-side incluidos.

## Dependencia de producción

El formulario queda operativo al configurar `RESEND_API_KEY`, `INTAKE_TO`, `INTAKE_FROM` y `ALLOWED_ORIGINS` en Vercel.

## Test falsable de cierre

Enviar una solicitud desde el dominio productivo y verificar simultáneamente:

1. respuesta HTTP `200`;
2. correo recibido en `contacto@sculptia.cl`;
3. `Reply-To` igual al correo ingresado;
4. ausencia de error visible en el formulario.
