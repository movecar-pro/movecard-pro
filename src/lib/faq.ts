/**
 * ============================================================
 * PREGUNTAS FRECUENTES — contenido completo del sitio.
 * ------------------------------------------------------------
 * Base: "MOVECAR_Preguntas_Frecuentes_Web_v4.1", corregida en nov-2026
 * contra el QA (contratos AM/PM v1.7 y Full v1.3; ver FAQ v5.0), los Términos
 * y Condiciones v1.6, la Política de Privacidad MOVERENT v1.3 y el Contrato
 * de Arrendamiento Planes Full v1.3 (falta contrastar el contrato AM/PM v1.7). Si la web
 * difiere del contrato, prevalece el contrato. Pendiente: reemplazar por el
 * texto íntegro de la FAQ v5.0 cuando Legal lo apruebe.
 *
 * Estructura: categorías numeradas → preguntas → respuesta como
 * secuencia de bloques (string = párrafo, {list} = viñetas).
 * Lo consume la isla FaqAccordion (un solo ítem abierto a la vez).
 * ============================================================
 */
export type FaqBlock = string | { list: string[] };
export interface FaqItem {
  q: string;
  a: FaqBlock[];
}
export interface FaqCategory {
  n: number;
  title: string;
  items: FaqItem[];
}

export const faqCategories: FaqCategory[] = [
  {
    n: 1,
    title: 'Requisitos para postular',
    items: [
      {
        q: '¿Cuántos años debo tener para postular?',
        a: [
          'El rango óptimo es entre 23 y 65 años. Se evalúan casos entre 66 y 70 años con entrevista especial. Menores de 23 y mayores de 70 no pueden postular.',
        ],
      },
      {
        q: '¿Qué documentos necesito para postular?',
        a: [
          'Debes presentar los siguientes documentos vigentes:',
          {
            list: [
              'Cédula de identidad vigente',
              'Licencia de conducir clase B vigente, con al menos 3 años de antigüedad',
              'Certificado de antecedentes sin delitos graves',
              'Hoja de vida del conductor sin infracciones graves',
            ],
          },
        ],
      },
      {
        q: '¿Necesito tener experiencia previa en apps de transporte?',
        a: [
          'No es obligatorio, pero es un factor positivo en la evaluación. Si no tienes experiencia previa en Uber u otras apps (DiDi, Cabify, Bolt), igual puedes postular y pasarás por una entrevista de evaluación.',
        ],
      },
      {
        q: '¿Necesito tener cuenta de Uber para postular?',
        a: [
          'Sí, contar con una cuenta de Uber Driver activa es un requisito operativo esencial. Si aún no tienes una, el equipo de Movecar.pro te guía en el proceso de creación y habilitación durante el onboarding.',
        ],
      },
      {
        q: '¿Puedo postular si vivo fuera de Santiago?',
        a: [
          'Por ahora el servicio opera en Santiago y la Región Metropolitana. Comunas con alta alerta de riesgo operacional pueden ser revisadas caso a caso durante la postulación.',
        ],
      },
      {
        q: '¿Qué pasa si tengo antecedentes penales?',
        a: [
          'Los antecedentes graves (delitos contra la propiedad, violencia, fraude, drogas o tráfico) son causa de rechazo automático. Los antecedentes leves o manejo en estado de ebriedad son evaluados caso a caso con revisión manual y entrevista.',
        ],
      },
      {
        q: '¿Tengo que renovar mis documentos?',
        a: [
          'Sí. Tu certificado de antecedentes y tu hoja de vida del conductor deben estar vigentes durante todo el contrato. Cada 6 meses te pediremos actualizarlos desde la app. Si vencen, el auto se bloquea hasta que los actualices y el arriendo sigue corriendo.',
        ],
      },
    ],
  },
  {
    n: 2,
    title: 'El proceso de postulación',
    items: [
      {
        q: '¿Cómo funciona el proceso de postulación?',
        a: [
          'El proceso tiene 5 etapas:',
          {
            list: [
              'Postula: completas tus datos y la encuesta de perfil',
              'Evaluación: revisamos tus documentos y antecedentes',
              'Entrevista: nos conocemos y resolvemos tus dudas',
              'Onboarding (45 minutos): firmas el contrato y te capacitamos en la App Movecar',
              'Entrega: recibes tu auto entre 48 y 72 horas después del onboarding',
            ],
          },
        ],
      },
      {
        q: '¿Cuánto tiempo demora el proceso hasta recibir el auto?',
        a: [
          'Depende de la disponibilidad de autos y de lo rápido que completes cada paso. Si tu postulación es aprobada, quedas en lista de espera hasta que haya un auto disponible para tu plan. Una vez completado el onboarding, la entrega se realiza entre 48 y 72 horas después.',
        ],
      },
      {
        q: '¿Me pueden rechazar en el proceso?',
        a: [
          'Sí. En la etapa de precalificación y en la entrevista existen puntos de decisión donde Movecar.pro puede no aprobar la postulación, principalmente si no se cumplen los requisitos mínimos de perfil, documentación o ajuste al modelo. Aun cumpliendo los requisitos, Movecar.pro puede no aprobar una postulación según su evaluación de riesgo, sin obligación de informar la causa específica. Si no eres aprobado, puedes volver a postular 3 meses después de la comunicación del rechazo, o antes si acreditas un cambio en los antecedentes evaluados.',
        ],
      },
    ],
  },
  {
    n: 3,
    title: 'Planes y arriendo',
    items: [
      {
        q: '¿Qué planes de arriendo ofrece Movecar.pro?',
        a: [
          'Movecar.pro tiene seis planes de arriendo, según el tipo de vehículo y el turno',
          {
            list: [
              'MoveElectric AM (eléctrico, turno diurno): horario 06:00 a 18:00 hrs — 2,79 UF/semana',
              'MoveElectric PM (eléctrico, turno vespertino y nocturno): horario 18:00 a 06:00 hrs — 3,49 UF/semana',
              'Full Electric (eléctrico, 24 horas) — 5,95 UF/semana',
              'MoveGas AM (bencinero, turno diurno): horario 06:00 a 18:00 hrs — 1,9 UF/semana',
              'MoveGas PM (bencinero, turno vespertino y nocturno): horario 18:00 a 06:00 hrs — 2,9 UF/semana',
              'Full Gas (bencinero, 24 horas) — 4,9 UF/semana',
            ],
          },
        ],
      },
      {
        q: '¿Hay un tiempo mínimo de arriendo?',
        a: [
          'Sí. La permanencia mínima es de 6 semanas. Si terminas antes, se aplica una multa por cada semana que falte para completarla, calculada con la fórmula del contrato (canon fijo más el canon variable al tope de kilómetros de tu plan).',
        ],
      },
      {
        q: '¿Qué incluye el precio semanal?',
        a: [
          'El precio semanal incluye todo lo que necesitas para operar:',
          {
            list: [
              'Vehículo habilitado y configurado para Uber y apps similares',
              'Seguro vehicular con gestión integral de siniestros (deducible máximo de 10 UF por evento)',
              'Mantenciones preventivas programadas (neumáticos, frenos, suspensión, revisión general)',
              'Soporte Movecar.pro: mesa de ayuda, monitoreo GPS y resolución de incidencias',
              'Liquidación semanal detallada con reporte de ingresos y descuentos',
            ],
          },
        ],
      },
      {
        q: '¿Qué no incluye el arriendo y queda de cargo del conductor?',
        a: [
          'El conductor es responsable de:',
          {
            list: [
              'Multas de tránsito',
              'TAG y peajes',
              'Deducible por siniestro: 10 UF por evento, como tope máximo',
              'Limpieza interior y exterior del vehículo',
              'Reemplazo de neumáticos por rotura, desgaste anormal o daño atribuible al conductor',
              'Reparaciones derivadas de descuido, mal uso o carga de combustible incorrecto',
            ],
          },
        ],
      },
      {
        q: '¿Puedo usar el auto en cualquier horario?',
        a: [
          'Depende de tu plan:',
          {
            list: [
              'Planes AM y PM: debes usar el auto dentro del horario de tu turno. Si no tienes dupla (otro Mover en el turno contrario), puedes usarlo en cualquier horario, con un máximo de 12 horas al día.',
              'Planes Full: uso exclusivo las 24 horas, sin turnos y sin tope de horas diarias.',
            ],
          },
        ],
      },
      {
        q: '¿Puedo usar el auto en otras apps además de Uber?',
        a: [
          'Sí, puedes operar en otras plataformas autorizadas, pero al menos el 60% de tu tiempo de operación debe ser en Uber, medido en períodos de 4 semanas. No está permitido usar el auto para carga ni para servicios distintos al transporte de pasajeros.',
        ],
      },
      {
        q: '¿El kilometraje tiene límite?',
        a: [
          'Puedes recorrer los kilómetros que necesites. El valor por km se cobra solo hasta el tope semanal de tu plan (1.100 AM y MoveElectric PM, 1.200 MoveGas PM, 1.400 Full Gas, 1.500 Full Electric). Si tu kilometraje semanal supera en más de 30% el promedio de la flota (en los planes Full, el promedio de los vehículos Full) durante 4 semanas, te avisamos y tienes 2 semanas para regularizarlo.',
        ],
      },
      {
        q: '¿Puedo hacer viajes hacia o desde el aeropuerto?',
        a: [
          'No. Mientras no esté operativo el Registro de la Ley N° 21.553, no se opera en aeropuertos, porque hay alto riesgo de fiscalización y retención del auto. Si de todas formas el auto es retenido, el arriendo se sigue cobrando completo mientras no esté disponible, y las multas, grúa, bodegaje y gastos de recuperación son de tu cargo. Debes colaborar en recuperarlo y, si compartes el auto, compensar al otro conductor por los turnos que pierda.',
        ],
      },
    ],
  },
  {
    n: 4,
    title: 'Garantía y pagos',
    items: [
      {
        q: '¿Cuánto es la garantía y cómo se paga?',
        a: [
          'La garantía es de $350.000. Puedes pagarla al contado, o con un pie de $175.000 al recibir el auto más 3 cuotas semanales. Otras formas de pago se evalúan caso a caso.',
          'Además, firmas un pagaré complementario por hasta 60 UF en los planes AM y PM, y por hasta 90 UF en ambos planes Full (Full Gas y Full Electric). Respalda las obligaciones del contrato. Solo se completa si el saldo de tu Liquidación Final de Salida queda impago 15 días corridos después de que te la comunicamos, salvo que hayamos aprobado por escrito un plan de pago.',
        ],
      },
      {
        q: '¿Me devuelven la garantía cuando termino el contrato?',
        a: [
          'Sí. Al devolver el auto emitimos tu Liquidación Final de Salida y te devolvemos la garantía por transferencia dentro de 30 días corridos desde la emisión de esa liquidación, descontando lo que quede pendiente: multas, TAG, deducibles o daños. Si hay cargos que todavía no se pueden calcular, como multas que aún no llegan, retenemos solo el monto estimado de esos cargos, con su detalle, y te devolvemos el resto en el plazo señalado. Lo retenido se liquida dentro de los 15 días corridos desde que el cargo queda determinado y, en todo caso, a más tardar 90 días corridos desde que devolviste el auto.',
        ],
      },
      {
        q: '¿Cuándo y cómo recibo mi pago semanal?',
        a: [
          'Cada semana Movecar.pro emite una liquidación detallada. Si el saldo es positivo (tus ingresos superan los descuentos), Movecar.pro emite la liquidación a más tardar el jueves, y la transferencia llega a tu cuenta bancaria dentro de 2 días hábiles. Si el saldo es negativo, tienes hasta el martes de la semana siguiente para regularizar el pago.',
        ],
      },
      {
        q: '¿Qué se descuenta de mis ingresos?',
        a: [
          'De tus ingresos brutos se descuentan en orden de prioridad:',
          {
            list: [
              'Canon de arriendo semanal',
              'Multas contractuales (velocidad u otras)',
              'Déficits de períodos anteriores',
              'Comisión de administración MOVECOLLECT (1% + IVA del ingreso, neto de las comisiones de la plataforma)',
              'Multas de tránsito',
              'TAG y peajes',
              'Deducibles de seguros u otros cargos asociados al uso del vehículo',
            ],
          },
        ],
      },
      {
        q: '¿Qué pasa si mis ingresos no alcanzan para cubrir el arriendo?',
        a: [
          'Queda un saldo pendiente que debes pagar a más tardar el martes de la semana siguiente. La garantía no se usa para cubrir déficits mientras el contrato está vigente: se liquida solo al término. Si acumulas 3 semanas de atraso, seguidas o no, o $350.000 de deuda, es incumplimiento grave y puede terminar el contrato.',
        ],
      },
      {
        q: '¿Qué pasa si cobré muchos viajes en efectivo y Uber me quedó debiendo menos de lo que recibí?',
        a: [
          'Cuando haces muchos viajes en efectivo, recibes el dinero directo del pasajero en el momento. Sin embargo, Uber descuenta su comisión (tasa de servicio) de tus ingresos digitales. Si en una semana cobraste más en efectivo que lo que Uber te debe transferir, puede quedar un saldo pendiente con Uber — es decir, Uber ya no te deposita nada y tú "les debes" la comisión de esos viajes en efectivo.',
          {
            list: [
              'Movecar.pro recibe la información de tus ingresos desde Uber al cierre de cada semana',
              'Si hay un saldo pendiente con Uber, este se refleja como deuda en tu liquidación Movecar.pro',
              'Ese monto se suma a tu liquidación y debes pagarlo a más tardar el martes de la semana siguiente.',
              'Para evitarlo: intenta mantener un equilibrio entre viajes en efectivo y viajes con tarjeta cada semana',
              'Si quedas en déficit, Movecar.pro puede limitar temporalmente que recibas viajes pagados en efectivo hasta que regularices tu saldo',
            ],
          },
        ],
      },
      {
        q: '¿Puedo objetar una liquidación si no estoy de acuerdo?',
        a: [
          'Sí. Tienes 5 días corridos desde que recibes la liquidación para objetarla por escrito desde la App Movecar o al correo soporte@movecar.pro. Transcurrido ese plazo sin objeción fundada, la liquidación se entiende aceptada.',
        ],
      },
      {
        q: '¿Se cobra alguna cuota de inscripción?',
        a: [
          'No. Movecar.pro no cobra cuota de inscripción. Lo único que pagas para entrar es la garantía de $350.000, que puedes pagar al contado o con un pie de $175.000 al recibir el auto más 3 cuotas semanales.',
        ],
      },
    ],
  },
  {
    n: 5,
    title: 'El vehículo',
    items: [
      {
        q: '¿Qué tipo de vehículo me asignan?',
        a: [
          'Movecar.pro entrega vehículos modernos, habilitados y configurados para operar en Uber y otras apps desde el primer día. El modelo exacto se detalla en el Acta de Entrega-Recepción. En casos operativos o técnicos, Movecar.pro puede reemplazar el vehículo por uno de categoría equivalente o superior.',
        ],
      },
      {
        q: '¿Puedo prestarle el auto a otra persona?',
        a: [
          'No. El vehículo es de uso exclusivo del conductor autorizado. Subarrendar, ceder o permitir que una tercera persona conduzca el auto — incluyendo familiares — es un incumplimiento grave que puede resultar en multa de 5 UF, suspensión inmediata y término del contrato.',
        ],
      },
      {
        q: '¿Qué hago si el auto tiene una falla mecánica?',
        a: [
          'Debes reportarlo de inmediato al equipo de soporte de Movecar.pro a través del canal habilitado (WhatsApp o mesa de ayuda). Movecar.pro gestiona las mantenciones preventivas programadas. Fallas menores o imprevistos son gestionados por el equipo de soporte.',
        ],
      },
      {
        q: '¿Dónde debo guardar el auto cuando no lo uso?',
        a: [
          'En un estacionamiento protegido (cerrado, privado o con vigilancia) ubicado en la dirección de guarda que declaraste en tu contrato. Si cambias esa dirección, debes avisarlo antes.',
          'Dejarlo de noche en la vía pública o en otro lugar sin aviso previo es un incumplimiento, y es grave si contribuye a un siniestro o a que el seguro rechace la cobertura.',
          'La primera vez que el auto pernocta fuera de un recinto cerrado y seguro recibes una notificación; la segunda y tercera tienen multa de 5 UF cada una, y la cuarta termina el contrato.',
        ],
      },
      {
        q: '¿El auto tiene GPS y telemetría?',
        a: [
          'Sí. Todos los vehículos cuentan con sistemas de telemetría y monitoreo GPS activos las 24 horas. Estos registran ubicación, velocidad, kilometraje, tiempos de operación y otros parámetros de conducción. Al firmar el contrato, el conductor autoriza expresamente este monitoreo. Manipular o desactivar estos sistemas es una falta grave.',
        ],
      },
      {
        q: '¿Puedo llevar el auto fuera de Santiago?',
        a: [
          'Sí, hasta 150 km. Si el viaje es por Uber, se cobra el valor por km de tu plan sobre los kilómetros de ida. Si es un viaje privado, se cobra el doble del valor por km, ida y vuelta, desde tu domicilio registrado. Para viajes sobre 150 km necesitas autorización previa de Movecar.pro; superar ese límite sin autorización tiene una penalización de 5 UF y puede terminar el contrato.',
        ],
      },
    ],
  },
  {
    n: 6,
    title: 'Seguros y siniestros',
    items: [
      {
        q: '¿El auto tiene seguro?',
        a: [
          'Sí. Movecar.pro contrata y gestiona una póliza de seguro vehicular que cubre los riesgos asociados al uso del vehículo, conforme a las condiciones y exclusiones de la aseguradora. El conductor no necesita contratar un seguro por su cuenta.',
        ],
      },
      {
        q: '¿Qué debo hacer si tengo un accidente?',
        a: [
          'Debes contactar a Soporte Movecar.pro de inmediato, con un máximo de 2 horas desde el siniestro. No avisar a tiempo tiene multa de 3 UF más el deducible que corresponda; si se repite, 5 UF y término del contrato. Además:',
          {
            list: [
              'Registrar fotográficamente el evento',
              'Recopilar datos de terceros involucrados',
              'Obtener constancia policial si corresponde',
              'No abandonar el lugar del accidente',
              'No contratar grúas por tu cuenta ni llegar a acuerdos con terceros: Movecar.pro coordina la gestión con la aseguradora',
            ],
          },
        ],
      },
      {
        q: '¿Cuánto tengo que pagar si choco el auto?',
        a: [
          'Si la cobertura aplica, pagas un deducible de 10 UF por evento, como tope máximo. Si la reparación cuesta menos, pagas solo su costo. Puedes pagarlo en cuotas semanales de $100.000. No lo pagas si el daño lo causó un tercero plenamente identificado e indiscutiblemente responsable, con los antecedentes que exige tu contrato, y el seguro aplica la rebaja o Movecar.pro recupera el total. Si el siniestro ocurre en una situación excluida (alcohol, fuga, uso no autorizado), respondes por el 100% de los daños.',
        ],
      },
      {
        q: '¿Qué situaciones dejan sin cobertura del seguro?',
        a: [
          'El seguro no cubre situaciones como:',
          {
            list: [
              'Conducción bajo los efectos del alcohol o drogas',
              'Fuga del lugar del accidente',
              'Participación en carreras o conducción temeraria',
              'Uso del vehículo en actividades no autorizadas por el contrato',
            ],
          },
        ],
      },
    ],
  },
  {
    n: 7,
    title: 'Opción de compra',
    items: [
      {
        q: '¿Puedo comprar el auto que arriendo?',
        a: [
          'Sí. Movecar.pro tiene una opción de compra para conductores comprometidos con la continuidad:',
          {
            list: [
              'A las 208 semanas continuas: puedes comprar el vehículo a un valor preferente definido en tu contrato',
              'A las 260 semanas continuas: precio de compra de $100',
            ],
          },
        ],
      },
      {
        q: '¿Qué pasa con las semanas acumuladas si tengo un siniestro?',
        a: [
          'Depende de la responsabilidad. Si el siniestro no es imputable a ti, el conteo de semanas continúa sin alteraciones. Si se trata de un siniestro grave o pérdida total imputable a ti, puedes perder la opción de compra o el conteo de semanas puede reiniciarse.',
        ],
      },
      {
        q: '¿Puedo perder la opción de compra si tengo un incumplimiento grave?',
        a: [
          'Puede ocurrir. Un incumplimiento grave (subarriendo, manipulación de telemetría, uso no autorizado, entre otros) puede hacerte perder la opción de compra y las semanas acumuladas, según lo establece tu contrato.',
        ],
      },
      {
        q: '¿Tengo que comprar el mismo auto que manejé?',
        a: [
          'No necesariamente. La opción de compra puede recaer sobre el auto que manejas u otro de la flota disponible para la venta; acumular semanas no da derecho a un vehículo específico. A las 208 semanas, el valor de compra (VFMA) se te informa por escrito con 30 días de anticipación. El proceso de pago puede ser gestionado por MOVECOLLECT SpA conforme al contrato de mandato.',
        ],
      },
    ],
  },
  {
    n: 8,
    title: 'App Movecar',
    items: [
      {
        q: '¿Qué es la App Movecar?',
        a: [
          'Es la app exclusiva para conductores Movecar.pro. Te acompaña en cada turno con información práctica sobre tus ingresos, el estado de tu liquidación, el rendimiento del vehículo y tu progreso hacia la opción de compra del auto.',
        ],
      },
      {
        q: '¿Qué puedo hacer desde la app?',
        a: [
          'La app tiene cuatro funciones principales:',
          {
            list: [
              'Ver tus ingresos: consulta cuánto llevas ganado hoy, esta semana y este mes, con el detalle de lo que se descuenta y lo que recibirás el jueves',
              'Revisar tu liquidación: accede al desglose completo de tu semana, historial de períodos anteriores y un canal directo para consultar cualquier diferencia',
              'Conocer el estado del auto: revisa la carga disponible, los kilómetros estimados por recorrer y reporta cualquier incidente con fotos desde el mismo teléfono',
              'Seguir tu progreso: mira cuántas semanas llevas acumuladas, cuántas te faltan y cuánto cuesta hoy el auto que manejas',
            ],
          },
        ],
      },
      {
        q: '¿Cuándo está disponible la app?',
        a: [
          'Te enviaremos el link directo de descarga de la App Movecar durante tu proceso de ingreso, en tu onboarding.',
        ],
      },
    ],
  },
  {
    n: 9,
    title: 'Soporte y contacto',
    items: [
      {
        q: '¿Cómo me contacto con Movecar.pro si tengo un problema?',
        a: [
          'Movecar.pro cuenta con un equipo de soporte disponible a través de WhatsApp, la App Movecar y el correo soporte@movecar.pro. Para siniestros o urgencias, debes avisar dentro de 2 horas.',
        ],
      },
      {
        q: '¿Movecar.pro tiene equipo disponible todos los días?',
        a: [
          'Las emergencias se atienden las 24 horas, los 7 días de la semana. El soporte general funciona en el horario publicado por Movecar.pro.',
        ],
      },
      {
        q: '¿Qué pasa si pierdo mi cuenta de Uber?',
        a: [
          'La cuenta de Uber Driver activa es un requisito esencial del contrato. Si tu cuenta se suspende o inhabilita, debes avisar a Movecar.pro dentro de 2 horas y tienes 48 horas para regularizarla. Si la suspensión no es culpa tuya y no usas el auto, no pagas arriendo durante ese período (hasta 1 semana). Si no se regulariza, Movecar.pro puede suspender la operación del vehículo o poner término al contrato.',
        ],
      },
    ],
  },
  {
    n: 10,
    title: 'Privacidad y datos',
    items: [
      {
        q: '¿Qué datos recopila Movecar.pro sobre mí?',
        a: [
          'Movecar.pro trata datos de identificación personal, contacto, habilitación legal (licencia, antecedentes), datos económicos y financieros, datos operacionales del vehículo y datos de telemetría (ubicación, velocidad, kilometraje). Todo conforme a la Política de Privacidad y la Ley N° 19.628 y la Ley N° 21.719, que entra en vigencia en diciembre de 2026.',
        ],
      },
      {
        q: '¿Cuánto tiempo guardan mis datos?',
        a: [
          'Mientras sean necesarios para la finalidad por la que se recogieron, incluyendo la relación contractual y los plazos legales posteriores. Si postulas y no llegas a incorporarte, se conservan 36 meses y luego se eliminan o anonimizan.',
        ],
      },
      {
        q: '¿Puedo pedir que una persona revise un cargo automático?',
        a: [
          'Sí. Si un cargo o incumplimiento detectado automáticamente (por ejemplo, velocidad o viajes interregionales) te afecta, puedes pedir revisión humana, dar tu versión e impugnarlo. Respondemos dentro de 10 días hábiles y, mientras la revisión está pendiente, el cargo objetado no es exigible.',
        ],
      },
      {
        q: '¿Mis datos se comparten con terceros?',
        a: [
          'Solo en casos necesarios para la operación: entre MOVERENT SpA y MOVECOLLECT SpA para ejecutar el modelo contractual, con la aseguradora para gestión de siniestros, con proveedores tecnológicos, talleres y con autoridades cuando exista obligación legal. Nunca se comercializan datos personales.',
        ],
      },
      {
        q: '¿Puedo pedir que borren mis datos?',
        a: [
          'Sí. Tienes derecho a solicitar acceso, rectificación, supresión, oposición, portabilidad y bloqueo temporal de tus datos, conforme a la Ley N° 21.719, que entra en vigencia en diciembre de 2026. Puedes ejercerlos escribiendo a privacidad@movecar.pro e indicando si tu solicitud es para MOVERENT SpA o MOVECOLLECT SpA. MOVERENT responde dentro de 25 días corridos, plazo que puede prorrogarse una vez.',
        ],
      },
    ],
  },
];
