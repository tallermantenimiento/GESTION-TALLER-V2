# LDH Drive privado · acceso de solo lectura

Desde los visores 3D y PDF, LDH intenta primero la carpeta sincronizada ya autorizada en el equipo. Si no está disponible, permite conectar Google Drive de la empresa por medio de la sesión Google de Firebase existente, aislada en memoria. Tras la autorización busca el lote exacto bajo LDH_ESKALA, verifica el tamaño y SHA-256, y abre los bytes en el navegador. No se crean enlaces públicos, no se escriben archivos remotos ni se cambian permisos. Los lectores conservan la selección local manual.

## Configuración administrativa

El proyecto Firebase de LDH debe tener Google habilitado (como en Configuración). Para la consulta directa, el proyecto OAuth asociado también debe tener la API de Google Drive activada y permitir el alcance https://www.googleapis.com/auth/drive.readonly. El dominio de GitHub Pages debe estar autorizado en Firebase Authentication. Google puede exigir verificación o aprobación del administrador Workspace para este alcance restringido, que concede lectura de Drive a nivel de cuenta; LDH limita sus llamadas al lote y archivo enlazados. No aceptar una autorización contraria a la política corporativa. No introducir contraseñas en LDH, ni almacenar tokens/secrets en el repositorio. La autenticación se realiza en Google y el token no se guarda en Web Storage ni en Firebase.

## Validación

- Desde un PC sin la carpeta conectada, abre un concepto con diseño vinculado, pulsa Abrir desde Google Drive, continúa con la cuenta corporativa autorizada y verifica el 3D. Repite con un PDF.
- Verifica que una cuenta sin acceso no puede abrir el archivo y que cancelar sigue permitiendo conectar la carpeta local.
- Si Google devuelve acceso denegado, pide al administrador autorizar la API y el alcance, o usa Drive para escritorio y conecta LDH_ESKALA una sola vez en el navegador. No ajustes la visibilidad de los archivos.
- Pruebas simuladas: node --test tests/ldh-drive-google.test.mjs. La autenticación real y los permisos corporativos deben validarse desde un navegador autorizado.

La autorización se solicita al abrir el visor sin acceso local: el token se conserva solo en memoria durante la operación, por lo que puede ser necesario volver a seleccionar la cuenta para otro diseño.