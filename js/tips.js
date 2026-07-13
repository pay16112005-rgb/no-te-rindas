// Consejos de entrenamiento y hábitos saludables, organizados por categoría.
// Son un complemento a lo que indique su entrenadora, no un reemplazo.

const CATEGORIAS_CONSEJOS = [
  {
    id: "piernas",
    nombre: "Piernas",
    consejos: [
      "Antes de sentadillas o prensa, calienta con movilidad de cadera y tobillo por 5 minutos; rindes más y te lesionas menos.",
      "Baja en sentadilla controlando 2-3 segundos; el descenso lento activa más fibra muscular que solo bajar rápido.",
      "Si sientes las rodillas raras en prensa o sentadilla, revisa que no se vayan hacia adentro; empuja con los talones.",
      "Entre 8 y 12 repeticiones por serie suele ser el rango más eficiente para tonificar piernas.",
      "El peso muerto rumano trabaja isquiotibiales y glúteo a la vez; mantén la espalda neutra en todo momento.",
      "Descansa 60-90 segundos entre series de pierna; es tiempo suficiente para rendir bien en la siguiente serie.",
      "Si un día las piernas están muy cansadas del entrenamiento anterior, baja el peso mejor que sacrificar la técnica.",
      "Alterna entre ejercicios bilaterales (sentadilla) y unilaterales (zancadas, step up) para trabajar equilibrio y fuerza.",
      "El estiramiento de cuádriceps y isquiotibiales después de entrenar ayuda a reducir la rigidez al día siguiente.",
      "La progresión no siempre es más peso; también puedes sumar una repetición más o mejorar la técnica.",
      "Camina o usa la bici estática 5-10 minutos antes de piernas pesadas para activar la circulación.",
      "Si entrenas piernas dos veces por semana, deja al menos 48 horas de por medio para recuperar bien.",
      "La hidratación afecta directamente el rendimiento en piernas: toma agua durante todo el entrenamiento, no solo al final.",
      "El dolor muscular (agujetas) no es sinónimo de buen entrenamiento; puedes progresar sin sentirte destruida cada vez.",
      "Prioriza la técnica sobre el peso en ejercicios como sentadilla búlgara; el equilibrio también se entrena."
    ]
  },
  {
    id: "gluteos",
    nombre: "Glúteos",
    consejos: [
      "El empuje de cadera (hip thrust) es de los ejercicios más efectivos para glúteo; aprieta arriba 1-2 segundos en cada repetición.",
      "Antes de entrenar glúteo, activa la zona con puentes de glúteo sin peso; mejora la conexión mente-músculo.",
      "En la patada de glúteo (kickback), evita usar solo el impulso de la espalda; el movimiento debe salir de la cadera.",
      "Combina ejercicios pesados (hip thrust, sentadilla) con otros de aislamiento (abducción de cadera) para trabajo completo.",
      "Sentir el glúteo trabajar (y no solo la pierna) suele mejorar con repeticiones más lentas y controladas.",
      "El peso muerto sumo, con pies más abiertos, enfatiza más el glúteo que el peso muerto convencional.",
      "No hay ejercicio mágico único; la combinación de varios ángulos (empuje, extensión, abducción) da mejores resultados.",
      "Descansa lo suficiente entre series de glúteo pesado (hip thrust con carga) para mantener buena técnica, unos 90 segundos.",
      "La conexión mente-músculo se entrena: antes de la serie, piensa conscientemente en apretar el glúteo en cada repetición.",
      "Si sientes más cuádriceps que glúteo en sentadilla, prueba abrir un poco más los pies y bajar más profundo.",
      "El trabajo de glúteo también se beneficia de caminar en subida o usar la máquina de escalones (stair climber).",
      "La progresión de peso en hip thrust suele ser más rápida que en otros ejercicios; no te compares con el peso de piernas.",
      "Un buen calentamiento de cadera con bandas elásticas antes de entrenar mejora la activación del glúteo.",
      "Registra tus pesos y repeticiones; ver el progreso escrito ayuda a notar avances que a simple vista cuestan ver."
    ]
  },
  {
    id: "espalda",
    nombre: "Espalda",
    consejos: [
      "En dominadas o jalones, imagina que llevas el codo hacia el bolsillo trasero; ayuda a activar dorsal en vez de solo brazo.",
      "El remo con barra o mancuerna requiere mantener la espalda baja neutra, no redondeada, para evitar lesiones.",
      "Una espalda ancha se construye con constancia en jalones y remos, combinando agarres anchos y cerrados.",
      "Antes de jalar peso pesado, calienta los hombros con rotaciones y bandas elásticas para prevenir molestias.",
      "En el jalón al pecho, evita usar solo los brazos; piensa en llevar los omóplatos hacia abajo y atrás primero.",
      "El peso muerto convencional también fortalece espalda baja; mantén el pecho arriba y la barra pegada al cuerpo.",
      "Trabajar espalda con distintos ángulos (jalón al pecho, remo horizontal, remo en punta) da un desarrollo más completo.",
      "Si sientes tensión en el cuello al hacer remo, revisa que no estés encogiendo los hombros hacia las orejas.",
      "La postura del día a día también afecta cómo se ve la espalda entrenada; cuida sentarte con el pecho abierto.",
      "El estiramiento de dorsal (colgarse de una barra unos segundos) ayuda a descomprimir después de entrenar espalda pesada.",
      "Aumentar el peso en remo poco a poco, sin perder técnica, construye una espalda fuerte de forma sostenible.",
      "Una espalda ancha y fuerte no se 'reduce' entrenando más suave; se sigue fortaleciendo con cargas progresivas.",
      "Alternar agarre supino y prono en jalones trabaja el dorsal desde ángulos ligeramente distintos.",
      "El core fuerte ayuda a mantener buena postura en remo; no descuides el trabajo de abdomen aunque el foco sea espalda."
    ]
  },
  {
    id: "brazos",
    nombre: "Brazos",
    consejos: [
      "En curl de bíceps, evita balancear el cuerpo para levantar más peso; controla la bajada, ahí también se construye músculo.",
      "El tríceps es más grande que el bíceps en el brazo; no lo descuides si buscas brazos más definidos.",
      "Para tríceps, combina ejercicios de extensión (press francés, jalón en polea) con press cerrado.",
      "Descansa 45-60 segundos entre series de brazo; suele ser suficiente para mantener buena intensidad.",
      "El agarre martillo en curl trabaja también el antebrazo, útil para mejorar el agarre en otros ejercicios.",
      "Si sientes el codo cargado al final de brazo, revisa el rango de movimiento; a veces menos amplitud y más control ayuda.",
      "Los brazos suelen responder bien a mayor frecuencia semanal (dos veces) si la recuperación es buena.",
      "Entrenar brazos al final de una rutina de empuje o de espalda es normal: ya vienen algo fatigados, y está bien.",
      "El progreso en brazos suele ser más lento que en piernas; la paciencia aquí también es clave.",
      "Combina pesos moderados con buen control antes que pesos muy altos con técnica floja.",
      "El press militar y el press de banca también trabajan tríceps indirectamente, no solo pecho y hombro.",
      "Estirar bíceps y tríceps después de entrenar ayuda a reducir la tensión del día siguiente."
    ]
  },
  {
    id: "perdida_grasa",
    nombre: "Pérdida de grasa saludable",
    consejos: [
      "Un déficit calórico moderado (300-500 kcal por debajo de tu gasto diario) suele ser más sostenible que uno muy agresivo.",
      "Perder entre 0.5 y 1 kg por semana es un ritmo saludable y realista para la mayoría de las personas.",
      "El sueño afecta directamente el peso: dormir menos de 6-7 horas puede dificultar bajar de peso aunque comas bien.",
      "Tomar suficiente agua durante el día ayuda a controlar el apetito y a rendir mejor en el gym.",
      "Las proteínas (pollo, huevo, pescado, lácteos, legumbres) ayudan a sentir más saciedad con menos calorías.",
      "No hay alimento prohibido; lo que más importa es el total de calorías y la constancia en el tiempo.",
      "Los días de descanso también son parte del proceso: el cuerpo recupera y quema grasa incluso sin entrenar.",
      "El cardio ayuda al déficit calórico, pero no reemplaza cuidar la alimentación; ambos trabajan juntos.",
      "Pesarte una vez por semana, siempre en las mismas condiciones, da una lectura más confiable que pesarte a diario.",
      "El peso en la báscula varía por agua, hormonas y digestión; una sola medición no define tu progreso real.",
      "Comer despacio y sin distracciones (celular, tele) ayuda a notar mejor cuándo ya estás satisfecha.",
      "Si un día comes de más, el ajuste no es dejar de comer al día siguiente, sino volver a tu rutina normal.",
      "Las fibras (verduras, frutas, avena) ayudan a sentir saciedad por más tiempo con pocas calorías.",
      "El alcohol suma calorías vacías y puede afectar el descanso; moderarlo ayuda bastante al proceso.",
      "Llevar el registro de comidas, aunque sea unos días a la semana, ayuda a ser más consciente de las porciones.",
      "El músculo que ya ganaste en el gym ayuda a quemar más calorías en reposo; por eso seguir entrenando fuerza importa incluso bajando de peso.",
      "Evita eliminar grupos enteros de alimentos sin necesidad; la variedad ayuda a sostener el hábito a largo plazo.",
      "Las comidas altas en proteína después de entrenar ayudan a la recuperación muscular y a mantener la saciedad."
    ]
  },
  {
    id: "mentalidad",
    nombre: "Mentalidad y hábitos",
    consejos: [
      "Compararte con tu propio progreso de hace meses es más justo y más motivador que compararte con otras personas.",
      "Un entrenamiento flojo sigue sumando; no todos los días van a sentirse igual de fuertes y está bien.",
      "Celebrar logros que no son de báscula (más fuerza, más energía, mejor ánimo) ayuda a sostener la motivación.",
      "Escribir cómo te sientes después de entrenar, no solo qué pesaste, da una visión más completa del progreso.",
      "Tener una entrenadora que guía la técnica es una ventaja enorme; confiar en su plan reduce mucho la presión mental.",
      "Ponerte metas de proceso (no faltar al gym 4 veces esta semana) suele funcionar mejor que solo metas de resultado.",
      "Los días sin motivación también cuentan si igual entrenas; esa es, de hecho, la disciplina más valiosa.",
      "Hablarte con la misma paciencia que le tendrías a una amiga en tu misma situación cambia mucho cómo vives el proceso.",
      "El descanso y los días libres del gym no son retroceso, son parte necesaria para seguir progresando.",
      "Anotar 3 cosas que tu cuerpo te permitió hacer hoy (subir escaleras, cargar algo, entrenar) ayuda a cambiar el enfoque.",
      "Las redes sociales muestran cuerpos editados o con luz y ángulos muy estudiados; no son un buen punto de comparación.",
      "Tener una meta con fecha (como septiembre) ayuda a organizarte, pero el bienestar diario no debería depender solo de esa fecha.",
      "Reconocer año y medio de constancia en el gym es en sí mismo un logro grande, independiente del peso actual."
    ]
  }
];

function todosLosConsejos() {
  const lista = [];
  for (const categoria of CATEGORIAS_CONSEJOS) {
    for (const texto of categoria.consejos) {
      lista.push({ categoria: categoria.nombre, texto });
    }
  }
  return lista;
}

const LISTA_CONSEJOS = todosLosConsejos();

function obtenerConsejoDelDia(fecha = new Date()) {
  const inicio = new Date(2026, 0, 1);
  const dias = Math.floor((fecha - inicio) / (1000 * 60 * 60 * 24));
  const indice = ((dias % LISTA_CONSEJOS.length) + LISTA_CONSEJOS.length) % LISTA_CONSEJOS.length;
  return LISTA_CONSEJOS[indice];
}
