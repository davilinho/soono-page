import type { Locale } from "~/i18n";

export interface PrivacyContent {
  title: string;
  updated: string;
  effective: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  contact: { heading: string; body: string; email: string };
}

export const PRIVACY_EFFECTIVE_DATE = "2026-05-26";

const es: PrivacyContent = {
  title: "Política de privacidad",
  updated: "Última actualización",
  effective: PRIVACY_EFFECTIVE_DATE,
  intro:
    "Esta política de privacidad describe cómo la aplicación Soono (en adelante, la “Aplicación”) — disponible para iOS, iPadOS, watchOS y Android — trata tu información. La Aplicación es desarrollada y mantenida por David Martín Nevado (en adelante, el “Desarrollador”) como un servicio Freemium proporcionado “TAL CUAL”. Soono está diseñada con un enfoque “privacy first”: tus datos son tuyos y permanecen en tu dispositivo.",
  sections: [
    {
      heading: "Resumen rápido",
      paragraphs: [
        "Soono no tiene servidores propios, no recopila datos personales y no incluye trackers ni herramientas de analítica o reporte de fallos. Toda tu información — cuentas atrás, ajustes y preferencias — se almacena exclusivamente en tu dispositivo."
      ],
      list: [
        "Sin cuentas de usuario, registros ni inicios de sesión.",
        "Sin recopilación de identificadores publicitarios, IP, ubicación ni datos de uso.",
        "Sin Firebase, sin Google Analytics, sin Crashlytics, sin SDK de terceros de medición.",
        "Sin acceso a la red para tus datos: la app funciona completamente offline."
      ]
    },
    {
      heading: "Información que se procesa en tu dispositivo",
      paragraphs: [
        "Para que la Aplicación funcione, Soono guarda localmente en tu dispositivo los datos que tú mismo creas:"
      ],
      list: [
        "Cuentas atrás (título, fecha y hora, color, símbolo, notas, opciones).",
        "Preferencias de la app (idioma, apariencia, opciones de notificaciones, ajustes de Pro).",
        "Estado de la compra Pro (consultado a Apple/Google, ver sección de pagos)."
      ]
    },
    {
      heading: "Almacenamiento y sincronización",
      paragraphs: [
        "En iOS, iPadOS y watchOS los datos se guardan mediante SwiftData en un contenedor de App Group compartido entre la app, los widgets y la app de Apple Watch dentro del mismo Apple ID. Soono no sube estos datos a iCloud salvo que tú lo habilites de forma explícita; en ese caso, la sincronización ocurre directamente entre tus propios dispositivos a través de tu cuenta de iCloud y queda regulada por la política de privacidad de Apple.",
        "En Android los datos se guardan mediante Room (SQLite) y DataStore en el almacenamiento privado de la aplicación. No se realiza copia de seguridad en la nube por defecto más allá de los mecanismos estándar de copia de seguridad del sistema Android, los cuales son gestionados por Google y están sujetos a tu configuración del dispositivo."
      ]
    },
    {
      heading: "Notificaciones y actividades en vivo",
      paragraphs: [
        "Soono utiliza el sistema de notificaciones local de tu dispositivo para enviarte recordatorios de tus cuentas atrás. Estas notificaciones se programan y entregan localmente; no se envían a través de servidores remotos ni utilizan servicios de push.",
        "En iOS, las Live Activities y los widgets muestran cuentas atrás en la pantalla de bloqueo, Dynamic Island y pantalla de inicio. En Android, un servicio en primer plano puede mostrar una notificación persistente cuando activas las actualizaciones en vivo. En ambos casos, los datos no salen de tu dispositivo."
      ]
    },
    {
      heading: "Compras y suscripciones (Soono Pro)",
      paragraphs: [
        "Las funciones premium se desbloquean mediante compras integradas procesadas por App Store (StoreKit) en iOS/iPadOS/watchOS y por Google Play Billing en Android. El Desarrollador no recibe, almacena ni procesa los datos de pago (tarjetas, dirección de facturación, etc.); toda la transacción es gestionada directamente por Apple o Google.",
        "La Aplicación únicamente consulta a la plataforma correspondiente si tu compra Pro está activa para habilitar las funciones. Consulta las políticas de privacidad de Apple y Google para conocer cómo tratan esa información."
      ]
    },
    {
      heading: "Servicios de terceros",
      paragraphs: [
        "Soono no integra SDK de terceros con fines analíticos, publicitarios o de seguimiento. Las únicas interacciones con servicios externos provienen de las plataformas que ejecutan la app:"
      ],
      list: [
        "Apple — Servicios del sistema (App Store, StoreKit, iCloud opcional, notificaciones del sistema): https://www.apple.com/legal/privacy/",
        "Google — Servicios del sistema en Android (Google Play, Google Play Billing): https://policies.google.com/privacy"
      ]
    },
    {
      heading: "Permisos del dispositivo",
      paragraphs: [
        "La Aplicación puede solicitarte los siguientes permisos del sistema, todos opcionales y revocables desde los ajustes de tu dispositivo:"
      ],
      list: [
        "Notificaciones — para recordatorios de cuentas atrás.",
        "Live Activities / servicio en primer plano — para mostrar la cuenta atrás en vivo.",
        "Acceso a la red — solo cuando es estrictamente necesario para validar compras a través de App Store o Google Play. Soono no envía ningún otro dato a la red."
      ]
    },
    {
      heading: "Datos de menores",
      paragraphs: [
        "Soono no está dirigida a menores de 13 años y no recopila a sabiendas información personal de menores. Dado que no se recopilan datos personales en ningún caso, esta sección se incluye únicamente como aclaración."
      ]
    },
    {
      heading: "Tus derechos y cómo eliminar tus datos",
      paragraphs: [
        "Como toda la información se guarda en tu dispositivo, puedes eliminar tus datos en cualquier momento de las siguientes formas:"
      ],
      list: [
        "Borrando cuentas atrás concretas dentro de la propia app.",
        "Usando “Restablecer ajustes” o equivalente desde la sección de ajustes.",
        "Desinstalando la Aplicación, lo que elimina todos los datos almacenados localmente."
      ]
    },
    {
      heading: "Seguridad",
      paragraphs: [
        "Los datos se almacenan en el contenedor privado de la Aplicación, protegido por el sandbox del sistema operativo. Soono se beneficia de las protecciones de cifrado en reposo proporcionadas por iOS y Android. Aun así, ningún método de almacenamiento es 100% seguro, por lo que no podemos garantizar una seguridad absoluta."
      ]
    },
    {
      heading: "Cambios en esta política",
      paragraphs: [
        "Esta política puede actualizarse ocasionalmente. Cualquier cambio se publicará en esta misma página, con una nueva fecha de “Última actualización”. El uso continuado de la Aplicación tras los cambios implica la aceptación de la política revisada."
      ]
    }
  ],
  contact: {
    heading: "Contacto",
    body: "Si tienes preguntas sobre esta política o sobre el tratamiento de tu información en Soono, puedes contactar con el Desarrollador en:",
    email: "dmartinnevado.tech@gmail.com"
  }
};

const en: PrivacyContent = {
  title: "Privacy Policy",
  updated: "Last updated",
  effective: PRIVACY_EFFECTIVE_DATE,
  intro:
    "This Privacy Policy describes how the Soono application (hereafter the “Application”) — available for iOS, iPadOS, watchOS and Android — handles your information. The Application is developed and maintained by David Martín Nevado (hereafter the “Developer”) as a Freemium service provided “AS IS”. Soono is designed with a privacy-first approach: your data is yours and stays on your device.",
  sections: [
    {
      heading: "Quick summary",
      paragraphs: [
        "Soono has no backend servers, does not collect personal data, and includes no trackers, analytics or crash reporting tools. All your information — countdowns, settings and preferences — is stored exclusively on your device."
      ],
      list: [
        "No user accounts, sign-ups or logins.",
        "No collection of advertising identifiers, IP addresses, location or usage data.",
        "No Firebase, no Google Analytics, no Crashlytics, no third-party measurement SDKs.",
        "No network access for your data: the app works fully offline."
      ]
    },
    {
      heading: "Information processed on your device",
      paragraphs: [
        "In order to work, Soono stores locally on your device the data you create yourself:"
      ],
      list: [
        "Countdowns (title, date and time, color, symbol, notes, options).",
        "App preferences (language, appearance, notification options, Pro settings).",
        "Pro entitlement state (queried from Apple/Google, see the payments section)."
      ]
    },
    {
      heading: "Storage and synchronization",
      paragraphs: [
        "On iOS, iPadOS and watchOS data is persisted with SwiftData inside an App Group container shared between the app, widgets and the Apple Watch app under the same Apple ID. Soono does not upload this data to iCloud unless you explicitly enable it; in that case, synchronization happens directly between your own devices through your iCloud account and is governed by Apple's privacy policy.",
        "On Android data is persisted with Room (SQLite) and DataStore in the application's private storage. No cloud backup is performed by default beyond Android's standard system backup mechanisms, which are managed by Google and subject to your device configuration."
      ]
    },
    {
      heading: "Notifications and live activities",
      paragraphs: [
        "Soono uses your device's local notification system to deliver reminders for your countdowns. These notifications are scheduled and delivered locally; they are not routed through remote servers and do not use push services.",
        "On iOS, Live Activities and widgets display countdowns on the Lock Screen, Dynamic Island and Home Screen. On Android, a foreground service can display a persistent notification when you enable live updates. In both cases, the data never leaves your device."
      ]
    },
    {
      heading: "Purchases and subscriptions (Soono Pro)",
      paragraphs: [
        "Premium features are unlocked through in-app purchases processed by the App Store (StoreKit) on iOS/iPadOS/watchOS and by Google Play Billing on Android. The Developer does not receive, store or process payment details (card numbers, billing address, etc.); the entire transaction is handled directly by Apple or Google.",
        "The Application only checks the relevant platform to know whether your Pro purchase is active so it can unlock the corresponding features. Please refer to Apple's and Google's privacy policies for how they handle this information."
      ]
    },
    {
      heading: "Third-party services",
      paragraphs: [
        "Soono does not integrate any third-party SDKs for analytics, advertising or tracking. The only interactions with external services come from the platforms running the app:"
      ],
      list: [
        "Apple — System services (App Store, StoreKit, optional iCloud, system notifications): https://www.apple.com/legal/privacy/",
        "Google — Android system services (Google Play, Google Play Billing): https://policies.google.com/privacy"
      ]
    },
    {
      heading: "Device permissions",
      paragraphs: [
        "The Application may request the following system permissions, all optional and revocable from your device settings:"
      ],
      list: [
        "Notifications — for countdown reminders.",
        "Live Activities / foreground service — to display the live countdown.",
        "Network access — only when strictly necessary to validate purchases through the App Store or Google Play. Soono does not send any other data over the network."
      ]
    },
    {
      heading: "Children's data",
      paragraphs: [
        "Soono is not directed at children under 13 and does not knowingly collect personal information from children. Since no personal data is collected in any case, this section is included for clarification only."
      ]
    },
    {
      heading: "Your rights and how to delete your data",
      paragraphs: [
        "Because all information is stored on your device, you can delete your data at any time by:"
      ],
      list: [
        "Removing specific countdowns inside the app.",
        "Using \"Reset settings\" or the equivalent option in the settings section.",
        "Uninstalling the Application, which removes all locally stored data."
      ]
    },
    {
      heading: "Security",
      paragraphs: [
        "Data is stored in the Application's private container, protected by the operating system sandbox. Soono benefits from the encryption-at-rest protections provided by iOS and Android. Even so, no storage method is 100% secure, and we cannot guarantee absolute security."
      ]
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "This policy may be updated occasionally. Any changes will be published on this same page with a new “Last updated” date. Continued use of the Application after such changes constitutes acceptance of the revised policy."
      ]
    }
  ],
  contact: {
    heading: "Contact",
    body: "If you have any questions about this policy or about how your information is handled in Soono, you can contact the Developer at:",
    email: "dmartinnevado.tech@gmail.com"
  }
};

const ca: PrivacyContent = {
  title: "Política de privacitat",
  updated: "Última actualització",
  effective: PRIVACY_EFFECTIVE_DATE,
  intro:
    "Aquesta política de privacitat descriu com l'aplicació Soono (d'ara endavant, l'“Aplicació”) — disponible per a iOS, iPadOS, watchOS i Android — tracta la teva informació. L'Aplicació la desenvolupa i manté David Martín Nevado (d'ara endavant, el “Desenvolupador”) com a servei Freemium proporcionat “TAL QUAL”. Soono està dissenyada amb un enfocament “privacy first”: les teves dades són teves i romanen al teu dispositiu.",
  sections: [
    {
      heading: "Resum ràpid",
      paragraphs: [
        "Soono no té servidors propis, no recopila dades personals i no inclou trackers ni eines d'analítica o report d'errors. Tota la teva informació — compte enrere, ajustos i preferències — s'emmagatzema exclusivament al teu dispositiu."
      ],
      list: [
        "Sense comptes d'usuari, registres ni inicis de sessió.",
        "Sense recopilació d'identificadors publicitaris, IP, ubicació ni dades d'ús.",
        "Sense Firebase, sense Google Analytics, sense Crashlytics, sense SDK de tercers de mesurament.",
        "Sense accés a la xarxa per a les teves dades: l'app funciona completament offline."
      ]
    },
    {
      heading: "Informació que es processa al teu dispositiu",
      paragraphs: [
        "Perquè l'Aplicació funcioni, Soono desa localment al teu dispositiu les dades que tu mateix crees:"
      ],
      list: [
        "Compte enrere (títol, data i hora, color, símbol, notes, opcions).",
        "Preferències de l'app (idioma, aparença, opcions de notificacions, ajustos de Pro).",
        "Estat de la compra Pro (consultat a Apple/Google, vegeu la secció de pagaments)."
      ]
    },
    {
      heading: "Emmagatzematge i sincronització",
      paragraphs: [
        "A iOS, iPadOS i watchOS les dades es desen mitjançant SwiftData en un contenidor d'App Group compartit entre l'app, els widgets i l'app d'Apple Watch dins del mateix Apple ID. Soono no puja aquestes dades a iCloud llevat que tu ho habilitis explícitament; en aquest cas, la sincronització es produeix directament entre els teus propis dispositius a través del teu compte d'iCloud i queda regulada per la política de privacitat d'Apple.",
        "A Android les dades es desen mitjançant Room (SQLite) i DataStore a l'emmagatzematge privat de l'aplicació. No es fa còpia de seguretat al núvol per defecte més enllà dels mecanismes estàndard de còpia de seguretat del sistema Android, els quals són gestionats per Google i estan subjectes a la teva configuració del dispositiu."
      ]
    },
    {
      heading: "Notificacions i activitats en viu",
      paragraphs: [
        "Soono utilitza el sistema de notificacions local del teu dispositiu per enviar-te recordatoris dels teus compte enrere. Aquestes notificacions es programen i es lliuren localment; no s'envien a través de servidors remots ni utilitzen serveis de push.",
        "A iOS, les Live Activities i els widgets mostren compte enrere a la pantalla de bloqueig, Dynamic Island i pantalla d'inici. A Android, un servei en primer pla pot mostrar una notificació persistent quan actives les actualitzacions en viu. En tots dos casos, les dades no surten del teu dispositiu."
      ]
    },
    {
      heading: "Compres i subscripcions (Soono Pro)",
      paragraphs: [
        "Les funcions premium es desbloquegen mitjançant compres integrades processades per l'App Store (StoreKit) a iOS/iPadOS/watchOS i per Google Play Billing a Android. El Desenvolupador no rep, emmagatzema ni processa les dades de pagament (targetes, adreça de facturació, etc.); tota la transacció la gestiona directament Apple o Google.",
        "L'Aplicació únicament consulta a la plataforma corresponent si la teva compra Pro és activa per habilitar les funcions. Consulta les polítiques de privacitat d'Apple i Google per saber com tracten aquesta informació."
      ]
    },
    {
      heading: "Serveis de tercers",
      paragraphs: [
        "Soono no integra SDK de tercers amb finalitats analítiques, publicitàries o de seguiment. Les úniques interaccions amb serveis externs provenen de les plataformes que executen l'app:"
      ],
      list: [
        "Apple — Serveis del sistema (App Store, StoreKit, iCloud opcional, notificacions del sistema): https://www.apple.com/legal/privacy/",
        "Google — Serveis del sistema a Android (Google Play, Google Play Billing): https://policies.google.com/privacy"
      ]
    },
    {
      heading: "Permisos del dispositiu",
      paragraphs: [
        "L'Aplicació pot demanar-te els següents permisos del sistema, tots opcionals i revocables des dels ajustos del teu dispositiu:"
      ],
      list: [
        "Notificacions — per a recordatoris de compte enrere.",
        "Live Activities / servei en primer pla — per mostrar el compte enrere en viu.",
        "Accés a la xarxa — només quan és estrictament necessari per validar compres a través de l'App Store o Google Play. Soono no envia cap altra dada a la xarxa."
      ]
    },
    {
      heading: "Dades de menors",
      paragraphs: [
        "Soono no està dirigida a menors de 13 anys i no recopila a sabiendas informació personal de menors. Atès que no es recopilen dades personals en cap cas, aquesta secció s'inclou únicament com a aclariment."
      ]
    },
    {
      heading: "Els teus drets i com eliminar les teves dades",
      paragraphs: [
        "Com que tota la informació es desa al teu dispositiu, pots eliminar les teves dades en qualsevol moment de les següents maneres:"
      ],
      list: [
        "Esborrant compte enrere concrets dins de la pròpia app.",
        "Utilitzant “Restablir ajustos” o equivalent des de la secció d'ajustos.",
        "Desinstal·lant l'Aplicació, cosa que elimina totes les dades emmagatzemades localment."
      ]
    },
    {
      heading: "Seguretat",
      paragraphs: [
        "Les dades s'emmagatzemen al contenidor privat de l'Aplicació, protegit pel sandbox del sistema operatiu. Soono es beneficia de les proteccions de xifratge en repòs proporcionades per iOS i Android. Tot i així, cap mètode d'emmagatzematge és 100% segur, per la qual cosa no podem garantir una seguretat absoluta."
      ]
    },
    {
      heading: "Canvis en aquesta política",
      paragraphs: [
        "Aquesta política es pot actualitzar ocasionalment. Qualsevol canvi es publicarà en aquesta mateixa pàgina, amb una nova data d'“Última actualització”. L'ús continuat de l'Aplicació després dels canvis implica l'acceptació de la política revisada."
      ]
    }
  ],
  contact: {
    heading: "Contacte",
    body: "Si tens preguntes sobre aquesta política o sobre el tractament de la teva informació a Soono, pots contactar amb el Desenvolupador a:",
    email: "dmartinnevado.tech@gmail.com"
  }
};

const it: PrivacyContent = {
  title: "Informativa sulla privacy",
  updated: "Ultimo aggiornamento",
  effective: PRIVACY_EFFECTIVE_DATE,
  intro:
    "Questa informativa sulla privacy descrive come l'applicazione Soono (di seguito, l'“Applicazione”) — disponibile per iOS, iPadOS, watchOS e Android — tratta le tue informazioni. L'Applicazione è sviluppata e mantenuta da David Martín Nevado (di seguito, lo “Sviluppatore”) come servizio Freemium fornito “COSÌ COM'È”. Soono è progettata con un approccio “privacy first”: i tuoi dati sono tuoi e restano sul tuo dispositivo.",
  sections: [
    {
      heading: "Riepilogo rapido",
      paragraphs: [
        "Soono non ha server propri, non raccoglie dati personali e non include tracker o strumenti di analisi o di segnalazione degli arresti anomali. Tutte le tue informazioni — conti alla rovescia, impostazioni e preferenze — vengono memorizzate esclusivamente sul tuo dispositivo."
      ],
      list: [
        "Nessun account utente, registrazione o accesso.",
        "Nessuna raccolta di identificatori pubblicitari, IP, posizione o dati di utilizzo.",
        "Niente Firebase, niente Google Analytics, niente Crashlytics, nessun SDK di misurazione di terze parti.",
        "Nessun accesso di rete per i tuoi dati: l'app funziona completamente offline."
      ]
    },
    {
      heading: "Informazioni elaborate sul tuo dispositivo",
      paragraphs: [
        "Per poter funzionare, Soono memorizza localmente sul tuo dispositivo i dati che tu stesso crei:"
      ],
      list: [
        "Conti alla rovescia (titolo, data e ora, colore, simbolo, note, opzioni).",
        "Preferenze dell'app (lingua, aspetto, opzioni di notifica, impostazioni Pro).",
        "Stato dell'acquisto Pro (verificato con Apple/Google, vedi la sezione sui pagamenti)."
      ]
    },
    {
      heading: "Archiviazione e sincronizzazione",
      paragraphs: [
        "Su iOS, iPadOS e watchOS i dati vengono salvati con SwiftData in un contenitore App Group condiviso tra l'app, i widget e l'app per Apple Watch sotto lo stesso Apple ID. Soono non carica questi dati su iCloud se non lo abiliti esplicitamente; in tal caso, la sincronizzazione avviene direttamente tra i tuoi dispositivi tramite il tuo account iCloud ed è regolata dall'informativa sulla privacy di Apple.",
        "Su Android i dati vengono salvati con Room (SQLite) e DataStore nell'archiviazione privata dell'applicazione. Per impostazione predefinita non viene eseguito alcun backup nel cloud oltre ai meccanismi standard di backup del sistema Android, gestiti da Google e soggetti alla configurazione del tuo dispositivo."
      ]
    },
    {
      heading: "Notifiche e attività in tempo reale",
      paragraphs: [
        "Soono utilizza il sistema di notifiche locale del tuo dispositivo per inviarti promemoria dei tuoi conti alla rovescia. Queste notifiche vengono programmate e consegnate localmente; non vengono instradate tramite server remoti né utilizzano servizi push.",
        "Su iOS, le Live Activities e i widget mostrano i conti alla rovescia nella schermata di blocco, nella Dynamic Island e nella schermata Home. Su Android, un servizio in primo piano può mostrare una notifica persistente quando attivi gli aggiornamenti in tempo reale. In entrambi i casi, i dati non lasciano mai il tuo dispositivo."
      ]
    },
    {
      heading: "Acquisti e abbonamenti (Soono Pro)",
      paragraphs: [
        "Le funzionalità premium vengono sbloccate tramite acquisti in-app elaborati dall'App Store (StoreKit) su iOS/iPadOS/watchOS e da Google Play Billing su Android. Lo Sviluppatore non riceve, memorizza o elabora i dettagli di pagamento (numeri di carta, indirizzo di fatturazione, ecc.); l'intera transazione è gestita direttamente da Apple o Google.",
        "L'Applicazione si limita a verificare con la piattaforma pertinente se il tuo acquisto Pro è attivo per sbloccare le funzionalità corrispondenti. Per ulteriori informazioni su come questi dati vengono trattati, consulta le informative sulla privacy di Apple e Google."
      ]
    },
    {
      heading: "Servizi di terze parti",
      paragraphs: [
        "Soono non integra alcun SDK di terze parti per analisi, pubblicità o tracciamento. Le uniche interazioni con servizi esterni provengono dalle piattaforme su cui gira l'app:"
      ],
      list: [
        "Apple — Servizi di sistema (App Store, StoreKit, iCloud opzionale, notifiche di sistema): https://www.apple.com/legal/privacy/",
        "Google — Servizi di sistema Android (Google Play, Google Play Billing): https://policies.google.com/privacy"
      ]
    },
    {
      heading: "Autorizzazioni del dispositivo",
      paragraphs: [
        "L'Applicazione può richiedere le seguenti autorizzazioni di sistema, tutte facoltative e revocabili dalle impostazioni del tuo dispositivo:"
      ],
      list: [
        "Notifiche — per i promemoria dei conti alla rovescia.",
        "Live Activities / servizio in primo piano — per visualizzare il conto alla rovescia in tempo reale.",
        "Accesso alla rete — solo quando strettamente necessario per convalidare gli acquisti tramite App Store o Google Play. Soono non invia in rete nessun altro dato."
      ]
    },
    {
      heading: "Dati dei minori",
      paragraphs: [
        "Soono non è rivolta ai minori di 13 anni e non raccoglie consapevolmente informazioni personali dai minori. Poiché in ogni caso non vengono raccolti dati personali, questa sezione è inclusa solo a scopo di chiarimento."
      ]
    },
    {
      heading: "I tuoi diritti e come eliminare i tuoi dati",
      paragraphs: [
        "Poiché tutte le informazioni sono memorizzate sul tuo dispositivo, puoi eliminare i tuoi dati in qualsiasi momento:"
      ],
      list: [
        "Rimuovendo singoli conti alla rovescia all'interno dell'app.",
        "Utilizzando “Ripristina impostazioni” o l'opzione equivalente nella sezione impostazioni.",
        "Disinstallando l'Applicazione, che rimuove tutti i dati memorizzati localmente."
      ]
    },
    {
      heading: "Sicurezza",
      paragraphs: [
        "I dati vengono memorizzati nel contenitore privato dell'Applicazione, protetto dal sandbox del sistema operativo. Soono beneficia delle protezioni di crittografia a riposo fornite da iOS e Android. Tuttavia, nessun metodo di archiviazione è sicuro al 100% e non possiamo garantire una sicurezza assoluta."
      ]
    },
    {
      heading: "Modifiche a questa informativa",
      paragraphs: [
        "Questa informativa può essere aggiornata occasionalmente. Eventuali modifiche saranno pubblicate in questa stessa pagina con una nuova data di “Ultimo aggiornamento”. L'uso continuato dell'Applicazione dopo tali modifiche costituisce accettazione dell'informativa rivista."
      ]
    }
  ],
  contact: {
    heading: "Contatti",
    body: "Per qualsiasi domanda su questa informativa o sul trattamento delle tue informazioni in Soono, puoi contattare lo Sviluppatore all'indirizzo:",
    email: "dmartinnevado.tech@gmail.com"
  }
};

const ptPT: PrivacyContent = {
  title: "Política de privacidade",
  updated: "Última atualização",
  effective: PRIVACY_EFFECTIVE_DATE,
  intro:
    "Esta política de privacidade descreve como a aplicação Soono (doravante, a “Aplicação”) — disponível para iOS, iPadOS, watchOS e Android — trata as suas informações. A Aplicação é desenvolvida e mantida por David Martín Nevado (doravante, o “Programador”) como um serviço Freemium disponibilizado “TAL COMO ESTÁ”. A Soono foi concebida com uma abordagem “privacy first”: os seus dados são seus e permanecem no seu dispositivo.",
  sections: [
    {
      heading: "Resumo rápido",
      paragraphs: [
        "A Soono não tem servidores próprios, não recolhe dados pessoais e não inclui rastreadores nem ferramentas de análise ou de relatório de erros. Todas as suas informações — contagens decrescentes, definições e preferências — são guardadas exclusivamente no seu dispositivo."
      ],
      list: [
        "Sem contas de utilizador, registos ou inícios de sessão.",
        "Sem recolha de identificadores publicitários, IP, localização ou dados de utilização.",
        "Sem Firebase, sem Google Analytics, sem Crashlytics, sem SDK de medição de terceiros.",
        "Sem acesso à rede para os seus dados: a app funciona totalmente offline."
      ]
    },
    {
      heading: "Informação processada no seu dispositivo",
      paragraphs: [
        "Para funcionar, a Soono guarda localmente no seu dispositivo os dados que o próprio cria:"
      ],
      list: [
        "Contagens decrescentes (título, data e hora, cor, símbolo, notas, opções).",
        "Preferências da app (idioma, aparência, opções de notificações, definições Pro).",
        "Estado da compra Pro (consultado à Apple/Google, ver a secção de pagamentos)."
      ]
    },
    {
      heading: "Armazenamento e sincronização",
      paragraphs: [
        "Em iOS, iPadOS e watchOS os dados são guardados com SwiftData num contentor App Group partilhado entre a app, os widgets e a aplicação para Apple Watch sob o mesmo Apple ID. A Soono não envia estes dados para o iCloud, exceto se o ativar explicitamente; nesse caso, a sincronização ocorre diretamente entre os seus próprios dispositivos através da sua conta iCloud e está sujeita à política de privacidade da Apple.",
        "Em Android os dados são guardados com Room (SQLite) e DataStore no armazenamento privado da aplicação. Por predefinição não é efetuada qualquer cópia de segurança na nuvem para além dos mecanismos padrão de cópia de segurança do sistema Android, que são geridos pela Google e dependem da configuração do seu dispositivo."
      ]
    },
    {
      heading: "Notificações e atividades em direto",
      paragraphs: [
        "A Soono utiliza o sistema de notificações local do seu dispositivo para lhe enviar lembretes das suas contagens decrescentes. Estas notificações são agendadas e entregues localmente; não são encaminhadas por servidores remotos nem utilizam serviços push.",
        "Em iOS, as Live Activities e os widgets mostram contagens decrescentes no ecrã bloqueado, na Dynamic Island e no ecrã principal. Em Android, um serviço em primeiro plano pode mostrar uma notificação persistente quando ativa as atualizações em direto. Em ambos os casos, os dados não saem do seu dispositivo."
      ]
    },
    {
      heading: "Compras e subscrições (Soono Pro)",
      paragraphs: [
        "As funcionalidades premium são desbloqueadas através de compras na aplicação processadas pela App Store (StoreKit) em iOS/iPadOS/watchOS e pelo Google Play Billing em Android. O Programador não recebe, armazena nem processa os dados de pagamento (cartões, morada de faturação, etc.); toda a transação é gerida diretamente pela Apple ou pela Google.",
        "A Aplicação apenas consulta a plataforma correspondente para saber se a sua compra Pro está ativa de forma a desbloquear as funcionalidades. Consulte as políticas de privacidade da Apple e da Google para saber como tratam essa informação."
      ]
    },
    {
      heading: "Serviços de terceiros",
      paragraphs: [
        "A Soono não integra qualquer SDK de terceiros para fins de análise, publicidade ou rastreio. As únicas interações com serviços externos provêm das plataformas que executam a app:"
      ],
      list: [
        "Apple — Serviços do sistema (App Store, StoreKit, iCloud opcional, notificações do sistema): https://www.apple.com/legal/privacy/",
        "Google — Serviços do sistema Android (Google Play, Google Play Billing): https://policies.google.com/privacy"
      ]
    },
    {
      heading: "Permissões do dispositivo",
      paragraphs: [
        "A Aplicação pode pedir-lhe as seguintes permissões do sistema, todas opcionais e revogáveis a partir das definições do seu dispositivo:"
      ],
      list: [
        "Notificações — para lembretes de contagens decrescentes.",
        "Live Activities / serviço em primeiro plano — para mostrar a contagem decrescente em direto.",
        "Acesso à rede — apenas quando estritamente necessário para validar compras através da App Store ou do Google Play. A Soono não envia qualquer outro dado pela rede."
      ]
    },
    {
      heading: "Dados de menores",
      paragraphs: [
        "A Soono não se destina a menores de 13 anos e não recolhe intencionalmente informações pessoais de menores. Como em qualquer caso não são recolhidos dados pessoais, esta secção é incluída apenas para clarificação."
      ]
    },
    {
      heading: "Os seus direitos e como apagar os seus dados",
      paragraphs: [
        "Como toda a informação é guardada no seu dispositivo, pode apagar os seus dados em qualquer momento:"
      ],
      list: [
        "Eliminando contagens decrescentes específicas dentro da app.",
        "Utilizando “Repor definições” ou opção equivalente na secção de definições.",
        "Desinstalando a Aplicação, o que remove todos os dados guardados localmente."
      ]
    },
    {
      heading: "Segurança",
      paragraphs: [
        "Os dados são guardados no contentor privado da Aplicação, protegido pela sandbox do sistema operativo. A Soono beneficia das proteções de cifragem em repouso fornecidas pelo iOS e pelo Android. Ainda assim, nenhum método de armazenamento é 100% seguro, pelo que não podemos garantir uma segurança absoluta."
      ]
    },
    {
      heading: "Alterações a esta política",
      paragraphs: [
        "Esta política pode ser atualizada ocasionalmente. Quaisquer alterações serão publicadas nesta mesma página, com uma nova data de “Última atualização”. A utilização continuada da Aplicação após essas alterações constitui aceitação da política revista."
      ]
    }
  ],
  contact: {
    heading: "Contacto",
    body: "Se tiver dúvidas sobre esta política ou sobre o tratamento das suas informações na Soono, pode contactar o Programador através de:",
    email: "dmartinnevado.tech@gmail.com"
  }
};

const fr: PrivacyContent = {
  title: "Politique de confidentialité",
  updated: "Dernière mise à jour",
  effective: PRIVACY_EFFECTIVE_DATE,
  intro:
    "Cette politique de confidentialité décrit comment l'application Soono (ci-après l'« Application ») — disponible sur iOS, iPadOS, watchOS et Android — traite vos informations. L'Application est développée et maintenue par David Martín Nevado (ci-après le « Développeur ») en tant que service Freemium fourni « EN L'ÉTAT ». Soono est conçue selon une approche « privacy first » : vos données vous appartiennent et restent sur votre appareil.",
  sections: [
    {
      heading: "Résumé rapide",
      paragraphs: [
        "Soono ne dispose d'aucun serveur, ne collecte aucune donnée personnelle et n'inclut ni traceurs ni outils d'analyse ou de rapport de plantage. Toutes vos informations — comptes à rebours, paramètres et préférences — sont stockées exclusivement sur votre appareil."
      ],
      list: [
        "Pas de compte utilisateur, d'inscription ni de connexion.",
        "Pas de collecte d'identifiants publicitaires, d'IP, de localisation ou de données d'usage.",
        "Pas de Firebase, pas de Google Analytics, pas de Crashlytics, aucun SDK de mesure tiers.",
        "Pas d'accès réseau pour vos données : l'app fonctionne entièrement hors ligne."
      ]
    },
    {
      heading: "Informations traitées sur votre appareil",
      paragraphs: [
        "Pour fonctionner, Soono stocke localement sur votre appareil les données que vous créez vous-même :"
      ],
      list: [
        "Comptes à rebours (titre, date et heure, couleur, symbole, notes, options).",
        "Préférences de l'app (langue, apparence, options de notifications, paramètres Pro).",
        "État de l'achat Pro (interrogé auprès d'Apple/Google, voir la section sur les paiements)."
      ]
    },
    {
      heading: "Stockage et synchronisation",
      paragraphs: [
        "Sur iOS, iPadOS et watchOS, les données sont enregistrées via SwiftData dans un conteneur App Group partagé entre l'app, les widgets et l'app Apple Watch sous le même Apple ID. Soono n'envoie pas ces données vers iCloud, sauf si vous l'activez explicitement ; dans ce cas, la synchronisation s'effectue directement entre vos propres appareils via votre compte iCloud et est régie par la politique de confidentialité d'Apple.",
        "Sur Android, les données sont enregistrées via Room (SQLite) et DataStore dans le stockage privé de l'application. Aucune sauvegarde dans le cloud n'est effectuée par défaut au-delà des mécanismes standards de sauvegarde du système Android, qui sont gérés par Google et soumis à la configuration de votre appareil."
      ]
    },
    {
      heading: "Notifications et activités en direct",
      paragraphs: [
        "Soono utilise le système de notifications local de votre appareil pour vous envoyer des rappels de vos comptes à rebours. Ces notifications sont planifiées et délivrées localement ; elles ne transitent pas par des serveurs distants et n'utilisent pas de services push.",
        "Sur iOS, les Live Activities et les widgets affichent les comptes à rebours sur l'écran verrouillé, dans la Dynamic Island et sur l'écran d'accueil. Sur Android, un service de premier plan peut afficher une notification persistante lorsque vous activez les mises à jour en direct. Dans les deux cas, les données ne quittent jamais votre appareil."
      ]
    },
    {
      heading: "Achats et abonnements (Soono Pro)",
      paragraphs: [
        "Les fonctionnalités premium sont déverrouillées via des achats intégrés traités par l'App Store (StoreKit) sur iOS/iPadOS/watchOS et par Google Play Billing sur Android. Le Développeur ne reçoit, ne stocke ni ne traite aucune donnée de paiement (numéros de carte, adresse de facturation, etc.) ; l'intégralité de la transaction est gérée directement par Apple ou Google.",
        "L'Application se contente d'interroger la plateforme concernée pour savoir si votre achat Pro est actif afin de déverrouiller les fonctionnalités correspondantes. Veuillez consulter les politiques de confidentialité d'Apple et de Google pour savoir comment ces informations sont traitées."
      ]
    },
    {
      heading: "Services tiers",
      paragraphs: [
        "Soono n'intègre aucun SDK tiers à des fins d'analyse, de publicité ou de suivi. Les seules interactions avec des services externes proviennent des plateformes qui exécutent l'app :"
      ],
      list: [
        "Apple — Services système (App Store, StoreKit, iCloud optionnel, notifications système) : https://www.apple.com/legal/privacy/",
        "Google — Services système Android (Google Play, Google Play Billing) : https://policies.google.com/privacy"
      ]
    },
    {
      heading: "Autorisations de l'appareil",
      paragraphs: [
        "L'Application peut vous demander les autorisations système suivantes, toutes facultatives et révocables depuis les réglages de votre appareil :"
      ],
      list: [
        "Notifications — pour les rappels de comptes à rebours.",
        "Live Activities / service de premier plan — pour afficher le compte à rebours en direct.",
        "Accès réseau — uniquement lorsque cela est strictement nécessaire pour valider les achats via l'App Store ou Google Play. Soono n'envoie aucune autre donnée sur le réseau."
      ]
    },
    {
      heading: "Données des mineurs",
      paragraphs: [
        "Soono ne s'adresse pas aux enfants de moins de 13 ans et ne collecte pas sciemment d'informations personnelles auprès des mineurs. Étant donné qu'aucune donnée personnelle n'est de toute façon collectée, cette section est incluse à titre de clarification uniquement."
      ]
    },
    {
      heading: "Vos droits et comment supprimer vos données",
      paragraphs: [
        "Comme toutes les informations sont stockées sur votre appareil, vous pouvez supprimer vos données à tout moment :"
      ],
      list: [
        "En supprimant des comptes à rebours spécifiques dans l'app.",
        "En utilisant « Réinitialiser les paramètres » ou l'option équivalente dans la section des réglages.",
        "En désinstallant l'Application, ce qui supprime toutes les données stockées localement."
      ]
    },
    {
      heading: "Sécurité",
      paragraphs: [
        "Les données sont stockées dans le conteneur privé de l'Application, protégé par la sandbox du système d'exploitation. Soono bénéficie des protections de chiffrement au repos fournies par iOS et Android. Cela étant, aucune méthode de stockage n'est sûre à 100 %, et nous ne pouvons garantir une sécurité absolue."
      ]
    },
    {
      heading: "Modifications de cette politique",
      paragraphs: [
        "Cette politique peut être mise à jour occasionnellement. Toute modification sera publiée sur cette même page avec une nouvelle date de « Dernière mise à jour ». L'utilisation continue de l'Application après ces modifications vaut acceptation de la politique révisée."
      ]
    }
  ],
  contact: {
    heading: "Contact",
    body: "Si vous avez des questions concernant cette politique ou la manière dont vos informations sont traitées dans Soono, vous pouvez contacter le Développeur à l'adresse :",
    email: "dmartinnevado.tech@gmail.com"
  }
};

const de: PrivacyContent = {
  title: "Datenschutzerklärung",
  updated: "Zuletzt aktualisiert",
  effective: PRIVACY_EFFECTIVE_DATE,
  intro:
    "Diese Datenschutzerklärung beschreibt, wie die Soono-App (nachfolgend die „Anwendung“) — verfügbar für iOS, iPadOS, watchOS und Android — mit deinen Informationen umgeht. Die Anwendung wird von David Martín Nevado (nachfolgend der „Entwickler“) als Freemium-Dienst entwickelt und gepflegt und „WIE BESEHEN“ bereitgestellt. Soono ist mit einem „Privacy-First“-Ansatz konzipiert: Deine Daten gehören dir und bleiben auf deinem Gerät.",
  sections: [
    {
      heading: "Kurzübersicht",
      paragraphs: [
        "Soono betreibt keine eigenen Server, erhebt keine personenbezogenen Daten und enthält weder Tracker noch Analyse- oder Absturzberichts-Tools. Alle deine Informationen — Countdowns, Einstellungen und Präferenzen — werden ausschließlich auf deinem Gerät gespeichert."
      ],
      list: [
        "Keine Benutzerkonten, keine Registrierung, keine Anmeldung.",
        "Keine Erhebung von Werbe-IDs, IP-Adressen, Standort oder Nutzungsdaten.",
        "Kein Firebase, kein Google Analytics, kein Crashlytics, keine Mess-SDKs von Dritten.",
        "Kein Netzwerkzugriff für deine Daten: Die App funktioniert vollständig offline."
      ]
    },
    {
      heading: "Auf deinem Gerät verarbeitete Informationen",
      paragraphs: [
        "Damit die Anwendung funktioniert, speichert Soono lokal auf deinem Gerät die Daten, die du selbst erstellst:"
      ],
      list: [
        "Countdowns (Titel, Datum und Uhrzeit, Farbe, Symbol, Notizen, Optionen).",
        "App-Einstellungen (Sprache, Erscheinungsbild, Benachrichtigungsoptionen, Pro-Einstellungen).",
        "Status des Pro-Kaufs (bei Apple/Google abgefragt, siehe Abschnitt zu Zahlungen)."
      ]
    },
    {
      heading: "Speicherung und Synchronisation",
      paragraphs: [
        "Unter iOS, iPadOS und watchOS werden die Daten über SwiftData in einem App-Group-Container gespeichert, der zwischen der App, den Widgets und der Apple-Watch-App unter derselben Apple-ID geteilt wird. Soono lädt diese Daten nicht in iCloud hoch, sofern du das nicht ausdrücklich aktivierst; in diesem Fall erfolgt die Synchronisation direkt zwischen deinen eigenen Geräten über dein iCloud-Konto und unterliegt der Datenschutzrichtlinie von Apple.",
        "Unter Android werden die Daten über Room (SQLite) und DataStore im privaten Speicher der Anwendung abgelegt. Standardmäßig erfolgt keine Cloud-Sicherung über die Standard-Backup-Mechanismen von Android hinaus, die von Google verwaltet werden und von deiner Gerätekonfiguration abhängen."
      ]
    },
    {
      heading: "Benachrichtigungen und Live-Aktivitäten",
      paragraphs: [
        "Soono verwendet das lokale Benachrichtigungssystem deines Geräts, um dir Erinnerungen für deine Countdowns zu senden. Diese Benachrichtigungen werden lokal geplant und zugestellt; sie laufen nicht über entfernte Server und nutzen keine Push-Dienste.",
        "Unter iOS zeigen Live Activities und Widgets Countdowns auf dem Sperrbildschirm, in der Dynamic Island und auf dem Home-Bildschirm an. Unter Android kann ein Vordergrunddienst eine dauerhafte Benachrichtigung anzeigen, wenn du Live-Updates aktivierst. In beiden Fällen verlassen die Daten nie dein Gerät."
      ]
    },
    {
      heading: "Käufe und Abonnements (Soono Pro)",
      paragraphs: [
        "Premium-Funktionen werden über In-App-Käufe freigeschaltet, die unter iOS/iPadOS/watchOS vom App Store (StoreKit) und unter Android von Google Play Billing abgewickelt werden. Der Entwickler erhält, speichert und verarbeitet keinerlei Zahlungsdaten (Kartennummern, Rechnungsadresse usw.); die gesamte Transaktion wird direkt von Apple oder Google abgewickelt.",
        "Die Anwendung fragt lediglich bei der entsprechenden Plattform ab, ob dein Pro-Kauf aktiv ist, um die jeweiligen Funktionen freizuschalten. Bitte lies die Datenschutzrichtlinien von Apple und Google, um zu erfahren, wie diese Informationen verarbeitet werden."
      ]
    },
    {
      heading: "Dienste von Dritten",
      paragraphs: [
        "Soono integriert keinerlei SDKs von Dritten zu Analyse-, Werbe- oder Tracking-Zwecken. Die einzigen Interaktionen mit externen Diensten stammen von den Plattformen, auf denen die App läuft:"
      ],
      list: [
        "Apple — Systemdienste (App Store, StoreKit, optional iCloud, Systembenachrichtigungen): https://www.apple.com/legal/privacy/",
        "Google — Android-Systemdienste (Google Play, Google Play Billing): https://policies.google.com/privacy"
      ]
    },
    {
      heading: "Geräteberechtigungen",
      paragraphs: [
        "Die Anwendung kann dich um die folgenden Systemberechtigungen bitten, die alle optional sind und in den Einstellungen deines Geräts widerrufen werden können:"
      ],
      list: [
        "Benachrichtigungen — für Countdown-Erinnerungen.",
        "Live Activities / Vordergrunddienst — um den Live-Countdown anzuzeigen.",
        "Netzwerkzugriff — nur wenn unbedingt erforderlich, um Käufe über den App Store oder Google Play zu validieren. Soono sendet keine anderen Daten über das Netzwerk."
      ]
    },
    {
      heading: "Daten von Minderjährigen",
      paragraphs: [
        "Soono richtet sich nicht an Kinder unter 13 Jahren und erhebt wissentlich keine personenbezogenen Daten von Kindern. Da ohnehin keine personenbezogenen Daten erhoben werden, dient dieser Abschnitt lediglich der Klarstellung."
      ]
    },
    {
      heading: "Deine Rechte und wie du deine Daten löschen kannst",
      paragraphs: [
        "Da alle Informationen auf deinem Gerät gespeichert werden, kannst du deine Daten jederzeit auf folgende Weise löschen:"
      ],
      list: [
        "Indem du einzelne Countdowns innerhalb der App entfernst.",
        "Indem du „Einstellungen zurücksetzen“ oder die entsprechende Option im Einstellungsbereich verwendest.",
        "Indem du die Anwendung deinstallierst, wodurch alle lokal gespeicherten Daten entfernt werden."
      ]
    },
    {
      heading: "Sicherheit",
      paragraphs: [
        "Die Daten werden im privaten Container der Anwendung gespeichert, der durch die Sandbox des Betriebssystems geschützt ist. Soono profitiert von den Verschlüsselungsmechanismen für ruhende Daten, die iOS und Android bereitstellen. Dennoch ist keine Speichermethode zu 100 % sicher, und wir können keine absolute Sicherheit garantieren."
      ]
    },
    {
      heading: "Änderungen dieser Erklärung",
      paragraphs: [
        "Diese Erklärung kann gelegentlich aktualisiert werden. Etwaige Änderungen werden auf dieser Seite mit einem neuen Datum „Zuletzt aktualisiert“ veröffentlicht. Die weitere Nutzung der Anwendung nach solchen Änderungen gilt als Annahme der überarbeiteten Erklärung."
      ]
    }
  ],
  contact: {
    heading: "Kontakt",
    body: "Wenn du Fragen zu dieser Erklärung oder dazu hast, wie deine Informationen in Soono verarbeitet werden, kannst du den Entwickler kontaktieren unter:",
    email: "dmartinnevado.tech@gmail.com"
  }
};

const PRIVACY: Record<Locale, PrivacyContent> = {
  es,
  en,
  ca,
  it,
  "pt-PT": ptPT,
  fr,
  de
};

export function getPrivacy(locale: Locale): PrivacyContent {
  return PRIVACY[locale];
}
