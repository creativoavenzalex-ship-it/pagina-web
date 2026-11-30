import type { Article } from '../types';

export const articlesPart3: Article[] = [
  // 10. Registro de marca
  {
    slug: 'registro-de-marca-colombia-paso-a-paso',
    category: 'propiedad-intelectual',
    title: 'Registro de marca en Colombia: paso a paso para proteger el nombre de tu negocio',
    seoTitle: 'Registro de marca en Colombia: paso a paso',
    metaDescription:
      'Cómo registrar tu marca ante la SIC: búsqueda de antecedentes, clases de Niza, solicitud, publicación, oposiciones y concesión por 10 años renovables.',
    excerpt:
      'Antes de invertir en logo, empaques y redes, conoce cómo registrar tu marca ante la SIC y convertir el nombre de tu negocio en un activo protegido.',
    keyword: 'registro de marca Colombia',
    relatedKeywords: [
      'cómo registrar una marca en Colombia',
      'registro de marca SIC',
      'clasificación de Niza',
      'oposición de marca',
      'renovación de marca',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Registrar una marca en Colombia se hace ante la **Superintendencia de Industria y Comercio (SIC)** y, en términos generales, sigue cinco pasos: buscar antecedentes, elegir las clases de productos o servicios, radicar la solicitud, superar la publicación y posibles oposiciones, y obtener la concesión. Una vez concedido, el registro te da derecho exclusivo de uso por **10 años renovables** en el territorio colombiano.',
    body: [
      { type: 'h2', id: 'por-que-registrar', text: 'Por qué registrar tu marca antes de crecer' },
      {
        type: 'p',
        text: 'Muchas pymes invierten en logo, página web, empaques, avisos y pauta digital antes de verificar si el nombre se puede proteger. El problema aparece cuando el negocio ya es conocido: si otra persona registró primero un signo igual o parecido para productos o servicios relacionados, puede pedirte que dejes de usarlo. En Colombia, como regla general, el derecho exclusivo sobre una marca nace del **registro**, no del simple uso.',
      },
      {
        type: 'p',
        text: 'Registrar la marca no es un trámite decorativo. Es la forma de convertir el nombre que construiste con esfuerzo en un **activo de la empresa**: algo que puedes licenciar, aportar a una sociedad, franquiciar o incluso vender.',
      },
      { type: 'h2', id: 'paso-1-busqueda-antecedentes', text: 'Paso 1: busca antecedentes antes de invertir en el nombre' },
      {
        type: 'p',
        text: 'El primer paso es revisar si ya existen marcas registradas o solicitadas que sean idénticas o similares a la tuya. La SIC dispone de bases de datos públicas para consultar antecedentes marcarios. La búsqueda no debe limitarse a coincidencias exactas: la autoridad analiza el parecido **fonético, visual y conceptual**, y también la relación entre los productos o servicios.',
      },
      {
        type: 'ul',
        items: [
          'Busca el nombre completo y sus variaciones (con y sin tildes, espacios, plurales o letras cambiadas).',
          'Revisa marcas que suenen parecido aunque se escriban distinto.',
          'Verifica si el signo es demasiado genérico o descriptivo, porque eso puede impedir el registro.',
          'Consulta también nombres comerciales y dominios que ya estén en uso en tu sector.',
        ],
      },
      {
        type: 'callout',
        tone: 'info',
        title: 'Un nombre fuerte se protege mejor',
        text: 'Los signos inventados o con poca relación directa con el producto suelen tener más probabilidad de registro que los que solo describen lo que vendes. «Panadería Deliciosa» es difícil de proteger; un nombre distintivo, mucho más fácil.',
      },
      { type: 'h2', id: 'paso-2-clases-de-niza', text: 'Paso 2: elige las clases de Niza correctas' },
      {
        type: 'p',
        text: 'Las marcas se registran para productos o servicios concretos, organizados según la **Clasificación Internacional de Niza**, que agrupa todo en 45 clases: de la 1 a la 34 corresponden a productos y de la 35 a la 45 a servicios. Tu protección cubre las clases que solicites, por eso esta elección es estratégica.',
      },
      {
        type: 'table',
        head: ['Tipo de negocio', 'Clases que suelen revisarse (orientativo)'],
        rows: [
          ['Restaurante o cafetería', 'Clase 43 (servicios de restauración) y, si vendes productos empacados, clases 29, 30 o 32'],
          ['Marca de ropa', 'Clase 25 (prendas de vestir) y clase 35 si tienes tienda o comercio electrónico'],
          ['Software o aplicación', 'Clase 9 (software descargable) y clase 42 (servicios tecnológicos)'],
          ['Consultoría o asesoría', 'Clase 35 (gestión de negocios) o la clase propia del servicio profesional'],
          ['Cosméticos', 'Clase 3 (cosméticos) y clase 35 si los comercializas en tienda propia'],
        ],
      },
      {
        type: 'p',
        text: 'Piensa en lo que vendes hoy y en lo que planeas vender en los próximos años. Ampliar después implica una nueva solicitud y, si alguien se adelanta en esa clase, puedes perder la oportunidad.',
      },
      { type: 'h2', id: 'paso-3-solicitud-ante-la-sic', text: 'Paso 3: radica la solicitud ante la SIC' },
      {
        type: 'p',
        text: 'La solicitud se presenta ante la SIC, normalmente por medios electrónicos. En ella se identifica al titular (persona natural o empresa), se describe el signo, se adjunta el logo si la marca es mixta o figurativa y se indican los productos o servicios por clase. Con la radicación se paga la tasa oficial, cuyo valor **publica la SIC cada año** y varía según el número de clases y otros factores.',
      },
      {
        type: 'h3',
        id: 'quien-debe-ser-titular',
        text: '¿A nombre de quién registrar la marca?',
      },
      {
        type: 'p',
        text: 'Si la marca identifica el negocio de una sociedad, lo usual es que el titular sea **la empresa** y no uno de sus socios. Registrarla a nombre personal puede generar discusiones cuando hay cambios en la sociedad, entrada de inversionistas o separación de socios. Si ya está a nombre de una persona, existen mecanismos para transferirla, como la cesión.',
      },
      { type: 'h2', id: 'paso-4-publicacion-y-oposiciones', text: 'Paso 4: publicación en la Gaceta y posibles oposiciones' },
      {
        type: 'p',
        text: 'Si la solicitud cumple los requisitos de forma, la SIC la publica en la **Gaceta de la Propiedad Industrial**. A partir de la publicación se abre un plazo para que terceros que se consideren afectados presenten oposición, por ejemplo, el titular de una marca parecida.',
      },
      {
        type: 'ul',
        items: [
          'Si nadie se opone, la SIC hace el examen de fondo para decidir si el signo es registrable.',
          'Si hay oposición, tendrás la oportunidad de responder con argumentos y pruebas.',
          'La SIC también puede negar de oficio si encuentra que el signo es descriptivo, genérico o confundible.',
          'Contra la decisión proceden recursos dentro de los términos legales.',
        ],
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagina una empresa de snacks saludables que lleva dos años vendiendo en tiendas y redes con un nombre que nunca registró. Cuando decide abrir distribución en cadenas, un tercero que había registrado un nombre muy parecido en la misma clase le envía un requerimiento. La empresa tendría que negociar, litigar o cambiar nombre, logo, cuentas en redes y empaques ya impresos. Si hubiera hecho la búsqueda y la solicitud al comienzo, habría detectado el conflicto cuando cambiar costaba poco.',
      },
      { type: 'h2', id: 'paso-5-concesion-y-renovacion', text: 'Paso 5: concesión por 10 años y renovación' },
      {
        type: 'p',
        text: 'Si la SIC aprueba la solicitud, concede el registro por **10 años**, contados desde la fecha de concesión, renovables por periodos iguales. La renovación se solicita dentro de los últimos meses antes del vencimiento, y la norma andina prevé además un periodo de gracia posterior. Conviene agendar la fecha desde el día uno para no depender de la memoria.',
      },
      {
        type: 'p',
        text: 'Ten en cuenta que una marca registrada debe **usarse**. Si pasa un periodo prolongado sin uso en el mercado, un tercero interesado puede pedir su cancelación. Guarda facturas, publicidad y fotos de productos que demuestren el uso real.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Cuidado con las comunicaciones no oficiales',
        text: 'Es común que los titulares reciban mensajes o cobros de entidades que no son la SIC ofreciendo «publicaciones» o «registros internacionales». Verifica siempre que cualquier comunicación provenga de la autoridad o de tu asesor antes de pagar.',
      },
      { type: 'h2', id: 'marca-como-activo', text: 'Tu marca como activo: licencias, franquicias y venta' },
      {
        type: 'p',
        text: 'Una marca registrada tiene valor económico y jurídico. Con el registro puedes:',
      },
      {
        type: 'ul',
        items: [
          '**Licenciarla**: autorizar a un tercero a usarla a cambio de regalías, sin perder la titularidad.',
          '**Franquiciar** tu modelo de negocio, porque la marca es la base de cualquier franquicia.',
          '**Cederla o venderla**, por ejemplo, en la venta del negocio o la entrada de un inversionista.',
          '**Defenderla** frente a quien use un signo confundible, con acciones administrativas o judiciales.',
          'Incluirla en la valoración de la empresa y en due diligence de inversionistas.',
        ],
      },
      {
        type: 'p',
        text: 'Lo que no está registrado es mucho más difícil de negociar. Un comprador o franquiciado cuidadoso difícilmente pagará por un nombre que otro puede reclamar. Por eso, en procesos de inversión o venta, una de las primeras preguntas suele ser si la marca está registrada, a nombre de quién y en qué clases.',
      },
      {
        type: 'h3',
        id: 'checklist-rapido',
        text: 'Checklist rápido antes de lanzar un nombre',
      },
      {
        type: 'ol',
        items: [
          'Búsqueda de antecedentes fonéticos, visuales y conceptuales.',
          'Definición de clases actuales y de expansión.',
          'Decisión sobre el titular (empresa o persona).',
          'Radicación de la solicitud y seguimiento de la Gaceta.',
          'Calendario de renovación y archivo de pruebas de uso.',
        ],
      },
      {
        type: 'p',
        text: 'Este contenido es información general. Cada marca tiene particularidades que conviene revisar con un abogado antes de radicar, especialmente la elección de clases y el análisis de riesgo frente a marcas previas.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta registrar una marca en Colombia?',
        a: 'La SIC publica cada año las tasas oficiales, que dependen principalmente del número de clases y del tipo de solicitante. A eso se suman los honorarios de asesoría si decides contratarla. Consulta siempre la tarifa vigente en la SIC antes de radicar.',
      },
      {
        q: '¿Cuánto tarda el registro de una marca?',
        a: 'Depende de si hay oposiciones o requerimientos. Un trámite sin contratiempos suele tomar varios meses; con oposición o recursos puede extenderse más. Por eso conviene iniciarlo antes del lanzamiento.',
      },
      {
        q: '¿Registrar la empresa en Cámara de Comercio protege la marca?',
        a: 'No. La matrícula mercantil registra la razón social para efectos comerciales, pero no otorga derecho exclusivo sobre una marca. La protección marcaria se obtiene con el registro ante la SIC.',
      },
      {
        q: '¿Mi marca registrada en Colombia me protege en otros países?',
        a: 'No automáticamente. La protección es territorial. Si planeas exportar o abrir operación en otro país, debes evaluar el registro en ese territorio o mecanismos internacionales de solicitud.',
      },
    ],
    related: [
      'clausulas-contrato-proveedores',
      'abogado-de-planta-por-caso-o-suscripcion',
      'proteccion-datos-personales-whatsapp-formularios',
    ],
    cta: {
      title: '¿Tu marca ya está protegida?',
      text: 'Agenda tu diagnóstico legal gratuito de 20 minutos y revisamos contigo el estado de tu nombre y las clases que te conviene registrar.',
      solution: 'diagnostico-legal-gratuito',
    },
  },

  // 11. Protección de datos
  {
    slug: 'proteccion-datos-personales-whatsapp-formularios',
    category: 'proteccion-de-datos',
    title: 'Protección de datos personales en tu pyme: WhatsApp, formularios y bases de clientes',
    seoTitle: 'Protección de datos en pymes: WhatsApp y formularios',
    metaDescription:
      'Qué exige la Ley 1581 de 2012 a tu pyme: autorización, política de tratamiento, aviso de privacidad, RNBD y plazos para responder consultas y reclamos.',
    excerpt:
      'Listas de difusión, formularios web y bases de clientes: lo que exige la Ley 1581 de 2012 para hacer marketing con tranquilidad y generar confianza.',
    keyword: 'protección de datos personales pymes',
    relatedKeywords: [
      'Ley 1581 de 2012',
      'autorización de tratamiento de datos',
      'política de tratamiento de datos',
      'aviso de privacidad',
      'RNBD SIC',
      'WhatsApp marketing datos personales',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Si tu pyme recoge nombres, teléfonos o correos por WhatsApp, formularios web o en el punto de venta, está tratando datos personales y debe cumplir la **Ley 1581 de 2012**. En la práctica, eso significa obtener **autorización previa** del titular, tener una **política de tratamiento** publicada, informar con un **aviso de privacidad**, registrar las bases en el RNBD cuando aplique y responder a tiempo las consultas y reclamos.',
    body: [
      { type: 'h2', id: 'que-dice-la-ley', text: 'Qué dice la ley en términos simples' },
      {
        type: 'p',
        text: 'El régimen general de protección de datos en Colombia está en la **Ley 1581 de 2012** y su reglamentación, el **Decreto 1377 de 2013**, hoy compilado en el **Decreto 1074 de 2015** (Decreto Único Reglamentario del Sector Comercio, Industria y Turismo). La autoridad que vigila su cumplimiento es la **Superintendencia de Industria y Comercio (SIC)**.',
      },
      {
        type: 'p',
        text: 'Un dato personal es cualquier información que permita identificar a una persona natural: nombre, cédula, celular, correo, dirección, fotos o incluso el historial de compras asociado a alguien. Tu empresa actúa como **responsable del tratamiento** cuando decide para qué y cómo usa esos datos.',
      },
      {
        type: 'table',
        head: ['Obligación', 'Qué implica para tu pyme'],
        rows: [
          ['Autorización previa', 'Pedir permiso al titular antes de recoger y usar sus datos, de forma que puedas demostrarlo después'],
          ['Política de tratamiento', 'Documento publicado que explica qué datos usas, para qué, y cómo ejercer los derechos'],
          ['Aviso de privacidad', 'Texto breve en el momento de la recolección que informa la finalidad y dónde consultar la política'],
          ['Registro en el RNBD', 'Inscribir las bases de datos ante la SIC si tu empresa está obligada'],
          ['Atención de derechos', 'Canal y procedimiento para consultas, actualizaciones, rectificaciones y supresiones'],
        ],
      },
      { type: 'h2', id: 'autorizacion-previa', text: 'La autorización previa: el punto de partida' },
      {
        type: 'p',
        text: 'Antes de usar los datos de alguien, necesitas su autorización **previa, expresa e informada**. Puede obtenerse por escrito, de forma oral o mediante conductas inequívocas que permitan concluir que la persona aceptó, pero siempre debes poder **probarla**. Además, el titular debe saber para qué se usarán sus datos: no basta con «acepto términos».',
      },
      {
        type: 'h3',
        id: 'finalidades-claras',
        text: 'Finalidades claras y separadas',
      },
      {
        type: 'p',
        text: 'Si vas a usar los datos para facturar y además para enviar promociones, dilo. Lo recomendable es que el cliente pueda aceptar el uso comercial de manera independiente del uso necesario para prestar el servicio. Para datos sensibles (salud, biometría, orientación, entre otros) y datos de menores, las reglas son más estrictas.',
      },
      { type: 'h2', id: 'whatsapp-y-formularios', text: 'WhatsApp, listas de difusión y formularios web' },
      {
        type: 'p',
        text: 'Aquí es donde más pymes se equivocan, casi siempre de buena fe. Dos situaciones frecuentes:',
      },
      {
        type: 'ul',
        items: [
          '**Listas de difusión sin consentimiento**: agregar a todos los contactos del celular de ventas a una lista de promociones porque alguna vez escribieron preguntando un precio. Haber escrito no equivale a autorizar mensajes comerciales.',
          '**Formularios sin autorización**: formularios de contacto, landing pages o encuestas que piden nombre, correo y celular sin casilla de autorización ni enlace a la política.',
          '**Bases compradas o heredadas**: listados de terceros cuyo origen y autorizaciones no puedes demostrar.',
          '**Datos compartidos sin control**: archivos de clientes que circulan por correo o chats personales de empleados.',
        ],
      },
      {
        type: 'h3',
        id: 'como-hacerlo-bien-en-whatsapp',
        text: 'Cómo hacerlo bien en WhatsApp',
      },
      {
        type: 'ol',
        items: [
          'En el primer contacto, envía un mensaje breve con el aviso de privacidad y el enlace a tu política.',
          'Pide una respuesta expresa para recibir promociones (por ejemplo, responder «SÍ»).',
          'Guarda evidencia de esa aceptación (captura, registro en tu CRM o exportación del chat).',
          'Ofrece una forma sencilla de darse de baja y respétala.',
          'Usa una cuenta corporativa, no el celular personal de un vendedor.',
        ],
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagina una empresa de muebles que publica una pauta en redes con un formulario para «cotizar gratis». Recibe cientos de registros y luego envía campañas por WhatsApp a todos. Algunos destinatarios se molestan y uno presenta una queja ante la SIC preguntando de dónde salió su número. Si el formulario hubiera tenido una casilla de autorización con finalidades claras, un enlace a la política y un registro de cada aceptación, la empresa podría demostrar que actuó con permiso y responder la queja con tranquilidad.',
      },
      { type: 'h2', id: 'politica-y-aviso', text: 'Política de tratamiento y aviso de privacidad' },
      {
        type: 'p',
        text: 'La **política de tratamiento de datos** es el documento base. Debe estar escrita en lenguaje claro, publicada (por ejemplo, en tu página web) e incluir, entre otros: identificación del responsable, finalidades, derechos de los titulares, área encargada de atender solicitudes, procedimiento para ejercer los derechos y fecha de vigencia.',
      },
      {
        type: 'p',
        text: 'El **aviso de privacidad** es la versión corta que se muestra al momento de recoger los datos: debajo del formulario, en el mensaje inicial de WhatsApp o en un cartel en el punto de venta. Informa quién trata los datos, para qué y dónde consultar la política completa.',
      },
      { type: 'h2', id: 'registro-rnbd', text: 'Registro Nacional de Bases de Datos (RNBD)' },
      {
        type: 'p',
        text: 'El **RNBD** es el directorio público de bases de datos administrado por la SIC. No todas las empresas están obligadas a inscribirse: en términos generales, deben hacerlo las sociedades y entidades sin ánimo de lucro que superen el **umbral de activos totales vigente** fijado por la reglamentación (expresado en UVT), además de las personas jurídicas de naturaleza pública. Si tu empresa crece y supera ese umbral, el registro se vuelve obligatorio y debe mantenerse actualizado.',
      },
      {
        type: 'p',
        text: 'Aunque tu pyme no esté obligada a registrar sus bases, **sí debe cumplir** las demás obligaciones: autorización, política, aviso, seguridad y atención de derechos.',
      },
      {
        type: 'h3',
        id: 'seguridad-de-la-informacion',
        text: 'Seguridad básica de la información',
      },
      {
        type: 'p',
        text: 'La ley también te exige adoptar medidas para evitar la pérdida, el acceso no autorizado o el uso indebido de los datos. Para una pyme, eso suele empezar por acciones sencillas:',
      },
      {
        type: 'ul',
        items: [
          'Limitar quién tiene acceso a cada base de datos según su cargo.',
          'Usar contraseñas robustas y doble factor en el CRM, el correo y las cuentas de WhatsApp Business.',
          'Retirar accesos el mismo día en que un empleado sale de la empresa.',
          'Incluir cláusulas de confidencialidad y tratamiento de datos en contratos con empleados y proveedores que manejan información de clientes.',
        ],
      },
      { type: 'h2', id: 'consultas-y-reclamos', text: 'Cómo responder consultas y solicitudes de supresión' },
      {
        type: 'p',
        text: 'Los titulares pueden pedir conocer qué datos tienes, actualizarlos, rectificarlos, revocar la autorización o solicitar la supresión. La ley fija plazos concretos:',
      },
      {
        type: 'table',
        head: ['Tipo de solicitud', 'Plazo general de respuesta'],
        rows: [
          ['Consulta (qué datos tienes y cómo los usas)', '10 días hábiles, prorrogables en los casos y términos que prevé la ley'],
          ['Reclamo (corrección, actualización, supresión o revocatoria)', '15 días hábiles, prorrogables en los casos y términos que prevé la ley'],
        ],
      },
      {
        type: 'ul',
        items: [
          'Define un correo o canal único para recibir estas solicitudes.',
          'Designa a una persona o área responsable de responderlas.',
          'Lleva un registro de fecha de recepción, respuesta y acciones tomadas.',
          'Si te piden suprimir los datos, verifica si existe un deber legal o contractual de conservarlos (por ejemplo, información contable) y explícalo en la respuesta.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'No ignores una solicitud',
        text: 'Dejar sin respuesta una consulta o un reclamo dentro del plazo es una de las causas más comunes de quejas ante la SIC. Una respuesta oportuna y clara suele resolver la mayoría de los casos sin que escalen.',
      },
      { type: 'h2', id: 'beneficio-confianza', text: 'El beneficio: marketing con tranquilidad y clientes que confían' },
      {
        type: 'p',
        text: 'Cumplir la ley de datos no es un freno para vender. Al contrario: una base construida con autorización es una base de **mejor calidad**, con personas que sí quieren saber de ti. Además, mostrar que cuidas la información de tus clientes genera confianza, algo que pesa cada vez más en la decisión de compra y en las negociaciones con empresas grandes que exigen a sus proveedores cumplir estas normas.',
      },
      {
        type: 'p',
        text: 'Este artículo es información general. La adecuación concreta depende del tipo de datos que manejas, tus canales y el tamaño de tu empresa.',
      },
    ],
    faqs: [
      {
        q: '¿Necesito autorización para escribirle por WhatsApp a un cliente que ya me compró?',
        a: 'Para gestionar la compra (entrega, garantía, facturación) normalmente existe una relación que lo justifica. Para enviarle promociones o publicidad, lo recomendable es contar con su autorización expresa para esa finalidad comercial.',
      },
      {
        q: '¿Mi pyme tiene que registrar sus bases de datos en el RNBD?',
        a: 'Solo si cumple los criterios de la reglamentación, principalmente superar el umbral de activos totales vigente o ser persona jurídica de naturaleza pública. Aunque no estés obligado al registro, debes cumplir las demás obligaciones de la Ley 1581 de 2012.',
      },
      {
        q: '¿Qué debe tener un formulario web para cumplir la ley?',
        a: 'Como mínimo, un aviso de privacidad breve, un enlace a la política de tratamiento, una casilla de autorización no marcada por defecto con finalidades claras y un mecanismo para guardar evidencia de la aceptación.',
      },
      {
        q: '¿Puedo usar una base de datos comprada?',
        a: 'Solo si puedes verificar que los titulares autorizaron que sus datos fueran compartidos y usados para tu finalidad. Si no puedes demostrar ese origen, usar la base implica un riesgo alto.',
      },
    ],
    related: [
      'registro-de-marca-colombia-paso-a-paso',
      'abogado-de-planta-por-caso-o-suscripcion',
      'clausulas-contrato-proveedores',
    ],
    cta: {
      title: '¿Tus formularios y canales de WhatsApp están en regla?',
      text: 'Agenda tu diagnóstico legal gratuito de 20 minutos y revisamos contigo cómo recoges y usas los datos de tus clientes.',
      solution: 'diagnostico-legal-gratuito',
    },
  },

  // 12. Cobro de cartera
  {
    slug: 'cobro-de-cartera-cliente-no-paga',
    category: 'comercial-y-contratos',
    title: 'Cobro de cartera: qué hacer cuando un cliente no te paga',
    seoTitle: 'Cobro de cartera: qué hacer si un cliente no paga',
    metaDescription:
      'Ruta para recuperar cartera antes de demandar: revisa soportes, envía requerimiento escrito, firma acuerdo de pago, cobro prejurídico y proceso ejecutivo.',
    excerpt:
      'Antes de demandar hay una ruta ordenada para recuperar lo que te deben: soportes, requerimiento, acuerdo de pago, cobro prejurídico y, si hace falta, ejecutivo.',
    keyword: 'cobro de cartera',
    relatedKeywords: [
      'cliente no paga factura',
      'cobro prejurídico',
      'proceso ejecutivo',
      'factura electrónica título valor',
      'prescripción factura',
      'acuerdo de pago',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Cuando un cliente no te paga, lo más eficaz suele ser seguir una ruta ordenada: verificar que tienes un **soporte que preste mérito ejecutivo**, enviar un **requerimiento formal por escrito**, intentar un **acuerdo de pago firmado**, hacer **cobro prejurídico** y, solo como última opción, iniciar un **proceso ejecutivo**. Actuar pronto importa: cada mes que pasa la cartera es más difícil de recuperar y los plazos de prescripción siguen corriendo.',
    body: [
      { type: 'h2', id: 'por-que-actuar-rapido', text: 'Por qué actuar rápido con la cartera vencida' },
      {
        type: 'p',
        text: 'La cartera vencida afecta el flujo de caja, obliga a financiarte con recursos propios o crédito y, con el tiempo, se vuelve más difícil de cobrar: el cliente prioriza otras deudas, cambia de domicilio, pierde liquidez o simplemente deja de responder. Además, las acciones legales tienen **plazos de prescripción**. Esperar «a ver si paga» puede ser la decisión más costosa.',
      },
      {
        type: 'p',
        text: 'La buena noticia es que muchas deudas comerciales se pueden gestionar sin llegar a un juzgado, si el proceso se hace con método y con los documentos correctos.',
      },
      {
        type: 'h3',
        id: 'senales-de-alerta',
        text: 'Señales de que una cuenta necesita gestión formal',
      },
      {
        type: 'ul',
        items: [
          'El cliente pasó de pagar a tiempo a pedir plazos cada vez más largos.',
          'Las promesas de pago se repiten sin que llegue la transferencia.',
          'Ya no contesta llamadas o te remite siempre a otra persona.',
          'La factura lleva más de 60 o 90 días vencida y no hay un compromiso escrito.',
          'Sigues despachando pedidos nuevos mientras la deuda anterior crece.',
        ],
      },
      {
        type: 'p',
        text: 'Si reconoces dos o más de estas señales, es momento de dejar la gestión informal y pasar a una ruta documentada. Hacerlo no significa romper la relación comercial: significa protegerla con reglas claras.',
      },
      { type: 'h2', id: 'paso-1-revisa-soportes', text: 'Paso 1: revisa qué soporte tienes' },
      {
        type: 'p',
        text: 'Antes de cobrar, revisa qué documento respalda la deuda. De eso depende qué tan fuerte es tu posición y qué camino judicial tendrías disponible si no hay acuerdo.',
      },
      {
        type: 'table',
        head: ['Soporte', 'Por qué es útil', 'Qué verificar'],
        rows: [
          ['Factura electrónica aceptada', 'Puede tener calidad de **título valor** y servir para un proceso ejecutivo', 'Que esté validada por la DIAN, que haya sido aceptada (expresa o tácitamente) y que cumpla los requisitos legales'],
          ['Pagaré', 'Título valor clásico, firmado por el deudor', 'Firma, valor, fecha de vencimiento y, si tiene espacios en blanco, la carta de instrucciones'],
          ['Contrato', 'Prueba la obligación y sus condiciones', 'Que contenga una obligación clara, expresa y exigible, y las condiciones de pago'],
          ['Correos, órdenes de compra, remisiones', 'Complementan la prueba de la relación comercial', 'Que identifiquen al deudor y lo entregado o prestado'],
        ],
      },
      {
        type: 'h3',
        id: 'aceptacion-factura',
        text: 'La aceptación de la factura electrónica',
      },
      {
        type: 'p',
        text: 'Para que la factura electrónica funcione como título valor, la ley exige, entre otros requisitos, que el comprador la **acepte**. La aceptación puede ser expresa o tácita: la tácita ocurre cuando el comprador no reclama dentro del plazo legal después de recibir la factura y la mercancía o el servicio. Por eso conviene conservar la evidencia de entrega y los eventos registrados en el sistema de facturación.',
      },
      { type: 'h2', id: 'paso-2-requerimiento-escrito', text: 'Paso 2: envía un requerimiento formal por escrito' },
      {
        type: 'p',
        text: 'Las llamadas y mensajes informales están bien al principio, pero llega un momento en que debes dejar constancia. Un **requerimiento escrito** (por correo electrónico certificado o comunicación física con constancia de entrega) debe incluir:',
      },
      {
        type: 'ul',
        items: [
          'Identificación de la deuda: facturas, valores y fechas de vencimiento.',
          'Saldo total adeudado y, si aplica, los intereses de mora pactados o legales.',
          'Un plazo razonable para pagar o proponer un acuerdo.',
          'Los canales de pago y de contacto.',
          'Un tono firme y respetuoso, sin amenazas ni presiones indebidas.',
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Cobrar con respeto también es una obligación',
        text: 'El cobro no puede incluir amenazas, mensajes a familiares o terceros, publicaciones en redes ni horarios abusivos. Además de ser contraproducente, puede generar responsabilidades para quien cobra. Un cobro profesional es firme, documentado y respetuoso.',
      },
      { type: 'h2', id: 'paso-3-acuerdo-de-pago', text: 'Paso 3: busca un acuerdo de pago firmado' },
      {
        type: 'p',
        text: 'Muchos clientes quieren pagar pero no pueden hacerlo de una vez. Un **acuerdo de pago** bien hecho convierte una deuda difusa en un compromiso concreto. Debe quedar por escrito y firmado, con:',
      },
      {
        type: 'ol',
        items: [
          'Reconocimiento expreso de la deuda por parte del cliente.',
          'Calendario de cuotas con fechas y valores.',
          'Cláusula aceleratoria: si incumple una cuota, se puede exigir el saldo total.',
          'Intereses, si se pactan, dentro de los límites legales.',
          'Idealmente, un **pagaré** que respalde el acuerdo.',
        ],
      },
      {
        type: 'p',
        text: 'El reconocimiento de la deuda tiene además un efecto práctico importante: puede **interrumpir la prescripción**, es decir, el conteo del plazo vuelve a empezar.',
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagina una empresa de suministros industriales con tres facturas vencidas de un mismo cliente hace cuatro meses. En lugar de demandar, revisa que las facturas estén aceptadas, envía un requerimiento formal y propone un acuerdo de seis cuotas con pagaré y cláusula aceleratoria. El cliente firma porque prefiere evitar un proceso. Si incumple, la empresa ya tiene un título claro y documentado para iniciar el cobro jurídico sin perder tiempo.',
      },
      { type: 'h2', id: 'paso-4-cobro-prejuridico', text: 'Paso 4: cobro prejurídico' },
      {
        type: 'p',
        text: 'Si el cliente no responde o incumple el acuerdo, el siguiente nivel es el **cobro prejurídico**: una gestión a cargo de abogados que incluye comunicaciones formales, negociación y, si es útil, la advertencia documentada de que se iniciarán acciones judiciales. Muchas deudas se recuperan en esta etapa porque el deudor entiende que el acreedor está organizado y tiene soportes.',
      },
      {
        type: 'p',
        text: 'En esta fase también se verifica información útil para un eventual proceso: dirección de notificación, existencia de bienes o cuentas, y estado del deudor (por ejemplo, si está en un proceso de insolvencia, caso en el cual las reglas cambian).',
      },
      { type: 'h2', id: 'paso-5-proceso-ejecutivo', text: 'Paso 5: el proceso ejecutivo, como última opción' },
      {
        type: 'p',
        text: 'Si no hay pago ni acuerdo, el camino es el **proceso ejecutivo**, regulado en el Código General del Proceso. A diferencia de un proceso declarativo, aquí no se discute si la deuda existe: se parte de un título que contiene una obligación clara, expresa y exigible. Se pueden pedir **medidas cautelares**, como el embargo de cuentas o bienes del deudor, para asegurar el pago.',
      },
      {
        type: 'h3',
        id: 'prescripcion-titulos-valores',
        text: 'Ojo con la prescripción',
      },
      {
        type: 'p',
        text: 'Como regla general, la **acción cambiaria directa** derivada de una letra de cambio, un pagaré o una factura con calidad de título valor prescribe en **tres años** contados desde el vencimiento. Pasado ese plazo, pierdes la vía ejecutiva con base en el título y tendrías que acudir a caminos más largos y con menor certeza. Revisa las fechas de tus facturas más antiguas hoy mismo.',
      },
      { type: 'h2', id: 'honorario-de-exito', text: 'Cobro con honorario de éxito: pagas solo sobre lo recuperado' },
      {
        type: 'p',
        text: 'Uno de los frenos para cobrar es el temor a gastar más en abogados de lo que se va a recuperar. Por eso en AVENZA LEX trabajamos el cobro de cartera con un modelo de **honorario de éxito**: pagas **un porcentaje solo sobre lo recuperado**, que varía según tu plan y la etapa (prejurídica o jurídica). Si no se recupera, no hay honorario de éxito.',
      },
      {
        type: 'ul',
        items: [
          'Revisión inicial de soportes y viabilidad del cobro.',
          'Requerimientos formales y negociación de acuerdos de pago.',
          'Gestión prejurídica documentada.',
          'Proceso ejecutivo cuando sea necesario y viable.',
        ],
      },
      {
        type: 'p',
        text: 'Este modelo alinea los incentivos: a tu empresa y a nosotros nos interesa lo mismo, que el dinero vuelva a tu caja. Además, te permite incluir en la gestión cuentas que, por su valor, quizá no habrías cobrado por miedo al costo. Las condiciones exactas se acuerdan por escrito antes de empezar.',
      },
      {
        type: 'p',
        text: 'Este artículo es información general. Cada deuda tiene particularidades en soportes, fechas y situación del deudor que conviene revisar caso a caso.',
      },
    ],
    faqs: [
      {
        q: '¿Una factura electrónica sirve para demandar a un cliente?',
        a: 'Puede servir como título valor para un proceso ejecutivo si cumple los requisitos legales, entre ellos haber sido aceptada por el comprador de forma expresa o tácita. Si no cumple, igual sirve como prueba, pero el camino puede ser distinto.',
      },
      {
        q: '¿Cuánto tiempo tengo para cobrar una factura vencida?',
        a: 'Como regla general, la acción cambiaria directa derivada de una factura con calidad de título valor prescribe en tres años desde el vencimiento. Hay situaciones que pueden interrumpir ese plazo, como el reconocimiento de la deuda, por lo que conviene revisar cada caso.',
      },
      {
        q: '¿Puedo cobrar intereses de mora?',
        a: 'Sí, dentro de los límites legales. Las tasas máximas se determinan con base en el interés bancario corriente que certifica periódicamente la Superintendencia Financiera, y no pueden superarse sin incurrir en usura.',
      },
      {
        q: '¿Qué pasa si el cliente está en un proceso de insolvencia?',
        a: 'En ese caso, normalmente no se puede iniciar o continuar un proceso ejecutivo independiente y debes hacerte parte en el proceso de insolvencia dentro de los plazos establecidos. Por eso es clave verificar el estado del deudor antes de demandar.',
      },
    ],
    related: [
      'clausulas-contrato-proveedores',
      'iva-pymes-errores-tributarios-dian',
      'abogado-de-planta-por-caso-o-suscripcion',
    ],
    cta: {
      title: '¿Tienes facturas vencidas que no se mueven?',
      text: 'Cuéntanos tu caso y gestionamos tu cartera con honorario de éxito: pagas un porcentaje solo sobre lo que recuperemos.',
      solution: 'cobro-de-cartera',
    },
  },

  // 13. Responsabilidad del gerente
  {
    slug: 'responsabilidad-gerente-administradores',
    category: 'societario',
    title: 'Responsabilidad del gerente y los administradores: lo que debes saber si diriges una empresa',
    seoTitle: 'Responsabilidad del gerente y administradores',
    metaDescription:
      'Deberes de los administradores según la Ley 222 de 1995, riesgos personales del gerente y cómo protegerte con actas, políticas y asesoría legal.',
    excerpt:
      'Como gerente respondes con tu patrimonio si incumples tus deberes. Conoce qué exige la Ley 222 de 1995 y cómo tomar decisiones con respaldo.',
    keyword: 'responsabilidad del gerente',
    relatedKeywords: [
      'responsabilidad de los administradores',
      'Ley 222 de 1995 artículo 23',
      'deberes de los administradores',
      'conflicto de interés administradores',
      'regla de la discrecionalidad',
    ],
    readingMinutes: 7,
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    intro:
      'Si eres gerente, representante legal o miembro de junta directiva, la **Ley 222 de 1995** te exige actuar con **buena fe, lealtad y la diligencia de un buen hombre de negocios**. Si incumples esos deberes por dolo o culpa y causas perjuicios, puedes responder **solidaria e ilimitadamente** con tu propio patrimonio. La buena noticia es que hay prácticas concretas para dirigir con tranquilidad: decisiones documentadas, conflictos de interés gestionados y asesoría oportuna.',
    body: [
      { type: 'h2', id: 'quien-es-administrador', text: '¿Soy administrador? Probablemente sí' },
      {
        type: 'p',
        text: 'Cuando hablamos de administradores no nos referimos solo al gerente general. Según el artículo 22 de la Ley 222 de 1995, son administradores el **representante legal**, el liquidador, el factor, los **miembros de juntas o consejos directivos** y quienes, de acuerdo con los estatutos, ejerzan o detenten esas funciones. Si firmas por la empresa o tomas decisiones en su nombre, este artículo es para ti.',
      },
      {
        type: 'p',
        text: 'Muchos gerentes de pymes son también socios fundadores y sienten que «la empresa soy yo». Jurídicamente no es así: la sociedad es una persona distinta y tú, como administrador, gestionas intereses ajenos, aunque también sean parcialmente tuyos. Esa diferencia es la base de tus deberes.',
      },
      { type: 'h2', id: 'deberes-articulo-23', text: 'Tus deberes según el artículo 23 de la Ley 222 de 1995' },
      {
        type: 'p',
        text: 'El artículo 23 establece que los administradores deben obrar de **buena fe**, con **lealtad** y con la **diligencia de un buen hombre de negocios**, y que sus actuaciones deben cumplirse en interés de la sociedad, teniendo en cuenta los intereses de sus asociados. Además, la norma enumera deberes concretos:',
      },
      {
        type: 'ul',
        items: [
          'Realizar los esfuerzos conducentes al adecuado desarrollo del objeto social.',
          'Velar por el estricto cumplimiento de las disposiciones legales y estatutarias.',
          'Velar porque se permita la adecuada realización de las funciones del revisor fiscal.',
          'Guardar y proteger la reserva comercial e industrial de la sociedad.',
          'Abstenerse de utilizar indebidamente información privilegiada.',
          'Dar un trato equitativo a todos los socios y respetar su derecho de inspección.',
          'Abstenerse de participar, por sí o por interpuesta persona, en actividades que impliquen competencia con la sociedad o en actos respecto de los cuales exista conflicto de interés, salvo autorización expresa del máximo órgano social.',
        ],
      },
      {
        type: 'h3',
        id: 'buen-hombre-de-negocios',
        text: '¿Qué significa la diligencia de un buen hombre de negocios?',
      },
      {
        type: 'p',
        text: 'No te exige acertar siempre. Te exige actuar como lo haría un empresario profesional y cuidadoso: informarte antes de decidir, evaluar riesgos, pedir apoyo técnico cuando el tema lo requiere y dejar constancia de por qué decidiste lo que decidiste.',
      },
      { type: 'h2', id: 'responsabilidad-articulo-24', text: 'Cuándo respondes con tu patrimonio: el artículo 24' },
      {
        type: 'p',
        text: 'El artículo 24 de la Ley 222 de 1995 dispone que los administradores responden **solidaria e ilimitadamente** por los perjuicios que por **dolo o culpa** ocasionen a la sociedad, a los socios o a terceros. Hay tres reglas que conviene conocer:',
      },
      {
        type: 'table',
        head: ['Regla', 'Qué significa para ti'],
        rows: [
          ['Presunción de culpa', 'Si incumples la ley o los estatutos, o no cumples tus funciones, se presume tu culpa. Te corresponde demostrar lo contrario'],
          ['Exoneración por desconocimiento o voto en contra', 'No responde el administrador que no tuvo conocimiento de la acción u omisión, o votó en contra, siempre que no la ejecute'],
          ['Cláusulas de exoneración ineficaces', 'Una cláusula estatutaria que te libere de responsabilidad o la limite al valor de tus cauciones se tiene por no escrita'],
          ['Decisiones colectivas', 'En una junta, la responsabilidad puede alcanzar a todos los miembros que aprobaron la decisión'],
        ],
      },
      {
        type: 'p',
        text: 'Además, la sociedad puede iniciar la **acción social de responsabilidad** contra los administradores, previa decisión del máximo órgano social, y los socios o terceros perjudicados conservan las acciones individuales que les correspondan.',
      },
      { type: 'h2', id: 'riesgos-frecuentes', text: 'Los riesgos más frecuentes en el día a día' },
      {
        type: 'p',
        text: 'En la práctica, la mayoría de problemas no surgen de actos de mala fe, sino de hábitos de gestión informales. Estos son los más comunes:',
      },
      {
        type: 'h3',
        id: 'decisiones-sin-actas',
        text: 'Decisiones importantes sin soporte en actas',
      },
      {
        type: 'p',
        text: 'Contraer deudas significativas, vender activos o firmar contratos que superan tus facultades sin autorización de la junta o la asamblea, o con autorizaciones verbales que nunca quedaron en un acta. Si algo sale mal, no podrás probar que actuaste con respaldo.',
      },
      {
        type: 'h3',
        id: 'conflictos-no-declarados',
        text: 'Conflictos de interés no declarados',
      },
      {
        type: 'p',
        text: 'Contratar con una empresa de tu cónyuge, de un familiar o en la que tienes participación, sin revelar esa situación ni obtener la autorización del máximo órgano social. Aunque el negocio sea favorable para la sociedad, omitir el procedimiento expone tu responsabilidad.',
      },
      {
        type: 'h3',
        id: 'obligaciones-laborales-tributarias',
        text: 'Incumplimiento de obligaciones laborales y tributarias',
      },
      {
        type: 'p',
        text: 'Dejar de pagar aportes a seguridad social, no presentar declaraciones o no consignar retenciones son incumplimientos de la ley que se presumen culposos. En materia tributaria, la normativa prevé además responsabilidades específicas para representantes en ciertos supuestos, como el manejo de retenciones en la fuente.',
      },
      {
        type: 'h3',
        id: 'firmar-sin-revisar',
        text: 'Firmar sin revisar',
      },
      {
        type: 'p',
        text: 'Firmar estados financieros, contratos, pagarés o certificaciones sin leerlos con cuidado porque «el contador o el abogado ya lo revisó». Delegar tareas es válido; delegar el criterio no lo es.',
      },
      {
        type: 'callout',
        tone: 'example',
        title: 'Ejemplo práctico (hipotético)',
        text: 'Imagina una empresa de logística cuyo gerente contrata el arrendamiento de una bodega con una sociedad de la que su hermano es socio, sin informarlo a la asamblea. El canon es razonable, pero un socio minoritario descubre el vínculo y cuestiona la decisión. Si el gerente hubiera revelado el conflicto, aportado información sobre precios de mercado y obtenido la autorización expresa de la asamblea en un acta, la decisión estaría respaldada y la discusión no tendría el mismo alcance.',
      },
      { type: 'h2', id: 'como-protegerte', text: 'Cómo protegerte como gerente' },
      {
        type: 'p',
        text: 'Dirigir una empresa implica tomar riesgos, y la ley no castiga por sí sola los resultados adversos de decisiones razonables. Lo que necesitas es poder demostrar que actuaste con cuidado, con información y en interés de la sociedad. No se trata de llenarte de papeles, sino de tener orden en lo importante. Estas prácticas ayudan:',
      },
      {
        type: 'ol',
        items: [
          '**Actas completas y oportunas**: documenta las decisiones relevantes, la información que se tuvo en cuenta y las autorizaciones obtenidas.',
          '**Conoce tus límites estatutarios**: revisa las facultades del representante legal y pide autorización cuando una operación las supere.',
          '**Política de conflictos de interés**: revela cualquier situación de conflicto y somete la operación a la decisión del máximo órgano social, con información suficiente.',
          '**Calendario de cumplimiento**: lleva el control de obligaciones laborales, tributarias y societarias, con responsables y fechas.',
          '**Asesoría legal y contable**: consulta antes de decisiones relevantes y conserva los conceptos recibidos.',
          '**Revisa lo que firmas**: no firmes documentos que no entiendes; pide explicación por escrito.',
        ],
      },
      {
        type: 'h3',
        id: 'regla-discrecionalidad',
        text: 'La regla de la discrecionalidad (business judgment rule)',
      },
      {
        type: 'p',
        text: 'La Superintendencia de Sociedades, en su jurisprudencia, ha reconocido que los jueces en general no deben entrar a juzgar el acierto de las decisiones de negocio de los administradores cuando estas se toman de **buena fe, sin conflicto de interés, de manera informada y dentro de sus facultades**. Esta protección no aplica a decisiones desleales o contrarias a la ley. Por eso documentar el proceso de decisión es tan valioso: es lo que te permite demostrar que actuaste como un buen hombre de negocios.',
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Renunciar no borra la responsabilidad',
        text: 'Las actuaciones que realizaste mientras fuiste administrador te siguen siendo atribuibles después de tu retiro. Además, mientras no se inscriba tu reemplazo o tu retiro en el registro mercantil, frente a terceros podrías seguir figurando como representante legal. Formaliza tu salida y entrega la gestión con soportes.',
      },
      {
        type: 'p',
        text: 'Este artículo es información general sobre el régimen de administradores en Colombia. La situación de cada empresa depende de sus estatutos, su tipo societario y las decisiones concretas que se analicen.',
      },
    ],
    faqs: [
      {
        q: '¿El gerente responde con su patrimonio por las deudas de la empresa?',
        a: 'No por el solo hecho de ser gerente. Las deudas son de la sociedad. El administrador responde personalmente cuando causa perjuicios por dolo o culpa al incumplir sus deberes, y en algunos supuestos específicos previstos en normas tributarias o de otra naturaleza.',
      },
      {
        q: '¿Los miembros de la junta directiva también tienen responsabilidad?',
        a: 'Sí. La Ley 222 de 1995 los considera administradores. Quien no tuvo conocimiento de la decisión o votó en contra, sin ejecutarla, queda exonerado; por eso es importante que el sentido de los votos conste en el acta.',
      },
      {
        q: '¿Qué hago si tengo un conflicto de interés en un negocio de la empresa?',
        a: 'Revélalo y abstente de decidir por tu cuenta. Somete la operación al máximo órgano social con toda la información relevante y obtén su autorización expresa, que debe constar en acta. La autorización solo procede si la operación no perjudica los intereses de la sociedad.',
      },
      {
        q: '¿Puedo pactar en los estatutos que el gerente no responde?',
        a: 'No. Según el artículo 24 de la Ley 222 de 1995, las cláusulas que exoneren o limiten la responsabilidad de los administradores se tienen por no escritas.',
      },
    ],
    related: [
      'abogado-de-planta-por-caso-o-suscripcion',
      'ugpp-fiscalizacion-aportes-pymes',
      'iva-pymes-errores-tributarios-dian',
    ],
    cta: {
      title: 'Dirige con respaldo legal permanente',
      text: 'Con nuestros planes de asistencia legal por suscripción tienes acompañamiento para revisar actas, contratos y decisiones antes de firmarlas.',
      solution: 'planes',
    },
  },
];
