# Configuración LDH — recepción integrada aislada R1
Código y copia de desarrollo; no desplegado. No modificar la página de uso habitual.

La página se genera a partir del HTML real de Configuración LDH de la rama desarrollo-almacenamiento-comun-r1, commit 7147c135119db34fbc3c38e2f12d30ff32fbfe40, blob 07a1275421f941dc7ec42ad49ab59b7f248ed325. El generador exige SHA-256 exacto de la base. Conserva campos, estructura de tablas, estilos y apartado Planos; extrae los validadores, loadDraft, addConfigRow y tableToText reales. Aísla App con estado vacío, sin sesión, consultas a Stock ni Firebase, sin scripts de persistencia. Los vínculos son los recibidos de Fusion; no se verifica su existencia en Stock real. En compuestos, el validador real alimenta un selector de partidas de solo lectura, no el editor variable productivo.

- El receptor verifica todo el paquete, carga el editor, monta Planos, y solo entonces confirma por HTTP. Si se rechaza o falla la aplicación no confirma. Se mantienen los bytes temporalmente en memoria.
- PDF: consultar, añadir manualmente, renombrar, ordenar, quitar y restaurar (papelera exclusivamente temporal). Dos planos pueden compartir un hash pero conservar identidad independiente. Límite 12 PDF incluyendo papelera, 12 MiB por PDF, 40 MiB PDF lógicos y 100 MB total único; no son cuotas de la nube. El usuario debe volver a vincular/guardar en fase definitiva. No se reemplaza una revisión ni se elimina un objeto persistente.
- GLB: se conserva en memoria con su descriptor validado; no se renderiza ni publica. La próxima fase reutilizará el visor ESKALA bajo demanda. Guardar Concepto y edición de receta desactivados hasta integrar persistencia y reglas de negocio reales.
- No hay acceso/llamadas a ningún servicio externo en esta copia. El server local del addon limita host, origen, nonce y tiempo. La página acepta exclusivamente loopback. Cerrar la página libera Blob URLs y mapas; una recarga exige un nuevo envío.

## Pruebas y generación

Desde este directorio, con la rama ESKALA del proyecto recuperada por separado:
```sh
python3 build.py --base ../configuracion.html --transfer /ruta/eskala/almacenamiento-comun/transferencia
LDH_TRANSFER_DIR=/ruta/eskala/almacenamiento-comun/transferencia node --test test_pilot.mjs
```
Genera los recursos autocontenidos del receptor, que el candidato J102 incorporará. No servir directamente la configuración habitual desde localhost, pues sus scripts reales conectan servicios. El HTML base no se duplica. Las pruebas usan el loader y los métodos de tabla reales con DOM simulado, paquetes ficticios y servidor loopback. Pendiente Fusion/Chrome/Edge visual de la copia integrada. No validar impresión de PDF ni vista GLB a partir de estas pruebas.
