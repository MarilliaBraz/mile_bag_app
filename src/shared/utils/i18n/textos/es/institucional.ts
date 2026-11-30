/** Página institucional (HU38) en español. */
export const institucional = {
  marca: "Milebag",
  descritivoMarca: "Gestión y logística de equipajes",
  navegacao: "Navegación de la página",
  entrar: "Ingresar",
  pedirDemonstracao: "Solicitar demostración",
  whatsapp: "Hablar por WhatsApp",
  mensagemWhatsapp: "¡Hola! Conocí Milebag por la página y quiero saber más.",
  topo: {
    selo: "Software de gestión y logística de equipajes",
    titulo: "Equipaje extraviado de la cinta a la puerta, en un solo sistema.",
    subtitulo:
      "Panel web y aplicación que conectan a la aerolínea que encuentra la maleta con la empresa que la entrega: registro, orden de entrega, ruta, seguimiento en tiempo real, comprobante y cierre.",
    produtosRotulo: "Qué incluye Milebag",
    produtos: [
      "Panel web para aerolíneas y empresas de entrega",
      "Aplicación del conductor, que funciona sin internet",
      "Enlace de seguimiento para el pasajero, sin instalar nada",
    ],
    rolar: "Desplácese para seguir la maleta",
    origem: "Cinta del aeropuerto",
    destino: "Puerta del pasajero",
  },
  problema: {
    titulo: "Hoy, la maleta encontrada todavía viaja improvisando",
    itens: [
      { titulo: "Equipaje detenido", texto: "La maleta aparece, pero espera a que alguien envíe los datos por correo o por mensaje." },
      {
        titulo: "BDO en papel y por correo",
        texto: "El conductor recibe el BDO por fuera, escribe la dirección y arma la ruta por su cuenta.",
      },
      { titulo: "Pasajero sin noticias", texto: "Quien espera la maleta no sabe cuándo llega y llama a la aerolínea y a la empresa." },
      { titulo: "Cierre a mano", texto: "Kilómetros, peajes e intentos fallidos terminan en una planilla al final de la quincena." },
    ],
  },
  jornada: {
    titulo: "Cómo funciona Milebag",
    subtitulo: "Seis etapas, del registro al cierre. Cada parada es una pantalla real del sistema.",
    paradas: {
      registrar: {
        titulo: "La aerolínea registra la maleta",
        texto:
          "El empleado fotografía la etiqueta y el sistema lee el número, el vuelo y el pasajero. Sin etiqueta, describe la maleta e imprime un código propio.",
        alt: "Pantalla de registro del equipaje encontrado por la foto de la etiqueta",
      },
      encaminhar: {
        titulo: "La deriva a la empresa asociada",
        texto:
          "Con el número de expediente y la dirección, el equipaje va a la empresa de entrega asociada, que recibe el BDO ya confirmado.",
        alt: "Ficha del equipaje derivado, con las etapas de la entrega hecha por el socio",
      },
      motorista: {
        titulo: "El conductor recibe el aviso y la asume",
        texto:
          "El celular avisa con sonido que llegó equipaje nuevo. El conductor asume la entrega, elige la ruta con o sin peajes, sigue por Waze y registra el trayecto, incluso sin internet.",
        alt: "BDO disponibles para asumir en el celular del conductor",
      },
      acompanhar: {
        titulo: "El pasajero sigue en el mapa",
        texto: "Un enlace muestra la posición del conductor en tiempo real hasta la llegada, sin cuenta ni aplicación.",
        alt: "Página de seguimiento del equipaje con el mapa",
      },
      comprovante: {
        titulo: "Comprobante en la puerta",
        texto:
          "Foto de la maleta en la puerta, foto del BDO firmado y quién recibió, con la posición del celular. Si no se puede entregar, la incidencia queda registrada y se acuerda un nuevo intento.",
        alt: "Pantalla de registro del comprobante de entrega",
      },
      fechamento: {
        titulo: "Cierre quincenal listo",
        texto:
          "La empresa cierra la quincena con kilómetros, peajes y tarifas calculados, programa el pago de cada conductor, y cada uno revisa su propio informe.",
        alt: "Informe quincenal del conductor, con viajes, kilómetros y valores",
      },
    },
    entregue: "Entregado",
  },
  publicos: {
    titulo: "Para aerolíneas y empresas de entrega",
    abas: "Elija su perfil",
    empresa: {
      titulo: "Empresa de entrega",
      itens: [
        "BDO recibido por correo, derivado por la aerolínea o incluido en el panel",
        "Inicio con plazos, excepciones críticas y conductores en viaje en el mapa",
        "Rutas con alternativas, peajes y trayecto real registrado",
        "Viaje compartido: maletas de la misma dirección en el mismo viaje",
        "Aviso de equipaje nuevo y alerta de emergencia",
        "Comprobante, incidencias y reprogramación con el pasajero",
        "Tarifas, cierre quincenal y pago por conductor, con su marca",
      ],
    },
    companhia: {
      titulo: "Aerolínea",
      itens: [
        "Inicio con el plazo de la ANAC de cada expediente y lo que requiere acción ahora",
        "Registro del equipaje encontrado por la foto de la etiqueta o sin etiqueta",
        "Consulta, ficha en PDF y búsqueda de la etiqueta en todo el país",
        "Derivación a la empresa asociada en pocos toques",
        "Etapa de la entrega en la ficha, de esperando conductor a entregado",
        "Pasajero avisado por correo y siguiendo por el enlace",
        "Costos del expediente y encuesta de satisfacción del pasajero",
      ],
    },
  },
  paineis: {
    titulo: "Paneles de gestión",
    subtitulo: "Cada perfil abre el sistema y ve, en una frase, cómo está la operación y qué requiere acción ahora.",
    empresa: {
      titulo: "Empresa de entrega",
      texto: "Entregas a tiempo, tiempo de la base a la puerta, costo por maleta, excepciones críticas y conductores en viaje en el mapa.",
      alt: "Inicio de la empresa de entrega: operación a tiempo, tiempo medio de la base a la puerta, costo por maleta y gráfico de entregas",
    },
    companhia: {
      titulo: "Aerolínea",
      texto: "Plazo de la ANAC de cada expediente, quién tiene la maleta ahora y la lista de lo que requiere atención primero.",
      alt: "Inicio de la aerolínea: expedientes dentro del plazo de la ANAC, en atención y vencidos, y la lista Actuar ahora",
    },
  },
  diferenciais: {
    titulo: "Pensado para la operación real",
    itens: [
      {
        titulo: "Funciona sin internet",
        texto: "El conductor sigue trabajando en el subsuelo o en la ruta; todo se sincroniza cuando vuelve la señal.",
      },
      {
        titulo: "Datos separados por empresa",
        texto: "Cada empresa y cada aerolínea ve solo lo suyo, garantizado en la propia base de datos.",
      },
      { titulo: "Con su marca", texto: "Informes y cierres salen con el logotipo y los colores de su empresa." },
      { titulo: "Para todos", texto: "Portugués, español e inglés, texto ampliado, alto contraste y tema oscuro." },
    ],
  },
  comoComecar: {
    titulo: "Cómo empezar",
    passos: [
      { titulo: "Solicite la demostración", texto: "Por el formulario de abajo o por WhatsApp." },
      { titulo: "Conózcalo en la práctica", texto: "Le mostramos el sistema pensando en su operación y presentamos los planes." },
      { titulo: "Empiece a operar", texto: "Registramos su empresa y usted invita al equipo." },
    ],
  },
  demonstracao: {
    titulo: "Solicite una demostración",
    subtitulo: "Cuéntenos un poco de su operación. Respondemos por el correo o el teléfono que nos indique.",
    nome: "Nombre",
    empresa: "Empresa",
    perfil: "Su empresa es",
    perfilEmpresa: "Empresa de entrega",
    perfilCompanhia: "Aerolínea",
    email: "Correo electrónico",
    telefone: "Teléfono o WhatsApp (opcional)",
    mensagem: "Mensaje (opcional)",
    consentimento: "Autorizo que Milebag me contacte sobre la demostración.",
    enviar: "Solicitar demostración",
    enviando: "Enviando...",
    sucesso: "¡Solicitud enviada! Pronto nos pondremos en contacto.",
    sucessoWhatsapp: "Si prefiere, hable ahora por WhatsApp.",
    limite: "Recibimos muchas solicitudes desde esta dirección. Intente más tarde o hable por WhatsApp.",
    indisponivel: "El envío no está disponible en este momento. Hable con nosotros por WhatsApp.",
    falha: "No fue posible enviar la solicitud ahora.",
    ou: "o",
  },
  rodape: {
    lgpd: "Los datos del formulario se usan solo para responder a su solicitud de demostración.",
    direitos: (ano: number) => `© ${ano} Milebag`,
  },
};
