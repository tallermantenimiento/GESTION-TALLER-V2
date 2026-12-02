# IA común LDH — R1 candidata (NO ACTIVADA)

Los tres asistentes de Dirección ya utilizan el mismo Worker (Enlace OT, VEKTRA, REKIRA); no necesitan tres modelos distintos. La R71 global permanece operativa. Este paquete implementa una puerta de autorización común y un cliente común de inferencia; no sustituye todavía las interfaces ni los conectores de datos.

- Identidad propuesta: Firebase Auth del proyecto gestion-taller-v2; ID token RS256 verificado contra claves públicas de Google. No se confía en URL, referrer, iframe, scope enviado o almacenamiento local.
- Claims asignadas exclusivamente por administración de Firebase: `ldh_role: "central"` y email verificado; o `ldh_role: "direccion", ldh_scopes: ["direccion_enlace_ot"]` (o direccion_vehiculos / direccion_compras, según asignación real).
- Denegación por defecto: usuarios anónimos, sin rol, token no válido, scope omitido o no asignado. Una identidad Central puede solicitar ámbito local sin activar modo global. El acceso visual global solamente debe habilitarse tras respuesta verificada de /v2/session, en la ventana creada por LDH. No es autorización de datos: las reglas de Firestore deben aplicar roles y límites a cada recurso.
- La puerta valida inferencia y transcripción, no ejecuta herramientas ni concede escritura en Firestore. Los mensajes de cliente aportan contexto no confiable; cualquier acción de negocio debe volver a validarse contra permisos y datos en el servidor. No habilitar un ejecutor global en un cliente Dirección.
- Los ID tokens caducan. Para revocación inmediata se requiere comprobación adicional de sesiones/revocación. No persistir tokens en el cliente común.

## Pruebas y publicación

El flujo automático en main ejecuta pruebas con firmas RSA reales generadas para los tests y comprueba la versión activa del Worker, sin escribir. Para subir una versión de prueba, ejecutar el workflow manual con upload_candidate marcado. El script obtiene el módulo operativo directamente en el runner, no publica código ni secretos, conserva bindings por herencia estricta y aborta si la estructura, configuración o versión no coinciden. Solo crea una versión; no llama a la API de deployments. Mantener el tráfico en la versión anterior hasta superar pruebas integradas.

## Pendiente antes de habilitar en producción

1. Revisar reglas actuales de los proyectos Firebase de flujo, stock, órdenes, VEKTRA y REKIRA y los mecanismos de identidad existentes. Crear identidades/claims mediante administración autorizada, sin convertir accesos anónimos en globales.
2. Integrar el cliente común y el inicio de sesión en los clientes actuales; conservar todas las acciones especializadas, voz y confirmaciones; seleccionar un solo diálogo. Desde LDH el asistente global se aloja en el contenedor Central tras autorización; desde enlaces independientes sólo se solicita el ámbito local. Evitar duplicar historial entre ámbitos.
3. Probar datos y acciones reales con roles de prueba, incluidas solicitudes directas a Firestore, acceso a LDH por URL, revocación y cambios de rol. No desplegar reglas genéricas que rompan aplicaciones actuales.
4. Subir y probar la versión candidata, verificar la compatibilidad con los modelos y rutas operativas, migrar clientes y reglas coordinadamente. Sólo después preparar un cambio de tráfico y rollback explícito.

No se han configurado Firebase ni claims de producción. Este repositorio es público: ningún token, secreto ni código original recuperado del Worker se guarda en Git.
