# Información pendiente de aprobación o validación

Marcadas en el código con `PENDIENTE`. Por decisión del cliente, el sitio ya no muestra avisos de «pendiente» al visitante.

## Comercial (socios)
- [x] Precios, horas, tiempos de respuesta, % de cartera y descuentos: tomados del «Portafolio de Planes Empresariales» (dic. 2026). Interruptor de precios: `site.showPrices`.
- [x] Oferta «10 primeras empresas» retirada; reemplazada por el beneficio de AVENZA BIENESTAR (2 meses gratis con plan semestral o anual).
- [ ] **Representación judicial**: el portafolio en Word dice «con abogados aliados»; la maqueta del cliente dice «lo representamos». El sitio usa una frase neutra («se atiende con contrato y honorarios propios, con el descuento de su plan»). Confirmar cuál es la correcta.
- [x] **Síntesis de historial crediticio**: el $149.990 no estaba en el portafolio (ese valor es el Seguimiento mensual de deudas). Ahora se publica «Según diagnóstico»; la tarjeta de Centrales de riesgo muestra «Reclamo desde $490.990 por obligación» (dic. 2026).
- [x] **AVENZA HOGAR** (plan familiar, 6 personas): publicado en `/personas/plan-hogar/` según el PDF del cliente (dic. 2026).
- [ ] Contrato de suscripción con cláusula de uso razonable (enlazado en Términos).
- [ ] Facturación electrónica habilitada y CIIU 6910 en el RUT antes de vender.

## Institucional
- [ ] Dominio definitivo (`NEXT_PUBLIC_SITE_URL`).
- [x] Logotipo oficial: `public/brand/logo-avenza-lex-oficial.pdf` (fuente) → `logo-avenza-lex.png`. Regla: no se redibuja ni se recolorea; en fondos oscuros va sobre placa blanca.
- [ ] Socia **Stephanie**: apellido, perfil profesional y foto (`site.partner2` en `src/lib/site.ts`). Hoy el sitio dice «dirigida por sus socios» y solo nombra a Fredy.
- [ ] Horario de atención.
- [ ] Redes sociales oficiales (`site.social`).
- [x] Foto del representante legal (incluida).
- [ ] Trayectoria y tarjeta profesional del representante legal; perfiles del equipo.
- [ ] Nombre del centro de conciliación aliado.
- [ ] Correo público: se usa `notificaciones@avenzalex.com`; confirmar si se publica también `fredyhernandez@avenzalex.com`.
- [ ] Testimonios de clientes (solo con autorización escrita). No se publicó ninguno.

## Legal
- [ ] Revisión de Política de Tratamiento de Datos, Política de Privacidad y Términos (borradores).
- [ ] Lista de encargados del tratamiento (hosting, analítica, mensajería) y transferencias internacionales.
- [ ] Revisión jurídica y firma de los 13 artículos; nombre del abogado revisor (`reviewer` en `src/content/articles/index.ts`).
- [ ] Datos que los redactores dejaron en términos generales y deben verificarse:
  - Reforma laboral: atribución de la reducción de jornada (Ley 2101 de 2021) frente a Ley 2466 de 2025; fechas exactas de 42 h y del recargo dominical 80/90/100 %; requisito de autorización de horas extra.
  - Art. 65 CST: tope de 24 meses y paso a intereses moratorios.
  - Dotación de diciembre y sanción por consignación tardía de cesantías.
  - IVA: umbrales en UVT, sanción por extemporaneidad, periodicidad.
  - Descargos: cambios de la Ley 2466 al art. 115 CST (plazos y acompañamiento).
  - UGPP: IBC de independientes y regla del 40 %.
  - Marcas: plazo de oposición (30 días hábiles, Decisión 486), renovación y cancelación por no uso.
  - Datos: umbral RNBD (100.000 UVT) y prórrogas de consultas/reclamos.
  - Cartera: aceptación tácita de la factura electrónica y prescripción.
  - Ley 222 de 1995: deberes y responsabilidad de administradores.

## Técnico (al publicar)
- [ ] `LEAD_WEBHOOK_URL` (o definir otro destino para los formularios). Sin él, los leads solo quedan en el log del servidor.
- [ ] GTM/GA4 + Search Console.
- [ ] Turnstile (recomendado).
- [ ] Repetir Lighthouse en el dominio final.
