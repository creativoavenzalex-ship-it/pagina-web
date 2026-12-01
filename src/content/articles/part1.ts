import type { Article } from '../types';

export const articlesPart1: Article[] = [
  // ---------------------------------------------------------------------------
  // 1. Despidos y liquidaciones
  // ---------------------------------------------------------------------------
  {
    slug: 'demanda-laboral-despidos-liquidaciones',
    category: 'laboral',
    title: 'Errores al despedir que terminan en demanda laboral (y cómo evitarlos)',
    seoTitle: 'Errores al despedir que terminan en demanda laboral',
    metaDescription:
      'Despedir por WhatsApp, omitir descargos o pagar tarde la liquidación puede costar caro. Conozca los errores más comunes y cómo prevenirlos en su pyme.',
    excerpt:
      'Carta de terminación, descargos, salario real y pago a tiempo: los puntos donde las pymes más se equivocan al despedir y cómo reducir el riesgo.',
    keyword: 'demanda laboral por despido',
    relatedKeywords: [
      'liquidación laboral',
      'indemnización moratoria artículo 65',
      'despido sin justa causa',
      'carta de terminación de contrato',
      'paz y salvo laboral',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'La mayoría de demandas laborales por despido no nacen de la decisión de terminar el contrato, sino de cómo se ejecuta: una comunicación informal, un proceso disciplinario omitido o una liquidación incompleta o tardía. Si cuida la forma, los soportes y el pago oportuno, reduce de manera importante el riesgo de que una salida termine en un juzgado.',
    body: [
      {
        type: 'p',
        text: 'Terminar un contrato de trabajo es una decisión legítima para cualquier empresa. El problema aparece cuando se hace con prisa, sin documentos o con cálculos aproximados. En esta guía repasamos los errores que con más frecuencia vemos en pymes y qué puede hacer para que cada salida quede bien cerrada.',
      },
      { type: 'h2', id: 'despido-por-whatsapp-o-sin-carta', text: 'Error 1: despedir por WhatsApp o sin una carta clara' },
      {
        type: 'p',
        text: 'Un mensaje de voz, un chat o una conversación de pasillo no son la mejor forma de terminar una relación laboral. Aunque la ley no exige una fórmula sacramental, sí necesita poder demostrar **cuándo** terminó el contrato, **quién** tomó la decisión y **por qué motivo**. Sin eso, el trabajador puede alegar que nunca fue despedido, que lo fue en otra fecha o por una razón distinta.',
      },
      {
        type: 'p',
        text: 'La carta de terminación debería incluir, como mínimo:',
      },
      {
        type: 'ul',
        items: [
          'Fecha de la comunicación y fecha efectiva de terminación.',
          'Si es **con justa causa**, los hechos concretos y la causal legal en la que se apoyan. Después no podrá alegar motivos distintos a los que informó.',
          'Si es **sin justa causa**, la indicación de que se pagará la indemnización correspondiente.',
          'La información sobre el estado de pago de los aportes a seguridad social de los últimos meses y la orden de examen médico de egreso.',
          'Constancia de entrega: firma de recibido, correo electrónico con acuse o envío certificado si la persona se niega a firmar.',
        ],
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Un caso hipotético',
        text: 'Imagine una empresa de mensajería con 15 empleados. El gerente, molesto por varias llegadas tarde, le escribe a un mensajero por WhatsApp: “No vuelvas mañana”. No hay carta ni proceso previo. Meses después, el trabajador demanda alegando despido sin justa causa. Al no existir una causal documentada ni un procedimiento, la empresa queda en una posición difícil para defender que hubo una justa causa, aunque las llegadas tarde fueran reales.',
      },
      { type: 'h2', id: 'omitir-descargos', text: 'Error 2: no citar a descargos cuando la causa es disciplinaria' },
      {
        type: 'p',
        text: 'Cuando el despido se basa en una falta del trabajador (incumplimientos, conductas indebidas, ausencias), la jurisprudencia y la reforma laboral han reforzado la exigencia de un **debido proceso**: informar los hechos, permitir que la persona se defienda y presente pruebas, y decidir de forma motivada. Además, debe revisar lo que dice su **reglamento interno de trabajo**, porque allí suele estar el procedimiento que le obliga.',
      },
      {
        type: 'ol',
        items: [
          'Cite por escrito, indicando los hechos que se investigan y la fecha de la diligencia.',
          'Realice la diligencia de descargos y deje un acta firmada.',
          'Valore las explicaciones y las pruebas del trabajador.',
          'Comunique la decisión por escrito, explicando sus razones y la posibilidad de impugnarla cuando aplique.',
        ],
      },
      {
        type: 'p',
        text: 'Saltarse este paso puede convertir una justa causa real en un despido que el juez considere injusto o incluso ineficaz. Si quiere el detalle, revise nuestra guía de descargos paso a paso.',
      },
      { type: 'h2', id: 'liquidar-solo-con-salario-basico', text: 'Error 3: liquidar solo con el salario básico' },
      {
        type: 'p',
        text: 'Un error muy frecuente es calcular cesantías, prima, vacaciones e indemnización solo con el salario básico del contrato. En Colombia, **constituye salario todo lo que el trabajador recibe como retribución directa de su servicio**, sin importar el nombre que le ponga: comisiones, horas extra, recargos, bonificaciones habituales ligadas al desempeño, entre otros.',
      },
      {
        type: 'table',
        head: ['Pago', '¿Suele contar como salario?', 'Qué revisar'],
        rows: [
          ['Comisiones por ventas', 'Sí, en general', 'Promedio del periodo para la liquidación'],
          ['Horas extra y recargos', 'Sí', 'Que estén reportados en nómina y en la base de prestaciones'],
          ['Bonificación habitual por cumplimiento', 'Frecuentemente sí', 'Si retribuye el servicio, aunque se llame “bono”'],
          ['Auxilio de transporte', 'No es salario, pero se incluye para cesantías y prima', 'Aplica a quienes ganan hasta dos salarios mínimos'],
          ['Pagos pactados como no salariales', 'Depende', 'Que el pacto sea escrito y que el pago no retribuya el servicio'],
        ],
      },
      {
        type: 'p',
        text: 'Llamar “auxilio” o “bonificación no salarial” a un pago que en realidad remunera el trabajo no cambia su naturaleza. Si la base está mal, toda la liquidación queda corta, y esa diferencia es justamente lo que se reclama después.',
      },
      { type: 'h2', id: 'pagar-tarde-indemnizacion-moratoria', text: 'Error 4: pagar tarde la liquidación (artículo 65 CST)' },
      {
        type: 'p',
        text: 'Al terminar el contrato, salarios y prestaciones deben pagarse de inmediato. El **artículo 65 del Código Sustantivo del Trabajo** prevé la **indemnización moratoria**: si el empleador no paga, o paga de forma incompleta, puede ser condenado a pagar **un día de salario por cada día de retraso**. Con el paso del tiempo y según el salario del trabajador, la ley establece reglas adicionales, como el cambio a intereses moratorios en ciertos casos.',
      },
      {
        type: 'p',
        text: 'Los jueces suelen analizar si el empleador actuó de **buena fe**, es decir, si tenía razones serias para no pagar o pagar menos. Pero una liquidación mal hecha por descuido difícilmente se considera buena fe. Por eso conviene revisar cada liquidación antes de pagarla, no después de recibir la demanda.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Un pequeño error se puede multiplicar',
        text: 'Si en la liquidación olvidó incluir las comisiones del último trimestre, la diferencia puede parecer menor. El riesgo está en que la sanción moratoria se cuenta por días de salario mientras la deuda siga pendiente, así que un faltante pequeño puede volverse una condena considerable con el paso de los meses.',
      },
      {
        type: 'p',
        text: 'Ese es el enfoque del **Método M65** de AVENZA LEX: revisar las liquidaciones **antes de pagarlas**, verificando la base salarial, los conceptos incluidos, las fechas y los soportes, para que el pago salga completo y a tiempo.',
      },
      { type: 'h2', id: 'soportes-y-paz-y-salvo', text: 'Error 5: no guardar soporte firmado de cada pago' },
      {
        type: 'p',
        text: 'Pagar bien no basta si no puede probarlo. Ante una demanda, la carga de demostrar el pago suele recaer en el empleador. Guarde en la carpeta de cada trabajador:',
      },
      {
        type: 'ul',
        items: [
          'La liquidación detallada, firmada por el trabajador.',
          'El comprobante de transferencia o consignación a su cuenta.',
          'Los soportes de consignación de cesantías al fondo y de aportes a seguridad social.',
          'El paz y salvo, idealmente con el detalle de los conceptos pagados.',
          'El certificado laboral entregado y la orden de examen de egreso.',
        ],
      },
      {
        type: 'p',
        text: 'Tenga presente que un paz y salvo **no hace renunciar al trabajador a derechos ciertos e indiscutibles**. Su valor está en demostrar qué se pagó y cuándo; no es un escudo frente a una liquidación incompleta.',
      },
      { type: 'h2', id: 'renuncia-voluntaria', text: 'La renuncia voluntaria también tiene matices' },
      {
        type: 'p',
        text: 'Cuando el trabajador renuncia, no hay indemnización por despido, pero **sí debe liquidar y pagar de inmediato** salarios, prestaciones y vacaciones pendientes. Además, hay tres puntos a cuidar:',
      },
      {
        type: 'h3',
        id: 'renuncia-libre-y-por-escrito',
        text: 'Que sea libre y conste por escrito',
      },
      {
        type: 'p',
        text: 'La renuncia debe ser una decisión del trabajador. Si se prueba que fue presionada (“firma o te despedimos sin pagarte”), un juez puede tratarla como un despido sin justa causa. Evite entregar cartas de renuncia ya redactadas por la empresa.',
      },
      {
        type: 'h3',
        id: 'renuncia-motivada',
        text: 'Cuidado con la renuncia motivada',
      },
      {
        type: 'p',
        text: 'Si en la carta el trabajador atribuye la renuncia a incumplimientos de la empresa (por ejemplo, salarios atrasados o malos tratos), podría reclamar luego que se trató de un **despido indirecto**. Respóndala por escrito y revise con calma si los hechos alegados tienen sustento.',
      },
      {
        type: 'h3',
        id: 'trabajadores-con-estabilidad-reforzada',
        text: 'Trabajadores con estabilidad reforzada',
      },
      {
        type: 'p',
        text: 'Embarazo, lactancia, condiciones de salud relevantes o fuero sindical son situaciones en las que tanto el despido como una renuncia dudosa merecen revisión especial antes de actuar.',
      },
      { type: 'h2', id: 'checklist-antes-de-despedir', text: 'Checklist antes de firmar una terminación' },
      {
        type: 'ol',
        items: [
          'Defina la causa: ¿con justa causa documentada o sin justa causa con indemnización?',
          'Si es disciplinaria, verifique que se surtió el proceso de descargos.',
          'Revise si la persona tiene alguna protección especial.',
          'Calcule la liquidación con la base salarial real, no solo con el básico.',
          'Prepare la carta y la forma de entrega con constancia.',
          'Programe el pago para el mismo día de la terminación.',
          'Archive liquidación firmada, comprobantes y paz y salvo.',
        ],
      },
      {
        type: 'p',
        text: 'Este contenido es información general y no reemplaza la revisión de su caso concreto. Cada contrato, reglamento y situación puede cambiar la respuesta.',
      },
    ],
    faqs: [
      {
        q: '¿Es válido despedir a un trabajador por WhatsApp?',
        a: 'La ley no prohíbe un medio específico, pero un mensaje informal hace difícil probar la fecha, la causa y la decisión. Lo recomendable es una carta escrita, con los motivos claros, y una constancia de entrega.',
      },
      {
        q: '¿Qué es la indemnización moratoria del artículo 65?',
        a: 'Es una sanción que puede imponerse al empleador que no paga, o paga incompletos, los salarios y prestaciones al terminar el contrato. En términos generales equivale a un día de salario por cada día de retraso, y los jueces analizan si hubo buena fe.',
      },
      {
        q: '¿Cuánto tiempo tengo para pagar la liquidación?',
        a: 'La regla es pagarla al momento de terminar el contrato. Cualquier retraso injustificado abre la puerta a la indemnización moratoria, por eso conviene tenerla calculada y revisada antes de la fecha de salida.',
      },
      {
        q: 'Si el trabajador renuncia, ¿también hay que liquidarlo?',
        a: 'Sí. La renuncia elimina la indemnización por despido, pero no las prestaciones, salarios y vacaciones pendientes, que deben pagarse de inmediato y con la base salarial correcta.',
      },
    ],
    related: [
      'descargos-proceso-disciplinario-paso-a-paso',
      'checklist-legal-cierre-de-ano-laboral',
      'contrato-prestacion-de-servicios-vs-laboral',
    ],
    cta: {
      title: 'Revise sus liquidaciones antes de pagarlas',
      text: 'Con el Método M65 revisamos base salarial, conceptos y soportes de cada liquidación antes del pago, para que salga completa y a tiempo.',
      solution: 'auditoria-liquidaciones-metodo-m65',
    },
  },

  // ---------------------------------------------------------------------------
  // 2. Checklist cierre de año laboral
  // ---------------------------------------------------------------------------
  {
    slug: 'checklist-legal-cierre-de-ano-laboral',
    category: 'laboral',
    title: 'Checklist legal laboral para el cierre de 2026 y enero de 2027',
    seoTitle: 'Checklist laboral cierre de año 2026 para pymes',
    metaDescription:
      'Prima, cesantías, intereses, vacaciones, contratos a término fijo y nómina de enero: el checklist laboral de fin de año para su pyme, con fechas clave.',
    excerpt:
      'Fechas y tareas laborales que su pyme debe revisar entre diciembre de 2026 y febrero de 2027: prima, cesantías, intereses, vacaciones y nómina.',
    keyword: 'checklist laboral fin de año',
    relatedKeywords: [
      'prima de diciembre',
      'consignación de cesantías 14 de febrero',
      'intereses a las cesantías',
      'vacaciones acumuladas',
      'preaviso contrato a término fijo',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Entre diciembre y febrero se concentran varias obligaciones laborales: la prima de diciembre (hasta el 20 de diciembre), los intereses a las cesantías (hasta el 31 de enero) y la consignación de cesantías al fondo (hasta el 14 de febrero). A eso se suman las vacaciones acumuladas, los contratos a término fijo que vencen y la actualización de la nómina con el nuevo salario mínimo.',
    body: [
      {
        type: 'p',
        text: 'El cierre de año suele ser un periodo intenso para cualquier pyme: ventas de temporada, vacaciones colectivas, inventarios y balances. Justo en esas semanas vencen obligaciones laborales que, si se pasan por alto, generan intereses, sanciones o reclamaciones. Este checklist le ayuda a ordenarlas.',
      },
      { type: 'h2', id: 'calendario-de-fechas-clave', text: 'Calendario de fechas clave' },
      {
        type: 'table',
        head: ['Obligación', 'Fecha límite', 'A quién se paga'],
        rows: [
          ['Segunda cuota de la prima de servicios', '20 de diciembre de 2026', 'Directamente al trabajador'],
          ['Tercera entrega de dotación (cuando aplica)', '20 de diciembre de 2026', 'Al trabajador, en especie'],
          ['Intereses sobre cesantías', '31 de enero de 2027', 'Directamente al trabajador'],
          ['Consignación de cesantías del año', '14 de febrero de 2027', 'Al fondo de cesantías elegido por el trabajador'],
          ['Ajuste de salario mínimo y auxilio de transporte', 'Desde el 1 de enero de 2027', 'En la nómina de enero'],
        ],
      },
      {
        type: 'p',
        text: 'Si alguna de estas fechas cae en día no hábil, lo prudente es anticipar el pago al día hábil anterior, no aplazarlo.',
      },
      { type: 'h2', id: 'prima-de-diciembre', text: 'Prima de diciembre: paga a tiempo y con soporte firmado' },
      {
        type: 'p',
        text: 'La prima de servicios equivale a un mes de salario por año trabajado, pagada en dos cuotas: la primera hasta el 30 de junio y la segunda **hasta el 20 de diciembre**. Se calcula proporcionalmente al tiempo trabajado en el semestre.',
      },
      {
        type: 'ul',
        items: [
          'Use la **base salarial real**: si hay comisiones, horas extra o recargos, deben promediarse.',
          'Para quienes tienen derecho al auxilio de transporte, este se incluye en la base de la prima.',
          'Entregue un desprendible con el cálculo y conserve el **soporte firmado** o el comprobante de pago.',
          'Revise a los trabajadores que ingresaron o salieron durante el semestre: su prima es proporcional.',
        ],
      },
      { type: 'h3', id: 'dotacion-de-diciembre', text: 'No olvide la dotación' },
      {
        type: 'p',
        text: 'Los trabajadores que devengan hasta dos salarios mínimos y llevan cierto tiempo vinculados tienen derecho a recibir calzado y vestido de labor tres veces al año. La tercera entrega coincide con el plazo de la prima: **el 20 de diciembre**. La dotación se entrega en especie, no se compensa en dinero mientras el contrato está vigente, y conviene guardar un acta de entrega firmada con las prendas y tallas entregadas.',
      },
      {
        type: 'p',
        text: 'Una buena práctica es revisar en una sola sesión, a comienzos de diciembre, la nómina de prima y la lista de dotación. Así detecta a tiempo trabajadores nuevos, retiros y cambios de salario que modifican quién tiene derecho a cada cosa.',
      },
      { type: 'h2', id: 'cesantias-e-intereses', text: 'Cesantías e intereses: dos fechas distintas' },
      {
        type: 'p',
        text: 'Es común confundir estas dos obligaciones, pero tienen destinatario y plazo diferentes.',
      },
      { type: 'h3', id: 'intereses-31-de-enero', text: 'Intereses a las cesantías: al trabajador, hasta el 31 de enero' },
      {
        type: 'p',
        text: 'Corresponden al **12 % anual** sobre el saldo de cesantías al 31 de diciembre, proporcional si el trabajador no laboró todo el año. Se pagan **directamente al trabajador**, no al fondo. La ley prevé una sanción si no se pagan oportunamente, por lo que conviene programarlos en la nómina de enero.',
      },
      { type: 'h3', id: 'cesantias-14-de-febrero', text: 'Cesantías: al fondo, hasta el 14 de febrero' },
      {
        type: 'p',
        text: 'Las cesantías causadas en 2026 se consignan en el **fondo de cesantías** que elija cada trabajador, a más tardar el **14 de febrero de 2027**. La consignación tardía puede dar lugar a una sanción equivalente a un día de salario por cada día de retraso, así que no es una fecha para dejar al final.',
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Un ejemplo hipotético',
        text: 'Imagine una panadería con ocho trabajadores. En enero, la contadora paga los intereses a las cesantías junto con la nómina, pero se le pasa que uno de los empleados se cambió de fondo en noviembre. La consignación de febrero se hace al fondo antiguo y es rechazada. Si nadie revisa el rechazo, la empresa podría quedar en mora con ese trabajador aunque creía haber cumplido. Confirmar en enero el fondo de cada persona evita este tipo de sorpresas.',
      },
      { type: 'h2', id: 'vacaciones-acumuladas', text: 'Vacaciones acumuladas: organícelas antes de que se vuelvan un problema' },
      {
        type: 'p',
        text: 'Cada trabajador tiene derecho a **15 días hábiles de vacaciones remuneradas** por año de servicio. La ley permite acumularlas solo dentro de ciertos límites, y en la práctica muchas pymes descubren a fin de año trabajadores con dos o más periodos pendientes.',
      },
      {
        type: 'ul',
        items: [
          'Haga un inventario de periodos causados y no disfrutados por trabajador.',
          'Programe el disfrute con anticipación y comunícalo por escrito.',
          'Recuerde que la compensación en dinero de vacaciones tiene reglas y límites; no es una salida libre.',
          'Si da vacaciones colectivas en diciembre, deje claro a qué periodo se imputan y cómo se tratan quienes aún no cumplen el año.',
        ],
      },
      { type: 'h2', id: 'contratos-a-termino-fijo', text: 'Contratos a término fijo que vencen' },
      {
        type: 'p',
        text: 'Si tiene contratos a término fijo que terminan en enero o febrero y **no quiere renovarlos**, debe avisarlo por escrito con al menos **30 días de anticipación** a la fecha de vencimiento. Si no da el preaviso, el contrato se entiende renovado por un periodo igual al inicialmente pactado.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Revise ya los vencimientos de enero',
        text: 'Un contrato que vence el 10 de enero exige el preaviso a más tardar a comienzos de diciembre. Entre festivos y vacaciones es fácil que la fecha se pase. Haga hoy la lista de vencimientos del primer trimestre y defina qué contratos renueva.',
      },
      {
        type: 'p',
        text: 'También revisa los contratos con trabajadores que gozan de alguna protección especial (por ejemplo, embarazo o condiciones de salud), porque la no renovación en esos casos merece un análisis adicional.',
      },
      { type: 'h2', id: 'nomina-de-enero', text: 'Enero de 2027: actualice la nómina' },
      {
        type: 'p',
        text: 'A partir del 1 de enero rige el nuevo **salario mínimo** y el nuevo **auxilio de transporte**, en el valor que fije el Gobierno nacional. Antes de liquidar la primera nómina del año:',
      },
      {
        type: 'ol',
        items: [
          'Actualice en el software de nómina el salario mínimo y el auxilio de transporte con el valor oficial.',
          'Ajuste el salario de quienes ganan el mínimo y revise quiénes siguen teniendo derecho al auxilio de transporte.',
          'Verifique los salarios integrales, que tienen un piso calculado sobre el salario mínimo.',
          'Revise los aportes a seguridad social y parafiscales con las nuevas bases.',
          'Confirme que la jornada y los recargos parametrizados correspondan a las normas vigentes.',
        ],
      },
      {
        type: 'p',
        text: 'Si su empresa pactó incrementos para salarios superiores al mínimo, documente la decisión y comuníquela por escrito a cada trabajador. Para los salarios por encima del mínimo, la ley no impone un incremento automático, salvo lo que se haya pactado en contratos, convenciones o políticas internas; aun así, revise que nadie quede por debajo del nuevo mínimo después del ajuste.',
      },
      {
        type: 'p',
        text: 'Enero también es buen momento para revisar los contratos de quienes ingresaron durante 2026: que estén firmados, que el cargo y el salario coincidan con la nómina, y que los pagos no salariales estén pactados por escrito cuando corresponda. Corregir estas inconsistencias al comienzo del año es mucho más sencillo que hacerlo en medio de una reclamación o una liquidación final.',
      },
      { type: 'h2', id: 'checklist-resumido', text: 'Checklist resumido para imprimir' },
      {
        type: 'ul',
        items: [
          '**Diciembre:** prima pagada antes del 20, con desprendible y soporte firmado.',
          '**Diciembre:** dotación entregada a quienes tienen derecho.',
          '**Diciembre:** preavisos de no renovación enviados con 30 días de anticipación.',
          '**Diciembre:** inventario de vacaciones pendientes y plan de disfrute.',
          '**Enero:** salario mínimo y auxilio de transporte actualizados en la nómina.',
          '**Enero:** intereses a las cesantías pagados antes del 31.',
          '**Febrero:** cesantías consignadas en el fondo de cada trabajador antes del 14, con verificación de que no hubo rechazos.',
          '**Siempre:** soportes archivados en la carpeta de cada trabajador.',
        ],
      },
      {
        type: 'p',
        text: 'Este checklist es una guía general. Según su sector, convención colectiva o tipo de contratos pueden existir obligaciones adicionales.',
      },
    ],
    faqs: [
      {
        q: '¿Hasta cuándo se paga la prima de diciembre?',
        a: 'La segunda cuota de la prima de servicios se paga a más tardar el 20 de diciembre. Corresponde a quince días de salario por semestre trabajado, o la proporción si se trabajó menos tiempo.',
      },
      {
        q: '¿Cuál es la diferencia entre cesantías e intereses a las cesantías?',
        a: 'Las cesantías se consignan en el fondo del trabajador hasta el 14 de febrero. Los intereses, equivalentes al 12 % anual sobre ese saldo, se pagan directamente al trabajador hasta el 31 de enero.',
      },
      {
        q: '¿Qué pasa si no aviso a tiempo la no renovación de un contrato a término fijo?',
        a: 'Si el aviso no se da por escrito con al menos 30 días de anticipación, el contrato se entiende renovado por un periodo igual al pactado inicialmente.',
      },
      {
        q: '¿Cuándo debo actualizar el salario mínimo en la nómina?',
        a: 'Desde la nómina de enero, con el valor que fije el Gobierno para el nuevo año. Lo mismo aplica para el auxilio de transporte.',
      },
    ],
    related: [
      'demanda-laboral-despidos-liquidaciones',
      'reforma-laboral-nomina-jornada-recargos-horas-extras',
      'ugpp-fiscalizacion-aportes-pymes',
    ],
    cta: {
      title: '¿Su cierre laboral está en orden?',
      text: 'Agende un diagnóstico legal gratuito de 20 minutos y revisamos con usted las fechas y los soportes de su cierre de año.',
      solution: 'diagnostico-legal-gratuito',
    },
  },

  // ---------------------------------------------------------------------------
  // 3. Reforma laboral: jornada, recargos, horas extra
  // ---------------------------------------------------------------------------
  {
    slug: 'reforma-laboral-nomina-jornada-recargos-horas-extras',
    category: 'laboral',
    title: 'Reforma laboral y nómina: jornada, recargos y horas extra en 2026 y 2027',
    seoTitle: 'Reforma laboral: jornada, recargos y horas extra',
    metaDescription:
      'Jornada de 42 horas, recargo dominical gradual y trabajo nocturno desde las 7 p. m.: qué cambió en la nómina y qué debe revisar su pyme ahora.',
    excerpt:
      'Jornada máxima, recargo dominical y festivo, trabajo nocturno y horas extra: los cambios que ya impactan la nómina de su pyme y cómo ajustarla.',
    keyword: 'reforma laboral recargos nómina',
    relatedKeywords: [
      'Ley 2466 de 2025',
      'jornada laboral 42 horas',
      'recargo dominical 2026',
      'jornada nocturna 7 pm',
      'límite horas extra Colombia',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Desde el 15 de julio de 2026 la jornada máxima es de 42 horas semanales, el recargo dominical y festivo es del 90 % (y subirá al 100 % en julio de 2027) y el trabajo nocturno empieza a las 7:00 p. m. Si su software de nómina, sus turnos y sus contratos no reflejan estos cambios, es probable que esté pagando menos de lo debido.',
    body: [
      {
        type: 'p',
        text: 'La **Ley 2466 de 2025**, conocida como la reforma laboral, se sumó a la reducción gradual de la jornada que venía de la **Ley 2101 de 2021**. El resultado es una nómina que cambia por etapas: algunas reglas ya están vigentes y otras llegan en 2027. Aquí las resumimos con un enfoque práctico para pymes.',
      },
      {
        type: 'p',
        text: 'La razón por la que estos cambios importan tanto es que se aplican de forma automática. No requieren que firme nada nuevo con sus trabajadores: desde la fecha en que entran a regir, el trabajador tiene derecho a ellos. Si su nómina sigue liquidando con los parámetros anteriores, la diferencia se va acumulando cada quincena sin que nadie lo note, hasta que aparece en una liquidación final, una reclamación o una inspección.',
      },
      { type: 'h2', id: 'resumen-de-cambios', text: 'Resumen de los cambios que afectan su nómina' },
      {
        type: 'table',
        head: ['Tema', 'Regla anterior', 'Regla actual o próxima'],
        rows: [
          ['Jornada máxima semanal', '44 horas (desde julio de 2025)', '42 horas desde el 15 de julio de 2026'],
          ['Recargo dominical y festivo', '75 % antes de la reforma', '90 % desde julio de 2026 y 100 % desde julio de 2027'],
          ['Inicio del trabajo nocturno', '9:00 p. m.', '7:00 p. m. desde el 25 de diciembre de 2025'],
          ['Horas extra', 'Límites de 2 horas diarias y 12 semanales', 'Se mantienen los límites; el soporte escrito sigue siendo clave'],
        ],
      },
      { type: 'h2', id: 'jornada-maxima-semanal', text: 'Jornada máxima semanal: de 44 a 42 horas' },
      {
        type: 'p',
        text: 'La jornada máxima legal se ha reducido de forma escalonada. Para efectos de esta guía, los dos hitos recientes son:',
      },
      {
        type: 'table',
        head: ['Desde', 'Jornada máxima semanal'],
        rows: [
          ['15 de julio de 2025', '44 horas'],
          ['15 de julio de 2026', '42 horas'],
        ],
      },
      {
        type: 'p',
        text: 'La reducción **no puede traducirse en una disminución del salario**. Si un trabajador de tiempo completo pasó de 44 a 42 horas, debe seguir ganando lo mismo. Lo que cambia es el punto a partir del cual se generan horas extra y el valor de la hora ordinaria, que se usa para calcular recargos.',
      },
      {
        type: 'ul',
        items: [
          'Revise que los horarios del reglamento interno y de los contratos estén dentro del nuevo límite.',
          'Si sus turnos siguen programados a 44 horas, las dos horas adicionales podrían ser horas extra.',
          'Recalcule el valor hora en el software: dividir el salario entre una jornada mayor a la vigente subestima los recargos.',
        ],
      },
      { type: 'h2', id: 'recargo-dominical-y-festivo', text: 'Recargo dominical y festivo: aumento gradual hasta el 100 %' },
      {
        type: 'p',
        text: 'Uno de los cambios con mayor impacto en sectores como comercio, restaurantes, salud o vigilancia es el aumento del recargo por trabajar domingos y festivos, que antes era del 75 %:',
      },
      {
        type: 'table',
        head: ['Desde', 'Recargo dominical y festivo'],
        rows: [
          ['Julio de 2025', '80 %'],
          ['Julio de 2026', '90 %'],
          ['Julio de 2027', '100 %'],
        ],
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Un ejemplo hipotético',
        text: 'Imagine un restaurante en Bogotá con doce meseros que trabajan dos domingos al mes. Su software de nómina se configuró en 2024 y nadie actualizó el porcentaje del recargo dominical. Desde julio de 2026, cada domingo trabajado se estaría liquidando con un recargo inferior al vigente. La diferencia por persona parece pequeña, pero se acumula mes a mes, se refleja en prestaciones y aportes, y puede salir a la luz en una reclamación o en una liquidación final.',
      },
      {
        type: 'p',
        text: 'Planee desde ya el siguiente escalón de julio de 2027: revise el costo de sus turnos de fin de semana y si conviene reorganizar descansos compensatorios dentro de lo que permite la ley.',
      },
      { type: 'h3', id: 'trabajo-dominical-habitual-u-ocasional', text: 'Trabajo dominical habitual u ocasional' },
      {
        type: 'p',
        text: 'Además del recargo, la ley distingue entre quien trabaja domingos de forma ocasional y quien lo hace de manera habitual, y esa diferencia incide en el derecho a un descanso compensatorio remunerado. Revise cuántos domingos al mes trabaja cada persona y cómo se están otorgando los descansos, porque es un punto que suele generar diferencias en las liquidaciones.',
      },
      { type: 'h2', id: 'trabajo-nocturno-desde-las-7', text: 'Trabajo nocturno: ahora empieza a las 7:00 p. m.' },
      {
        type: 'p',
        text: 'Desde el **25 de diciembre de 2025**, el trabajo nocturno va de las **7:00 p. m. a las 6:00 a. m.** Antes empezaba a las 9:00 p. m. Esto significa que las horas entre las 7:00 y las 9:00 p. m., que antes eran diurnas, hoy se pagan con el **recargo nocturno del 35 %**.',
      },
      {
        type: 'ul',
        items: [
          'Revise los turnos de cierre en comercios, bodegas y restaurantes.',
          'Verifique que el software clasifique como nocturnas las horas desde las 7:00 p. m.',
          'Si una hora es a la vez nocturna y dominical o festiva, los recargos se combinan según las reglas legales.',
        ],
      },
      { type: 'h2', id: 'horas-extra-limites-y-autorizacion', text: 'Horas extra: límites y soporte escrito' },
      {
        type: 'p',
        text: 'Las horas extra no son ilimitadas. La regla general es que no pueden superar **2 horas diarias ni 12 horas semanales**. Además, se pagan con recargos sobre el valor de la hora ordinaria: 25 % las diurnas y 75 % las nocturnas, a los que se suma el recargo dominical o festivo cuando corresponda.',
      },
      { type: 'h3', id: 'por-que-documentar', text: 'Por qué documentarlas por escrito' },
      {
        type: 'p',
        text: 'Más allá de los trámites que exija la norma vigente, en la práctica es fundamental contar con una **autorización o solicitud escrita** de cada hora extra y un registro del tiempo efectivamente trabajado. Si el trabajador reclama horas extra no pagadas, ese registro es su principal prueba; sin él, la discusión se vuelve palabra contra palabra.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Las horas extra “habituales” son una señal de alerta',
        text: 'Si un cargo necesita horas extra todas las semanas, probablemente la jornada no está bien diseñada. Además de su costo, el exceso de horas extra puede superar los límites legales y aumentar la exposición en una inspección del Ministerio del Trabajo o en una demanda.',
      },
      { type: 'h3', id: 'trabajadores-de-direccion-y-confianza', text: 'Trabajadores de dirección y confianza' },
      {
        type: 'p',
        text: 'Ciertos cargos de dirección, confianza y manejo tienen reglas especiales de jornada. No basta con escribir “cargo de confianza” en el contrato: debe corresponder a las funciones reales. Revise estos casos con cuidado antes de excluir a alguien del pago de horas extra.',
      },
      { type: 'h2', id: 'que-hacer-ahora', text: 'Qué hacer ahora en su pyme' },
      {
        type: 'ol',
        items: [
          '**Software de nómina:** confirma jornada máxima, valor hora, porcentaje de recargo dominical y festivo vigente y franja nocturna desde las 7:00 p. m.',
          '**Turnos:** revisa la programación real de horarios, especialmente cierres, fines de semana y festivos.',
          '**Contratos y reglamento:** actualiza las cláusulas de jornada y horario que todavía hablen de 48, 47 o 44 horas.',
          '**Registro de tiempo:** implementa un control de entrada, salida y horas extra que pueda usar como prueba.',
          '**Liquidaciones:** antes de pagar una liquidación final, verifique que los recargos del periodo estén bien calculados, porque impactan prestaciones.',
          '**Presupuesto 2027:** proyecta el costo del recargo dominical al 100 % desde julio de 2027.',
        ],
      },
      {
        type: 'p',
        text: 'Un consejo práctico: tome una quincena reciente y recalcule a mano la nómina de dos o tres trabajadores que hayan laborado domingos, festivos o en horario de cierre. Compare su resultado con lo que liquidó el software. Si los valores no coinciden, ya sabe dónde empezar a revisar, y si coinciden, gana tranquilidad.',
      },
      {
        type: 'p',
        text: 'Cada empresa tiene particularidades (turnos rotativos, jornadas flexibles, trabajo por horas), por eso este artículo es una guía general y no sustituye una revisión de su nómina.',
      },
    ],
    faqs: [
      {
        q: '¿Cuál es la jornada máxima laboral en Colombia en 2026?',
        a: 'Desde el 15 de julio de 2026 la jornada máxima semanal es de 42 horas, sin que esto implique reducir el salario del trabajador.',
      },
      {
        q: '¿Cuánto es el recargo dominical en 2026?',
        a: 'Desde julio de 2026 el recargo por trabajo en domingos y festivos es del 90 %. A partir de julio de 2027 será del 100 %.',
      },
      {
        q: '¿Desde qué hora se paga el recargo nocturno?',
        a: 'Desde el 25 de diciembre de 2025, el trabajo nocturno comprende el horario entre las 7:00 p. m. y las 6:00 a. m., con un recargo del 35 % sobre la hora ordinaria.',
      },
      {
        q: '¿Cuántas horas extra puede trabajar un empleado?',
        a: 'Como regla general, máximo 2 horas extra al día y 12 a la semana. Lo recomendable es documentar por escrito cada autorización y llevar un registro del tiempo trabajado.',
      },
    ],
    related: [
      'checklist-legal-cierre-de-ano-laboral',
      'demanda-laboral-despidos-liquidaciones',
      'ugpp-fiscalizacion-aportes-pymes',
    ],
    cta: {
      title: '¿Su nómina ya refleja la reforma?',
      text: 'Revisamos recargos, jornada y liquidaciones con el Método M65 para que cada pago salga calculado con las reglas vigentes.',
      solution: 'auditoria-liquidaciones-metodo-m65',
    },
  },

  // ---------------------------------------------------------------------------
  // 4. Prestación de servicios vs. contrato laboral
  // ---------------------------------------------------------------------------
  {
    slug: 'contrato-prestacion-de-servicios-vs-laboral',
    category: 'laboral',
    title: '¿Empleado o contratista? Prestación de servicios vs. contrato laboral',
    seoTitle: 'Prestación de servicios vs. contrato laboral',
    metaDescription:
      'Horario fijo, órdenes y pago mensual igual pueden convertir a un contratista en empleado. Aprenda a identificar el contrato realidad y sus riesgos.',
    excerpt:
      'Las señales que convierten un contrato de prestación de servicios en una relación laboral, sus consecuencias y las alternativas flexibles legales.',
    keyword: 'contrato de prestación de servicios vs laboral',
    relatedKeywords: [
      'contrato realidad',
      'subordinación laboral',
      'prestación de servicios UGPP',
      'diferencia contratista y empleado',
      'tercerización laboral',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Lo que define si alguien es empleado o contratista no es el nombre del contrato, sino cómo se ejecuta en la práctica. Si la persona cumple un horario, recibe órdenes, trabaja con las herramientas de la empresa y recibe un pago fijo cada mes por una función permanente, es muy probable que exista una relación laboral, aunque hayan firmado una prestación de servicios.',
    body: [
      {
        type: 'p',
        text: 'Muchas pymes contratan por prestación de servicios para ganar flexibilidad o reducir costos. Es una figura válida cuando se usa para lo que es: un servicio independiente. El riesgo aparece cuando el contratista, en el día a día, funciona como un empleado más. Eso es lo que se conoce como **contrato realidad**.',
      },
      { type: 'h2', id: 'que-es-el-contrato-realidad', text: '¿Qué es el contrato realidad?' },
      {
        type: 'p',
        text: 'En el derecho laboral colombiano rige el principio de **primacía de la realidad sobre las formas**. Si en los hechos se reúnen los tres elementos del contrato de trabajo (prestación personal del servicio, remuneración y **subordinación**), existe un contrato laboral, sin importar lo que diga el documento firmado.',
      },
      {
        type: 'p',
        text: 'De los tres elementos, el que marca la diferencia es la subordinación: la facultad del contratante de dar órdenes, fijar horarios e imponer reglamentos de manera continuada. Un contratista independiente puede recibir instrucciones sobre el resultado esperado, pero organiza su trabajo con autonomía.',
      },
      { type: 'h2', id: 'senales-de-subordinacion', text: 'Señales de que su contratista podría ser un empleado' },
      {
        type: 'table',
        head: ['Señal', 'Contratista independiente', 'Posible relación laboral'],
        rows: [
          ['Horario', 'Organiza su propio tiempo', 'Cumple horario fijo y se le controla la asistencia'],
          ['Órdenes', 'Acuerda entregables y resultados', 'Recibe instrucciones diarias de un jefe'],
          ['Exclusividad y herramientas', 'Tiene otros clientes y usa sus medios', 'Trabaja solo para la empresa, con equipo, correo y puesto de esta'],
          ['Pago', 'Según entregables o cuentas de cobro variables', 'El mismo valor cada mes, como un salario'],
          ['Función', 'Proyecto o necesidad puntual', 'Actividad permanente y propia del negocio'],
          ['Disciplina', 'Se aplican cláusulas contractuales', 'Llamados de atención, permisos, vacaciones “autorizadas”'],
        ],
      },
      {
        type: 'p',
        text: 'Ninguna señal por sí sola define el caso, pero cuando varias se acumulan, el riesgo crece. Pedir permiso para ir al médico, aparecer en el organigrama o tener un correo corporativo con cargo de planta son detalles que suelen pesar en una discusión.',
      },
      { type: 'h3', id: 'la-prueba-esta-en-el-dia-a-dia', text: 'La prueba está en el día a día' },
      {
        type: 'p',
        text: 'En una reclamación, lo que se analiza no es solo el contrato firmado, sino los correos, los chats de trabajo, los registros de ingreso, los testimonios de compañeros y las cuentas de cobro. Un grupo de WhatsApp donde un jefe asigna tareas y exige reportes diarios puede decir más que cualquier cláusula. Por eso, la mejor protección es que la relación funcione en la práctica como lo que dice el papel.',
      },
      {
        type: 'p',
        text: 'También importa la duración. Un contratista que renueva su contrato cada pocos meses durante años, siempre para la misma labor, suele reflejar una necesidad permanente de la empresa. Eso no prueba por sí solo la relación laboral, pero sí es un indicio que se suma a los demás.',
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Un ejemplo hipotético',
        text: 'Imagine una tienda en línea que vincula a su community manager por prestación de servicios. Con el tiempo, la persona trabaja de lunes a viernes de 8 a 5 desde la oficina, usa el computador de la empresa, recibe tareas diarias del gerente comercial y le pagan el mismo valor cada mes. Si la relación termina en conflicto, esa persona podría reclamar que en realidad era empleada, y los hechos jugarían a su favor.',
      },
      { type: 'h2', id: 'consecuencias', text: 'Qué pasa si se declara un contrato realidad' },
      {
        type: 'p',
        text: 'Si un juez reconoce la existencia de una relación laboral, la empresa puede quedar obligada a pagar lo que habría correspondido a un empleado durante todo el tiempo de la vinculación, dentro de los límites de prescripción:',
      },
      {
        type: 'ul',
        items: [
          'Prestaciones sociales: cesantías, intereses, prima de servicios.',
          'Vacaciones no disfrutadas.',
          'Diferencias en aportes a pensión, salud y riesgos laborales.',
          'Indemnización por despido sin justa causa, si la terminación no se ajustó a la ley.',
          'Eventualmente, sanciones como la indemnización moratoria por no pago de salarios y prestaciones al terminar.',
        ],
      },
      { type: 'h3', id: 'la-ugpp', text: 'La UGPP también mira estos contratos' },
      {
        type: 'p',
        text: 'Además del riesgo de una demanda, la **UGPP** fiscaliza los aportes a seguridad social. Cuando encuentra contratistas que en realidad funcionan como empleados, puede exigir los aportes como si se tratara de una relación laboral, con intereses y sanciones. Por eso, el riesgo no depende solo de que el contratista reclame.',
      },
      {
        type: 'p',
        text: 'Aun cuando la relación sí sea independiente, la UGPP revisa que los contratistas coticen sobre la base correcta. Pedir y archivar cada mes la planilla de aportes del contratista antes de pagar la cuenta de cobro es una práctica sencilla que le permite demostrar que verificó su cumplimiento.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Cambiar el nombre del contrato no resuelve el problema',
        text: 'Ajustar el texto del contrato mientras la persona sigue trabajando igual no elimina el riesgo. Lo que cuenta es la realidad de la ejecución. Si hoy tiene contratistas con señales de subordinación, revise la relación completa, no solo el documento.',
      },
      { type: 'h2', id: 'prestacion-de-servicios-bien-estructurada', text: 'Cómo estructurar bien una prestación de servicios' },
      {
        type: 'p',
        text: 'La prestación de servicios sigue siendo una herramienta legítima. Para usarla bien:',
      },
      {
        type: 'ol',
        items: [
          'Defina un **objeto concreto**: un proyecto, un entregable o un servicio especializado, no “apoyar al área”.',
          'Pacte **entregables y plazos**, no horarios.',
          'Permita que el contratista use sus propios medios y atienda otros clientes.',
          'Vincule el pago a la entrega o al avance del servicio, con cuenta de cobro o factura.',
          'Verifique que el contratista cotice a seguridad social como independiente sobre la base que corresponda.',
          'Evite incluirlo en procesos disciplinarios, evaluaciones de desempeño o reglamentos internos de empleados.',
        ],
      },
      { type: 'h2', id: 'otras-opciones-flexibles', text: 'Otras opciones flexibles y legales' },
      {
        type: 'p',
        text: 'Muchas veces la prestación de servicios se usa por la idea de que contratar empleados “sale muy caro” o “es muy rígido”. Antes de asumirlo, vale la pena comparar el costo real de cada alternativa, incluido el riesgo de una reclamación. Si lo que necesita es flexibilidad, hay figuras diseñadas para eso:',
      },
      {
        type: 'ul',
        items: [
          '**Contrato laboral a término fijo u obra o labor:** da certeza sobre la duración sin desconocer derechos laborales.',
          '**Tiempo parcial:** permite vincular personas por menos horas, con salario y prestaciones proporcionales.',
          '**Tercerización con empresas especializadas:** contratar un servicio completo (por ejemplo, aseo, vigilancia o contabilidad) con un proveedor que tiene su propia autonomía técnica y administrativa. No debe usarse para suministrar personal de forma disfrazada.',
          '**Contrato de aprendizaje SENA:** una vía para vincular aprendices en formación, con reglas propias que la reforma laboral fortaleció; conviene revisarlas antes de usarla.',
        ],
      },
      { type: 'h2', id: 'como-empezar', text: 'Cómo empezar a revisar sus contratos' },
      {
        type: 'p',
        text: 'Haga una lista de todas las personas vinculadas por prestación de servicios y responda, para cada una: ¿tiene horario?, ¿recibe órdenes diarias?, ¿trabaja solo para nosotros?, ¿cobra lo mismo cada mes?, ¿su función es permanente? Las que acumulen varios “sí” son las que requieren atención prioritaria.',
      },
      {
        type: 'p',
        text: 'Con ese mapa puede decidir, caso por caso, si conviene ajustar la forma de trabajo para que la autonomía sea real, o si lo más sensato es vincular a la persona con un contrato laboral. Esta segunda opción puede parecer más costosa al principio, pero da claridad, facilita la gestión del equipo y reduce la incertidumbre frente a reclamaciones y fiscalizaciones.',
      },
      {
        type: 'p',
        text: 'Si decide formalizar a alguien, hágalo con cuidado: defina fecha de inicio, cargo y salario, y revise con asesoría cómo tratar el tiempo anterior. Este análisis es general; cada relación merece revisarse con sus documentos y hechos concretos.',
      },
    ],
    faqs: [
      {
        q: '¿Qué diferencia hay entre un contratista y un empleado?',
        a: 'La principal diferencia es la subordinación. El empleado cumple órdenes, horarios y reglamentos del empleador; el contratista presta un servicio con autonomía técnica y administrativa, enfocado en resultados.',
      },
      {
        q: '¿Qué es el contrato realidad?',
        a: 'Es el reconocimiento de que existe una relación laboral cuando en la práctica hay prestación personal, remuneración y subordinación, aunque se haya firmado otro tipo de contrato, como uno de prestación de servicios.',
      },
      {
        q: '¿Un contratista por prestación de servicios puede tener horario?',
        a: 'Puede coordinar tiempos para entregar el servicio, pero un horario fijo con control de asistencia es una de las señales más fuertes de subordinación y aumenta el riesgo de que se configure un contrato laboral.',
      },
      {
        q: '¿Qué pasa si la UGPP detecta un falso contratista?',
        a: 'La UGPP puede determinar que existía una relación laboral para efectos de aportes y exigir las cotizaciones a seguridad social con intereses y sanciones, de forma independiente a una eventual demanda del trabajador.',
      },
    ],
    related: [
      'ugpp-fiscalizacion-aportes-pymes',
      'demanda-laboral-despidos-liquidaciones',
      'abogado-de-planta-por-caso-o-suscripcion',
    ],
    cta: {
      title: 'Ordene la forma en que contrata',
      text: 'Con un plan de asesoría legal por suscripción revisamos sus contratos y relaciones de trabajo de forma continua, no solo cuando surge un problema.',
      solution: 'planes',
    },
  },

  // ---------------------------------------------------------------------------
  // 5. IVA en pymes
  // ---------------------------------------------------------------------------
  {
    slug: 'iva-pymes-errores-tributarios-dian',
    category: 'tributario',
    title: 'IVA en pymes: errores tributarios frecuentes ante la DIAN',
    seoTitle: 'IVA en pymes: errores tributarios ante la DIAN',
    metaDescription:
      'Responsable o no responsable de IVA, excluidos vs. exentos, facturación electrónica y declaraciones tardías: errores frecuentes y cómo prevenirlos.',
    excerpt:
      'Qué define si es responsable de IVA, la diferencia entre excluidos y exentos, la facturación electrónica y los errores que más revisa la DIAN.',
    keyword: 'IVA pymes Colombia',
    relatedKeywords: [
      'responsable de IVA',
      'no responsable de IVA',
      'bienes excluidos y exentos',
      'sanción por extemporaneidad',
      'facturación electrónica DIAN',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Los errores de IVA más comunes en pymes son clasificarse mal como responsable o no responsable, confundir bienes excluidos con exentos, facturar sin cumplir los requisitos de la facturación electrónica y declarar tarde. Todos tienen consecuencias económicas, pero la mayoría se previene con una revisión periódica junto con su contador.',
    body: [
      {
        type: 'p',
        text: 'El IVA es un impuesto que su empresa recauda en nombre del Estado: lo cobra al cliente, descuenta el que pagó en sus compras y entrega la diferencia a la DIAN. Por eso los errores en IVA suelen doler doble: puede terminar pagando de su bolsillo un impuesto que no cobró o perdiendo descuentos a los que tenía derecho.',
      },
      {
        type: 'p',
        text: 'La buena noticia es que la mayoría de estos errores no surgen de temas complejos, sino de detalles operativos: un RUT sin actualizar, una tarifa mal configurada o una fecha que se pasó. A continuación repasamos los puntos que más conviene vigilar.',
      },
      { type: 'h2', id: 'responsable-o-no-responsable', text: '¿Es responsable o no responsable de IVA?' },
      {
        type: 'p',
        text: 'Ser **responsable de IVA** significa que debe cobrarlo en sus ventas gravadas, facturar, declarar y pagar. La categoría de **no responsable** existe principalmente para ciertas **personas naturales** comerciantes, artesanos o prestadores de servicios con operaciones pequeñas que cumplen todos los requisitos de la ley.',
      },
      {
        type: 'p',
        text: 'En términos generales, para ser no responsable una persona natural debe cumplir simultáneamente condiciones como:',
      },
      {
        type: 'ul',
        items: [
          'Que sus ingresos brutos del año anterior y del año en curso no superen el tope legal.',
          'Tener como máximo un establecimiento de comercio.',
          'No ser usuario aduanero ni desarrollar actividades bajo franquicias, concesiones o similares en los términos de la ley.',
          'Que sus contratos con un mismo cliente y sus consignaciones bancarias no superen los límites legales.',
        ],
      },
      {
        type: 'p',
        text: 'Esos topes se expresan en **UVT** (unidad de valor tributario), cuyo valor cambia cada año, así que la cifra en pesos se actualiza anualmente. Las **sociedades** (S.A.S., limitadas, etc.) que venden bienes o servicios gravados, por regla general, son responsables de IVA.',
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Un ejemplo hipotético',
        text: 'Imagine un diseñador gráfico, persona natural, que empezó el año como no responsable. En octubre firma un contrato grande con un cliente corporativo que, por su valor, supera el límite legal para un solo contrato. Desde ese momento puede quedar obligado a inscribirse como responsable, actualizar el RUT y empezar a facturar con IVA. Si no lo hace, la DIAN podría exigirle el impuesto que debió cobrar, aunque nunca lo haya recibido del cliente.',
      },
      { type: 'h2', id: 'excluidos-vs-exentos', text: 'Excluidos vs. exentos: no son lo mismo' },
      {
        type: 'p',
        text: 'Ambos implican que el cliente no paga IVA, pero el efecto para su empresa es muy distinto:',
      },
      {
        type: 'table',
        head: ['Aspecto', 'Excluidos', 'Exentos'],
        rows: [
          ['¿Están gravados con IVA?', 'No, están por fuera del impuesto', 'Sí, pero con tarifa del 0 %'],
          ['¿Debe declarar IVA por ellos?', 'Por regla general, no', 'Sí, es responsable'],
          ['¿Puede descontar el IVA de sus compras?', 'No; ese IVA se vuelve costo o gasto', 'Sí, e incluso pedir devolución en ciertos casos'],
          ['Riesgo típico', 'Descontar IVA que no se podía descontar', 'Tratarlos como excluidos y perder descuentos'],
        ],
      },
      {
        type: 'p',
        text: 'Clasificar un producto en la categoría equivocada afecta toda la cadena: el precio, la factura, la declaración y su flujo de caja. La lista de bienes y servicios de cada categoría está en el Estatuto Tributario y cambia con las reformas, por lo que conviene revisarla con su contador.',
      },
      {
        type: 'p',
        text: 'Un caso típico es la empresa que vende productos con distintas tarifas (algunos gravados al 19 %, otros al 5 %, otros excluidos) y parametriza su sistema de facturación con una sola tarifa para todo. El error se repite en cada venta y, al cierre del periodo, la declaración refleja un impuesto distinto al que correspondía. Revisar el catálogo de productos con su tarifa es un ejercicio sencillo que evita muchos ajustes posteriores.',
      },
      { type: 'h2', id: 'facturacion-electronica', text: 'Facturación electrónica: quién debe facturar y qué revisar' },
      {
        type: 'p',
        text: 'Por regla general, están obligados a expedir **factura electrónica** los responsables de IVA y otros contribuyentes que la DIAN señala, incluidas la mayoría de las sociedades. Algunos sujetos no están obligados, pero pueden elegir hacerlo. Además, cuando compras a personas no obligadas a facturar, en muchos casos debe generar el **documento soporte** para poder deducir ese costo.',
      },
      {
        type: 'ul',
        items: [
          'Verifique que su resolución de numeración esté vigente y no se haya agotado el rango.',
          'Confirme que cada factura sea **validada por la DIAN** antes o al momento de entregarla.',
          'Revise que la tarifa de IVA aplicada corresponda al producto o servicio.',
          'Emita notas crédito para anular o corregir, en lugar de “borrar” facturas.',
          'Genere el documento soporte en compras a no obligados a facturar.',
        ],
      },
      {
        type: 'p',
        text: 'Recuerde que la factura electrónica no es solo un requisito formal: es la información que la DIAN recibe en tiempo real sobre sus ventas. Lo que facture será el punto de partida para comparar con lo que declare.',
      },
      { type: 'h2', id: 'declarar-tarde', text: 'Declarar tarde: sanción e intereses' },
      {
        type: 'p',
        text: 'La declaración de IVA se presenta con la **periodicidad** que corresponda a su empresa (bimestral o cuatrimestral, según sus ingresos) y en las fechas del calendario tributario, que dependen del NIT. Presentarla después del plazo tiene dos efectos:',
      },
      {
        type: 'ol',
        items: [
          '**Sanción por extemporaneidad:** se calcula como un porcentaje del impuesto a cargo por cada mes o fracción de retraso, con topes legales.',
          '**Intereses moratorios:** se causan sobre el impuesto no pagado a tiempo, día a día, a la tasa que certifica la autoridad.',
        ],
      },
      {
        type: 'p',
        text: 'La sanción es menor si la declara por su cuenta antes de que la DIAN le emplace a hacerlo, y la ley contempla reducciones en ciertos supuestos. En otras palabras: si se le pasó una fecha, lo más conveniente suele ser regularizar cuanto antes, en lugar de esperar a que llegue un requerimiento.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Declarar sin pagar también tiene consecuencias',
        text: 'En el caso del IVA, presentar la declaración sin el pago puede dejarla sin efecto en ciertos supuestos, y los valores recaudados y no consignados pueden tener consecuencias que van más allá de lo económico. Si tiene problemas de caja, busque asesoría antes del vencimiento, no después.',
      },
      { type: 'h2', id: 'errores-que-encuentra-la-dian', text: 'Errores que la DIAN suele detectar' },
      {
        type: 'p',
        text: 'La DIAN cruza información de facturación electrónica, información exógena, bancos y terceros. Por eso, inconsistencias que antes pasaban desapercibidas hoy son más visibles. Los errores más frecuentes son:',
      },
      {
        type: 'ul',
        items: [
          'Ingresos declarados que no coinciden con lo facturado electrónicamente.',
          'IVA descontable soportado en facturas que no cumplen requisitos o de proveedores inexistentes.',
          'Descontar IVA de compras relacionadas con operaciones excluidas.',
          'No declarar en un periodo, aun sin movimientos, cuando la obligación lo exige.',
          'RUT desactualizado: actividad económica, responsabilidades o dirección incorrectas.',
          'Personas naturales que superaron los topes y siguen actuando como no responsables.',
        ],
      },
      { type: 'h2', id: 'como-prevenir', text: 'Cómo prevenir estos errores con su contador' },
      {
        type: 'p',
        text: 'El cumplimiento tributario es un trabajo en equipo. En AVENZA LEX trabajamos con **contadores aliados** y revisamos el cumplimiento **junto con el contador de su empresa**: él lleva la contabilidad y las declaraciones, y nosotros aportamos la mirada legal sobre contratos, facturación, riesgos y respuesta a requerimientos.',
      },
      {
        type: 'ul',
        items: [
          'Revise al menos una vez al año su condición frente al IVA y actualice el RUT si cambió.',
          'Mantenga un calendario tributario con alertas antes de cada vencimiento.',
          'Concilie mensualmente facturación electrónica, contabilidad y bancos.',
          'Valide a sus proveedores antes de tomar como descontable el IVA que le facturan.',
          'Responda los requerimientos de la DIAN dentro del plazo y con soporte técnico y legal.',
        ],
      },
      {
        type: 'p',
        text: 'Este contenido es información general y no reemplaza la asesoría tributaria sobre su situación particular.',
      },
    ],
    faqs: [
      {
        q: '¿Qué significa ser no responsable de IVA?',
        a: 'Que no debe cobrar ni declarar IVA en sus ventas. Aplica principalmente a ciertas personas naturales con operaciones pequeñas que cumplen al mismo tiempo todos los requisitos legales, cuyos topes se expresan en UVT y cambian cada año.',
      },
      {
        q: '¿Cuál es la diferencia entre bienes excluidos y exentos de IVA?',
        a: 'Los excluidos están por fuera del impuesto y no permiten descontar el IVA de las compras. Los exentos están gravados a tarifa 0 %, obligan a declarar y permiten descontar el IVA pagado, e incluso pedir devolución en ciertos casos.',
      },
      {
        q: '¿Qué pasa si presento tarde la declaración de IVA?',
        a: 'Debe liquidar una sanción por extemporaneidad, calculada como un porcentaje del impuesto por cada mes o fracción de retraso, y pagar intereses moratorios sobre el impuesto no pagado a tiempo.',
      },
      {
        q: '¿Quién está obligado a facturar electrónicamente?',
        a: 'Por regla general, los responsables de IVA y otros contribuyentes que señala la DIAN, entre ellos la mayoría de las sociedades. Conviene confirmar su situación concreta con su contador.',
      },
    ],
    related: [
      'responsabilidad-gerente-administradores',
      'clausulas-contrato-proveedores',
      'abogado-de-planta-por-caso-o-suscripcion',
    ],
    cta: {
      title: '¿Tiene dudas sobre su cumplimiento tributario?',
      text: 'Agende un diagnóstico legal gratuito de 20 minutos y revisamos con usted, y con su contador, los puntos de riesgo de su empresa.',
      solution: 'diagnostico-legal-gratuito',
    },
  },
];
