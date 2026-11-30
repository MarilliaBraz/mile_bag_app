/** Institutional page (HU38) in English. */
export const institucional = {
  marca: "Milebag",
  descritivoMarca: "Baggage management and logistics",
  navegacao: "Page navigation",
  entrar: "Sign in",
  pedirDemonstracao: "Request a demo",
  whatsapp: "Chat on WhatsApp",
  mensagemWhatsapp: "Hi! I found Milebag through the website and would like to know more.",
  topo: {
    selo: "Baggage management and logistics software",
    titulo: "Mishandled baggage from carousel to door, in one system.",
    subtitulo:
      "A web dashboard and a mobile app that connect the airline that finds the bag to the company that delivers it: registration, delivery order, route, real-time tracking, proof of delivery and settlement.",
    produtosRotulo: "What Milebag includes",
    produtos: [
      "Web dashboard for airlines and delivery companies",
      "Driver app that works offline",
      "Tracking link for the passenger, nothing to install",
    ],
    rolar: "Scroll to follow the bag",
    origem: "Airport carousel",
    destino: "Passenger's door",
  },
  problema: {
    titulo: "Today, a found bag still travels on improvisation",
    itens: [
      { titulo: "Bags left waiting", texto: "The bag is found, but it waits for someone to send the details by e-mail or message." },
      { titulo: "Paper and e-mail BDOs", texto: "The driver gets the BDO on the side, types the address and plans the route alone." },
      {
        titulo: "Passengers in the dark",
        texto: "Whoever waits for the bag has no idea when it arrives and calls the airline and the company.",
      },
      { titulo: "Manual settlement", texto: "Kilometres, tolls and failed attempts end up in a spreadsheet at the end of the fortnight." },
    ],
  },
  jornada: {
    titulo: "How Milebag works",
    subtitulo: "Six steps, from registration to settlement. Each stop is a real screen of the system.",
    paradas: {
      registrar: {
        titulo: "The airline registers the bag",
        texto:
          "The agent takes a photo of the tag and the system reads the number, the flight and the passenger. Without a tag, they describe the bag and print a code of its own.",
        alt: "Screen for registering a found bag from a photo of its tag",
      },
      encaminhar: {
        titulo: "It hands the bag over to a partner",
        texto:
          "With the file reference and the address, the bag goes to the partner delivery company, which receives the BDO already confirmed.",
        alt: "Record of the handed-over bag, with the delivery steps recorded by the partner",
      },
      motorista: {
        titulo: "The driver gets the alert and takes it",
        texto:
          "The phone alerts with a sound that a new bag has arrived. The driver takes the delivery, picks a route with or without tolls, follows it on Waze and records the trip, even offline.",
        alt: "BDOs available to take on the driver's phone",
      },
      acompanhar: {
        titulo: "The passenger follows on the map",
        texto: "A link shows the driver's position in real time until arrival, with no account and no app.",
        alt: "Bag tracking page with the map",
      },
      comprovante: {
        titulo: "Proof at the door",
        texto:
          "Photo of the bag at the door, photo of the signed BDO and who received it, with the phone's position. If it can't be delivered, the issue is recorded and a new attempt is arranged.",
        alt: "Proof of delivery screen",
      },
      fechamento: {
        titulo: "Fortnightly settlement ready",
        texto:
          "The company closes the fortnight with kilometres, tolls and rates calculated, schedules each driver's payment, and each driver checks their own report.",
        alt: "Driver's fortnightly report, with trips, kilometres and amounts",
      },
    },
    entregue: "Delivered",
  },
  publicos: {
    titulo: "For airlines and delivery companies",
    abas: "Choose your profile",
    empresa: {
      titulo: "Delivery company",
      itens: [
        "BDO received by e-mail, handed over by the airline or added in the dashboard",
        "Home with deadlines, critical exceptions and drivers on the road on the map",
        "Routes with alternatives, tolls and the real trip recorded",
        "Ride-along: bags for the same address on the same trip",
        "New bag alert and emergency alert",
        "Proof of delivery, issues and rescheduling with the passenger",
        "Rates, fortnightly settlement and payment per driver, with your brand",
      ],
    },
    companhia: {
      titulo: "Airline",
      itens: [
        "Home with the ANAC deadline of each file and what needs action now",
        "Found bags registered from a photo of the tag or without a tag",
        "Search, PDF record and nationwide tag lookup",
        "Handover to the partner company in a few taps",
        "Delivery step on the record, from waiting for a driver to delivered",
        "Passenger notified by e-mail and following through the link",
        "File costs and passenger satisfaction survey",
      ],
    },
  },
  paineis: {
    titulo: "Management dashboards",
    subtitulo: "Each profile opens the system and sees, in one sentence, how the operation is doing and what needs action now.",
    empresa: {
      titulo: "Delivery company",
      texto: "On-time deliveries, time from base to door, cost per bag, critical exceptions and drivers on the road on the map.",
      alt: "Delivery company home: on-time operation, average time from base to door, cost per bag and deliveries chart",
    },
    companhia: {
      titulo: "Airline",
      texto: "ANAC deadline of each file, who has the bag right now and the list of what needs attention first.",
      alt: "Airline home: files within the ANAC deadline, at risk and overdue, and the Act now list",
    },
  },
  diferenciais: {
    titulo: "Designed for real operations",
    itens: [
      { titulo: "Works offline", texto: "Drivers keep working in basements or on the road; everything syncs when the signal returns." },
      { titulo: "Data kept apart", texto: "Each company and each airline sees only its own data, enforced in the database itself." },
      { titulo: "With your brand", texto: "Reports and settlements carry your company's logo and colours." },
      { titulo: "For everyone", texto: "Portuguese, Spanish and English, larger text, high contrast and dark theme." },
    ],
  },
  comoComecar: {
    titulo: "How to get started",
    passos: [
      { titulo: "Request a demo", texto: "Using the form below or on WhatsApp." },
      { titulo: "See it in practice", texto: "We show the system with your operation in mind and present the plans." },
      { titulo: "Start operating", texto: "We register your company and you invite your team." },
    ],
  },
  demonstracao: {
    titulo: "Request a demo",
    subtitulo: "Tell us a little about your operation. We reply by the e-mail or phone you provide.",
    nome: "Name",
    empresa: "Company",
    perfil: "Your company is",
    perfilEmpresa: "Delivery company",
    perfilCompanhia: "Airline",
    email: "E-mail",
    telefone: "Phone or WhatsApp (optional)",
    mensagem: "Message (optional)",
    consentimento: "I agree to be contacted by Milebag about the demo.",
    enviar: "Request a demo",
    enviando: "Sending...",
    sucesso: "Request sent! We'll be in touch soon.",
    sucessoWhatsapp: "If you prefer, chat with us now on WhatsApp.",
    limite: "We received too many requests from this address. Try again later or chat on WhatsApp.",
    indisponivel: "Sending is unavailable right now. Please reach us on WhatsApp.",
    falha: "We couldn't send your request right now.",
    ou: "or",
  },
  rodape: {
    lgpd: "Form data is used only to reply to your demo request.",
    direitos: (ano: number) => `© ${ano} Milebag`,
  },
};
