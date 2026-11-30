# Estrategia, arquitectura y copy — AVENZA LEX

## 1. Qué es AVENZA LEX (fuente: propuesta de planes, nov. 2026)
Firma bogotana (AVENZA LEX S.A.S., NIT 902.127.623-7) que vende **asistencia jurídica empresarial por suscripción**: tres planes prepagados (trimestral/semestral/anual), sin IVA en el precio publicado y sin permanencia, con consultas y documentos ilimitados (uso razonable), línea directa por WhatsApp y tiempo máximo de respuesta (48/24/12 h hábiles).

**Servicios propios:** asesoría y consultas, documentos, reuniones, acompañamientos presenciales, diagnóstico legal (gratuito, 20 min, puerta de entrada), auditoría de liquidaciones Método M65, descargos y procesos disciplinarios, cobro de cartera con honorario de éxito, informe mensual, descuento en procesos judiciales.
**Red aliada:** centro de conciliación aliado (tarifa preferencial; una conciliación/año en Corporativo) y contadores aliados (temas tributarios en coordinación; programa de referidos interno, no publicado).
**Excluido:** asuntos penales, tasas y gastos oficiales, presenciales adicionales ($200.000 c/u).

**Diferenciadores demostrables usados en el sitio:** velocidad (48/24/12 h), canal directo WhatsApp, Método M65, transparencia de alcance y exclusiones, plan Corporativo para +50 trabajadores. No se usaron cifras de clientes, años, testimonios ni comparaciones con la competencia (la propuesta las menciona pero no deben publicarse).

## 2. Competencia (solucioneslegales.net.co) — qué tomamos y qué mejoramos
| Principio observado | Cómo lo aplicamos de forma original |
|---|---|
| Hablar del problema antes que del servicio (lista de problemas típicos) | Sección «¿Qué necesitas resolver hoy?» con 8 tarjetas problema → explicación → beneficio → CTA |
| Ancla de costo y de precio («desde…/mes») | «Desde $666.000/mes», selector de periodo, precio sin IVA explícito |
| Cierre por WhatsApp con enlace por plan | Botón de WhatsApp por plan y por periodo con `[ref:]` de origen |
| Comparativo frente al abogado tradicional | Bloque PAS (problema → lo que suele pasar → respuesta) y guía «Abogado de planta, por caso o por suscripción» |
| Blog con artículos largos | 13 guías de 1.100–1.500 palabras con índice, H2/H3, ejemplos, FAQ y CTA contextual |

**Debilidades del competidor que convertimos en ventaja:** sin páginas de servicio ni FAQ (nosotros: 4 páginas de servicio + 3 de plan + FAQ), cifras inconsistentes (nosotros: solo datos verificables), exclusiones poco visibles (nosotros: exclusiones y uso razonable publicados), 72 h en el plan básico (nosotros: 48 h).

## 3. Arquitectura de información
```
/                                   Landing principal (11 secciones)
/soluciones/                        Hub de soluciones
/soluciones/planes/                 Planes, precios y comparación
/soluciones/planes/{esencial|empresarial|corporativo}/
/soluciones/diagnostico-legal-gratuito/
/soluciones/auditoria-liquidaciones-metodo-m65/
/soluciones/cobro-de-cartera/
/soluciones/descargos-y-procesos-disciplinarios/
/recursos/                          Centro de conocimiento (buscador + filtros)
/recursos/categoria/{categoria}/    8 categorías
/recursos/{articulo}/               13 artículos
/nosotros/  /contacto/  /preguntas-frecuentes/  /gracias/ (noindex)
/politica-de-privacidad/  /politica-de-tratamiento-de-datos/  /terminos-y-condiciones/
```
Nota: las categorías viven en `/recursos/categoria/…` para no colisionar con los artículos en `/recursos/…`.
Redirecciones 301: `/blog`, `/blog/:slug`, `/planes`, `/afiliate`, `/contactanos`, `/faq`.

## 4. Mapa de palabras clave (13 temas del mapa de contenido)
| # | Tema (prioridad del mapa) | Categoría | Palabra clave principal | Intención | Tipo de página | Prioridad comercial |
|---|---|---|---|---|---|---|
| 1 | Demandas laborales, despidos y liquidaciones (126) | Laboral | errores al despedir un trabajador | Informativa → comercial | Artículo + servicio M65 | Alta |
| 2 | Cierre de año laboral (119) | Laboral | checklist cierre de año laboral | Informativa estacional | Artículo | Alta (dic.–ene.) |
| 3 | Reforma laboral en la nómina (102) | Laboral | reforma laboral recargo dominical 2026 | Informativa | Artículo | Alta |
| 4 | Prestación de servicios vs. contrato laboral (94) | Laboral | contrato realidad prestación de servicios | Informativa | Artículo | Media-alta |
| 5 | DIAN, IVA y errores tributarios (91) | Tributario | IVA para pymes | Informativa | Artículo | Media |
| 6 | Contratos con proveedores (74) | Comercial | cláusulas contrato con proveedores | Informativa | Artículo | Media |
| 7 | UGPP y aportes (73) | Seguridad social | fiscalización UGPP pymes | Informativa urgente | Artículo | Alta |
| 8 | Abogado de planta vs. suscripción (66) | Gestión legal | asesoría legal para pymes | **Comercial / decisión** | Artículo + planes | Muy alta |
| 9 | Descargos y acoso laboral (58) | Laboral | diligencia de descargos paso a paso | Informativa | Artículo + servicio | Alta |
| 10 | Registro de marca (56) | Propiedad intelectual | registro de marca Colombia | Informativa | Artículo | Media |
| 11 | Protección de datos (46) | Protección de datos | protección de datos WhatsApp empresa | Informativa | Artículo | Media |
| 12 | Cobro de cartera (38) | Comercial | cobro de cartera empresarial | **Comercial** | Artículo + servicio | Alta |
| 13 | Responsabilidad del gerente (18) | Societario | responsabilidad de los administradores | Informativa | Artículo | Media (Corporativo) |

Anti-canibalización: cada artículo apunta a una intención informativa; la intención comercial vive en las páginas de plan/servicio, que enlazan al artículo y viceversa. Las palabras clave secundarias de cada artículo están en su campo `relatedKeywords`.

Detalle por URL (title, description, H1, H2, schema): ver `mapa-seo-urls.md`.

## 5. Titulares del hero evaluados
1. **«Las decisiones importantes de tu empresa merecen un respaldo a la altura.»** ← elegido (habla de decisiones, no de miedo; coherente con «Legal · Negocios · Finanzas»).
2. «Protege lo que has construido. Decide con respaldo jurídico.»
3. «No esperes a tener un problema para tener abogado.» (usado como argumento en la sección de propuesta de valor).

## 6. Variaciones de copy por línea (para anuncios y pruebas A/B)
| Línea | Problema | Consecuencia | Solución | CTA |
|---|---|---|---|---|
| Planes | Contratar un abogado cada vez que hay un problema es la forma más cara de tener abogado. | Llegas tarde y nadie conoce tu empresa. | Un plan con consultas y documentos ilimitados y respuesta en tiempos definidos. | Conoce tus alternativas |
| M65 | Muchas reclamaciones se definen antes de existir: en la liquidación. | Un concepto de menos o un pago tardío abre la puerta a la reclamación. | Revisamos cada liquidación antes de pagarla. | Quiero auditar mis liquidaciones |
| Cartera | Una factura vencida no se cobra sola. | Sigues financiando a tu cliente con tu caja. | Cobro por etapas; honorario sobre lo recuperado. | Quiero recuperar mi cartera |
| Disciplinario | Una sanción mal tramitada puede caerse aunque la falta haya existido. | El conflicto crece. | Citación, acta y decisión con debido proceso. | Necesito orientación disciplinaria |
| Diagnóstico | Hay decisiones que parecen sencillas hasta que descubres sus implicaciones. | Los riesgos siguen ahí sin que nadie los vea. | 20 minutos para saber qué atender primero. | Agendar diagnóstico gratuito |

## 7. Sistema de diseño
- **Colores (del logotipo):** azul marino `#1b2760` (base `#060b22`–`#3a4c9c`), rojo `#c8102e` / `#ff4d63`, grafito `#141a2e`, blancos y grises fríos. Sin dorado.
- **Tipografía:** Sora (titulares), Inter (texto), Marcellus (wordmark, eco del logotipo), JetBrains Mono (etiquetas técnicas).
- **Lenguaje tecnológico:** hero oscuro con retícula, halos y barrido rojo (eco del logotipo), consola de «canal directo» con chat animado, SLA y checklist de diagnóstico; ilustraciones editoriales generativas en SVG (sin peso de imagen).
- **Microinteracciones:** brillo en botones, foco de luz que sigue el cursor en tarjetas, línea de progreso del proceso, revelado al hacer scroll, barra de lectura. Todo se desactiva con `prefers-reduced-motion`.
