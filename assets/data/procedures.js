// Contenido estructurado a partir del Manual CE-M-03 — MANUAL DE PREPARACIONES EXÁMENES
// Y PROCEDIMIENTOS DIAGNÓSTICOS — Hospital Universitario San Rafael de Tunja (versión 1, 2025-08-19)
// icons: clock, shirt, drop, companion, pill, warning, check, no-food, id, home

const CATEGORIES = [
  {
    id: 'resonancia',
    name: 'Resonancia Magnética',
    short: 'Resonancia',
    color: 'teal',
    icon: 'magnet',
    description: 'Imágenes por RMN: simple, con medio de contraste y bajo sedación.'
  },
  {
    id: 'cardiologia',
    name: 'Cardiología',
    short: 'Cardiología',
    color: 'purple',
    icon: 'heart',
    description: 'Estudios cardiovasculares de adultos y población pediátrica.'
  },
  {
    id: 'gastro',
    name: 'Gastroenterología y Endoscopia',
    short: 'Gastroenterología',
    color: 'green',
    icon: 'endoscope',
    description: 'Endoscopias, colonoscopias y ecoendoscopias digestivas.'
  },
  {
    id: 'radiologia',
    name: 'Radiología e Imágenes Diagnósticas',
    short: 'Radiología',
    color: 'navy',
    icon: 'scan',
    description: 'Ecografías, TAC, radiografías contrastadas y biopsias guiadas.'
  },
  {
    id: 'hemodinamia',
    name: 'Hemodinamia e Intervencionismo',
    short: 'Hemodinamia',
    color: 'coral',
    icon: 'pulse',
    description: 'Cardiología intervencionista, electrofisiología, cirugía vascular y neurointervencionismo.'
  },
  {
    id: 'laboratorio',
    name: 'Laboratorio Clínico',
    short: 'Laboratorio',
    color: 'slate',
    icon: 'flask',
    description: 'Buscador de preparación previa para 256 pruebas de laboratorio.'
  }
];

// facts: quick-read badges shown on the collapsed card, for rápido reconocimiento visual
// sections: [{heading, points:[...]}]
const PROCEDURES = [

/* ===================== RESONANCIA ===================== */
{
  id: 'rmn-simple', cat: 'resonancia', n: 1,
  title: 'Resonancia Nuclear Magnética (RMN) simple',
  summary: 'Imágenes detalladas de órganos y tejidos sin rayos X ni radiación ionizante, mediante campo magnético y ondas de radio.',
  facts: ['no-food:Sin ayuno (simple)', 'shirt:Sin metales ni brillantes', 'clock:Puede tardar 30–60 min'],
  sections: [
    { heading: 'Qué esperar', points: [
      'No produce dolor ni daño conocido a los tejidos.',
      'El equipo puede hacer ruidos fuertes (martilleo, golpeteo); se usan tapones para los oídos.',
      'Intercomunicador y alarma de mano para avisar al tecnólogo durante el examen.',
      'Menores de 6 años: puede requerirse supresión de sueño (no dejarlo dormir mínimo 9 horas antes) o sedación según el especialista.'
    ]},
  ],
  warning: {
    heading: 'Contraindicaciones para la toma de RMN',
    points: [
      'Obesidad mórbida (peso mayor a 159 kg).',
      'Temperatura mayor de 38 °C (puede activar la alarma del resonador).',
      'Brackets retenedores de espacio, si el estudio es sobre el plano superior al cuello.',
      'Embarazo con edad gestacional menor de 12 semanas (requiere valoración de riesgo-beneficio por radiología).',
      'Sospecha de embarazo para estudios con contraste (decisión del radiólogo en consenso con el médico tratante).',
      'No contrastar a pacientes alérgicos al gadolinio o contrastes yodados, ni contrastados en las últimas 72 horas.',
      'Hemodiálisis: requiere sesión en las primeras 2 horas y a las 24 horas, con contraste autorizado por nefrología.',
      'Cuerpos extraños orbitarios por trauma ocular (se estudia antes con radiografía simple en dos posiciones).',
      'Claustrofobia severa.',
      'Marcapasos NO compatible con resonador; el desfibrilador cardíaco implantable es contraindicación absoluta.',
      'Clips de aneurisma intracraneal o stents insertados antes de 1995.',
      'Piercings (deben retirarse) y tutores externos con material ferromagnético.',
      'Sistemas de neuroestimulación cerebral profunda.',
      'Prótesis articulares o suturas metálicas recientes: esperar de 4 a 6 semanas.',
      'Material de osteosíntesis implantado antes de 2010 sin historia clínica que confirme compatibilidad.',
      'Esquirlas de bala, balas o restos de artefactos explosivos (riesgo de quemadura o desplazamiento).',
      'Tatuajes extensos con tinta ferromagnética de menos de 6 meses.',
      'Estudios que requieren apnea voluntaria (colangioresonancia, abdomen) están contraindicados bajo sedación.',
      'Dificultad respiratoria u oxígeno mayor a cánula nasal: revisar estabilidad antes del estudio.'
    ]
  }
},
{
  id: 'rmn-contraste', cat: 'resonancia', n: 2,
  title: 'Resonancia con medio de contraste',
  summary: 'Requiere orden médica precisa sobre lateralidad, prioridad y tipo de estudio, además de función renal reciente.',
  facts: ['clock:Ayuno mínimo 6 h', 'drop:Creatinina reciente', 'id:Autorización EPS/ARL/SOAT'],
  sections: [
    { heading: 'Antes del examen', points: [
      'Orden médica clara: simple, contrastada, con supresión de sueño o sedación, lugar anatómico, lateralidad y prioridad.',
      'Autorización previa de EPS, ARL, SOAT, ADRES u otro pagador.',
      'Reporte reciente de creatinina en parámetros normales (si está alterada, requiere nefroprotección o valoración por nefrología).',
      'TFG menor a 30 ml/min: requiere valoración y autorización de nefrología por nota médica.',
      'Entre contrastes con TFG menor a 30 ml/min: esperar 7 días con autorización de nefrología.'
    ]},
    { heading: 'Recomendaciones', points: [
      'Ropa cómoda sin elementos metálicos ni brillos; si no, se entrega bata desechable.',
      'Menores de edad o pacientes con trastorno neurológico/mental deben venir acompañados.',
      'Retirar prótesis dental y todo objeto metálico; sin esmalte; cabello seco.',
      'Ayuno mínimo de 6 horas.',
      'Desocupar la vejiga antes de iniciar el estudio.'
    ]}
  ]
},
{
  id: 'rmn-sedacion', cat: 'resonancia', n: 3,
  title: 'Resonancia bajo sedación',
  summary: 'Para pacientes que no pueden permanecer quietos por edad, condición neurológica, enfermedad mental o claustrofobia.',
  facts: ['clock:Ayuno mínimo 8 h', 'id:Valoración pre-anestésica', 'companion:Consentimiento informado'],
  sections: [
    { heading: 'Requisitos', points: [
      'Valoración pre-anestésica previa al estudio.',
      'Lista de chequeo y consentimiento informado firmado por el paciente o familiar.',
      'Ayuno mínimo de 8 horas.',
      'Acceso venoso periférico permeable, sin signos de infección.'
    ]},
    { heading: 'Resonancia para pacientes ambulatorios', points: [
      'Traer orden médica, historia clínica y autorización; facturar el estudio antes de ingresar.',
      'Traer estudios anteriores si los tiene.',
      'Ropa cómoda sin cremalleras, botones ni brillantes.',
      'Simple: no requiere ayuno. Contrastada: creatinina reciente + ayuno mínimo de 6 horas.',
      'Debe poder obedecer órdenes y permanecer inmóvil durante el estudio.'
    ]}
  ]
},

/* ===================== CARDIOLOGÍA ADULTO ===================== */
{
  id: 'eco-transtoracico', cat: 'cardiologia', sub: 'Adulto', n: 1,
  title: 'Ecocardiograma transtorácico',
  summary: 'Evalúa la estructura y función del corazón mediante ultrasonido, sin necesidad de ayuno.',
  facts: ['check:No requiere ayuno', 'pill:Continuar medicamentos habituales', 'shirt:Sin joyas en el pecho'],
  sections: [
    { heading: 'Previo al examen', points: [
      'No requiere ayuno.',
      'Tomar los medicamentos habituales.',
      'Sin joyas, objetos metálicos ni accesorios en el pecho.',
      'Hombres: traer el pecho rasurado.',
      'No aplicar cremas, lociones ni talcos en el pecho el día del examen.',
      'Traer la lista completa de medicamentos (no suspender ninguno) y ropa cómoda.',
      'Avisar al personal si sospecha estar embarazada.'
    ]},
    { heading: 'Posterior al examen', points: ['El resultado se entrega inmediatamente.'] }
  ]
},
{
  id: 'prueba-esfuerzo-cv', cat: 'cardiologia', sub: 'Adulto', n: 2,
  title: 'Prueba de esfuerzo cardiovascular',
  summary: 'Electrocardiograma bajo ejercicio controlado para evaluar la respuesta cardíaca al esfuerzo.',
  facts: ['pill:Suspender betabloqueadores 48 h antes', 'clock:Ayuno de 2 h', 'companion:Asistir acompañado'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Suspender 48 horas antes: metoprolol, verapamilo, propanolol, bisoprolol, nebivolol, carvedilol, labetalol.',
      'Otros medicamentos diferentes NO se suspenden (tomar con poca agua).',
      'Asistir con un acompañante adulto.',
      'Ayuno de 2 horas; no realizar actividad física vigorosa 2 horas antes.',
      'Ropa cómoda para ejercicio (sudadera, pantaloneta, camiseta y tenis) y una toalla de mano.',
      'Hombres: traer el pecho rasurado; no aplicar cremas, lociones ni talcos.',
      'Traer una botella de agua para hidratarse al finalizar.',
      'Informar si tiene dificultad o problemas para caminar o trotar.'
    ]},
    { heading: 'Posterior al examen', points: [
      'El resultado se entrega el mismo día en la tarde.',
      'Puede sentir sed, resequedad en boca/garganta y mareo; es normal, ayuda ingerir líquidos.'
    ]}
  ]
},
{
  id: 'eco-transesofagico', cat: 'cardiologia', sub: 'Adulto', n: 3,
  title: 'Ecocardiograma transesofágico (ETE)',
  summary: 'Evaluación cardíaca mediante sonda por vía esofágica; requiere ayuno estricto y acceso venoso.',
  facts: ['clock:Ayuno de 8 h', 'warning:Sin dentadura postiza', 'drop:Acceso venoso requerido'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Ayuno de 8 horas.',
      'Si toma warfarina, traer exámenes recientes de anticoagulación (TP, TPT, INR).',
      'Tomar los demás medicamentos habituales hasta 8 horas antes, con poca agua.',
      'Informar alergias a medicamentos o alimentos, y antecedentes de enfermedad esofágica/gástrica o endoscopias previas.',
      'NO usar dentadura postiza ni cajas dentales el día del examen.',
      'Ropa cómoda; avisar si sospecha estar embarazada.',
      'Requiere acceso venoso: informar previamente cualquier condición especial para canalización.'
    ]},
    { heading: 'Posterior al examen', points: [
      'El resultado se entrega inmediatamente.',
      'No tomar agua ni comer durante la hora siguiente al procedimiento.'
    ]}
  ]
},
{
  id: 'eco-stress-ejercicio', cat: 'cardiologia', sub: 'Adulto', n: 4,
  title: 'Ecocardiograma stress ejercicio',
  summary: 'Combina ecocardiograma con esfuerzo físico para evaluar la función cardíaca bajo demanda.',
  facts: ['clock:Ayuno de 8 h', 'pill:Suspender betabloqueadores 48 h antes', 'companion:Asistir acompañado'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Ayuno de 8 horas; no actividad física vigorosa 2 horas antes.',
      'Suspender 48 horas antes: metoprolol, verapamilo, propanolol, bisoprolol, nebivolol, carvedilol, labetalol.',
      'Otros medicamentos no se suspenden (tomar con poca agua).',
      'Asistir acompañado, con ropa cómoda para ejercicio y toalla de mano.',
      'Traer botella de agua; hombres traer el pecho rasurado, sin cremas ni talcos.',
      'Informar en agendamiento si tiene dificultad para caminar o trotar.'
    ]},
    { heading: 'Posterior al examen', points: [
      'Puede presentar sed, sequedad en boca/garganta, dolor de cabeza y mareo; es normal.',
      'El resultado se entrega inmediatamente.'
    ]}
  ]
},
{
  id: 'eco-stress-farmacologico', cat: 'cardiologia', sub: 'Adulto', n: 5,
  title: 'Ecocardiograma stress farmacológico',
  summary: 'Evalúa la función cardíaca bajo estrés inducido con medicamento (Dinitrato de Isosorbide) en vez de ejercicio.',
  facts: ['clock:Ayuno de 8 h', 'pill:Suspender betabloqueadores 48 h antes', 'warning:Reposo 6 h después'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Ayuno de 8 horas; no actividad física vigorosa 2 horas antes.',
      'Suspender 48 horas antes: metoprolol, verapamilo, propanolol, bisoprolol, nebivolol, carvedilol, labetalol.',
      'Asistir con acompañante y ropa cómoda para ejercicio.',
      'Hombres: pecho rasurado, sin cremas ni talcos.',
      'Requiere acceso venoso para el procedimiento.'
    ]},
    { heading: 'Durante y después', points: [
      'Se administra Dinitrato de Isosorbide, que puede causar dolor de cabeza, visión borrosa, mareo o náuseas transitorios (1–2 horas).',
      'Si los síntomas persisten, consultar por urgencias.'
    ]},
    { heading: 'Recomendaciones post examen', points: [
      'Reposo las 6 horas siguientes.',
      'Dieta líquida o bebidas hidratantes en la primera hora.',
      'No conducir ningún vehículo durante el resto del día.'
    ]}
  ]
},
{
  id: 'mapa-adulto', cat: 'cardiologia', sub: 'Adulto', n: 6,
  title: 'Monitoreo ambulatorio de tensión arterial (MAPA)',
  summary: 'Registro continuo de presión arterial durante 24 horas mediante grabadora portátil.',
  facts: ['clock:24 horas de registro', 'pill:No suspender medicamentos', 'warning:No agendar TAC/RX ese día'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Ropa cómoda.',
      'Traer la lista de medicamentos que toma (no suspender ninguno).',
      'No agendar citas de rayos X, TAC o resonancia el día de colocación, ya que alteran el estudio.'
    ]},
    { heading: 'Durante y posterior', points: [
      'Se entrega un registro para anotar los síntomas presentados durante el uso del MAPA.',
      'Puede realizar sus actividades habituales mientras lo lleva puesto.',
      'Regresar al día siguiente a la hora indicada para el retiro de la grabadora.'
    ]}
  ]
},
{
  id: 'holter-adulto', cat: 'cardiologia', sub: 'Adulto', n: 7,
  title: 'Holter de ritmo EKG 24 horas',
  summary: 'Registro electrocardiográfico continuo de 24 horas para detectar arritmias.',
  facts: ['clock:24 horas de registro', 'home:Permanecer en Tunja', 'shirt:Camisa de abotonar'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Camisa de abotonar adelante, sin joyas; mujeres: brasier sin varillas o un top.',
      'Hombres: pecho rasurado. No aplicar cremas, lociones ni talcos.',
      'Traer lista de medicamentos (no suspender ninguno).',
      'Ese día no debe tener cita de rayos X, TAC ni resonancia.',
      'Quedarse en Tunja: los trayectos en vehículo mayores a 30 minutos generan interferencia y pueden invalidar el examen.'
    ]},
    { heading: 'Durante y posterior', points: [
      'Se entrega un formato para registrar síntomas durante el uso del holter.',
      'Puede realizar actividades habituales.',
      'No acercarse a lavadoras, licuadoras, taladros u objetos que generen interferencia.',
      'No retirar ni manipular la grabadora: altera el resultado.',
      'Regresar al día siguiente a la hora indicada para el retiro de electrodos y grabadora, incluso si es domingo o festivo.'
    ]}
  ]
},
{
  id: 'till-test', cat: 'cardiologia', sub: 'Adulto', n: 8,
  title: 'Test de mesa basculante (Till Test)',
  summary: 'Diagnostica el síncope vasovagal evaluando la respuesta cardiovascular a cambios de posición.',
  facts: ['clock:Ayuno de 6 h', 'drop:Acceso venoso requerido', 'warning:No esmalte ni acrílicos en uñas'],
  sections: [
    { heading: 'Previo al examen', points: [
      'No suspender medicamentos para la tensión arterial; tomarlos con poca agua.',
      'Ayuno de 6 horas (no desayunar si la cita es en la mañana).',
      'Hombres: pecho rasurado; sin joyas, cremas, lociones ni talcos.',
      'NO uñas pintadas, esmaltes, acrílicos ni bases transparentes.',
      'Ropa y calzado cómodos (sudadera y tenis); asistir con acompañante.',
      'Requiere acceso venoso: informar condiciones especiales de canalización.'
    ]},
    { heading: 'Durante y después', points: [
      'Se administra Dinitrato de Isosorbide, que puede causar dolor de cabeza, visión borrosa, mareo o náuseas transitorios.',
      'Si los síntomas persisten, consultar por urgencias.'
    ]},
    { heading: 'Recomendaciones post examen', points: [
      'Reposo las 6 horas siguientes.',
      'Dieta líquida o bebidas hidratantes en la primera hora.',
      'No conducir ningún vehículo durante el resto del día.'
    ]}
  ]
},

/* ===================== CARDIOLOGÍA PEDIÁTRICA ===================== */
{
  id: 'eco-transtoracico-ped', cat: 'cardiologia', sub: 'Pediátrica', n: 9,
  title: 'Ecocardiograma transtorácico pediátrico',
  summary: 'Recomendaciones generales: acompañante mayor de edad, baño previo, ropa cómoda y desayunado.',
  facts: ['companion:Acompañante mayor de edad', 'check:Desayunado', 'shirt:Camisa de abertura al frente'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Asistir siempre con acompañante mayor de edad.',
      'Baño general previo a la toma del estudio; ropa cómoda y desayunado.',
      'Menores de 5 años: de preferencia no dejarlos dormir 12 horas previas al procedimiento.',
      'Camisas de abertura al frente (no esqueletos) que faciliten descubrir el pecho.',
      'Traer fotocopia de la orden médica donde se solicita el examen.'
    ]}
  ]
},
{
  id: 'prueba-esfuerzo-ped', cat: 'cardiologia', sub: 'Pediátrica', n: 10,
  title: 'Prueba de esfuerzo pediátrica',
  summary: 'Evaluación cardíaca bajo ejercicio en población pediátrica.',
  facts: ['pill:No tomar metoprolol/carvedilol/propanolol ese día', 'check:Haber orinado antes', 'drop:Traer Gatorade'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Si toma metoprolol, carvedilol o propanolol, NO tomarlo el día del examen.',
      'El paciente debe haber orinado antes de la realización del examen.',
      'Asistir con resumen de historia clínica y exámenes previos (ecocardiograma, electrocardiograma, prueba de esfuerzo).',
      'Traer una botella de Gatorade.',
      'Traer fórmula de los medicamentos que esté tomando actualmente.'
    ]}
  ]
},
{
  id: 'holter-ped', cat: 'cardiologia', sub: 'Pediátrica', n: 11,
  title: 'Holter 24 horas pediátrico',
  summary: 'Registro electrocardiográfico continuo de 24 horas en niños y adolescentes.',
  facts: ['pill:Traer pilas AAA alcalinas', 'home:Permanecer en el perímetro urbano', 'warning:Sin celular'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Traer un par de pilas triple "AAA" alcalinas.',
      'Sin joyas, nada de metal, sin celular.',
      'Adolescentes con vello: rasurar la zona del tórax (los electrodos son adherentes y duelen al retirar).',
      'El día del examen no puede viajar; debe permanecer 24 horas dentro del perímetro urbano.',
      'Ese día no debe tener citas de rayos X de tórax, TAC ni resonancia.',
      'Fotocopia de historia clínica y exámenes previos; fórmula de medicamentos actuales.'
    ]}
  ]
},
{
  id: 'ekg-ped', cat: 'cardiologia', sub: 'Pediátrica', n: 12,
  title: 'Electrocardiograma (EKG) pediátrico',
  summary: 'Registro eléctrico del corazón en un solo momento, no invasivo.',
  facts: ['warning:Sin joyas ni metal', 'id:Orden médica en fotocopia', 'check:Sin celular'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Sin joyas, nada de metal, sin celular.',
      'Adolescentes con vello: rasurar la zona del tórax.',
      'Traer fotocopia de la orden médica donde se solicita el examen.',
      'Fotocopia de historia clínica y exámenes previos; fórmula de medicamentos actuales.'
    ]}
  ]
},
{
  id: 'mapa-ped', cat: 'cardiologia', sub: 'Pediátrica', n: 13,
  title: 'MAPA (mapa de tensión arterial) pediátrico',
  summary: 'Monitoreo ambulatorio de tensión arterial de 24 horas en población pediátrica.',
  facts: ['pill:Traer pilas AA alcalinas', 'home:Permanecer en Tunja', 'id:Orden médica en fotocopia'],
  sections: [
    { heading: 'Previo al examen', points: [
      'Traer un par de pilas doble "AA" alcalinas.',
      'El día del examen no puede viajar; debe quedarse en Tunja con familiar, amigo o en hotel.',
      'Traer fotocopia de la orden médica.',
      'Fotocopia de historia clínica y exámenes previos; fórmula de medicamentos actuales.'
    ]}
  ]
},

/* ===================== GASTROENTEROLOGÍA / ENDOSCOPIA ===================== */
{
  id: 'colonoscopia', cat: 'gastro', n: 1,
  title: 'Colonoscopia / resección de lesiones en el colon',
  summary: 'Examen del revestimiento del colon y recto con instrumento tubular flexible; permite biopsias y extirpar pólipos.',
  facts: ['drop:4 sobres de Nulytely', 'clock:Dieta líquida el día anterior', 'pill:Suspender anticoagulantes 3 días antes'],
  sections: [
    { heading: 'Indicaciones', points: [
      'Comprar 4 sobres de NULYTELY.',
      'Si toma anticoagulantes (aspirineta, cumadín, warfarina), suspenderlos 3 días antes con el visto bueno de su médico.',
      'No ingerir 5 días antes: granadilla, pitaya, ajonjolí ni linaza.'
    ]},
    { heading: 'Día anterior al examen', points: [
      'Dieta totalmente líquida (caldos, jugos sin leche, agua de panela, aromáticas). No gelatina, Gatorade ni bebidas con colorantes.',
      'Diluir cada sobre de NULYTELY en un litro de agua; agitar fuertemente y mantener frío.',
      'Desde las 11 a.m., tomar un vaso de la preparación cada 15 minutos hasta completar 4 litros.',
      'Mantenerse hidratado.'
    ]},
  ],
  warning: { heading: 'Notas importantes', points: [
    'Para resección de colon: llevar tiempos de coagulación (PT, PTT, INR).',
    'En caso de colostomía, consulte antes: la preparación puede variar.'
  ]}
},
{
  id: 'ligadura-hemorroides', cat: 'gastro', n: 2,
  title: 'Ligadura de hemorroides / colostomía / rectosigmoidoscopia / ecoendoscopia de recto',
  summary: 'Procedimientos de la región anorrectal que requieren preparación con enemas la noche anterior.',
  facts: ['drop:3 enemas Travad 1000 ml', 'clock:Dieta normal el día anterior', 'pill:Tensión a las 4 a.m.'],
  sections: [
    { heading: 'Indicaciones (vía rectal)', points: [
      'Aplicarse 3 enemas de Travad 1000 ml.',
      'Día anterior: dieta normal.',
      'Aplicar el primer enema a las 8:00 p.m. y el segundo a las 10:00 p.m.'
    ]},
    { heading: 'Medicamentos', points: [
      'Si toma medicamentos para la tensión, continúe su medicación habitual.',
      'El día del procedimiento, tome el medicamento para la tensión a las 4:00 a.m. con una cucharadita de agua.'
    ]}
  ]
},
{
  id: 'egd', cat: 'gastro', n: 3,
  title: 'Esofagogastroduodenoscopia / escisión de pólipos gástricos / ligadura de varices esofágicas',
  summary: 'Visualiza boca, esófago, estómago y duodeno para detectar hemorragias, inflamación, tumores, pólipos o úlceras.',
  facts: ['clock:Cena a las 6 p.m.', 'warning:Evitar pigmentos rojos', 'pill:Suspender anticoagulantes 3 días antes'],
  sections: [
    { heading: 'Indicaciones', points: [
      'Día anterior: no ingerir alimentos con pigmentos rojos (remolacha, jugo de mora) ni carnes rojas.',
      'Cena a las 6:00 p.m.: una aromática y galletas.',
      'Si toma anticoagulantes (aspirineta, cumadín, warfarina), suspenderlos 3 días antes con visto bueno médico.'
    ]}
  ],
  warning: { heading: 'Nota', points: ['Para escisión de pólipo gástrico y ligadura de varices: llevar tiempos de coagulación (PT, PTT, INR).'] }
},
{
  id: 'ecoendoscopia-biliopancreatica', cat: 'gastro', n: 4,
  title: 'Ecoendoscopia biliopancreática — estómago — esófago',
  summary: 'Combina endoscopia y ecografía para ver estómago, esófago, duodeno, vesícula y vía biliar.',
  facts: ['clock:Cena suave antes de 6 p.m.', 'warning:Evitar pigmentos rojos y carnes rojas'],
  sections: [
    { heading: 'Indicaciones', points: [
      'Día anterior: no ingerir alimentos con pigmentos rojos (remolacha, jugo de mora).',
      'Evitar las carnes rojas.',
      'Cena suave (aromática, consomé, galletas) y temprano, máximo a las 6 p.m.'
    ]}
  ]
},
{
  id: 'ecoendoscopia-puncion', cat: 'gastro', n: 5,
  title: 'Ecoendoscopia con punción',
  summary: 'Combina endoscopia y ecografía para visualizar las capas del tubo digestivo y lesiones en órganos abdominales.',
  facts: ['clock:Cena suave antes de 6 p.m.', 'pill:Suspender anticoagulantes 3 días antes', 'id:Traer reportes previos'],
  sections: [
    { heading: 'Indicaciones', points: [
      'Día anterior: no ingerir alimentos con pigmentos rojos (remolacha, jugo de mora); evitar carnes rojas.',
      'Cena suave y temprano, máximo a las 6 p.m.',
      'Si toma anticoagulantes (aspirineta, cumadín, warfarina), suspenderlos 3 días antes con visto bueno médico.',
      'Traer reporte de endoscopia y de biopsia previa (si aplica), resultados de coagulación (TP, PTT), resultados de exámenes e historia clínica.'
    ]}
  ]
},
{
  id: 'prueba-aliento', cat: 'gastro', n: 6,
  title: 'Prueba de aliento (Helicobacter pylori)',
  summary: 'Método no invasivo, sencillo y rápido para detectar H. pylori en el estómago.',
  facts: ['warning:Sin medicamentos gástricos 20 días antes', 'clock:Ayuno total', 'companion:Acompañante entre 18 y 60 años'],
  sections: [
    { heading: 'Indicaciones', points: ['Durante los 20 días anteriores a la cita, no tomar medicamentos para la gastritis ni antibióticos.'] },
    { heading: 'Recomendaciones generales', points: [
      'Ayuno total.',
      'Traer orden médica y autorización.',
      'Disponibilidad de tiempo (2 a 3 horas).',
      'Acompañante obligatorio: mayor de 18 y menor de 60 años.',
      'No realizar actividades importantes ni conducir inmediatamente después, por efecto de la sedación.',
      'Ropa cómoda, sin esmalte en las uñas ni labial.'
    ]}
  ]
},

/* ===================== RADIOLOGÍA E IMÁGENES ===================== */
{
  id: 'eco-abdominal', cat: 'radiologia', n: 1,
  title: 'Ecografía abdominal y hepatobiliar',
  summary: 'Evalúa hígado, vesícula, vías biliares, páncreas, bazo y riñones.',
  facts: ['clock:Ayuno mínimo 6 h (mayores de 10 años)', 'warning:Evitar lácteos y leguminosas'],
  sections: [ { heading: 'Indicaciones', points: [
    'Mayores de 10 años: asistir en ayuno mínimo de 6 horas.',
    'El día anterior, evitar el consumo de lácteos y leguminosas.'
  ]}]
},
{
  id: 'eco-renal', cat: 'radiologia', n: 2,
  title: 'Ecografía renal y de vías urinarias',
  summary: 'Evalúa riñones, uréteres y vejiga.',
  facts: ['drop:Vejiga llena antes del estudio'],
  sections: [ { heading: 'Indicaciones', points: ['Asistir con vejiga llena antes de la toma del estudio y/o clampear la sonda vesical.'] }]
},
{
  id: 'eco-mama', cat: 'radiologia', n: 3,
  title: 'Ecografía de mama',
  summary: 'Complemento de la mamografía para evaluar tejido mamario.',
  facts: ['check:No requiere ayuno', 'shirt:Axilas rasuradas o depiladas'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno.',
    'Axilas rasuradas o depiladas.',
    'Si también tiene mamografía solicitada, debe realizarse primero la mamografía y luego la ecografía.'
  ]}]
},
{
  id: 'eco-pelvica', cat: 'radiologia', n: 4,
  title: 'Ecografía pélvica',
  summary: 'Evalúa órganos de la pelvis; requiere vejiga llena.',
  facts: ['drop:Vejiga llena antes del estudio'],
  sections: [ { heading: 'Indicaciones', points: ['Asistir con vejiga llena antes de la toma del estudio y/o clampear la sonda vesical.'] }]
},
{
  id: 'eco-tejidos-blandos', cat: 'radiologia', n: 5,
  title: 'Ecografía de tejidos blandos, cuello, tiroides, tórax, testículo y transfontanelar',
  summary: 'Estudios ecográficos que no requieren preparación previa.',
  facts: ['check:No requiere preparación'],
  sections: [ { heading: 'Indicaciones', points: ['No requiere preparación.'] }]
},
{
  id: 'mamografia', cat: 'radiologia', n: 6,
  title: 'Mamografía',
  summary: 'Estudio radiológico de tamizaje y diagnóstico de la mama.',
  facts: ['check:No requiere ayuno', 'warning:Sin desodorante ni talco en axilas'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno.',
    'Axilas rasuradas o depiladas.',
    'No aplicar desodorante, perfume, talco, limón, leche de magnesia ni cremas sobre axilas o senos.'
  ]}]
},
{
  id: 'tac-contrastado', cat: 'radiologia', n: 7,
  title: 'TAC contrastado: cerebral, abdomen, tórax, cuello, urotomografía',
  summary: 'Tomografía con medio de contraste intravenoso u oral según el diagnóstico.',
  facts: ['clock:Ayuno mínimo 2 h', 'drop:Creatinina menor a 72 h', 'companion:Asistir acompañado'],
  sections: [ { heading: 'Indicaciones', points: [
    'Ayuno mínimo de 2 horas; asistir acompañado.',
    'Resultado de creatinina con menos de 72 horas.',
    'TAC abdominal: requiere preparación previa con contraste hidrosoluble; el TAC se realiza 3 horas después del último trago de la preparación, según el diagnóstico.',
    'Venir con bata; acceso venoso permeable en pliegue con catéter N.º 18.',
    'Debe poder obedecer órdenes y permanecer inmóvil (neonatos, pediátricos o con déficit cognitivo pueden requerir sedación o anestesia).'
  ]}]
},
{
  id: 'angiotac', cat: 'radiologia', n: 8,
  title: 'AngioTAC',
  summary: 'Estudio angiográfico por tomografía con contraste para evaluar vasos sanguíneos.',
  facts: ['clock:Ayuno mínimo 2 h', 'drop:Creatinina menor a 48 h', 'companion:Asistir acompañado'],
  sections: [ { heading: 'Indicaciones', points: [
    'Ayuno mínimo de 2 horas; asistir acompañado.',
    'Resultado de creatinina con menos de 48 horas.',
    'Acceso venoso permeable con yelco N.º 18, preferiblemente en pliegue izquierdo.',
    'Debe poder obedecer órdenes y permanecer inmóvil (casos especiales pueden requerir sedación o anestesia).'
  ]}]
},
{
  id: 'tac-simple', cat: 'radiologia', n: 9,
  title: 'TAC simple: cerebral, senos paranasales, cara, órbitas, extremidades, articular, abdominal y tórax',
  summary: 'Tomografía sin medio de contraste.',
  facts: ['check:No requiere ayuno', 'companion:Asistir acompañado'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno; asistir acompañado.',
    'Debe poder obedecer órdenes y permanecer inmóvil durante el estudio.'
  ]}]
},
{
  id: 'urotac', cat: 'radiologia', n: 10,
  title: 'UroTAC',
  summary: 'Tomografía enfocada en el sistema urinario.',
  facts: ['check:No requiere ayuno', 'drop:Vejiga llena', 'companion:Asistir acompañado'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno; asistir acompañado.',
    'Vejiga llena antes del estudio y/o clampear sonda vesical.'
  ]}]
},
{
  id: 'enterotomografia', cat: 'radiologia', n: 11,
  title: 'Enterotomografía',
  summary: 'Estudio del intestino delgado con preparación oral de agua en el servicio.',
  facts: ['clock:Ayuno mínimo 2 h', 'drop:Traer 1.5 L de agua', 'drop:Creatinina menor a 48 h'],
  sections: [ { heading: 'Indicaciones', points: [
    'Ayuno mínimo de 2 horas; asistir acompañado.',
    'Resultado de creatinina con menos de 48 horas.',
    'Acceso venoso permeable con catéter N.º 18.',
    'Traer 1.5 litros de agua para preparación en el servicio (debe tolerar vía oral).'
  ]}]
},
{
  id: 'mielotac', cat: 'radiologia', n: 12,
  title: 'MieloTAC y cisternotomografía',
  summary: 'Estudio del canal raquídeo o cisternas mediante contraste, con requisitos de coagulación.',
  facts: ['clock:Ayuno mínimo 6 h', 'drop:Coagulación y hemograma menor a 48 h'],
  sections: [ { heading: 'Indicaciones', points: [
    'Ayuno mínimo de 6 horas; asistir acompañado; venir con bata.',
    'Creatinina con menos de 48 horas.',
    'Tiempos de coagulación y cuadro hemático con menos de 48 horas.',
    'Acceso venoso permeable con catéter N.º 18.'
  ]}]
},
{
  id: 'radiografia-convencional', cat: 'radiologia', n: 13,
  title: 'Radiografía convencional',
  summary: 'Estudio radiológico simple sin preparación especial para adultos.',
  facts: ['companion:Pediátricos: 2 familiares'],
  sections: [ { heading: 'Indicaciones', points: ['Pacientes pediátricos requieren compañía de dos familiares.'] }]
},
{
  id: 'colostograma', cat: 'radiologia', n: 14,
  title: 'Colostograma',
  summary: 'Estudio radiológico a través de la colostomía.',
  facts: ['check:No requiere ayuno', 'drop:Traer bolsa de colostomía limpia'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno; venir con bata.',
    'Traer la bolsa de colostomía desocupada y limpia.',
    'Evitar lácteos, derivados y leguminosas.',
    'Debe poder obedecer órdenes y colaborar durante el estudio.'
  ]}]
},
{
  id: 'colon-enema', cat: 'radiologia', n: 15,
  title: 'Radiografía de colon por enema',
  summary: 'Estudio del colon con medio de contraste vía rectal.',
  facts: ['drop:Enema oral el día anterior', 'warning:Adultos requieren preparación completa'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno; dieta líquida el día del examen; venir con bata.',
    'Menores de 12 años no necesitan preparación o según indicación médica (dieta líquida antes del estudio).',
    'Adultos: día anterior con dieta líquida + 1/2 frasco de enema oral en la mañana y 1/2 en la tarde; evitar leguminosas, lácteos y derivados.',
    'Debe poder obedecer órdenes y colaborar durante el estudio.'
  ]}]
},
{
  id: 'cinedeglucion', cat: 'radiologia', n: 16,
  title: 'Cinedeglución',
  summary: 'Evalúa el proceso de deglución en tiempo real con radiología dinámica.',
  facts: ['clock:Pediátricos: ayuno 4 h', 'drop:Traer compota, ponqué y agua'],
  sections: [ { heading: 'Indicaciones', points: [
    'Ayuno solo para pacientes pediátricos y neonatos, mínimo 4 horas. Adultos no requieren ayuno.',
    'Traer compota, ponqué y una botella de agua; asistir acompañado.',
    'Retirar sonda nasogástrica antes del estudio, con autorización previa del servicio tratante.'
  ]}]
},
{
  id: 'transito-intestinal', cat: 'radiologia', n: 17,
  title: 'Tránsito intestinal convencional y con marcadores',
  summary: 'Evalúa el tiempo de tránsito a través del intestino.',
  facts: ['clock:Ayuno mínimo 6 h', 'drop:Traer cápsula de marcadores si aplica'],
  sections: [ { heading: 'Indicaciones', points: [
    'Si es tránsito colónico con marcadores, traer la cápsula con marcadores.',
    'Ayuno mínimo de 6 horas; venir con bata.',
    'Debe poder obedecer órdenes y colaborar durante el estudio.'
  ]}]
},
{
  id: 'cistografia', cat: 'radiologia', n: 18,
  title: 'Cistografía miccional, uretrografía combinada y uretrocistografía retrógrada',
  summary: 'Estudio radiológico de la vejiga y la uretra con contraste.',
  facts: ['check:No requiere ayuno', 'drop:Parcial de orina y urocultivo negativos (< 72 h)'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno; venir con bata.',
    'Reporte de parcial de orina y urocultivo negativo, con menos de 72 horas.',
    'Debe poder obedecer indicaciones.'
  ]}]
},
{
  id: 'esofagograma', cat: 'radiologia', n: 19,
  title: 'Esofagograma / radiografía de vías digestivas altas',
  summary: 'Estudio con contraste oral del esófago y tracto digestivo alto.',
  facts: ['clock:Ayuno 6 h (adultos) / 4 h (lactantes)', 'companion:2 adultos para lactantes'],
  sections: [ { heading: 'Indicaciones', points: [
    'Ayuno mínimo: adultos 6 horas, lactantes 4 horas.',
    'Acompañamiento de 2 adultos en el caso de lactantes; traer dos teteros.',
    'Venir con bata; debe poder obedecer indicaciones.'
  ]}]
},
{
  id: 'colangiografia', cat: 'radiologia', n: 20,
  title: 'Colangiografía y fistulografía',
  summary: 'Estudio radiológico de vías biliares o trayectos fistulosos con contraste.',
  facts: ['check:No requiere ayuno', 'clock:Clampear sonda 4–6 h antes'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno; venir con bata.',
    'En colangiografía, clampear la sonda de 4 a 6 horas antes del procedimiento.',
    'Debe poder obedecer indicaciones.'
  ]}]
},
{
  id: 'paracentesis', cat: 'radiologia', n: 21,
  title: 'Paracentesis y toracentesis',
  summary: 'Drenaje guiado de líquido abdominal (ascítico) o pleural.',
  facts: ['drop:Hemograma, PT, PTT, INR < 48 h', 'companion:Venir acompañado'],
  sections: [ { heading: 'Indicaciones', points: [
    'No requiere ayuno; venir con bata.',
    'Resultados de cuadro hemático, PT, PTT, INR con menos de 48 horas.',
    'Suspender anticoagulación según indicación médica.',
    'Venir acompañado de familiar o cuidador.',
    'Hb < 8 g/dl, plaquetas < 100.000 o INR > 1.4: el servicio tratante debe solicitar transfusión antes del procedimiento.'
  ]}]
},
{
  id: 'biopsias-guiadas', cat: 'radiologia', n: 22,
  title: 'Biopsia de tiroides, hepática, mamaria, renal, torácica, ósea y otras — drenajes',
  summary: 'Toma de muestra guiada por imagen para estudio histopatológico.',
  facts: ['clock:Ayuno mínimo 6 h', 'drop:Hemograma, PT, PTT, INR < 48 h', 'warning:Ingresar en cama o camilla'],
  sections: [ { heading: 'Indicaciones', points: [
    'Ayuno mínimo de 6 horas.',
    'Resultados de cuadro hemático, PT, PTT, INR con menos de 48 horas.',
    'Suspender anticoagulación según indicación médica; no traer joyas.',
    'Venir acompañado, en bata, e ingresar al servicio de radiología en cama o camilla.',
    'Hb < 8 g/dl, plaquetas < 100.000 o INR > 1.4: el servicio tratante debe solicitar transfusión antes del procedimiento.'
  ]}]
},

/* ===================== HEMODINAMIA E INTERVENCIONISMO ===================== */
{
  id: 'hemodinamia-general', cat: 'hemodinamia', n: 1,
  title: 'Preparación general para procedimientos de hemodinamia',
  summary: 'Requisitos comunes para pacientes ambulatorios que se realizan procedimientos en el servicio de hemodinamia.',
  facts: ['clock:Ayuno mínimo 6 h', 'warning:Rasurado en zona genital y muñeca', 'companion:Acompañante todo el día'],
  sections: [ { heading: 'Preparación', points: [
    'Ayuno de al menos 6 horas previo al procedimiento.',
    'Tener un acompañante con disponibilidad todo el día.',
    'Rasurado en zona genital; si hay vello en antebrazos, rasurar también la zona de la muñeca (radial y cubital).',
    'Llevar muda de ropa cómoda, aseo personal y calzado, en caso de requerir hospitalización.',
    'Preguntar al personal qué medicamentos debe suspender antes del procedimiento.',
    'Retirar prótesis dental removible y entregarla al familiar o cuidador.',
    'Llegar 30 minutos antes con orden, autorización, resumen de historia clínica y copia del documento de identidad.',
    'Llevar en físico los reportes de exámenes complementarios.',
    'Neurointervencionismo: cumplir los días de doble antiagregación indicados por el especialista.',
    'Electrofisiología: llevar cabestrillo en caso de requerir inserción de dispositivos.'
  ]}]
},
{
  id: 'cardiologia-intervencionista', cat: 'hemodinamia', n: 2,
  title: 'Cardiología intervencionista',
  summary: 'Procedimientos como cateterismo y angioplastia, con requisitos de laboratorio del día del procedimiento.',
  facts: ['clock:Ayuno mínimo 6 h', 'drop:Creatinina, hemograma y coagulación del día', 'companion:Acompañante obligatorio'],
  sections: [
    { heading: 'Preparación', points: [
      'Ayuno mínimo de 6 horas.',
      'Bata quirúrgica con abertura hacia adelante.',
      'Rasurado en zona genital y, si hay vello, en la zona de la muñeca (radial y cubital).',
      'Retirar prótesis dental removible y entregarla al familiar.',
      'No portar esmalte en las uñas.',
      'Canalización en miembro superior izquierdo con jelco 18G o 20G, vía permeable.',
      'No puncionar la arteria radial derecha para muestras arteriales (dificulta el acceso vascular).',
      'Tener acompañante el día del procedimiento.'
    ]},
    { heading: 'Laboratorios (del día del procedimiento)', points: [
      'Función renal (creatinina y BUN): si creatinina > 1.4 o aumento de 0.3 respecto a la basal, requiere interconsulta por nefrología (no aplica en urgencias vitales).',
      'Cuadro hemático completo: Hb < 8 mg/dl, plaquetas < 50.000 o leucocitosis con signos de infección requieren tratamiento previo (no aplica en urgencias vitales).',
      'Tiempos de coagulación (PT, PTT, INR): con anticoagulación, se interviene con INR < 1.5 (no aplica en urgencias vitales).'
    ]}
  ]
},
{
  id: 'electrofisiologia', cat: 'hemodinamia', n: 3,
  title: 'Electrofisiología',
  summary: 'Estudios y ablaciones eléctricas cardíacas, con preparación específica para implante de dispositivos.',
  facts: ['clock:Ayuno mínimo 6 h', 'warning:Baño con clorhexidina', 'drop:Canalización bilateral si hay implante'],
  sections: [
    { heading: 'Preparación', points: [
      'Ayuno mínimo de 6 horas; bata quirúrgica con abertura hacia adelante.',
      'Rasurado en zona genital para estudios electrocardiográficos y ablación.',
      'Implante de dispositivo: rasurado completo del tórax, evitando lesiones.',
      'NO insertar catéteres venosos centrales subclavios (derecho o izquierdo) si se requiere implante de dispositivo.',
      'Retirar prótesis dental removible y entregarla al familiar.',
      'Implante de dispositivo: canalización bilateral en ambos miembros superiores con jelco 18G o 20G.',
      'Baño con clorhexidina la noche anterior y la mañana del procedimiento.',
      'Tener acompañante el día del procedimiento.'
    ]},
    { heading: 'Laboratorios y estudios complementarios', points: [
      'Función renal (creatinina y BUN) del día del procedimiento.',
      'Cuadro hemático completo del día del procedimiento.',
      'Tiempos de coagulación del día del procedimiento.',
      'Reporte de ecocardiograma transesofágico.'
    ]}
  ]
},
{
  id: 'cirugia-vascular', cat: 'hemodinamia', n: 4,
  title: 'Cirugía vascular',
  summary: 'Procedimientos endovasculares con requisitos de laboratorio del día del procedimiento.',
  facts: ['clock:Ayuno mínimo 6 h', 'drop:Función renal, hemograma y coagulación del día'],
  sections: [
    { heading: 'Preparación', points: [
      'Ayuno mínimo de 6 horas; bata quirúrgica con abertura hacia adelante.',
      'Rasurado en zona genital.',
      'Retirar prótesis dental removible y entregarla al familiar.',
      'Canalización en miembro superior izquierdo con jelco 18G o 20G, vía permeable.',
      'Tener acompañante el día del procedimiento.'
    ]},
    { heading: 'Laboratorios y estudios complementarios', points: [
      'Función renal (creatinina y BUN): si creatinina > 1.4, requiere interconsulta por nefrología (no aplica en urgencias vitales).',
      'Cuadro hemático completo del día del procedimiento.',
      'Tiempos de coagulación del día del procedimiento.'
    ]}
  ]
},
{
  id: 'neurointervencionismo', cat: 'hemodinamia', n: 5,
  title: 'Neurointervencionismo',
  summary: 'Procedimientos endovasculares intracraneales; requiere estudios de imagen previos.',
  facts: ['clock:Ayuno mínimo 6 h', 'drop:Función renal, hemograma y coagulación del día', 'warning:Reporte de RMN/TAC/AngioTAC previo'],
  sections: [
    { heading: 'Preparación', points: [
      'Ayuno mínimo de 6 horas; bata quirúrgica con abertura hacia adelante.',
      'Rasurado en zona genital y, si hay vello, en la muñeca (radial y cubital).',
      'Retirar prótesis dental removible y entregarla al familiar.',
      'Canalización en miembro superior izquierdo con jelco 18G o 20G, vía permeable.',
      'Tener acompañante el día del procedimiento.'
    ]},
    { heading: 'Laboratorios y estudios complementarios', points: [
      'Función renal (creatinina y BUN): si creatinina > 1.4, requiere interconsulta por nefrología (no aplica en urgencias vitales).',
      'Cuadro hemático completo y tiempos de coagulación del día del procedimiento.',
      'Reporte de resonancias magnéticas, TAC, angioTAC, entre otros.'
    ]}
  ]
}
];

const GLOSSARY = [
  { term: 'Ayuno', def: 'Periodo de tiempo en el que el paciente debe abstenerse de consumir alimentos y/o bebidas antes de un examen, para evitar alteraciones en los resultados.' },
  { term: 'Colangioresonancia', def: 'Tipo especial de resonancia magnética que produce imágenes detalladas de los sistemas hepatobiliar y pancreático: hígado, vesícula, conductos biliares y páncreas.' },
  { term: 'Ecocardiograma', def: 'Prueba imprescindible en cardiología que usa ultrasonido para detectar anomalías en la estructura y función del corazón y grandes vasos.' },
  { term: 'Ecoendoscopia', def: 'Técnica diagnóstica y terapéutica que combina un endoscopio flexible con un ecógrafo, para visualizar las capas de la pared del tubo digestivo.' },
  { term: 'Endoscopia de vías digestivas altas', def: 'Procedimiento que visualiza esófago, estómago y parte superior del intestino delgado con un tubo flexible con cámara.' },
  { term: 'Estudio electrofisiológico', def: 'Permite demostrar alteraciones en la transmisión neuromuscular y orientar el diagnóstico hacia una alteración postsináptica.' },
  { term: 'Resonancia magnética', def: 'Procedimiento que emplea campos magnéticos y ondas de radio para formar imágenes de las estructuras internas del cuerpo.' },
  { term: 'Test de mesa basculante', def: 'Permite el diagnóstico de síncope vasovagal de causa desconocida y caracterizar los componentes cardioinhibidor y vasodepresor de la respuesta.' }
];
