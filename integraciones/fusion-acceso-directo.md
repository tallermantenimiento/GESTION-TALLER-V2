# FUSION ADD-INS R3 — Acceso directo local Windows

El instalador LDH_ACCESO_FUSION.cmd registra exclusivamente HKCU\Software\Classes\ldh-fusion-addins para el usuario actual. Comprueba que AddIns y explorer.exe existen. El comando de apertura contiene solo la ruta absoluta de explorer.exe y la carpeta absoluta de Fusion, sin sustitución %1 ni parámetros procedentes de la URL. No utiliza un servidor local, no lee archivos del complemento, no cambia protecciones del navegador y no modifica la instalación de Fusion. No requiere elevación. Cualquier sitio puede intentar invocar el protocolo; la única acción registrada es abrir la carpeta fija, con el consentimiento del navegador cuando corresponda.

El instalador no sobrescribe asociaciones de otro propietario. Para retirar el acceso, un administrador autorizado o el usuario puede eliminar únicamente la clave HKCU\Software\Classes\ldh-fusion-addins tras comprobar el valor LDHOwner=LDH-Fusion-AddIns-R3. No se requiere modificar políticas de seguridad corporativas. La biblioteca R1/R2 se conserva.

Prueba en Windows: instalar como usuario habitual, pulsar el enlace desde el módulo LDH, confirmar la apertura externa y verificar que se abre la carpeta AddIns original. Repetir tras cerrar Chrome. Comprobar que una URL con parámetros no cambia la carpeta de destino. La ejecución real en Windows debe validarse en el equipo de destino.
