import type { Locale } from "~/i18n";

export interface SupportChannel {
  kind: "email" | "github";
  label: string;
  value: string;
  href: string;
  description: string;
}

export interface SupportContent {
  title: string;
  intro: string;
  channelsHeading: string;
  channels: SupportChannel[];
  beforeHeading: string;
  beforeBody: string;
  beforeList: string[];
  responseHeading: string;
  responseBody: string;
  faqHeading: string;
  faqBody: string;
  faqLinkLabel: string;
}

const SUPPORT_EMAIL = "dmartinnevado.tech@gmail.com";
const GITHUB_URL = "https://github.com/davilinho";

const es: SupportContent = {
  title: "Soporte",
  intro:
    "¿Tienes una duda, has encontrado un problema o quieres proponer una mejora? Estoy encantado de ayudarte. Soono es un proyecto cuidado al detalle por una sola persona, así que cada mensaje se lee y se responde personalmente.",
  channelsHeading: "Cómo contactar",
  channels: [
    {
      kind: "email",
      label: "Email",
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Soono — Soporte")}`,
      description: "La forma más rápida para soporte, consultas sobre Soono Pro o reportar errores."
    },
    {
      kind: "github",
      label: "GitHub",
      value: "github.com/davilinho",
      href: GITHUB_URL,
      description: "Sígueme y echa un vistazo a otros proyectos."
    }
  ],
  beforeHeading: "Antes de escribir",
  beforeBody:
    "Para poder ayudarte mejor (especialmente si reportas un fallo), incluye en tu mensaje:",
  beforeList: [
    "Plataforma (iOS, iPadOS, watchOS o Android) y versión del sistema operativo.",
    "Versión de Soono (la verás en Ajustes › Acerca de).",
    "Modelo de dispositivo (por ejemplo, iPhone 15 Pro o Pixel 8).",
    "Pasos para reproducir el problema y, si puedes, una captura de pantalla."
  ],
  responseHeading: "Tiempos de respuesta",
  responseBody:
    "Suelo responder en un plazo de 24 a 72 horas laborables. Si no recibes respuesta en una semana, revisa tu carpeta de spam o vuelve a escribir.",
  faqHeading: "Preguntas frecuentes",
  faqBody: "Antes de escribir, quizá encuentres la respuesta en las preguntas frecuentes.",
  faqLinkLabel: "Ir a las preguntas frecuentes"
};

const en: SupportContent = {
  title: "Support",
  intro:
    "Have a question, ran into a bug, or want to suggest an improvement? I'm happy to help. Soono is a project crafted by a single person, so every message is read and answered personally.",
  channelsHeading: "How to reach me",
  channels: [
    {
      kind: "email",
      label: "Email",
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Soono — Support")}`,
      description: "The fastest way for support, Soono Pro inquiries or bug reports."
    },
    {
      kind: "github",
      label: "GitHub",
      value: "github.com/davilinho",
      href: GITHUB_URL,
      description: "Follow me and check out my other projects."
    }
  ],
  beforeHeading: "Before you write",
  beforeBody:
    "To help me help you faster (especially when reporting a bug), please include in your message:",
  beforeList: [
    "Platform (iOS, iPadOS, watchOS or Android) and operating system version.",
    "Soono version (you can find it in Settings › About).",
    "Device model (for example, iPhone 15 Pro or Pixel 8).",
    "Steps to reproduce the issue and, if possible, a screenshot."
  ],
  responseHeading: "Response times",
  responseBody:
    "I usually reply within 24 to 72 business hours. If you don't hear back within a week, please check your spam folder or write again.",
  faqHeading: "Frequently asked questions",
  faqBody: "Before writing, you may find the answer in the frequently asked questions.",
  faqLinkLabel: "Go to the FAQ"
};

const ca: SupportContent = {
  title: "Suport",
  intro:
    "Tens un dubte, has trobat un problema o vols proposar una millora? Estaré encantat d'ajudar-te. Soono és un projecte cuidat al detall per una sola persona, així que cada missatge es llegeix i es respon personalment.",
  channelsHeading: "Com contactar",
  channels: [
    {
      kind: "email",
      label: "Email",
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Soono — Suport")}`,
      description: "La forma més ràpida per a suport, consultes sobre Soono Pro o reportar errors."
    },
    {
      kind: "github",
      label: "GitHub",
      value: "github.com/davilinho",
      href: GITHUB_URL,
      description: "Segueix-me i fes una ullada a altres projectes."
    }
  ],
  beforeHeading: "Abans d'escriure",
  beforeBody:
    "Per poder ajudar-te millor (especialment si reportes un error), inclou al teu missatge:",
  beforeList: [
    "Plataforma (iOS, iPadOS, watchOS o Android) i versió del sistema operatiu.",
    "Versió de Soono (la veuràs a Ajustos › Sobre).",
    "Model de dispositiu (per exemple, iPhone 15 Pro o Pixel 8).",
    "Passos per reproduir el problema i, si pots, una captura de pantalla."
  ],
  responseHeading: "Temps de resposta",
  responseBody:
    "Acostumo a respondre en un termini de 24 a 72 hores laborables. Si no reps resposta en una setmana, revisa la teva carpeta de correu brossa o torna a escriure.",
  faqHeading: "Preguntes freqüents",
  faqBody: "Abans d'escriure, potser trobes la resposta a les preguntes freqüents.",
  faqLinkLabel: "Anar a les preguntes freqüents"
};

const it: SupportContent = {
  title: "Supporto",
  intro:
    "Hai una domanda, hai trovato un problema o vuoi proporre un miglioramento? Sarò felice di aiutarti. Soono è un progetto curato nei dettagli da una sola persona, quindi ogni messaggio viene letto e risposto personalmente.",
  channelsHeading: "Come contattarmi",
  channels: [
    {
      kind: "email",
      label: "Email",
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Soono — Supporto")}`,
      description: "Il modo più rapido per supporto, richieste su Soono Pro o segnalazioni di bug."
    },
    {
      kind: "github",
      label: "GitHub",
      value: "github.com/davilinho",
      href: GITHUB_URL,
      description: "Seguimi e dai un'occhiata agli altri progetti."
    }
  ],
  beforeHeading: "Prima di scrivere",
  beforeBody:
    "Per aiutarti più velocemente (soprattutto se segnali un bug), includi nel tuo messaggio:",
  beforeList: [
    "Piattaforma (iOS, iPadOS, watchOS o Android) e versione del sistema operativo.",
    "Versione di Soono (la trovi in Impostazioni › Info).",
    "Modello del dispositivo (ad esempio, iPhone 15 Pro o Pixel 8).",
    "Passi per riprodurre il problema e, se possibile, uno screenshot."
  ],
  responseHeading: "Tempi di risposta",
  responseBody:
    "Di solito rispondo entro 24-72 ore lavorative. Se non ricevi risposta entro una settimana, controlla la cartella spam o scrivi di nuovo.",
  faqHeading: "Domande frequenti",
  faqBody: "Prima di scrivere, potresti trovare la risposta nelle domande frequenti.",
  faqLinkLabel: "Vai alle FAQ"
};

const ptPT: SupportContent = {
  title: "Suporte",
  intro:
    "Tens uma dúvida, encontraste um problema ou queres propor uma melhoria? Terei todo o gosto em ajudar. A Soono é um projeto cuidado ao detalhe por uma única pessoa, por isso cada mensagem é lida e respondida pessoalmente.",
  channelsHeading: "Como contactar",
  channels: [
    {
      kind: "email",
      label: "Email",
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Soono — Suporte")}`,
      description: "A forma mais rápida para suporte, dúvidas sobre o Soono Pro ou reportar erros."
    },
    {
      kind: "github",
      label: "GitHub",
      value: "github.com/davilinho",
      href: GITHUB_URL,
      description: "Segue-me e dá uma vista de olhos a outros projetos."
    }
  ],
  beforeHeading: "Antes de escrever",
  beforeBody:
    "Para te ajudar mais depressa (sobretudo se reportares um erro), inclui na tua mensagem:",
  beforeList: [
    "Plataforma (iOS, iPadOS, watchOS ou Android) e versão do sistema operativo.",
    "Versão da Soono (encontra-la em Definições › Sobre).",
    "Modelo do dispositivo (por exemplo, iPhone 15 Pro ou Pixel 8).",
    "Passos para reproduzir o problema e, se possível, uma captura de ecrã."
  ],
  responseHeading: "Tempos de resposta",
  responseBody:
    "Costumo responder dentro de 24 a 72 horas úteis. Se não receberes resposta numa semana, verifica a tua pasta de spam ou volta a escrever.",
  faqHeading: "Perguntas frequentes",
  faqBody: "Antes de escreveres, podes encontrar a resposta nas perguntas frequentes.",
  faqLinkLabel: "Ir para as perguntas frequentes"
};

const fr: SupportContent = {
  title: "Support",
  intro:
    "Une question, un bug rencontré ou une suggestion d'amélioration ? Je serai ravi de vous aider. Soono est un projet soigné dans les moindres détails par une seule personne : chaque message est donc lu et auquel je réponds personnellement.",
  channelsHeading: "Comment me contacter",
  channels: [
    {
      kind: "email",
      label: "Email",
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Soono — Support")}`,
      description: "Le moyen le plus rapide pour le support, les questions sur Soono Pro ou signaler un bug."
    },
    {
      kind: "github",
      label: "GitHub",
      value: "github.com/davilinho",
      href: GITHUB_URL,
      description: "Suivez-moi et jetez un œil à mes autres projets."
    }
  ],
  beforeHeading: "Avant d'écrire",
  beforeBody:
    "Pour que je puisse vous aider plus rapidement (surtout si vous signalez un bug), merci d'inclure dans votre message :",
  beforeList: [
    "Plateforme (iOS, iPadOS, watchOS ou Android) et version du système d'exploitation.",
    "Version de Soono (vous la trouverez dans Réglages › À propos).",
    "Modèle d'appareil (par exemple, iPhone 15 Pro ou Pixel 8).",
    "Étapes pour reproduire le problème et, si possible, une capture d'écran."
  ],
  responseHeading: "Délais de réponse",
  responseBody:
    "Je réponds généralement sous 24 à 72 heures ouvrées. Si vous n'avez pas de retour sous une semaine, vérifiez votre dossier spam ou réécrivez.",
  faqHeading: "Questions fréquentes",
  faqBody: "Avant d'écrire, vous trouverez peut-être la réponse dans la FAQ.",
  faqLinkLabel: "Aller à la FAQ"
};

const de: SupportContent = {
  title: "Support",
  intro:
    "Hast du eine Frage, einen Fehler gefunden oder einen Verbesserungsvorschlag? Ich helfe dir gerne weiter. Soono ist ein liebevoll von einer einzelnen Person betreutes Projekt — jede Nachricht wird gelesen und persönlich beantwortet.",
  channelsHeading: "Kontaktmöglichkeiten",
  channels: [
    {
      kind: "email",
      label: "E-Mail",
      value: SUPPORT_EMAIL,
      href: `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Soono — Support")}`,
      description: "Der schnellste Weg für Support, Fragen zu Soono Pro oder Fehlermeldungen."
    },
    {
      kind: "github",
      label: "GitHub",
      value: "github.com/davilinho",
      href: GITHUB_URL,
      description: "Folge mir und wirf einen Blick auf andere Projekte."
    }
  ],
  beforeHeading: "Bevor du schreibst",
  beforeBody:
    "Damit ich dir schneller helfen kann (vor allem bei Fehlermeldungen), gib bitte in deiner Nachricht an:",
  beforeList: [
    "Plattform (iOS, iPadOS, watchOS oder Android) und Version des Betriebssystems.",
    "Soono-Version (zu finden unter Einstellungen › Über).",
    "Gerätemodell (zum Beispiel iPhone 15 Pro oder Pixel 8).",
    "Schritte zum Reproduzieren des Problems und, wenn möglich, einen Screenshot."
  ],
  responseHeading: "Antwortzeiten",
  responseBody:
    "Ich antworte üblicherweise innerhalb von 24 bis 72 Werktagen-Stunden. Solltest du innerhalb einer Woche keine Antwort erhalten, schau bitte in deinem Spam-Ordner nach oder schreibe erneut.",
  faqHeading: "Häufig gestellte Fragen",
  faqBody: "Bevor du schreibst, findest du vielleicht die Antwort in den häufig gestellten Fragen.",
  faqLinkLabel: "Zu den FAQ"
};

const SUPPORT: Record<Locale, SupportContent> = {
  es,
  en,
  ca,
  it,
  "pt-PT": ptPT,
  fr,
  de
};

export function getSupport(locale: Locale): SupportContent {
  return SUPPORT[locale];
}
