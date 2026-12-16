# Configuración LDH — integración real R1 (rama de desarrollo)
Se ha modificado **modulos/configuracion.html**, no la copia generada de J102. El
receptor local llama al `loadDraft` de la propia página y usa su editor real
de conceptos estándar o compuestos y el apartado existente Planos del concepto.
No es todavía el flujo operativo de producción.

La modificación se activa únicamente en un HTML marcado por el servidor local de
desarrollo y servido desde 127.0.0.1. La página ordinaria conserva el flujo
anterior. `preview_server.py` sirve el HTML real con su misma estructura,
estilos, código de App y editores, y excluye scripts ajenos a la prueba
(sincronización, Firebase, Stock remoto, navegación y otras integraciones).
Solo permite módulos y recursos concretos de loopback y una CSP restrictiva.
Se crea un estado vacío y no se leen catálogos de trabajo. Guardado,
eliminación, pintura y edición de recetas deshabilitados en la sesión de
desarrollo; se permite revisar las partidas reales. Los PDF y GLB no se
persisten; el apartado de planos permite abrir/imprimir, renombrar, ordenar,
añadir un PDF manual, quitar y restaurar por identidad, con límites y hash.
El GLB se valida y retiene en memoria; VER 3D queda desactivado hasta integrar
el visor real de ESKALA. El acuse local se emite después de la validación y
aplicación a los editores y del montaje de los planos.

Para revisión/reproducción:
```sh
export LDH_TRANSFER_DIR=/ruta/eskala/almacenamiento-comun/transferencia
node --test test_configuration_integration.mjs
python3 test_preview_server.py
```
`patch_config.py` es un generador de parche reproducible exclusivamente contra
el HTML original del commit LDH 7147c135119db34fbc3c38e2f12d30ff32fbfe40.
El antiguo build.py de J102 también requiere esa base fijada, no el nuevo HTML.
Pruebas Node con código real del loader / App y DOM simulado; transferencia
HTTP real con datos ficticios. El ejecutable de Chromium del entorno no está
disponible, por lo que queda pendiente la visualización y el arranque en
navegador real. No publicar main ni utilizar datos de trabajo; conectar este
runner al addon de desarrollo en un paso posterior y probar antes de añadir
visor o persistencia.
