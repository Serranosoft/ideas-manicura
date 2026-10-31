# Medición de pantallas y tutoriales

Proyecto Firebase: `ideas-manicura-paula-2026`. Propiedad de Google Analytics: `561760531`.

Una nueva compilación nativa de Android o iOS es necesaria para incluir Firebase Analytics. La versión web no envía estos eventos.

## Eventos

| Evento | Cuándo se envía |
| --- | --- |
| `screen_view` | Al cambiar de ruta de Expo Router. El nombre aparece en `screen_name`; `/` se registra como `home`. |
| `tutorial_selected` | Al tocar un tutorial. `access_state` indica `locked` o `unlocked`. |
| `tutorial_reward_prompt` | Al mostrar la confirmación para ver el anuncio. |
| `tutorial_reward_cancelled` | Al cerrar esa confirmación. |
| `tutorial_reward_requested` | Al solicitar el anuncio con recompensa. |
| `tutorial_reward_result` | Cuando el anuncio termina o no puede mostrarse. `result` puede ser `earned`, `dismissed`, `not-ready`, `not-configured`, `disabled`, `busy` o `error`. |
| `tutorial_unlocked` | Tras guardar el acceso de 24 horas obtenido con recompensa. |
| `tutorial_opened` | Al entrar en un tutorial accesible. |
| `tutorial_page_view` | Al ver materiales (`step_number=0`) o un paso (`step_number=1` en adelante). |
| `tutorial_completed` | Al pulsar el botón de terminar en el último paso. |

Todos los eventos de tutorial incluyen `tutorial_id` (`categoria/diseno`) y `category_id`. En Google Analytics están registradas como dimensiones personalizadas `tutorial_id`, `category_id`, `result` y `step_number`, para desglosar los informes por tutorial, resultado y paso. `step_count` y `page_type` se envían como parámetros adicionales.

Para verificar una compilación en Android con DebugView, ejecuta `adb shell setprop debug.firebase.analytics.app com.paulaymanu113.nailsdesigns`, abre la app y recorre un tutorial. Después revisa **Analytics → DebugView** en Firebase. Desactiva el modo de depuración con `adb shell setprop debug.firebase.analytics.app .none.`.
