# Conexión de Cloudflare IA desde GitHub Actions

Worker de producción: `gestion-taller-ia`.

## Fase inicial: lectura, sin despliegue

1. Crear un token de Cloudflare limitado a lectura de Workers, idealmente al Worker indicado, o a la cuenta correspondiente si el alcance individual no está disponible.
2. En Settings > Secrets and variables > Actions del repositorio, añadir los secretos `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_AUDIT_TOKEN`.
3. En Actions > Cloudflare IA - comprobar acceso, seleccionar Run workflow en main.
4. El resultado confirma acceso de lectura, presencia del binding AI y huella del contenido. No devuelve el código, ni valores de secretos, ni modifica el Worker.

## Despliegue posterior

No activar despliegues automáticos hasta recuperar y revisar el código de la versión operativa, sus bindings, rutas y compatibilidad. Este repositorio es público: nunca almacenar código con claves incrustadas ni exportar los secretos de Cloudflare. Utilizar un token de despliegue distinto, de alcance mínimo, un flujo manual separado, pruebas y control de versión antes de activar producción. La configuración de Firebase y las autorizaciones de la IA deben revisarse aparte.

Documentación: https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/
