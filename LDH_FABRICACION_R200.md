# LDH R200 · almacenamiento distribuido de Fabricación (candidata)

**No desplegar ni activar todavía.** Esta rama no contiene datos de producción.
La aplicación sigue usando el documento legacy mientras no exista el marcador.
No se ha cambiado Firebase ni se han publicado estos HTML en GitHub Pages.

## Diseño

- Mismo documento lógico y mismos nombres de campos para todos los consumidores.
- `taller_data/fabricacion`: metadatos pequeños, marcador y revisión de compromiso.
- `taller_data/fabricacion/partsV200/*`: fases independientes por OT; metadatos de preparación, recepción y solicitudes por clave; textos legacy divididos en fragmentos de 48 000 unidades UTF-16 sin cortar pares sustitutos. Catálogo paginado en piezas independientes.
- `ldh_db`, `inbox` y `overrides` se reconstruyen literalmente; no hay deduplicación, fusión de versiones ni eliminación de históricos. Los mapas se reconstruyen por clave y los valores nativos de Firestore se conservan.
- Una transacción existente de fase puede leer solo la raíz y la fase de la OT. Si falta la fase, recupera el paquete completo para conservar el comportamiento legacy.
- Las suscripciones de raíz reconstruyen el paquete con lectura transaccional; los cambios consecutivos leen solo las piezas modificadas; una revisión omitida exige reconstrucción completa.
- Preparación conserva su sesión Firebase compat en su observador; no se añade inicio de sesión.
- Las rutas de Stock, pedidos, conceptos, borrados y otros documentos no son virtualizadas.
- Las operaciones de restauración global quedan limitadas por el número máximo seguro de escrituras de una transacción. Si excede 450, se rechazan antes de escribir; una restauración masiva futura requiere un procedimiento por lotes con activación atómica. No borrar manualmente piezas.
- Los registros individuales, como una sola fase o sus metadatos, también tienen margen de tamaño; se rechaza una operación excepcional que exceda el margen. La capacidad no es infinita; se elimina la concentración del conjunto de OTs en un solo documento.

## Archivos de integración

Fabricación, Cabina, Almacén, Preparación, Agenda, Stock, Informativa, menú/respaldos y asistente IA de solo lectura.
El adaptador exporta el SDK original para todos los demás documentos.
Los entornos antiguos/candidatos y dispositivos con cachés antiguas no deben operar tras la activación.

## Validación antes de cualquier publicación

1. Revisar reglas **reales** de gestion-taller-v2 con un administrador. No añadir una regla permisiva ni sustituir autorizaciones existentes. Incorporar el bloqueo de revisión y permisos de partes descrito abajo. Si no se puede revisar, parar.
2. Probar en Firebase de ensayo/emulador con las mismas reglas y una copia autorizada del respaldo (no subir datos empresariales a repos públicos). Probar simultáneamente Fabricación→Pintura, Pintura→Almacén con consumo R197, Fabricación→Almacén sin consumo, Cabina rectificar, Almacén→Entregado, parciales A/B/C, preparación de pedido, solicitudes de eliminación, préstamos, Agenda/Informativa y exportar/restaurar respaldo. Verificar los balances de stock, historiales y material por OT. Prueba de actualización concurrente y pérdida de conexión. Medir lecturas/cuota.
3. Preparar respaldo actual (nube + local del PC y terminales con cambios pendientes) y conservar revisión Git operativa anterior. Comparar y resolver las órdenes locales no sincronizadas; no asumir que la nube contiene todo.
4. Publicar los consumidores compatibles, sin activar particionado. Actualizar/reabrir todas las páginas y terminales; confirmar que ya cargan el adaptador R200. Verificar que la versión anterior no tiene escrituras pendientes. Cerrar temporalmente las acciones de movimiento para una ventana de mantenimiento.
5. Con la autorización del administrador, obtener el documento **en servidor** en memoria usando la sesión autorizada, descargar/exportar su respaldo íntegro, y ejecutar `activateFabricacionV200(ref,{expectedLegacy:raw,confirmCutover:true})`. La función compara con el original dentro de la transacción y aborta si hubo otro cambio. No se ejecuta al abrir un módulo. No utilizar credenciales nuevas, accesos anónimos adicionales ni llaves de servicio.
6. Releer por la capa lógica y comparar todos los campos (incluidos Timestamp nativos) con el respaldo exacto. Comprobar que hay una pieza por fase y que el documento raíz ya no contiene los campos grandes. Reactivar movimientos solo si la comparación es íntegra.
7. Si algo falla **antes de activar**, conservar producción y respaldo. Si falla después, detener movimientos y exportar el estado nuevo; no restaurar a ciegas una copia anterior ni volver a desplegar versiones legacy incompatibles. Volver a un monolito solo sería posible si cabe y después de conciliación. 

## Reglas: requisitos, no archivo de despliegue

El administrador debe incorporar estos predicados a las reglas *existentes*, conservando sus condiciones actuales de identidad, rol y proyecto. Las autorizaciones coincidentes de Firestore se combinan con OR: revisar los comodines que podrían permitir saltar el bloqueo.

- Raíz legacy: mismas autorizaciones existentes. Crear el marcador de migración solo con rol de mantenimiento autorizado.
- Raíz migrada: toda actualización debe mantener el marcador, su esquema 1 y aumentar la revisión exactamente en uno; no incluir campos grandes del paquete legacy. Prohibir eliminación de la raíz durante operaciones ordinarias. Una escritura desde un cliente anterior (sin incremento de revisión) se rechaza.
- Partes: lectura solo por las mismas identidades autorizadas a leer Fabricación. Escrituras/deletes solo por las identidades ya autorizadas a escribir Fabricación y cuando `getAfter(/databases/$(database)/documents/taller_data/fabricacion)` demuestra que la misma transacción incrementa la revisión de raíz exactamente en uno (o activación inicial por mantenimiento). Probar denegación de escrituras aisladas y viejos clientes.
- No modificar las reglas de Stock, Agenda ni otras colecciones. Comprobar límites de accesos de reglas en transacciones.

## Pruebas ejecutadas

`node tests/fabricacion-store-r200.test.mjs`: SDK simulado; reconstrucción exacta, escritura scoped de dos documentos, actualización incremental, error atómico, restauración compatible y protección frente a borrado global.
La misma prueba se puede lanzar pasando la ruta privada de un respaldo con `datos` como argumento. Se probó el respaldo nube real del 29/12/2026 sin modificarlo. También se probó un paquete sintético superior a 5 MB. Las pruebas no acreditan permisos reales ni comportamiento del SDK en producción.
