export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQData {
  fr: FAQItem[];
  en: FAQItem[];
  de: FAQItem[];
}

export const faqData: FAQData = {
  fr: [
    {
      question: "Les véhicules ont-ils des pneus neige ?",
      answer:
        "Oui, 100% de notre flotte est équipée de pneus neige en hiver pour garantir votre sécurité sur les routes de montagne.",
    },
    {
      question: "Y a-t-il de la place pour les skis ?",
      answer:
        "Oui, nos vans sont spécialement équipés pour transporter vos skis, snowboards et tout votre équipement de sport d'hiver sans supplément.",
    },
    {
      question: "Que se passe-t-il si mon avion a du retard ?",
      answer:
        "Nous suivons votre vol en temps réel. L'attente est gratuite, même en cas de retard de votre avion. Votre chauffeur vous attendra à l'arrivée.",
    },
    {
      question: "Comment réserver un taxi avec Ned Taxi Genève ?",
      answer:
        "Vous pouvez réserver directement sur notre site web, ou nous contacter par téléphone, email, WhatsApp ou Telegram. La réservation de taxi à Genève est simple, rapide, et sans frais cachés.",
    },
    {
      question:
        "Proposez-vous des sièges bébé ou des rehausseurs pour enfants ?",
      answer:
        "Oui, nous fournissons gratuitement des sièges bébé et des rehausseurs sur demande. Merci de le mentionner lors de la réservation de votre transfert à Genève.",
    },
    {
      question: "Quels sont vos horaires de service ?",
      answer:
        "Nous sommes disponibles tous les jours de 8h à 21h. Pour un transfert en dehors de ces horaires, une réservation préalable est nécessaire.",
    },
    {
      question: "Quels types de véhicules utilisez-vous ?",
      answer:
        "Nous utilisons des véhicules haut de gamme comme la Mercedes Classe V, avec climatisation, Wi-Fi gratuit et espace pour 7 passagers avec bagages. Idéal pour les transferts aéroport ou les trajets longue distance depuis Genève.",
    },
    {
      question: "Faites-vous des transferts vers les stations de ski ?",
      answer:
        "Oui, nous proposons des transferts privés vers toutes les grandes stations de ski au départ de Genève : Zermatt, Crans-Montana, La Plagne, Verbier, Courchevel, et plus encore.",
    },
    {
      question: "Puis-je réserver un taxi pour un trajet international ?",
      answer:
        "Absolument. Nous assurons des transferts longue distance et internationaux depuis Genève vers la France, la Suisse ou toute autre destination en Europe.",
    },
    {
      question: "Quels moyens de paiement acceptez-vous ?",
      answer:
        "Nous acceptons les paiements en espèces, par carte bancaire, TWINT, et certaines devises étrangères sur demande. Paiement flexible garanti.",
    },
    {
      question: "Puis-je réserver un aller-retour en taxi ?",
      answer:
        "Oui, vous pouvez réserver un trajet aller-retour dès le départ. Indiquez-le lors de la demande afin que nous puissions organiser au mieux votre service de transport.",
    },
  ],
  en: [
    {
      question: "Do the vehicles have snow tires?",
      answer:
        "Yes, 100% of our fleet is equipped with snow tires in winter to guarantee your safety on mountain roads.",
    },
    {
      question: "Is there enough room for skis?",
      answer:
        "Yes, our vans are specially equipped to transport your skis, snowboards, and all your winter sports gear at no extra cost.",
    },
    {
      question: "What happens if my flight is delayed?",
      answer:
        "We track your flight in real-time. Waiting time is free, even if your flight is delayed. Your driver will be waiting for you upon arrival.",
    },
    {
      question: "How can I book a taxi with Ned Taxi Genève?",
      answer:
        "You can book directly through our website or contact us via phone, email, WhatsApp, or Telegram. Booking a taxi in Geneva is easy and fast, with no hidden fees.",
    },
    {
      question: "Do you offer baby seats or booster seats for children?",
      answer:
        "Yes, we provide baby or booster seats free of charge upon request. Please mention this when booking your Geneva transfer.",
    },
    {
      question: "What are your service hours?",
      answer:
        "Our standard hours are from 8:00 AM to 9:00 PM. We are available outside these hours with a prior booking.",
    },
    {
      question: "What type of vehicles do you use?",
      answer:
        "We use premium vehicles such as Mercedes V-Class with air conditioning, free Wi-Fi, and ample space for up to 7 passengers and luggage. Ideal for Geneva airport transfers and long-distance travel.",
    },
    {
      question: "Do you offer transfers to ski resorts?",
      answer:
        "Yes, we provide private transfers from Geneva to ski resorts such as Zermatt, Crans-Montana, La Plagne, Verbier, Courchevel, and more.",
    },
    {
      question: "Can I book a taxi for international travel?",
      answer:
        "Absolutely. We offer long-distance and cross-border transfers from Geneva to France, Switzerland, and other European destinations.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept cash, credit cards, TWINT, and some foreign currencies upon request. Flexible payment guaranteed.",
    },
    {
      question: "Can I book a round-trip taxi service?",
      answer:
        "Yes, round-trip bookings are available. Please mention it during your request so we can arrange your journey accordingly.",
    },
  ],
  de: [
    {
      question: "Haben die Fahrzeuge Winterreifen?",
      answer:
        "Ja, 100% unserer Flotte ist im Winter mit Winterreifen ausgestattet, um Ihre Sicherheit auf Bergstraßen zu gewährleisten.",
    },
    {
      question: "Gibt es genug Platz für Skier?",
      answer:
        "Ja, unsere Vans sind speziell ausgestattet, um Ihre Skier, Snowboards und Ihre gesamte Wintersportausrüstung ohne Aufpreis zu transportieren.",
    },
    {
      question: "Was passiert, wenn mein Flug Verspätung hat?",
      answer:
        "Wir verfolgen Ihren Flug in Echtzeit. Die Wartezeit ist kostenlos, auch wenn Ihr Flug Verspätung hat. Ihr Fahrer wird bei Ihrer Ankunft auf Sie warten.",
    },
    {
      question: "Wie kann ich ein Taxi bei Ned Taxi Genève buchen?",
      answer:
        "Sie können direkt über unsere Website buchen oder uns telefonisch, per E-Mail, WhatsApp oder Telegram kontaktieren. Eine Taxibuchung in Genf ist einfach, schnell und ohne versteckte Gebühren.",
    },
    {
      question: "Bieten Sie Kindersitze oder Sitzerhöhungen an?",
      answer:
        "Ja, auf Anfrage stellen wir kostenlos Babysitze oder Sitzerhöhungen zur Verfügung. Bitte geben Sie dies bei Ihrer Buchung für den Transfer in Genf an.",
    },
    {
      question: "Was sind Ihre Servicezeiten?",
      answer:
        "Unsere regulären Servicezeiten sind von 8:00 bis 21:00 Uhr. Außerhalb dieser Zeiten sind wir mit vorheriger Reservierung verfügbar.",
    },
    {
      question: "Welche Fahrzeugtypen verwenden Sie?",
      answer:
        "Wir setzen Premiumfahrzeuge wie die Mercedes V-Klasse ein, mit Klimaanlage, kostenlosem WLAN und Platz für bis zu 7 Personen mit Gepäck. Perfekt für Flughafentransfers oder Langstreckenfahrten ab Genf.",
    },
    {
      question: "Bieten Sie Transfers zu Skigebieten an?",
      answer:
        "Ja, wir bieten private Transfers ab Genf zu vielen bekannten Skigebieten wie Zermatt, Crans-Montana, La Plagne, Verbier, Courchevel und weiteren an.",
    },
    {
      question: "Kann ich ein Taxi für internationale Fahrten buchen?",
      answer:
        "Ja, wir bieten Langstrecken- und internationale Transfers ab Genf nach Frankreich, in die Schweiz und zu weiteren europäischen Zielen an.",
    },
    {
      question: "Welche Zahlungsmethoden akzeptieren Sie?",
      answer:
        "Wir akzeptieren Barzahlung, Kreditkarte, TWINT sowie auf Anfrage einige Fremdwährungen. Flexible Zahlung garantiert.",
    },
    {
      question: "Kann ich eine Hin- und Rückfahrt buchen?",
      answer:
        "Ja, Sie können direkt eine Hin- und Rückfahrt buchen. Bitte geben Sie dies bei der Anfrage an, damit wir Ihre Fahrt optimal planen können.",
    },
  ],
};
