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

## Token separado de despliegue (alcance individual)

El token de auditoría ya ha superado la prueba de lectura. Para futuras actualizaciones:
- En la cuenta Taller.mantenimiento de Cloudflare, Manage Account > Account API Tokens, crear un token de cuenta (no de usuario), llamado LDH-GitHub-IA-Deploy.
- Elegir Specified Workers (o Individual Workers), seleccionar únicamente gestion-taller-ia y asignar Editor / Edit. No conceder permisos de Admin, otros Workers, D1, KV, R2 o rutas.
- Guardarlo como CLOUDFLARE_DEPLOY_TOKEN en los secretos de GitHub Actions. Nunca copiarlo al código o a los logs.
- Ejecutar manualmente en main el workflow Cloudflare IA - validar token de despliegue. Esta prueba únicamente confirma token activo, lectura del Worker y que NEXO y ESKALA no son visibles mediante el token; no prueba escritura ni despliega.
- Verificar la política Editor en Cloudflare y revisar el código operativo antes de añadir un flujo real de publicación. Mantener el despliegue desactivado mientras no exista una versión candidata revisada.

Documentación de permisos granulares: https://developers.cloudflare.com/workers/authorization/workers/
