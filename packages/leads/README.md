# Solicitudes de contacto y visita

Una visita expresa interés en que el equipo contacte a la persona. El contrato mínimo pide el motivo, un correo de respuesta y consentimiento para ese contacto. CRM, pagos, mapas y reservas quedan fuera de esta solicitud.

`validateLead(input)` recibe datos de formulario ya convertidos a un objeto de datos. Acepta `intent` con valor `contact` o `visit`, `email` de hasta 254 unidades UTF-16 antes del recorte de espacios y `consent` con valor booleano `true`. La comprobación del correo es sintáctica y básica. La interfaz debe recoger la elección explícita de la persona. Solo se copian esos tres campos. Un error identifica el primer campo que requiere corrección.

`submitLead(input, repository?)` valida antes de llamar a `LeadRepository.deliver`. La UI puede presentar cada resultado de esta manera.

| Estado | Presentación |
| --- | --- |
| `invalid` | Indicar el campo que requiere corrección. |
| `unconfigured` | El canal de contacto está sin configurar. |
| `mock` | Simulación completada. No se ha enviado la solicitud. |
| `delivery_failed` | No se pudo confirmar la entrega. |
| `delivered` | Entrega confirmada por un futuro adaptador autorizado. |

El único adaptador incluido, `mockLeadRepository`, responde siempre con `mock`. Repetir la solicitud repite la simulación. El paquete carece de almacenamiento, registro de contactos y conexiones externas.

Desde la raíz del proyecto, ejecutar `npm test --workspace @inmobiliaria/leads` para las pruebas del contrato con datos ficticios.
