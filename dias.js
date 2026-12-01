// ============================================================
//  CONTENIDO DEL CALENDARIO — edita aquí los 24 días
//  tipo: "carta" | "mensaje" | "cupon" | "regalo" | "cancion"
//  foto: archivo en /fotos (cámbialo por otra si quieres)
// ============================================================
window.DIAS = [
  {
    dia: 1, tipo: "carta", foto: "fotos/dia-01.webp",
    titulo: "Todo está por empezar",
    texto: [
      "Hoy empieza diciembre, el último mes del año, y para mí es un mes muy especial. Lo esperé con muchas ganas porque quiero pasarlo contigo, a tu lado, día a día.",
      "Por eso preparé este calendario: 24 puertitas, una por cada día hasta Nochebuena. Detrás de cada una hay algo que hice pensando solo en ti: recuerdos, cupones, canciones, cartas y algunas sorpresas que te voy a dar en persona.",
      "Todo está por empezar. Ojalá te guste todo lo que preparé para ti, porque lo hice con todo mi corazón."
    ]
  },
  {
    dia: 2, tipo: "cupon", foto: "fotos/dia-02.webp",
    titulo: "Vale por un abrazo largo",
    texto: ["De esos que duran más de diez segundos y no se sueltan aunque pase gente."],
    nota: "Hazle captura y muéstramela cuando lo quieras cobrar."
  },
  {
    dia: 3, tipo: "regalo", foto: "fotos/dia-03.webp",
    titulo: "Hoy hay sorpresa",
    texto: ["Hoy tienes un regalo esperándote. No te voy a decir qué es… búscame y lo descubres."]
  },
  {
    dia: 4, tipo: "cancion", foto: "fotos/dia-04.webp",
    titulo: "Una canción para hoy",
    cancion: "Amor completo", artista: "Mon Laferte",
    texto: ["Escúchala pensando en nosotros. Hay canciones que dicen las cosas mejor de lo que yo podría."],
    enlace: "https://www.youtube.com/results?search_query=Mon+Laferte+Amor+completo"
  },
  {
    dia: 5, tipo: "carta", foto: "fotos/dia-05.webp",
    titulo: "Lo que veo cuando te miro",
    texto: [
      "A veces me quedo viendo tus fotos y me sorprende lo mucho que me gustas todavía. Tu cara cuando te ríes, cómo te concentras cuando estudias, la forma en que dices mi nombre.",
      "Quiero que sepas que no te quiero por lo que haces por mí, sino por quien eres. Y eso no cambia con un mal día."
    ]
  },
  {
    dia: 6, tipo: "regalo", foto: "fotos/dia-06.webp",
    titulo: "Segunda sorpresa",
    texto: ["Domingo de regalo. Ya sabes cómo funciona: búscame, que tengo algo para ti."]
  },
  {
    dia: 7, tipo: "cupon", foto: "fotos/dia-07.webp",
    titulo: "Vale por una cita",
    texto: ["Tú eliges el lugar, la hora y el plan. Yo solo llego con ganas de verte."],
    nota: "Válido cualquier día de diciembre."
  },
  {
    dia: 8, tipo: "mensaje", foto: "fotos/dia-08.webp",
    titulo: "Un recuerdo",
    texto: ["Mira esta foto. Ese día no hacíamos nada especial y aun así fue de mis favoritos. Contigo hasta lo normal se vuelve bonito."]
  },
  {
    dia: 9, tipo: "mensaje", foto: "fotos/dia-09.webp",
    titulo: "Para que sonrías",
    texto: ["Si hoy fue un día pesado, que sepas que hay alguien pensando en ti y sonriendo solo de acordarse de tu sonrisa. Esa soy yo."]
  },
  {
    dia: 10, tipo: "regalo", foto: "fotos/dia-10.webp",
    titulo: "Tercera sorpresa",
    texto: ["Ya vamos por la mitad del camino y te toca otro regalo. Pregúntame por él."]
  },
  {
    dia: 11, tipo: "cupon", foto: "fotos/dia-11.webp",
    titulo: "Vale por una tarde de películas",
    texto: ["Tú escoges la película (aunque sea de terror), yo pongo las cosas para picar."],
    nota: "Incluye cobija y cero celulares."
  },
  {
    dia: 12, tipo: "cancion", foto: "fotos/dia-12.webp",
    titulo: "Nuestra canción",
    cancion: "Stand By Me", artista: "Ben E. King",
    texto: ["La del video que te hice. Cada vez que la escucho pienso en ti y en todo lo que todavía nos falta vivir."],
    enlace: "https://www.youtube.com/results?search_query=Ben+E.+King+Stand+By+Me"
  },
  {
    dia: 13, tipo: "regalo", foto: "fotos/dia-13.webp",
    titulo: "Cuarta sorpresa",
    texto: ["Domingo otra vez, y otra sorpresa. Esta la escogí pensando mucho en ti."]
  },
  {
    dia: 14, tipo: "carta", foto: "fotos/dia-14.webp",
    titulo: "Lo que quiero para nosotros",
    texto: [
      "No quiero una relación perfecta, quiero una de verdad: donde nos digamos las cosas, donde nos escuchemos y donde, aunque nos enojemos, al final siempre elijamos quedarnos.",
      "Yo también estoy aprendiendo. Y quiero aprender contigo."
    ]
  },
  {
    dia: 15, tipo: "cupon", foto: "fotos/dia-15.webp",
    titulo: "Vale por un día sin peleas",
    texto: ["Un día entero donde solo hay risas, mensajes bonitos y paciencia de los dos."],
    nota: "Se puede usar más de una vez (ojalá todos los días)."
  },
  {
    dia: 16, tipo: "mensaje", foto: "fotos/dia-16.webp",
    titulo: "Cosas que me encantan de ti",
    lista: [
      "Cómo te ríes cuando algo de verdad te da gracia.",
      "Lo responsable que eres con tus cosas del colegio.",
      "Tu forma de mirarme cuando no te das cuenta.",
      "Que seas tú, sin intentar ser nadie más."
    ]
  },
  {
    dia: 17, tipo: "regalo", foto: "fotos/dia-17.webp",
    titulo: "Quinta sorpresa",
    texto: ["Ya falta una semana para Nochebuena… y hoy te toca regalo. Búscame."]
  },
  {
    dia: 18, tipo: "cancion", foto: "fotos/dia-18.webp",
    titulo: "Otra canción para ti",
    cancion: "Creo en ti", artista: "Reik",
    texto: ["Porque aunque a veces nos cueste, yo sigo creyendo en nosotros."],
    enlace: "https://www.youtube.com/results?search_query=Reik+Creo+en+ti"
  },
  {
    dia: 19, tipo: "cupon", foto: "fotos/dia-19.webp",
    titulo: "Vale por tu comida favorita",
    texto: ["Tú dices qué se te antoja y yo invito. Sin excusas."],
    nota: "Muéstrame este cupón para cobrarlo."
  },
  {
    dia: 20, tipo: "regalo", foto: "fotos/dia-20.webp",
    titulo: "Sexta sorpresa",
    texto: ["Último domingo antes de Navidad. Ya sabes qué hacer: búscame, que hay algo para ti."]
  },
  {
    dia: 21, tipo: "carta", foto: "fotos/dia-21.webp",
    titulo: "Gracias",
    texto: [
      "Gracias por abrir cada puertita, por tener paciencia y por darnos esta oportunidad.",
      "Este diciembre lo quise llenar de detalles para recordarte todo lo bonito que tenemos. Y lo más bonito de todo eres tú."
    ]
  },
  {
    dia: 22, tipo: "regalo", foto: "fotos/dia-22.webp",
    titulo: "Séptima sorpresa",
    texto: ["Faltan dos días y no me aguanté: hoy también hay regalo."]
  },
  {
    dia: 23, tipo: "cancion", foto: "fotos/dia-23.webp",
    titulo: "Mañana es Nochebuena",
    cancion: "All I Want for Christmas Is You", artista: "Mariah Carey",
    texto: ["Lo único que quiero esta Navidad eres tú. Mañana se abre la última puertita… y es la más especial."],
    enlace: "https://www.youtube.com/results?search_query=Mariah+Carey+All+I+Want+for+Christmas+Is+You"
  },
  {
    dia: 24, tipo: "regalo", foto: "fotos/dia-24.webp",
    titulo: "Feliz Nochebuena, mi amor",
    texto: [
      "Llegamos al final del calendario, pero no al final de nosotros. Hoy te espera el último regalo, el más especial, y además un video que hice con todo lo que vivimos.",
      "Gracias por estos 24 días. Te amo muchísimo. Feliz Navidad."
    ],
    video: null // ← se pone el 23 de diciembre, p. ej. "media/video-24.mp4"
  }
];
