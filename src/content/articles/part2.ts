import type { Article } from '../types';

export const articlesPart2: Article[] = [
  // ─────────────────────────────────────────────────────────────
  // 6. Cláusulas contrato proveedores
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'clausulas-contrato-proveedores',
    category: 'comercial-y-contratos',
    title: '7 cláusulas que todo contrato con proveedores debe tener',
    seoTitle: '7 cláusulas clave en un contrato con proveedores',
    metaDescription:
      'Objeto medible, anticipo con póliza, multas, confidencialidad, propiedad intelectual, terminación y conflictos: las 7 cláusulas que protegen a su pyme.',
    excerpt:
      'Usted pagó el anticipo y el proveedor no entregó. Estas siete cláusulas definen qué pasa en ese momento y le dan herramientas para actuar.',
    keyword: 'cláusulas contrato con proveedores',
    relatedKeywords: [
      'contrato de suministro pyme',
      'póliza de buen manejo del anticipo',
      'cláusula penal contrato',
      'acuerdo de confidencialidad proveedor',
      'cláusula compromisoria arbitraje',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Un buen contrato con proveedores debe tener, como mínimo, siete cláusulas: objeto y entregables medibles, forma de pago y garantía del anticipo, plazos con multas o cláusula penal, confidencialidad, propiedad de lo que se produce, terminación anticipada y un mecanismo claro para resolver conflictos. Con ellas, cuando algo sale mal, ya sabe qué pasa, quién responde y cómo reclamar.',
    body: [
      {
        type: 'p',
        text: 'Usted le pagó el anticipo a un proveedor, pasaron las semanas y la entrega nunca llegó. Revisa el contrato y descubre que dice poco: un objeto genérico, un valor y una firma. No hay fecha exacta, no hay multa, no hay garantía sobre el dinero que ya giró. En ese punto, cada reclamo se vuelve una discusión de interpretación. Esta guía repasa las siete cláusulas que, en la práctica, más protegen a una pyme cuando contrata bienes o servicios.',
      },
      { type: 'h2', id: 'objeto-y-entregables', text: '1. Objeto y entregables medibles' },
      {
        type: 'p',
        text: 'El objeto es el corazón del contrato. Si dice «prestación de servicios de diseño» o «suministro de materiales», cualquier entrega puede parecer cumplimiento. Lo recomendable es describir **qué se entrega, en qué cantidad, con qué especificaciones y cómo se acepta**.',
      },
      {
        type: 'ul',
        items: [
          'Lista de entregables concretos, con referencias técnicas, cantidades o funcionalidades.',
          'Criterios de calidad verificables (normas técnicas, muestras aprobadas, niveles de servicio).',
          'Un procedimiento de recibo: quién revisa, en cuántos días y qué pasa si hay observaciones.',
          'Un acta de recibo a satisfacción como requisito para pagos posteriores.',
        ],
      },
      {
        type: 'p',
        text: 'Cuando el entregable es medible, el incumplimiento también lo es. Eso simplifica cualquier reclamo posterior.',
      },
      { type: 'h2', id: 'pago-y-anticipo', text: '2. Forma de pago y anticipo con garantía' },
      {
        type: 'p',
        text: 'El anticipo es una de las mayores fuentes de conflicto con proveedores. Es razonable pagarlo, porque muchas veces el proveedor necesita comprar insumos; lo importante es que esté protegido. Para eso existe la **póliza de buen manejo y correcta inversión del anticipo**, que expide una aseguradora y ampara a quien entrega el dinero si este no se invierte en el objeto del contrato.',
      },
      {
        type: 'ul',
        items: [
          'Defina el porcentaje del anticipo y los hitos para los pagos restantes.',
          'Exija la póliza antes de girar el anticipo y verifique que el beneficiario sea su empresa.',
          'Considere también una póliza de cumplimiento y, según el caso, de calidad del bien o servicio.',
          'Establezca que los pagos se hacen contra factura y acta de recibo.',
        ],
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagine una empresa de alimentos que contrata la fabricación de 5.000 empaques y paga el 40 % por adelantado. El contrato exige póliza de buen manejo del anticipo y un cronograma con entregas parciales. A la tercera semana el proveedor deja de responder. Como el contrato fija fechas, tiene póliza y define cómo se declara el incumplimiento, la empresa puede documentar el retraso, requerir por escrito al proveedor y, si no hay respuesta, presentar la reclamación ante la aseguradora con los soportes. Sin esas cláusulas, el camino sería mucho más largo e incierto.',
      },
      { type: 'h2', id: 'plazos-multas-clausula-penal', text: '3. Plazos, multas y cláusula penal' },
      {
        type: 'p',
        text: 'Un contrato sin fechas obliga a demostrar primero que el proveedor estaba en mora. Por eso conviene fijar **un cronograma con fechas ciertas** para cada entrega y prever consecuencias si se incumplen.',
      },
      { type: 'h3', id: 'multas-por-retraso', text: 'Multas por retraso' },
      {
        type: 'p',
        text: 'Las multas son sumas que se causan por cada día o semana de retraso y buscan presionar el cumplimiento. Lo sano es que sean proporcionales al valor del contrato y que tengan un tope, para que no se vuelvan inaplicables o abusivas.',
      },
      { type: 'h3', id: 'clausula-penal', text: 'Cláusula penal' },
      {
        type: 'p',
        text: 'La cláusula penal es una suma pactada de antemano para el caso de incumplimiento. Su utilidad es que evita discusiones largas sobre el monto del perjuicio. Conviene redactar con cuidado si la pena es compatible con reclamar además los perjuicios y cómo se descuenta de saldos pendientes, porque una redacción ambigua puede limitar lo que realmente puede cobrar.',
      },
      { type: 'h2', id: 'confidencialidad-nda', text: '4. Confidencialidad y acuerdo NDA' },
      {
        type: 'p',
        text: 'Muchos proveedores acceden a sus precios, bases de clientes, fórmulas, procesos o planes comerciales. La cláusula de confidencialidad, o un **acuerdo de confidencialidad (NDA)** independiente, define qué información es reservada, para qué puede usarse, por cuánto tiempo se mantiene la obligación y qué ocurre al terminar la relación (devolución o destrucción de la información).',
      },
      {
        type: 'p',
        text: 'Si el proveedor trata datos personales de sus clientes o trabajadores, el contrato también debería regular ese tratamiento como encargado, con instrucciones y medidas de seguridad, en línea con el régimen de protección de datos.',
      },
      { type: 'h2', id: 'propiedad-intelectual', text: '5. Propiedad de lo que se produce' },
      {
        type: 'p',
        text: 'Logos, software, fotografías, textos, moldes, planos: si un proveedor los crea para su empresa, no asuma que automáticamente son suyos. En materia de derecho de autor, la regla de la obra por encargo tiene requisitos y conviene que el contrato los recoja de forma expresa. La cláusula de **propiedad intelectual** debe decir quién es titular de los derechos patrimoniales, si se ceden o se licencian, para qué territorios y usos, y si el proveedor puede reutilizar elementos en trabajos para terceros.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Ojo con los entregables digitales',
        text: 'Pida también los archivos fuente y las credenciales de cualquier plataforma creada a nombre de su empresa. Más de una pyme ha descubierto, al cambiar de proveedor, que no tiene acceso a su propio sitio web o a los archivos editables de su marca.',
      },
      { type: 'h2', id: 'terminacion-anticipada', text: '6. Terminación anticipada' },
      {
        type: 'p',
        text: 'Las relaciones comerciales cambian. La cláusula de terminación debe prever al menos dos escenarios:',
      },
      {
        type: 'ol',
        items: [
          '**Terminación por incumplimiento**: qué faltas la permiten, si hay un plazo previo para subsanar y cómo se notifica.',
          '**Terminación sin justa causa**: con qué preaviso puede terminarse y qué se paga por lo ya ejecutado.',
          '**Efectos de la terminación**: liquidación de saldos, devolución de anticipos no amortizados, entrega de información y materiales.',
        ],
      },
      {
        type: 'p',
        text: 'Sin esta cláusula, salir de un contrato que ya no funciona puede generar reclamos cruzados por terminación indebida.',
      },
      { type: 'h2', id: 'resolucion-de-conflictos', text: '7. Resolución de conflictos' },
      {
        type: 'p',
        text: 'La última cláusula define a dónde se acude si no hay acuerdo. Las opciones más comunes son:',
      },
      {
        type: 'table',
        head: ['Mecanismo', 'Cómo funciona', 'Cuándo suele convenir'],
        rows: [
          ['Arreglo directo', 'Las partes negocian durante un plazo fijado en el contrato.', 'Siempre, como primera etapa.'],
          ['Conciliación', 'Un tercero facilita un acuerdo en un centro de conciliación; el acta tiene efectos de cosa juzgada.', 'Diferencias de monto moderado o relaciones que se quieren conservar.'],
          ['Arbitraje', 'Un tribunal arbitral decide de forma definitiva mediante un laudo, según la cláusula compromisoria.', 'Contratos de mayor cuantía o técnicos, cuando se busca especialidad y reserva.'],
          ['Jurisdicción ordinaria', 'Un juez civil resuelve la controversia.', 'Cuando no se pacta otro mecanismo o la cuantía no justifica un arbitraje.'],
        ],
      },
      {
        type: 'p',
        text: 'Si elige arbitraje, revise que la cláusula indique el centro, el número de árbitros y la ciudad, porque los costos de un tribunal pueden ser altos frente a contratos pequeños. Una cláusula escalonada (arreglo directo, luego conciliación y luego juez o árbitro) suele dar orden al conflicto.',
      },
      { type: 'h3', id: 'como-revisar-tus-contratos', text: 'Antes de cerrar: cómo revisar los contratos que ya firmó' },
      {
        type: 'p',
        text: 'No hace falta rehacer todos sus contratos de una vez. Empiece por los proveedores que manejan anticipos altos, información sensible o entregables estratégicos, y verifique:',
      },
      {
        type: 'ul',
        items: [
          '¿El objeto describe entregables medibles?',
          '¿Hay pólizas vigentes y a favor de su empresa?',
          '¿Existen fechas y consecuencias por retraso?',
          '¿Está claro quién es dueño de lo que se produce?',
          '¿Sabe cómo terminar y ante quién reclamar?',
        ],
      },
      {
        type: 'p',
        text: 'Cuando la respuesta es «no» en varios puntos, un **otrosí** o una renovación bien redactada puede cerrar esos vacíos sin romper la relación comercial. Este contenido es información general; cada contrato requiere revisión según su objeto, cuantía y riesgos.',
      },
    ],
    faqs: [
      {
        q: '¿Un contrato con proveedores tiene que ser escrito?',
        a: 'Muchos contratos comerciales son válidos aunque sean verbales, pero sin documento escrito es muy difícil probar el objeto, los plazos y las condiciones pactadas. Además, las aseguradoras exigen un contrato escrito para expedir pólizas.',
      },
      {
        q: '¿Qué es la póliza de buen manejo del anticipo?',
        a: 'Es un seguro que toma el proveedor a favor de quien paga el anticipo. Si el dinero no se invierte en el objeto del contrato o no se amortiza, el beneficiario puede reclamar ante la aseguradora conforme a las condiciones de la póliza.',
      },
      {
        q: '¿Puedo cobrar la cláusula penal y además los perjuicios?',
        a: 'Depende de cómo esté redactada. La regla general es que no se acumulan, salvo que el contrato lo pacte expresamente. Por eso conviene revisar esa redacción antes de firmar.',
      },
      {
        q: '¿Es obligatorio pactar arbitraje?',
        a: 'No. El arbitraje es voluntario y debe pactarse expresamente. Si no se pacta, el conflicto se resuelve ante los jueces, lo cual puede ser más adecuado para contratos de menor valor.',
      },
    ],
    related: [
      'cobro-de-cartera-cliente-no-paga',
      'registro-de-marca-colombia-paso-a-paso',
      'proteccion-datos-personales-whatsapp-formularios',
    ],
    cta: {
      title: '¿Sus contratos con proveedores le protegen de verdad?',
      text: 'Con un plan de asistencia legal revisamos y redactamos sus contratos con las horas de trabajo profesional de su plan, para que cada negociación quede bien amarrada desde el inicio.',
      solution: 'planes',
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 7. UGPP
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'ugpp-fiscalizacion-aportes-pymes',
    category: 'seguridad-social',
    title: 'UGPP: qué es, por qué fiscaliza a las pymes y qué hacer si le llega un requerimiento',
    seoTitle: 'UGPP y pymes: fiscalización de aportes, qué hacer',
    metaDescription:
      'Qué es la UGPP, por qué revisa los aportes de las pymes, la regla del 40 % en pagos no salariales y contratistas, y qué hacer si recibe un requerimiento.',
    excerpt:
      'La UGPP revisa que los aportes a seguridad social se paguen completos. Entienda la regla del 40 % y qué hacer en los primeros días tras un requerimiento.',
    keyword: 'UGPP fiscalización aportes',
    relatedKeywords: [
      'requerimiento UGPP',
      'pagos no salariales 40 %',
      'IBC contratistas independientes',
      'Ley 1393 de 2010 artículo 30',
      'corrección PILA',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'La UGPP es la entidad que verifica que empleadores e independientes paguen completos y a tiempo los aportes a seguridad social. Fiscaliza a las pymes porque es frecuente encontrar diferencias en la base de cotización, sobre todo por pagos no salariales que superan el 40 % de la remuneración o por contratistas mal liquidados. Si le llega un requerimiento, no lo ignore: revise el plazo, reúna los soportes y evalúe corregir, porque hacerlo a tiempo suele salir más barato.',
    body: [
      { type: 'h2', id: 'que-es-la-ugpp', text: 'Qué es la UGPP' },
      {
        type: 'p',
        text: 'La **Unidad de Gestión Pensional y Parafiscales (UGPP)** es una entidad adscrita al Ministerio de Hacienda. Una de sus funciones es la de fiscalizar la correcta liquidación y pago de las contribuciones parafiscales de la protección social: salud, pensión, riesgos laborales, caja de compensación, SENA e ICBF, según corresponda.',
      },
      {
        type: 'p',
        text: 'En la práctica, la UGPP cruza información de la planilla PILA con otras fuentes, como la información tributaria y la nómina electrónica, para detectar a quienes no aportan, aportan menos de lo debido o lo hacen tarde. Cuando encuentra posibles diferencias, inicia un proceso de fiscalización que puede terminar en una liquidación oficial de los aportes y sanciones.',
      },
      { type: 'h2', id: 'por-que-fiscaliza-pymes', text: 'Por qué fiscaliza a las pymes' },
      {
        type: 'p',
        text: 'No se trata de que las pymes actúen de mala fe. Muchas diferencias nacen de prácticas heredadas, de cambios en el personal administrativo o de interpretaciones equivocadas. Los focos más habituales son:',
      },
      {
        type: 'ul',
        items: [
          'Pagos no salariales (bonificaciones, auxilios, beneficios) que superan el límite legal y no se incluyen en la base de aportes.',
          'Contratistas independientes que cotizan sobre una base menor a la que corresponde, o que no cotizan.',
          'Novedades mal reportadas en la PILA: ingresos, retiros, vacaciones, incapacidades o licencias.',
          'Relaciones de prestación de servicios que en realidad funcionan como contratos laborales.',
          'Omisión de algunos subsistemas o aportes parafiscales.',
        ],
      },
      { type: 'h2', id: 'regla-del-40-pagos-no-salariales', text: 'La regla del 40 % en pagos no salariales' },
      {
        type: 'p',
        text: 'El **artículo 30 de la Ley 1393 de 2010** establece que, para efectos de los aportes a seguridad social, los pagos laborales no constitutivos de salario no pueden superar el 40 % del total de la remuneración. **La parte que exceda ese 40 % se suma a la base de cotización**.',
      },
      {
        type: 'p',
        text: 'Esto significa que pactar que un pago «no es salario» puede ser válido para otros efectos, pero no evita por completo los aportes si el monto excede el límite. La revisión debe hacerse sobre la remuneración total del trabajador en el período.',
      },
      {
        type: 'p',
        text: 'Un error frecuente es revisar el límite una sola vez al año o solo cuando se firma el acuerdo de exclusión salarial. Como la remuneración puede variar mes a mes (comisiones, horas extras, bonificaciones ocasionales), lo prudente es hacer el cálculo en cada período de cotización. También conviene que los acuerdos de pagos no salariales consten por escrito y expliquen la finalidad del pago.',
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagine una empresa que paga a un trabajador un salario de $3.000.000 y una bonificación no salarial mensual de $2.500.000. La remuneración total es $5.500.000 y el 40 % equivale a $2.200.000. Como la bonificación supera ese límite en $300.000, ese excedente debe sumarse al IBC: la cotización se haría sobre $3.300.000 y no solo sobre $3.000.000. Si la empresa cotizó solo sobre el salario durante varios meses, la diferencia acumulada es la que podría reclamar la UGPP.',
      },
      { type: 'h2', id: 'aportes-de-contratistas-independientes', text: 'Aportes de contratistas independientes' },
      {
        type: 'p',
        text: 'Los contratistas por prestación de servicios cotizan como independientes. Como regla general, su **ingreso base de cotización (IBC) es el 40 % del valor mensualizado del contrato**, sin que pueda ser inferior al salario mínimo. Existen reglas especiales y matices según el tipo de ingreso y la normativa vigente, así que conviene revisar cada caso.',
      },
      { type: 'h3', id: 'verificacion-del-contratante', text: 'La verificación que debe hacer el contratante' },
      {
        type: 'p',
        text: 'Aunque el contratista es quien paga sus aportes, el contratante tiene el deber de verificar que efectivamente cotizó antes de realizar los pagos. Si no lo verifica, puede verse involucrado en el proceso de fiscalización. Una práctica sencilla es exigir la planilla de pago junto con cada cuenta de cobro y archivarla.',
      },
      { type: 'h3', id: 'cuando-el-contrato-es-laboral', text: 'Cuando el contrato es en realidad laboral' },
      {
        type: 'p',
        text: 'Si el contratista cumple horario, recibe órdenes permanentes y está subordinado, la relación podría considerarse laboral. En ese escenario, la discusión ya no es solo de aportes como independiente, sino de aportes como trabajador dependiente, con efectos más amplios.',
      },
      { type: 'h2', id: 'que-hacer-ante-un-requerimiento', text: 'Qué hacer en los primeros días tras un requerimiento' },
      {
        type: 'p',
        text: 'Recibir una comunicación de la UGPP genera inquietud, pero un manejo ordenado desde el comienzo marca una diferencia importante.',
      },
      {
        type: 'ol',
        items: [
          '**No lo ignore.** Dejar vencer los plazos reduce sus opciones de defensa y puede agravar las consecuencias.',
          '**Identifique qué recibió.** No es lo mismo una solicitud de información, un requerimiento para declarar o corregir, o una liquidación oficial. Cada uno tiene efectos y términos distintos.',
          '**Anote el plazo.** El propio documento indica el término para responder. Cuéntelo con cuidado desde la notificación.',
          '**Reúna los soportes.** Contratos, nóminas, planillas PILA, desprendibles, acuerdos de pagos no salariales, cuentas de cobro y soportes de verificación de contratistas.',
          '**Revise los cálculos de la UGPP.** A veces hay errores en los cruces de información, personas que ya no trabajaban o pagos mal clasificados.',
          '**Decida si corrige.** Si encuentra diferencias reales, evalúe corregir las planillas antes de la siguiente etapa.',
        ],
      },
      { type: 'h3', id: 'como-organizar-los-soportes', text: 'Cómo organizar los soportes' },
      {
        type: 'p',
        text: 'Ayuda mucho preparar una matriz por trabajador o contratista y por mes, con lo pagado, lo cotizado y la diferencia que señala la UGPP. Así puede separar las diferencias que tienen explicación (una incapacidad, un retiro, un pago que no era remuneración) de las que sí corresponden a aportes pendientes. Esa matriz se convierte en la columna vertebral de la respuesta y facilita cualquier corrección posterior.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Evite responder con prisa y sin revisar',
        text: 'Una respuesta incompleta o que acepta cifras sin analizarlas puede dejarle en peor posición. Responda dentro del plazo, pero con los soportes ordenados y una revisión técnica de cada diferencia señalada.',
      },
      { type: 'h2', id: 'corregir-antes-cuesta-menos', text: 'Por qué corregir antes suele costar menos' },
      {
        type: 'p',
        text: 'El régimen sancionatorio de la UGPP está diseñado para que las sanciones sean menores cuando el aportante corrige de forma voluntaria o en las primeras etapas del proceso, y mayores cuando la entidad tiene que llegar hasta una liquidación oficial. Además, los intereses de mora siguen corriendo mientras la diferencia no se pague.',
      },
      {
        type: 'table',
        head: ['Momento', 'Qué implica en general'],
        rows: [
          ['Antes de cualquier requerimiento', 'Corrección voluntaria de planillas con pago de la diferencia e intereses.'],
          ['Tras el requerimiento para declarar o corregir', 'Aún es posible corregir, con un tratamiento sancionatorio más favorable que en etapas posteriores.'],
          ['Tras la liquidación oficial', 'La entidad determina los aportes; las sanciones suelen ser más altas y queda la vía de los recursos.'],
        ],
      },
      {
        type: 'p',
        text: 'Las cifras exactas dependen de la norma vigente y del tipo de conducta (omisión, inexactitud, mora o no entrega de información), por lo que cada caso debe calcularse de forma individual.',
      },
      { type: 'h2', id: 'prevencion-practica', text: 'Prevención práctica para su pyme' },
      {
        type: 'ul',
        items: [
          'Haga una revisión periódica de pagos no salariales frente al límite del 40 %.',
          'Exija y archive la planilla de aportes de cada contratista antes de pagar.',
          'Concilie la nómina electrónica con la PILA cada mes.',
          'Revise si algún contrato de prestación de servicios funciona en la práctica como laboral.',
          'Centralice en una carpeta los soportes de los últimos años.',
        ],
      },
      {
        type: 'p',
        text: 'Este artículo es información general. La situación de cada empresa depende de sus contratos, sus pagos y la etapa del proceso, por lo que conviene una revisión específica antes de responder a la UGPP.',
      },
    ],
    faqs: [
      {
        q: '¿La UGPP puede revisar años anteriores?',
        a: 'Sí. La UGPP puede fiscalizar períodos anteriores dentro de los términos que fija la ley. Por eso es importante conservar los soportes de nómina, planillas y contratos de varios años.',
      },
      {
        q: '¿Los auxilios no salariales siempre generan aportes?',
        a: 'No siempre. Solo la parte que exceda el 40 % de la remuneración total se suma a la base de cotización, según el artículo 30 de la Ley 1393 de 2010. Lo que esté dentro del límite no se incluye.',
      },
      {
        q: '¿Debo verificar los aportes de mis contratistas?',
        a: 'Sí. Como contratante debe verificar que el contratista haya cotizado sobre la base correcta antes de pagarle. Pedir la planilla con cada cuenta de cobro es una práctica sencilla y útil.',
      },
      {
        q: '¿Qué pasa si no respondo un requerimiento de la UGPP?',
        a: 'El proceso continúa sin sus argumentos ni soportes, lo que reduce sus posibilidades de defensa y puede llevar a sanciones adicionales. Siempre es mejor responder dentro del plazo.',
      },
    ],
    related: [
      'contrato-prestacion-de-servicios-vs-laboral',
      'reforma-laboral-nomina-jornada-recargos-horas-extras',
      'checklist-legal-cierre-de-ano-laboral',
    ],
    cta: {
      title: '¿Le llegó un requerimiento de la UGPP o quiere revisar sus aportes?',
      text: 'Agende un diagnóstico legal gratuito de 20 minutos y le ayudamos a identificar los puntos de riesgo y los próximos pasos.',
      solution: 'diagnostico-legal-gratuito',
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 8. Abogado de planta, por caso o suscripción
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'abogado-de-planta-por-caso-o-suscripcion',
    category: 'gestion-legal-pyme',
    title: 'Abogado de planta, por caso o por suscripción: cuál le conviene a su pyme',
    seoTitle: 'Abogado de planta, por caso o suscripción: cuál elegir',
    metaDescription:
      'Compare abogado de planta, asesoría por caso y suscripción legal para pymes: costos, ventajas, límites y preguntas clave antes de contratar.',
    excerpt:
      'Abogado interno, honorarios por caso o una suscripción mensual: comparamos los tres modelos y le damos preguntas para elegir según el tamaño de su empresa.',
    keyword: 'abogado para pymes',
    relatedKeywords: [
      'asesoría legal por suscripción',
      'abogado de planta costo',
      'asesoría jurídica empresas Bogotá',
      'plan legal mensual pyme',
      'outsourcing legal',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Un abogado de planta da dedicación total pero implica un costo fijo alto con prestaciones; contratar por caso solo cuesta cuando hay un problema, aunque normalmente llega tarde; y la suscripción legal combina prevención continua con una tarifa fija. Para la mayoría de pymes, el modelo más eficiente depende del volumen de consultas y de cuánto valor le da a prevenir antes que reaccionar.',
    body: [
      {
        type: 'p',
        text: 'Todas las empresas tienen asuntos legales, aunque no siempre lo noten: contratos con clientes, trabajadores, impuestos, datos personales, marca. La pregunta no es si necesita apoyo legal, sino **cómo organizarlo** para que sea útil y sostenible. Estos son los tres modelos más comunes y lo que conviene saber de cada uno.',
      },
      { type: 'h2', id: 'abogado-de-planta', text: 'Abogado de planta: dedicación total, costo fijo alto' },
      {
        type: 'p',
        text: 'Contratar un abogado como empleado le da a la empresa a alguien que conoce todos sus procesos y está disponible en horario laboral. Es una opción muy útil cuando el volumen legal es alto y constante.',
      },
      {
        type: 'ul',
        items: [
          '**Ventajas**: conocimiento profundo de la empresa, disponibilidad inmediata, integración con el equipo.',
          '**Desventajas**: salario, prestaciones sociales, aportes y costos de bienestar; además, una sola persona difícilmente domina todas las áreas (laboral, tributario, societario, contratos, propiedad intelectual).',
          '**Riesgo oculto**: si el abogado se retira, buena parte del conocimiento se va con él.',
        ],
      },
      { type: 'h2', id: 'abogado-por-caso', text: 'Abogado por caso: paga solo cuando hay un problema' },
      {
        type: 'p',
        text: 'Es el modelo tradicional: surge un conflicto, busca un abogado y pacta honorarios para ese asunto. Parece el más económico, porque no hay pagos mientras no pasa nada.',
      },
      {
        type: 'ul',
        items: [
          '**Ventajas**: sin costos fijos, puede elegir un especialista para cada tema.',
          '**Desventajas**: normalmente se acude cuando el problema ya escaló; el abogado no conoce su empresa y debe empezar desde cero; los honorarios varían en cada asunto.',
          '**Riesgo oculto**: lo que no se previno (un contrato mal redactado, un despido sin procedimiento) suele salir más caro que haberlo revisado a tiempo.',
        ],
      },
      { type: 'h2', id: 'suscripcion-legal', text: 'Suscripción legal: prevención continua con tarifa fija' },
      {
        type: 'p',
        text: 'En este modelo paga una tarifa periódica y tiene acceso a un equipo legal para consultas, revisión y redacción de documentos, dentro de un número definido de horas de trabajo al mes. La idea es que consulte **antes** de firmar, despedir o decidir, no después.',
      },
      {
        type: 'ul',
        items: [
          '**Ventajas**: costo predecible, acceso a varias áreas del derecho, el equipo va conociendo su empresa, se fomenta la consulta preventiva.',
          '**Desventajas**: no reemplaza la presencia física diaria de un abogado interno; las horas incluidas son limitadas y los litigios y algunos asuntos especiales suelen manejarse aparte, con honorarios propios.',
          '**Clave**: entender con precisión qué incluye y qué no.',
        ],
      },
      { type: 'h2', id: 'tabla-comparativa', text: 'Comparación rápida de los tres modelos' },
      {
        type: 'table',
        head: ['Criterio', 'Abogado de planta', 'Por caso', 'Suscripción'],
        rows: [
          ['Costo', 'Fijo alto + prestaciones', 'Variable, por asunto', 'Fijo y predecible'],
          ['Enfoque', 'Preventivo y operativo', 'Reactivo', 'Preventivo'],
          ['Conocimiento de su empresa', 'Alto', 'Bajo', 'Creciente con el tiempo'],
          ['Áreas cubiertas', 'Las que domine la persona', 'La del especialista elegido', 'Varias, según el equipo'],
          ['Disponibilidad', 'Horario laboral', 'Según agenda del abogado', 'Según tiempos de respuesta pactados'],
          ['Ideal para', 'Empresas con volumen legal alto y constante', 'Asuntos puntuales y aislados', 'Pymes que quieren prevenir con costo controlado'],
        ],
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagine una empresa de 25 trabajadores que en un año necesita revisar contratos con clientes, actualizar su reglamento interno, responder dudas de nómina y atender un proceso disciplinario. Con el modelo por caso, cada asunto se cotiza por separado y muchos se consultan tarde. Con un abogado de planta, el costo fijo sería alto para ese volumen. Con una suscripción, esas consultas se atienden con las horas mensuales del plan y se resuelven antes de convertirse en conflictos.',
      },
      { type: 'h2', id: 'senales-apoyo-legal-continuo', text: 'Señales de que su pyme necesita apoyo legal continuo' },
      {
        type: 'p',
        text: 'Más allá del modelo, hay situaciones que indican que el apoyo legal ocasional ya se quedó corto. Si se identifica con varias de ellas, vale la pena pensar en un esquema permanente:',
      },
      {
        type: 'ul',
        items: [
          'Firma contratos con clientes o proveedores todos los meses y casi nunca los revisa un abogado.',
          'Su equipo crece y aparecen dudas frecuentes de nómina, jornada, vacaciones o permisos.',
          'Ha tenido que adelantar procesos disciplinarios o despidos sin una guía clara.',
          'Recibe requerimientos de entidades como la DIAN, la UGPP o el Ministerio del Trabajo.',
          'Maneja bases de datos de clientes y no sabe si cumple con el régimen de protección de datos.',
          'Su marca aún no está registrada o no sabe quién es dueño de su sitio web y sus contenidos.',
        ],
      },
      {
        type: 'p',
        text: 'Ninguna de estas situaciones es una emergencia por sí sola. El punto es que, sumadas, generan decisiones legales casi diarias, y tomar esas decisiones sin consultar aumenta la probabilidad de errores que luego son costosos de corregir.',
      },
      { type: 'h2', id: 'preguntas-antes-de-contratar', text: 'Preguntas que debe hacer antes de contratar cualquier asesoría legal' },
      {
        type: 'p',
        text: 'Sin importar el modelo, estas preguntas le ayudan a comparar ofertas de forma objetiva:',
      },
      {
        type: 'ol',
        items: [
          '**¿Cuál es el tiempo máximo de respuesta?** Pide que esté por escrito y en horas o días hábiles.',
          '**¿Qué está excluido?** Litigios, trámites ante entidades, asuntos penales, auditorías especiales o temas internacionales.',
          '**¿Quién atiende?** Si hablará con abogados con experiencia o con personal de apoyo, y si hay un responsable fijo de su cuenta.',
          '**¿Qué significa «uso razonable»?** Si hay límites de documentos, horas o reuniones, deben estar definidos.',
          '**¿Hay cláusula de permanencia?** Y qué pasa si decide terminar antes.',
          '**¿El precio incluye IVA?** Una diferencia de varios puntos porcentuales cambia la comparación.',
        ],
      },
      {
        type: 'p',
        text: 'Pida que las respuestas a estas preguntas queden en la propuesta o en el contrato de servicios. Una buena asesoría no tiene problema en poner por escrito su alcance, y eso le permite comparar ofertas con los mismos criterios.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Desconfíe de lo que suena ilimitado sin reglas',
        text: 'Una oferta «ilimitada» debe venir acompañada de reglas claras de uso razonable y de exclusiones. Si nadie se las explica, es probable que las descubra cuando más necesite el servicio.',
      },
      { type: 'h2', id: 'como-elegir-segun-tamano', text: 'Cómo elegir según el tamaño de su empresa' },
      {
        type: 'p',
        text: 'El número de trabajadores es un buen indicador del volumen legal, porque la carga laboral y contractual crece con el equipo. Como referencia, así están pensados los planes de AVENZA LEX, cuyos precios son **sujetos a confirmación**, sin IVA y sin permanencia:',
      },
      {
        type: 'table',
        head: ['Plan', 'Tamaño de empresa', 'Desde (mensual, sin IVA)', 'Horas al mes', 'Respuesta máxima'],
        rows: [
          ['Esencial', 'Hasta 10 trabajadores', '$666.000', 'Hasta 4 h', '48 horas hábiles'],
          ['Empresarial', 'De 11 a 50 trabajadores', '$999.000', 'Hasta 6 h', '24 horas hábiles'],
          ['Corporativo', 'Más de 50 trabajadores', '$2.500.000 (a la medida, según diagnóstico)', 'Desde 12 h', '12 horas hábiles'],
        ],
      },
      {
        type: 'p',
        text: 'Cada plan incluye un número definido de **horas de trabajo profesional al mes** (Esencial hasta 4 h, Empresarial hasta 6 h y Corporativo desde 12 h), que se usan en consultas por WhatsApp, llamada o correo, revisión y redacción de documentos y reuniones virtuales. Además incluyen un diagnóstico legal inicial y un informe mensual de gestión. Cada hora adicional cuesta $200.000 + IVA. Se pagan por anticipado de forma trimestral, semestral o anual, sin cláusula de permanencia. **Los asuntos penales no están incluidos en los planes.** Si un asunto llega a un juez, se maneja con un contrato y honorarios propios, con un descuento del 20 %, 30 % o 40 % para los miembros de plan.',
      },
      { type: 'h3', id: 'cuando-combinar-modelos', text: 'Cuándo combinar modelos' },
      {
        type: 'p',
        text: 'No son excluyentes. Una empresa con un abogado interno puede apoyarse en una suscripción para áreas especializadas, y una pyme suscrita puede contratar por caso un litigio específico. Lo importante es que alguien tenga la visión completa de los riesgos legales de la empresa.',
      },
      {
        type: 'p',
        text: 'Sea cual sea su elección, empiece por un diagnóstico: identificar qué contratos, procesos laborales, obligaciones tributarias y activos de propiedad intelectual tiene hoy su empresa le dirá qué tanto apoyo necesita y con qué prioridad. Este artículo es información general y no reemplaza una evaluación de su caso concreto.',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es el modelo más barato?',
        a: 'Depende del volumen. Por caso parece más barato cuando no hay problemas, pero suele salir más costoso cuando se acumulan asuntos o se consulta tarde. La suscripción ofrece un costo fijo que facilita presupuestar.',
      },
      {
        q: '¿Una suscripción legal incluye demandas?',
        a: 'Por lo general, la representación en litigios se cotiza aparte. Pregunte siempre qué está excluido. En AVENZA LEX, si un asunto llega a un juez se maneja con un contrato y honorarios propios, con un descuento del 20 %, 30 % o 40 % para los miembros de plan. Los asuntos penales no están incluidos en los planes.',
      },
      {
        q: '¿Puedo cancelar una suscripción legal en cualquier momento?',
        a: 'Depende del proveedor. Los planes de AVENZA LEX no tienen permanencia, aunque se pagan por anticipado por períodos trimestrales, semestrales o anuales.',
      },
      {
        q: '¿Necesito abogado si mi empresa es muy pequeña?',
        a: 'Incluso con pocos trabajadores hay contratos, obligaciones laborales, tributarias y de datos personales. Contar con apoyo preventivo ayuda a tomar mejores decisiones desde el inicio.',
      },
    ],
    related: [
      'checklist-legal-cierre-de-ano-laboral',
      'responsabilidad-gerente-administradores',
      'clausulas-contrato-proveedores',
    ],
    cta: {
      title: 'Encuentre el plan legal que se ajusta a su pyme',
      text: 'Conozca los planes de asistencia legal de AVENZA LEX y empiece con un diagnóstico legal gratuito de 20 minutos.',
      solution: 'planes',
    },
  },

  // ─────────────────────────────────────────────────────────────
  // 9. Descargos y proceso disciplinario
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'descargos-proceso-disciplinario-paso-a-paso',
    category: 'laboral',
    title: 'Diligencia de descargos y proceso disciplinario: paso a paso para empleadores',
    seoTitle: 'Descargos y proceso disciplinario: paso a paso',
    metaDescription:
      'Cómo hacer una diligencia de descargos con debido proceso: citación escrita, acompañamiento, acta, decisión motivada y reglamento interno actualizado.',
    excerpt:
      'Citación con hechos concretos, acompañamiento, acta firmada y decisión proporcional: así se adelanta un proceso disciplinario con debido proceso.',
    keyword: 'diligencia de descargos',
    relatedKeywords: [
      'proceso disciplinario laboral',
      'citación a descargos',
      'acta de descargos',
      'reglamento interno de trabajo reforma laboral',
      'debido proceso laboral',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Una diligencia de descargos con debido proceso sigue cinco pasos: citación escrita con hechos concretos, garantía de que el trabajador pueda estar acompañado, escucha con acta firmada, decisión escrita, motivada y proporcional, y aplicación de un reglamento interno de trabajo actualizado. Saltarse alguno puede invalidar la sanción o debilitar la posición del empleador si el caso llega a un juez.',
    body: [
      {
        type: 'p',
        text: 'Cuando un trabajador incumple sus obligaciones, la reacción natural es sancionar rápido. Sin embargo, en Colombia la facultad disciplinaria del empleador tiene límites: debe respetar el **debido proceso**. La Corte Constitucional, en la **sentencia C-593 de 2014**, señaló garantías mínimas que deben observarse antes de imponer una sanción, y la reforma laboral de la **Ley 2466 de 2025** reforzó estas reglas en el Código Sustantivo del Trabajo. Este es el paso a paso.',
      },
      { type: 'h2', id: 'paso-1-citacion-escrita', text: 'Paso 1: citación escrita con hechos concretos' },
      {
        type: 'p',
        text: 'Todo empieza con una comunicación formal al trabajador. No basta con decirle que «hay un problema»: debe conocer exactamente de qué se le acusa para poder defenderse.',
      },
      {
        type: 'ul',
        items: [
          'Describa los **hechos concretos**: qué ocurrió, cuándo y dónde.',
          'Indique qué norma, cláusula del contrato o artículo del reglamento interno podría haberse incumplido.',
          'Señale la posible falta y la sanción que podría aplicarse según el reglamento.',
          'Relacione las pruebas que tiene la empresa y ofrece acceso a ellas.',
          'Fije fecha, hora y lugar (o enlace) de la diligencia, con un plazo razonable para preparar la defensa.',
          'Informa el derecho a estar acompañado y a presentar pruebas.',
        ],
      },
      { type: 'h2', id: 'paso-2-acompanamiento', text: 'Paso 2: derecho a estar acompañado' },
      {
        type: 'p',
        text: 'El trabajador puede asistir a la diligencia acompañado. Según el caso, ese acompañamiento puede ser de **dos compañeros de trabajo** o, si el trabajador está sindicalizado y así lo prevén la ley o la convención, de representantes del **sindicato**. La empresa debe informar este derecho en la citación y facilitar su ejercicio.',
      },
      {
        type: 'p',
        text: 'Si el trabajador decide no llevar acompañantes, conviene dejar constancia de que se le informó el derecho y que optó por no ejercerlo. Por parte de la empresa, lo recomendable es que asista quien conduce la diligencia y una persona adicional que tome nota, evitando que el número de representantes del empleador resulte intimidante.',
      },
      { type: 'h2', id: 'paso-3-escuchar-y-levantar-acta', text: 'Paso 3: escuchar al trabajador y levantar acta' },
      {
        type: 'p',
        text: 'La diligencia de descargos no es un interrogatorio para confirmar una decisión ya tomada. Es el espacio para que el trabajador explique su versión, controvierta las pruebas y aporte las suyas.',
      },
      { type: 'h3', id: 'como-conducir-la-diligencia', text: 'Cómo conducir la diligencia' },
      {
        type: 'ol',
        items: [
          'Identifique a los asistentes y explique el motivo de la diligencia.',
          'Lea los hechos de la citación.',
          'Haga preguntas abiertas y neutrales; evite preguntas que presupongan culpa.',
          'Permita que el trabajador aporte documentos, mencione testigos o solicite pruebas.',
          'Pregunte al final si desea agregar algo más.',
        ],
      },
      { type: 'h3', id: 'que-debe-contener-el-acta', text: 'Qué debe contener el acta' },
      {
        type: 'p',
        text: 'El **acta de descargos** debe reflejar fielmente lo ocurrido: fecha, asistentes, hechos imputados, respuestas del trabajador, pruebas aportadas y observaciones. Al final la firman todos los asistentes. Si el trabajador se niega a firmar, se deja constancia de ello, idealmente con la firma de testigos.',
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagine una empresa de logística donde un conductor llega tarde tres veces en un mes. La empresa lo cita por escrito con las fechas exactas, los registros de ingreso y el artículo del reglamento que regula la puntualidad. En la diligencia, el trabajador explica que dos de esos días hubo cierres viales y aporta la noticia correspondiente. La empresa valora la prueba, considera justificado ese retraso y decide un llamado de atención escrito por la tercera falta, en lugar de una suspensión. La decisión queda motivada y documentada.',
      },
      { type: 'h2', id: 'paso-4-decision-motivada', text: 'Paso 4: decisión escrita, motivada y proporcional' },
      {
        type: 'p',
        text: 'Después de la diligencia, el empleador analiza los descargos y las pruebas, y comunica por escrito su decisión. Esa decisión debe:',
      },
      {
        type: 'ul',
        items: [
          'Explicar por qué se considera probada (o no) la falta.',
          'Responder a los argumentos del trabajador.',
          'Aplicar una sanción **prevista en el reglamento interno** y **proporcional** a la gravedad de la falta.',
          'Informar, cuando corresponda, la posibilidad de controvertir la decisión.',
        ],
      },
      { type: 'h3', id: 'sanciones-posibles', text: 'Qué sanciones pueden aplicarse' },
      {
        type: 'p',
        text: 'Las sanciones disponibles son las que establezca el reglamento interno, dentro de los límites del Código Sustantivo del Trabajo. En términos generales suelen incluir:',
      },
      {
        type: 'ul',
        items: [
          '**Llamado de atención** verbal o escrito, para faltas leves.',
          '**Suspensión** del contrato sin remuneración por un tiempo limitado, dentro de los topes legales.',
          '**Multas**, solo en los casos y con las restricciones que permite la ley.',
        ],
      },
      {
        type: 'p',
        text: 'La proporcionalidad implica considerar la gravedad de la conducta, los antecedentes del trabajador, si hubo daño para la empresa o para terceros y las explicaciones dadas en los descargos. Dos faltas parecidas pueden merecer respuestas distintas si sus circunstancias son diferentes, siempre que la empresa lo explique en la decisión.',
      },
      {
        type: 'p',
        text: 'También es importante la **oportunidad**: dejar pasar demasiado tiempo entre los hechos y la sanción puede interpretarse como una tolerancia de la conducta.',
      },
      {
        type: 'table',
        head: ['Error frecuente', 'Por qué es un problema'],
        rows: [
          ['Citar verbalmente o por un mensaje informal', 'Difícil probar que el trabajador conoció los cargos.'],
          ['Describir hechos vagos («mal comportamiento»)', 'Impide la defensa y debilita la sanción.'],
          ['Sancionar en la misma reunión sin analizar', 'Sugiere que la decisión ya estaba tomada.'],
          ['Aplicar una sanción que no está en el reglamento', 'La sanción carece de soporte.'],
          ['No guardar el acta ni los soportes', 'Sin evidencia, es difícil defender la decisión.'],
        ],
      },
      { type: 'h2', id: 'paso-5-reglamento-interno', text: 'Paso 5: reglamento interno de trabajo actualizado' },
      {
        type: 'p',
        text: 'El **reglamento interno de trabajo** es la base de todo el proceso: allí se definen las faltas, las sanciones y el procedimiento. Si está desactualizado, la empresa puede quedar sin soporte para sancionar o aplicar reglas que ya no corresponden.',
      },
      {
        type: 'p',
        text: 'La **Ley 2466 de 2025** introdujo cambios en el régimen disciplinario y en otros aspectos de la relación laboral, por lo que es recomendable revisar el reglamento y ajustarlo a la reforma. Al hacerlo, revise también que el procedimiento disciplinario incorpore expresamente las garantías de debido proceso y que se hayan cumplido los requisitos de publicación.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Un despido no es una sanción disciplinaria',
        text: 'La terminación del contrato con justa causa tiene sus propias reglas, aunque en la práctica conviene escuchar al trabajador antes de decidir. Confundir ambas figuras, o despedir sin escuchar, puede llevar a reclamaciones por despido injusto o, en ciertos casos, a discusiones sobre reintegro.',
      },
      { type: 'h2', id: 'acoso-laboral-comite-convivencia', text: 'Relación con el acoso laboral y el comité de convivencia' },
      {
        type: 'p',
        text: 'Algunos procesos disciplinarios tienen origen en conflictos entre compañeros o con jefes. La **Ley 1010 de 2006** regula el acoso laboral y prevé mecanismos de prevención y corrección dentro de la empresa. El **comité de convivencia laboral** es la instancia encargada de recibir quejas, escuchar a las partes y promover acuerdos.',
      },
      {
        type: 'ul',
        items: [
          'Si una queja corresponde a posible acoso laboral, debe tramitarse por la ruta prevista para ello.',
          'El proceso disciplinario no debe usarse como herramienta de presión o represalia contra quien presentó una queja.',
          'Documente por separado cada trámite y proteja la confidencialidad de los involucrados.',
        ],
      },
      {
        type: 'p',
        text: 'Este artículo es una guía general. Cada proceso disciplinario depende de los hechos, del contrato, del reglamento interno y, en su caso, de la convención colectiva, por lo que conviene revisarlo con apoyo legal antes de decidir.',
      },
    ],
    faqs: [
      {
        q: '¿Es obligatorio hacer descargos antes de sancionar?',
        a: 'Sí. Para imponer una sanción disciplinaria el empleador debe garantizar el debido proceso, lo que incluye informar los cargos y escuchar al trabajador antes de decidir.',
      },
      {
        q: '¿Qué pasa si el trabajador no asiste a la diligencia de descargos?',
        a: 'Se deja constancia de la inasistencia en un acta. Es recomendable verificar si hubo una justificación y, si la hay, reprogramar. Si no la hay, el empleador puede continuar el trámite con base en las pruebas disponibles.',
      },
      {
        q: '¿La diligencia de descargos puede hacerse virtual?',
        a: 'Sí, siempre que se garanticen los mismos derechos: que el trabajador conozca los cargos y las pruebas, pueda estar acompañado, se exprese libremente y quede un registro fiel de la diligencia.',
      },
      {
        q: '¿Debo actualizar el reglamento interno por la reforma laboral?',
        a: 'Es recomendable revisarlo, porque la Ley 2466 de 2025 modificó aspectos del régimen laboral y disciplinario. Un reglamento desactualizado puede dejar sin soporte algunas sanciones.',
      },
    ],
    related: [
      'demanda-laboral-despidos-liquidaciones',
      'reforma-laboral-nomina-jornada-recargos-horas-extras',
      'checklist-legal-cierre-de-ano-laboral',
    ],
    cta: {
      title: '¿Tiene un proceso disciplinario en curso?',
      text: 'Le acompañamos en la citación, la diligencia de descargos y la decisión para que cada paso quede documentado y con debido proceso.',
      solution: 'descargos-y-procesos-disciplinarios',
    },
  },
];
