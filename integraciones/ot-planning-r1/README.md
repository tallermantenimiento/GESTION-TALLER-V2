# LDH OT P0 / comunicaciones / alertas — R1
**Candidato en rama. No desplegar en producción sin validar permisos reales.**

## Base revisada
- LDH: `index.html`.
- Taller: `modulos/agenda_diaria.html`.
- Dirección: `modulos/stock_informativo_compras.html` (envolvente), `modulos/stock_informativo_compras_core.html` (OT) y `modulos/enlace_ot_ai.html`.
- Firebase: proyecto existente `gestion-taller-2a439`; fuente `taller_data/work_orders/orders`. Se mantiene el número OT-YYMMDD-NNN y su contador en el documento padre.
- Otros sectores: la colección `work_order_departments/orders` es un circuito separado. R1 integra la cola WorkOrders compartida; no cambia esa colección. Debe revisarse su extensión si también requiere P0.
- Respaldo Git: `respaldo-antes-ot-p0-20261204`, commit 208e3e109b5d02973906a08c34739c258c405bd3.

## Diseño
- P0: `status: "planning"`, `priority: 0`, fecha opcional, metadatos `planningV1`. No entra en sortedPending ni se entrega al flujo de Preparación/Fabricación.
- La activación es explícita, con fecha y posición, transacción de la OT original y desplazamiento de posiciones de la cola. Nunca se crea otra referencia. La revisión de cola se incrementa también en las escrituras legacy de los dos módulos; todas las instancias activas deben actualizarse antes de habilitar.
- Eventos de planificación, prioridad, entrega y mensajes en `taller_data/work_orders/ot_events_v1/{id}`; autor UID, nombre, hora y recibos de mensaje. El aviso operativo existente se conserva.
- `ot_operations_v1/{id}` conserva idempotencia de cambios explícitos.
- Los avisos clásicos de prioridad se mantienen como compatibilidad con Agenda; en Inicio se suprime el duplicado cuando está disponible el perfil R1.
- `alert_profiles_v1/{uid}/receipts/{id}` conserva lectura/eliminación personal. Borrar no toca el evento, mensaje u OT. La identidad es UID de Firebase, no identificador de navegador.
- Documentación: enlaces HTTPS a documentos existentes, no subida a Storage. No se presupone que los permisos de esos documentos sean públicos.
- El perfil Firebase nombrado compartido es `ldh-ot-profile-v1`; puede requerir una primera sesión con la cuenta existente. Sin perfil autorizado no se guardan las nuevas operaciones. El acceso anónimo previo no equivale a autorización de Dirección.
- No se migra, borra ni transforma ninguna OT existente. Las P0 no se imprimen como órdenes autorizadas. Importar P0 con restaurador legacy se bloquea para evitar reactivación accidental; restauración controlada por administración.

## Seguridad: bloqueo de lanzamiento
Las reglas desplegadas no están versionadas en Git y no se dispone de acceso a la consola del proyecto. `firestore-ot-r1.review.rules` es una **base de revisión y pruebas aisladas**, no un reemplazo de las reglas reales. Antes de activar, el administrador debe:
1. Exportar las reglas vigentes y respaldar datos, revisar permisos de los flujos existentes y fusionar las restricciones R1. Las reglas amplias u otros matches solapados no deben permitir saltarse las restricciones de P0, mensajes y recibos.
2. Asignar con Admin SDK claims `ldhRole`: `direction`, `workshop` o `admin` a cuentas autorizadas. No se autoriza a usuarios anónimos por UI ni por reglas. Confirmar qué accesos legacy pueden seguir en lectura anónima y qué escrituras requieren cuenta identificada.
3. Probar reglas en emulador con cuentas diferenciadas y todos los caminos existentes, incluidos archivos, copias, cancelaciones, sector independiente, prioridad y fabricación. Confirmar lectura/escritura del nuevo campo de revisión de cola.
4. Publicar módulos coordinadamente; comprobar que no quedan sesiones antiguas escribiendo posiciones sin revisión. Repetir prueba con dos ordenadores, sin usar datos de prueba en producción salvo autorización.
5. Solo tras validar, crear desde consola/Admin SDK el documento `taller_data/work_orders/ot_config_v1/security` con `{version:1,enabled:true}`. Sin ese documento o con enabled false, R1 bloquea sus nuevas escrituras.
6. Respaldar también `ot_events_v1` y `ot_operations_v1` mediante el respaldo administrativo. Los recibos por UID son privados y no deben exponerse en una exportación global accesible a otros perfiles. El restaurador maestro actual no se ha ampliado para estas colecciones.
No ejecutar un despliegue de reglas completo a partir del fichero candidato. No se han tocado las reglas, datos o claims de producción.

## Pruebas
`node --test tests/ot-planning-r1.test.mjs`: adaptador en memoria, transacciones sin red ni credenciales. Cubre creación P0, edición, instrucciones, respuesta, lectura, activación, concurrencia, idempotencia y recibos de dos clientes con el mismo UID; verifica guardas de integración. No sustituye una prueba real de navegador ni reglas reales de Firestore.
