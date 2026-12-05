import type { Metadata } from 'next';
import { getLocale, type Locale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung / Privacy Policy — PureTiers',
  description: 'Datenschutzerklärung von PureTiers — welche Daten wir verarbeiten und warum. / Our privacy policy.',
  robots: { index: false, follow: false },
};

interface CookieRow {
  name: string;
  purpose: string;
  duration: string;
  category: string;
}

interface PrivacyCopy {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  introPre: string;
  introLinkLabel: string;
  introPost: string;
  s1Title: string;
  s1Body: string;
  s1NoteLabel: string;
  s1Note: string;
  s2Title: string;
  s2Body: string;
  s3Title: string;
  s3Body: string;
  s4Title: string;
  s4Intro: string;
  cookieHeaders: [string, string, string, string];
  cookieRows: CookieRow[];
  s4Outro: string;
  s5Title: string;
  s5Body1: string;
  s5Body2: string;
  s6Title: string;
  s6Body: string;
  s7Title: string;
  s7Pre: string;
  s7Sep1: string;
  s7Sep2: string;
  s7Post: string;
  s8Title: string;
  s8Body: string;
  s9Title: string;
  s9Body1: string;
  s9Body2: string;
  s10Title: string;
  s10Intro: string;
  s10Rights: string[];
  s11Title: string;
  s11Body: string;
  s12Title: string;
  s12Body: string;
}

// Full translations for all 12 supported site locales. This is a legal
// document, so each language's text was translated as a complete, coherent
// whole rather than key-by-key, which is why it lives here as one block
// instead of in the shared lib/i18n dictionaries.
const CONTENT: Record<Locale, PrivacyCopy> = {
  "de": {
    "eyebrow": "Rechtliches",
    "title": "Datenschutzerklärung",
    "lastUpdated": "Stand: 5. Dezember 2026",
    "introPre": "Diese Erklärung beschreibt, welche personenbezogenen Daten wir auf PureTiers verarbeiten und warum. Sie wird ergänzt, sobald eine volljährige verantwortliche Person (z. B. ein Elternteil) für die vollständigen Kontaktangaben benannt ist — bis dahin erreichst du uns über unseren ",
    "introLinkLabel": "Discord-Server",
    "introPost": ".",
    "s1Title": "1. Verantwortlicher",
    "s1Body": "Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) für die Datenverarbeitung auf dieser Website ist das PurePixz-Team.",
    "s1NoteLabel": "Hinweis:",
    "s1Note": "Name und ladungsfähige Anschrift der konkret verantwortlichen Person werden hier ergänzt, sobald das geklärt ist. Bis dahin kannst du uns über unseren Discord-Server erreichen.",
    "s2Title": "2. Allgemeines zur Datenverarbeitung",
    "s2Body": "Wir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist, oder soweit eine gesetzliche Erlaubnis bzw. deine Einwilligung vorliegt.",
    "s3Title": "3. Hosting",
    "s3Body": "Diese Website wird über Cloudflare gehostet. Beim Aufruf der Website verarbeitet Cloudflare automatisch technische Zugriffsdaten (u. a. IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite, verwendeter Browser) in sogenannten Server-Logfiles. Diese Verarbeitung dient der technischen Bereitstellung, Stabilität und Sicherheit der Website (z. B. Schutz vor Angriffen) und erfolgt auf Grundlage unseres berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO). Cloudflare kann dabei auch Daten außerhalb der EU/des EWR (insbesondere USA) verarbeiten; in diesem Fall stellen wir sicher, dass ein angemessenes Datenschutzniveau gewährleistet ist, u. a. durch EU-Standardvertragsklauseln.",
    "s4Title": "4. Cookies",
    "s4Intro": "Wir verwenden Cookies — kleine Textdateien, die in deinem Browser gespeichert werden. Beim ersten Besuch fragen wir dich per Banner, welche Kategorien du zulässt.",
    "cookieHeaders": [
      "Cookie",
      "Zweck",
      "Dauer",
      "Kategorie"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Speichert deine gewählte Sprache",
        "duration": "1 Jahr",
        "category": "Essenziell"
      },
      {
        "name": "pt_theme",
        "purpose": "Speichert Hell-/Dunkelmodus",
        "duration": "1 Jahr",
        "category": "Essenziell"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Speichert deine Cookie-Auswahl",
        "duration": "180 Tage",
        "category": "Essenziell"
      },
      {
        "name": "px_session",
        "purpose": "Hält dich eingeloggt (sobald Accounts aktiv sind)",
        "duration": "30 Tage",
        "category": "Essenziell"
      }
    ],
    "s4Outro": "Aktuell setzen wir ausschließlich essenzielle Cookies, die für den Betrieb der Website notwendig sind. Die im Cookie-Banner zusätzlich wählbaren Kategorien „Funktional“, „Analyse“ und „Marketing“ sind vorbereitet, aber derzeit mit keinen tatsächlichen Cookies oder Drittanbieter-Tools verknüpft — es findet aktuell also keine Analyse- oder Marketing-Datenverarbeitung statt. Sollte sich das ändern, aktualisieren wir diese Erklärung entsprechend, bevor die betreffenden Cookies gesetzt werden.",
    "s5Title": "5. Account-Daten",
    "s5Body1": "Die Registrierung eigener Accounts ist derzeit noch nicht öffentlich freigeschaltet. Sobald sie aktiv ist, verarbeiten wir bei einer Registrierung: deine E-Mail-Adresse, ein sicher gehashtes Passwort (wir speichern dein tatsächliches Passwort nie im Klartext), deinen gewählten Anzeigenamen sowie optional deinen Minecraft-Nutzernamen, dein Land und — falls du deinen Account über unseren Discord-Bot verknüpfst — deine Discord-ID. Diese Daten werden verarbeitet, um dir einen Account bereitzustellen und zu verwalten (Art. 6 Abs. 1 lit. b DSGVO — Vertragserfüllung).",
    "s5Body2": "Du kannst deinen Account jederzeit über die Account-Einstellungen deaktivieren oder vollständig löschen lassen. Die endgültige Löschung wird dir vorher per E-Mail bestätigt und ist danach unumkehrbar.",
    "s6Title": "6. Rang- und Testdaten",
    "s6Body": "Wenn du dich über unseren Discord-Server für einen Test anmeldest, verarbeiten wir deinen Minecraft-Nutzernamen, dein angegebenes Land sowie das Ergebnis des Tests (den vergebenen „Tier“ pro Kit) und wen du getestet hast bzw. wer dich getestet hat. Diese Daten werden auf der Tier-Liste öffentlich angezeigt — das ist der eigentliche Zweck des Angebots. Rechtsgrundlage ist deine aktive, freiwillige Teilnahme am Testprozess (Art. 6 Abs. 1 lit. a bzw. b DSGVO).",
    "s7Title": "7. Unser Discord-Server",
    "s7Pre": "Unser Discord-Server und der dort eingesetzte Bot verarbeiten die Daten, die Discord selbst zur Verfügung stellt (z. B. deine Discord-ID und deinen Discord-Nutzernamen), um Befehle wie ",
    "s7Sep1": ", ",
    "s7Sep2": " oder ",
    "s7Post": " auszuführen und deinen Discord-Account bei Bedarf mit deinem PureTiers-Profil zu verknüpfen. Für die Nutzung von Discord selbst gilt zusätzlich die Datenschutzerklärung von Discord Inc.",
    "s8Title": "8. Versand von E-Mails",
    "s8Body": "Für automatisierte E-Mails (z. B. zur Bestätigung der Registrierung, bei Passwortänderungen oder für Bestätigungslinks zur Account-Löschung) nutzen wir den Dienst Resend. Dabei werden deine E-Mail-Adresse sowie der jeweilige E-Mail-Inhalt an Resend übermittelt, um die Zustellung zu ermöglichen. Resend kann dabei auch außerhalb der EU/des EWR verarbeiten; auch hier gelten entsprechende Datenschutzgarantien.",
    "s9Title": "9. Eingebundene externe Inhalte",
    "s9Body1": "Für Spieler-Avatare binden wir Bilder von mc-heads.net ein, für einzelne Kit-Icons teilweise Bilder von raw.githubusercontent.com (GitHub) und ccvaults.com. Beim Laden dieser Bilder wird deine IP-Adresse an den jeweiligen Anbieter übermittelt — das ist technisch notwendig, damit das Bild angezeigt werden kann, und liegt in unserem berechtigten Interesse an einer funktionierenden Darstellung der Website (Art. 6 Abs. 1 lit. f DSGVO). Dabei werden keine Cookies dieser Anbieter gesetzt.",
    "s9Body2": "Unsere Schriftart (Inter) wird fest mit der Website ausgeliefert und nicht zur Laufzeit von Google-Servern nachgeladen — hierbei findet also keine Datenübermittlung an Google statt.",
    "s10Title": "10. Deine Rechte",
    "s10Intro": "Du hast jederzeit das Recht auf:",
    "s10Rights": [
      "Auskunft über die von uns verarbeiteten Daten zu deiner Person (Art. 15 DSGVO)",
      "Berichtigung unrichtiger Daten (Art. 16 DSGVO)",
      "Löschung deiner Daten (Art. 17 DSGVO)",
      "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
      "Datenübertragbarkeit (Art. 20 DSGVO)",
      "Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)",
      "Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft",
      "Beschwerde bei einer Datenschutz-Aufsichtsbehörde"
    ],
    "s11Title": "11. Minderjährige",
    "s11Body": "Dieses Angebot richtet sich nicht gezielt an Kinder unter 16 Jahren. Erziehungsberechtigte, die glauben, dass ihr Kind uns personenbezogene Daten übermittelt hat, können uns über unseren Discord-Server kontaktieren, damit wir diese löschen.",
    "s12Title": "12. Änderungen dieser Erklärung",
    "s12Body": "Wir passen diese Datenschutzerklärung an, sobald sich die Datenverarbeitung auf PureTiers ändert — zum Beispiel wenn neue Funktionen (wie Accounts) live gehen oder neue Dienste hinzukommen. Es gilt jeweils die aktuell auf dieser Seite veröffentlichte Fassung."
  },
  "en": {
    "eyebrow": "Legal",
    "title": "Privacy Policy",
    "lastUpdated": "Last updated: December 5, 2026",
    "introPre": "This policy describes what personal data we process on PureTiers and why. It will be updated once an adult responsible party (e.g. a parent or guardian) has been named for the full contact details — until then, you can reach us through our ",
    "introLinkLabel": "Discord server",
    "introPost": ".",
    "s1Title": "1. Data Controller",
    "s1Body": "The data controller (within the meaning of the EU General Data Protection Regulation, GDPR) for data processing on this website is the PurePixz team.",
    "s1NoteLabel": "Note:",
    "s1Note": "the name and legal address of the specific responsible person will be added here once that has been sorted out. Until then, you can reach us through our Discord server.",
    "s2Title": "2. General Information",
    "s2Body": "We only process our users' personal data to the extent necessary to provide a functioning website and our content and services, or where the law permits it or you have given your consent.",
    "s3Title": "3. Hosting",
    "s3Body": "This website is hosted via Cloudflare. When you visit the website, Cloudflare automatically processes technical access data (including your IP address, the date and time of access, the page requested, and your browser) in so-called server log files. This processing supports the technical delivery, stability and security of the website (e.g. protection against attacks) and is based on our legitimate interest (Art. 6(1)(f) GDPR). Cloudflare may also process data outside the EU/EEA (in particular the USA); in that case we ensure an adequate level of data protection, among other things through EU Standard Contractual Clauses.",
    "s4Title": "4. Cookies",
    "s4Intro": "We use cookies — small text files stored in your browser. On your first visit, we ask via a banner which categories you allow.",
    "cookieHeaders": [
      "Cookie",
      "Purpose",
      "Duration",
      "Category"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Stores your selected language",
        "duration": "1 year",
        "category": "Essential"
      },
      {
        "name": "pt_theme",
        "purpose": "Stores light/dark mode",
        "duration": "1 year",
        "category": "Essential"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Stores your cookie choice",
        "duration": "180 days",
        "category": "Essential"
      },
      {
        "name": "px_session",
        "purpose": "Keeps you signed in (once accounts are active)",
        "duration": "30 days",
        "category": "Essential"
      }
    ],
    "s4Outro": "We currently set only essential cookies that are necessary for the website to function. The additional categories selectable in the cookie banner — “Functional”, “Analytics” and “Marketing” — are prepared in the interface but are not currently linked to any actual cookies or third-party tools, so no analytics or marketing data processing is taking place at this time. Should this change, we will update this policy accordingly before any such cookies are set.",
    "s5Title": "5. Account Data",
    "s5Body1": "Self-service account registration is not yet publicly available. Once it is, when you register we will process: your email address, a securely hashed password (we never store your actual password in plain text), your chosen display name, and optionally your Minecraft username, your country, and — if you link your account through our Discord bot — your Discord ID. This data is processed to provide and manage your account (Art. 6(1)(b) GDPR — performance of a contract).",
    "s5Body2": "You can deactivate or permanently delete your account at any time from the account settings. Permanent deletion is confirmed to you by email beforehand and cannot be undone afterward.",
    "s6Title": "6. Rank and Test Data",
    "s6Body": "When you sign up for a test through our Discord server, we process your Minecraft username, your stated country, the result of the test (the tier awarded per kit), and who tested you or whom you tested. This data is publicly displayed on the tier list — that is the actual purpose of the service. The legal basis is your active, voluntary participation in the testing process (Art. 6(1)(a) or (b) GDPR).",
    "s7Title": "7. Our Discord Server",
    "s7Pre": "Our Discord server and the bot running on it process the data Discord itself provides (e.g. your Discord ID and Discord username) in order to run commands such as ",
    "s7Sep1": ", ",
    "s7Sep2": " or ",
    "s7Post": ", and to link your Discord account to your PureTiers profile if you choose to. Discord's own privacy policy also applies to your use of Discord itself.",
    "s8Title": "8. Sending Emails",
    "s8Body": "For automated emails (e.g. to confirm registration, notify of password changes, or send account-deletion confirmation links) we use the service Resend. Your email address and the relevant email content are transmitted to Resend to enable delivery. Resend may also process data outside the EU/EEA; appropriate data protection safeguards apply there as well.",
    "s9Title": "9. Embedded External Content",
    "s9Body1": "For player avatars we embed images from mc-heads.net, and for some kit icons, images from raw.githubusercontent.com (GitHub) and ccvaults.com. Loading these images transmits your IP address to the respective provider — this is technically necessary for the image to be displayed, and is based on our legitimate interest in a properly functioning website (Art. 6(1)(f) GDPR). No cookies are set by these providers in the process.",
    "s9Body2": "Our font (Inter) is bundled with the website and is not loaded from Google's servers at runtime — so no data is transmitted to Google in connection with it.",
    "s10Title": "10. Your Rights",
    "s10Intro": "You have the right, at any time, to:",
    "s10Rights": [
      "Request information about the data we process about you (Art. 15 GDPR)",
      "Request correction of inaccurate data (Art. 16 GDPR)",
      "Request deletion of your data (Art. 17 GDPR)",
      "Request restriction of processing (Art. 18 GDPR)",
      "Request data portability (Art. 20 GDPR)",
      "Object to processing (Art. 21 GDPR)",
      "Withdraw any consent you've given, with effect for the future",
      "Lodge a complaint with a data protection supervisory authority"
    ],
    "s11Title": "11. Minors",
    "s11Body": "This service is not specifically directed at children under 16. Parents or guardians who believe their child has provided us with personal data can contact us through our Discord server so we can delete it.",
    "s12Title": "12. Changes to This Policy",
    "s12Body": "We will update this privacy policy whenever data processing on PureTiers changes — for example, when new features (such as accounts) go live or new services are added. The version currently published on this page is always the one that applies."
  },
  "es": {
    "eyebrow": "Legal",
    "title": "Política de Privacidad",
    "lastUpdated": "Última actualización: 5 de diciembre de 2026",
    "introPre": "Esta política describe qué datos personales procesamos en PureTiers y por qué. Se actualizará en cuanto se haya designado a una persona adulta responsable (p. ej. un padre, madre o tutor) para los datos de contacto completos — hasta entonces, puedes contactarnos a través de nuestro ",
    "introLinkLabel": "servidor de Discord",
    "introPost": ".",
    "s1Title": "1. Responsable del Tratamiento",
    "s1Body": "El responsable del tratamiento (en el sentido del Reglamento General de Protección de Datos de la UE, RGPD) de los datos procesados en este sitio web es el equipo de PurePixz.",
    "s1NoteLabel": "Nota:",
    "s1Note": "el nombre y la dirección legal de la persona responsable concreta se añadirán aquí en cuanto esto se haya aclarado. Hasta entonces, puedes contactarnos a través de nuestro servidor de Discord.",
    "s2Title": "2. Información General",
    "s2Body": "Solo procesamos los datos personales de nuestros usuarios en la medida necesaria para ofrecer un sitio web funcional y nuestros contenidos y servicios, o cuando la ley lo permita o hayas dado tu consentimiento.",
    "s3Title": "3. Alojamiento",
    "s3Body": "Este sitio web está alojado a través de Cloudflare. Al visitar el sitio web, Cloudflare procesa automáticamente datos técnicos de acceso (incluyendo tu dirección IP, la fecha y hora del acceso, la página solicitada y tu navegador) en los llamados archivos de registro del servidor. Este procesamiento sirve para la entrega técnica, estabilidad y seguridad del sitio web (p. ej. protección contra ataques) y se basa en nuestro interés legítimo (Art. 6(1)(f) RGPD). Cloudflare también puede procesar datos fuera de la UE/EEE (en particular en EE. UU.); en ese caso garantizamos un nivel adecuado de protección de datos, entre otras cosas mediante Cláusulas Contractuales Tipo de la UE.",
    "s4Title": "4. Cookies",
    "s4Intro": "Utilizamos cookies — pequeños archivos de texto que se almacenan en tu navegador. En tu primera visita, te preguntamos mediante un banner qué categorías permites.",
    "cookieHeaders": [
      "Cookie",
      "Finalidad",
      "Duración",
      "Categoría"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Guarda el idioma seleccionado",
        "duration": "1 año",
        "category": "Esencial"
      },
      {
        "name": "pt_theme",
        "purpose": "Guarda el modo claro/oscuro",
        "duration": "1 año",
        "category": "Esencial"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Guarda tu elección de cookies",
        "duration": "180 días",
        "category": "Esencial"
      },
      {
        "name": "px_session",
        "purpose": "Te mantiene conectado (una vez que las cuentas estén activas)",
        "duration": "30 días",
        "category": "Esencial"
      }
    ],
    "s4Outro": "Actualmente solo establecemos cookies esenciales, necesarias para el funcionamiento del sitio web. Las categorías adicionales seleccionables en el banner de cookies — «Funcional», «Analítica» y «Marketing» — están preparadas en la interfaz pero actualmente no están vinculadas a ninguna cookie real ni herramienta de terceros, por lo que no se realiza ningún procesamiento de datos analíticos ni de marketing en este momento. Si esto cambia, actualizaremos esta política en consecuencia antes de establecer dichas cookies.",
    "s5Title": "5. Datos de Cuenta",
    "s5Body1": "El registro de cuentas propias aún no está disponible públicamente. Una vez lo esté, al registrarte procesaremos: tu dirección de correo electrónico, una contraseña cifrada de forma segura (nunca almacenamos tu contraseña real en texto plano), tu nombre de usuario elegido y, opcionalmente, tu nombre de usuario de Minecraft, tu país y — si vinculas tu cuenta a través de nuestro bot de Discord — tu ID de Discord. Estos datos se procesan para proporcionarte y gestionar tu cuenta (Art. 6(1)(b) RGPD — ejecución de un contrato).",
    "s5Body2": "Puedes desactivar o eliminar permanentemente tu cuenta en cualquier momento desde la configuración de la cuenta. La eliminación permanente se te confirma previamente por correo electrónico y no se puede deshacer después.",
    "s6Title": "6. Datos de Rango y de Pruebas",
    "s6Body": "Cuando te inscribes para una prueba a través de nuestro servidor de Discord, procesamos tu nombre de usuario de Minecraft, tu país indicado, el resultado de la prueba (el tier otorgado por kit) y quién te evaluó o a quién evaluaste. Estos datos se muestran públicamente en la lista de tiers — ese es el propósito real del servicio. La base legal es tu participación activa y voluntaria en el proceso de evaluación (Art. 6(1)(a) o (b) RGPD).",
    "s7Title": "7. Nuestro Servidor de Discord",
    "s7Pre": "Nuestro servidor de Discord y el bot que se ejecuta en él procesan los datos que el propio Discord proporciona (p. ej. tu ID de Discord y tu nombre de usuario de Discord) para ejecutar comandos como ",
    "s7Sep1": ", ",
    "s7Sep2": " o ",
    "s7Post": ", y para vincular tu cuenta de Discord con tu perfil de PureTiers si así lo decides. La propia política de privacidad de Discord también se aplica a tu uso de Discord.",
    "s8Title": "8. Envío de Correos Electrónicos",
    "s8Body": "Para correos electrónicos automatizados (p. ej. para confirmar el registro, notificar cambios de contraseña o enviar enlaces de confirmación para la eliminación de cuenta) utilizamos el servicio Resend. Tu dirección de correo electrónico y el contenido del correo correspondiente se transmiten a Resend para permitir la entrega. Resend también puede procesar datos fuera de la UE/EEE; también se aplican las garantías de protección de datos correspondientes.",
    "s9Title": "9. Contenido Externo Integrado",
    "s9Body1": "Para los avatares de jugadores integramos imágenes de mc-heads.net, y para algunos iconos de kits, imágenes de raw.githubusercontent.com (GitHub) y ccvaults.com. Al cargar estas imágenes se transmite tu dirección IP al proveedor correspondiente — esto es técnicamente necesario para que la imagen se muestre, y se basa en nuestro interés legítimo en un sitio web que funcione correctamente (Art. 6(1)(f) RGPD). Estos proveedores no establecen ninguna cookie en este proceso.",
    "s9Body2": "Nuestra fuente tipográfica (Inter) se incluye con el sitio web y no se carga desde los servidores de Google en tiempo de ejecución — por lo que no se transmiten datos a Google en relación con ella.",
    "s10Title": "10. Tus Derechos",
    "s10Intro": "Tienes derecho, en cualquier momento, a:",
    "s10Rights": [
      "Solicitar información sobre los datos que procesamos sobre ti (Art. 15 RGPD)",
      "Solicitar la rectificación de datos inexactos (Art. 16 RGPD)",
      "Solicitar la eliminación de tus datos (Art. 17 RGPD)",
      "Solicitar la limitación del tratamiento (Art. 18 RGPD)",
      "Solicitar la portabilidad de datos (Art. 20 RGPD)",
      "Oponerte al tratamiento (Art. 21 RGPD)",
      "Retirar cualquier consentimiento otorgado, con efecto para el futuro",
      "Presentar una reclamación ante una autoridad de control de protección de datos"
    ],
    "s11Title": "11. Menores",
    "s11Body": "Este servicio no está dirigido específicamente a menores de 16 años. Los padres o tutores que crean que su hijo/a nos ha proporcionado datos personales pueden contactarnos a través de nuestro servidor de Discord para que podamos eliminarlos.",
    "s12Title": "12. Cambios en esta Política",
    "s12Body": "Actualizaremos esta política de privacidad cada vez que cambie el tratamiento de datos en PureTiers — por ejemplo, cuando se lancen nuevas funciones (como las cuentas) o se añadan nuevos servicios. La versión publicada actualmente en esta página es siempre la que se aplica."
  },
  "fr": {
    "eyebrow": "Juridique",
    "title": "Politique de Confidentialité",
    "lastUpdated": "Dernière mise à jour : 5 décembre 2026",
    "introPre": "Cette politique décrit quelles données personnelles nous traitons sur PureTiers et pourquoi. Elle sera mise à jour dès qu'une personne majeure responsable (par ex. un parent) aura été désignée pour les coordonnées complètes — en attendant, vous pouvez nous contacter via notre ",
    "introLinkLabel": "serveur Discord",
    "introPost": ".",
    "s1Title": "1. Responsable du Traitement",
    "s1Body": "Le responsable du traitement (au sens du Règlement général sur la protection des données de l'UE, RGPD) des données traitées sur ce site est l'équipe PurePixz.",
    "s1NoteLabel": "Remarque :",
    "s1Note": "le nom et l'adresse légale de la personne responsable concernée seront ajoutés ici dès que cela sera clarifié. En attendant, vous pouvez nous contacter via notre serveur Discord.",
    "s2Title": "2. Informations Générales",
    "s2Body": "Nous ne traitons les données personnelles de nos utilisateurs que dans la mesure nécessaire pour fournir un site web fonctionnel ainsi que nos contenus et services, ou lorsque la loi le permet ou que vous avez donné votre consentement.",
    "s3Title": "3. Hébergement",
    "s3Body": "Ce site est hébergé via Cloudflare. Lors de votre visite, Cloudflare traite automatiquement des données techniques d'accès (notamment votre adresse IP, la date et l'heure de l'accès, la page demandée et votre navigateur) dans des fichiers journaux de serveur. Ce traitement sert à la fourniture technique, à la stabilité et à la sécurité du site (par ex. protection contre les attaques) et repose sur notre intérêt légitime (art. 6, § 1, point f du RGPD). Cloudflare peut également traiter des données en dehors de l'UE/EEE (notamment aux États-Unis) ; dans ce cas, nous veillons à garantir un niveau de protection adéquat, notamment via les clauses contractuelles types de l'UE.",
    "s4Title": "4. Cookies",
    "s4Intro": "Nous utilisons des cookies — de petits fichiers texte stockés dans votre navigateur. Lors de votre première visite, nous vous demandons via une bannière quelles catégories vous autorisez.",
    "cookieHeaders": [
      "Cookie",
      "Finalité",
      "Durée",
      "Catégorie"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Enregistre la langue sélectionnée",
        "duration": "1 an",
        "category": "Essentiel"
      },
      {
        "name": "pt_theme",
        "purpose": "Enregistre le mode clair/sombre",
        "duration": "1 an",
        "category": "Essentiel"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Enregistre votre choix de cookies",
        "duration": "180 jours",
        "category": "Essentiel"
      },
      {
        "name": "px_session",
        "purpose": "Vous maintient connecté (une fois les comptes actifs)",
        "duration": "30 jours",
        "category": "Essentiel"
      }
    ],
    "s4Outro": "Actuellement, nous ne définissons que des cookies essentiels, nécessaires au fonctionnement du site. Les catégories supplémentaires sélectionnables dans la bannière de cookies — « Fonctionnel », « Analytique » et « Marketing » — sont préparées dans l'interface mais ne sont actuellement liées à aucun cookie réel ni outil tiers ; aucun traitement de données d'analyse ou de marketing n'a donc lieu actuellement. Si cela devait changer, nous mettrons à jour cette politique en conséquence avant que ces cookies ne soient définis.",
    "s5Title": "5. Données de Compte",
    "s5Body1": "L'inscription à un compte personnel n'est pas encore disponible publiquement. Une fois qu'elle le sera, lors de votre inscription, nous traiterons : votre adresse e-mail, un mot de passe hashé de manière sécurisée (nous ne stockons jamais votre mot de passe réel en clair), votre nom d'affichage choisi, ainsi que, de manière facultative, votre nom d'utilisateur Minecraft, votre pays et — si vous liez votre compte via notre bot Discord — votre identifiant Discord. Ces données sont traitées pour vous fournir et gérer votre compte (art. 6, § 1, point b du RGPD — exécution d'un contrat).",
    "s5Body2": "Vous pouvez désactiver ou supprimer définitivement votre compte à tout moment depuis les paramètres du compte. La suppression définitive vous est confirmée au préalable par e-mail et ne peut plus être annulée ensuite.",
    "s6Title": "6. Données de Classement et de Tests",
    "s6Body": "Lorsque vous vous inscrivez pour un test via notre serveur Discord, nous traitons votre nom d'utilisateur Minecraft, votre pays déclaré, le résultat du test (le tier attribué par kit) ainsi que qui vous a testé ou qui vous avez testé. Ces données sont affichées publiquement sur le classement — c'est l'objectif même du service. La base légale est votre participation active et volontaire au processus de test (art. 6, § 1, points a ou b du RGPD).",
    "s7Title": "7. Notre Serveur Discord",
    "s7Pre": "Notre serveur Discord et le bot qui y est exécuté traitent les données fournies par Discord lui-même (par ex. votre identifiant Discord et votre nom d'utilisateur Discord) afin d'exécuter des commandes telles que ",
    "s7Sep1": ", ",
    "s7Sep2": " ou ",
    "s7Post": ", et pour lier votre compte Discord à votre profil PureTiers si vous le souhaitez. La politique de confidentialité propre à Discord s'applique également à votre utilisation de Discord.",
    "s8Title": "8. Envoi d'E-mails",
    "s8Body": "Pour les e-mails automatisés (par ex. pour confirmer l'inscription, notifier un changement de mot de passe ou envoyer des liens de confirmation pour la suppression de compte), nous utilisons le service Resend. Votre adresse e-mail ainsi que le contenu de l'e-mail concerné sont transmis à Resend afin de permettre la livraison. Resend peut également traiter des données en dehors de l'UE/EEE ; des garanties de protection des données appropriées s'appliquent également dans ce cas.",
    "s9Title": "9. Contenus Externes Intégrés",
    "s9Body1": "Pour les avatars des joueurs, nous intégrons des images provenant de mc-heads.net, et pour certaines icônes de kits, des images provenant de raw.githubusercontent.com (GitHub) et de ccvaults.com. Le chargement de ces images transmet votre adresse IP au fournisseur concerné — cela est techniquement nécessaire pour que l'image s'affiche, et repose sur notre intérêt légitime à un site fonctionnant correctement (art. 6, § 1, point f du RGPD). Aucun cookie n'est déposé par ces fournisseurs dans ce cadre.",
    "s9Body2": "Notre police de caractères (Inter) est intégrée au site et n'est pas chargée depuis les serveurs de Google au moment de l'exécution — aucune donnée n'est donc transmise à Google à ce sujet.",
    "s10Title": "10. Vos Droits",
    "s10Intro": "Vous avez le droit, à tout moment, de :",
    "s10Rights": [
      "Demander des informations sur les données que nous traitons à votre sujet (art. 15 RGPD)",
      "Demander la rectification de données inexactes (art. 16 RGPD)",
      "Demander la suppression de vos données (art. 17 RGPD)",
      "Demander la limitation du traitement (art. 18 RGPD)",
      "Demander la portabilité des données (art. 20 RGPD)",
      "Vous opposer au traitement (art. 21 RGPD)",
      "Retirer tout consentement donné, avec effet pour l'avenir",
      "Déposer une plainte auprès d'une autorité de contrôle de la protection des données"
    ],
    "s11Title": "11. Mineurs",
    "s11Body": "Ce service ne s'adresse pas spécifiquement aux enfants de moins de 16 ans. Les parents ou tuteurs qui pensent que leur enfant nous a fourni des données personnelles peuvent nous contacter via notre serveur Discord afin que nous puissions les supprimer.",
    "s12Title": "12. Modifications de cette Politique",
    "s12Body": "Nous mettrons à jour cette politique de confidentialité chaque fois que le traitement des données sur PureTiers évoluera — par exemple lors du lancement de nouvelles fonctionnalités (comme les comptes) ou de l'ajout de nouveaux services. La version actuellement publiée sur cette page est toujours celle qui s'applique."
  },
  "pt": {
    "eyebrow": "Legal",
    "title": "Política de Privacidade",
    "lastUpdated": "Última atualização: 5 de dezembro de 2026",
    "introPre": "Esta política descreve quais dados pessoais processamos na PureTiers e por quê. Ela será atualizada assim que uma pessoa adulta responsável (por ex. um dos pais ou responsável legal) for designada para os dados de contato completos — até lá, você pode nos contatar através do nosso ",
    "introLinkLabel": "servidor do Discord",
    "introPost": ".",
    "s1Title": "1. Responsável pelo Tratamento",
    "s1Body": "O responsável pelo tratamento (nos termos do Regulamento Geral de Proteção de Dados da UE, RGPD) dos dados processados neste site é a equipe PurePixz.",
    "s1NoteLabel": "Observação:",
    "s1Note": "o nome e o endereço legal da pessoa responsável específica serão adicionados aqui assim que isso for esclarecido. Até lá, você pode nos contatar através do nosso servidor do Discord.",
    "s2Title": "2. Informações Gerais",
    "s2Body": "Só processamos os dados pessoais dos nossos usuários na medida necessária para fornecer um site funcional e nossos conteúdos e serviços, ou quando a lei permitir ou você tiver dado o seu consentimento.",
    "s3Title": "3. Hospedagem",
    "s3Body": "Este site é hospedado via Cloudflare. Ao visitar o site, a Cloudflare processa automaticamente dados técnicos de acesso (incluindo seu endereço IP, data e hora do acesso, página solicitada e navegador) em arquivos de registro do servidor. Esse processamento serve para a entrega técnica, estabilidade e segurança do site (por ex. proteção contra ataques) e se baseia em nosso interesse legítimo (Art. 6(1)(f) do RGPD). A Cloudflare também pode processar dados fora da UE/EEE (em particular nos EUA); nesse caso, garantimos um nível adequado de proteção de dados, entre outras coisas através das Cláusulas Contratuais Padrão da UE.",
    "s4Title": "4. Cookies",
    "s4Intro": "Usamos cookies — pequenos arquivos de texto armazenados no seu navegador. Na sua primeira visita, perguntamos através de um banner quais categorias você permite.",
    "cookieHeaders": [
      "Cookie",
      "Finalidade",
      "Duração",
      "Categoria"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Armazena o idioma selecionado",
        "duration": "1 ano",
        "category": "Essencial"
      },
      {
        "name": "pt_theme",
        "purpose": "Armazena o modo claro/escuro",
        "duration": "1 ano",
        "category": "Essencial"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Armazena sua escolha de cookies",
        "duration": "180 dias",
        "category": "Essencial"
      },
      {
        "name": "px_session",
        "purpose": "Mantém você conectado (assim que as contas estiverem ativas)",
        "duration": "30 dias",
        "category": "Essencial"
      }
    ],
    "s4Outro": "Atualmente, definimos apenas cookies essenciais, necessários para o funcionamento do site. As categorias adicionais selecionáveis no banner de cookies — “Funcional”, “Análise” e “Marketing” — estão preparadas na interface, mas no momento não estão vinculadas a nenhum cookie real ou ferramenta de terceiros, portanto nenhum processamento de dados de análise ou marketing está ocorrendo atualmente. Caso isso mude, atualizaremos esta política adequadamente antes que tais cookies sejam definidos.",
    "s5Title": "5. Dados de Conta",
    "s5Body1": "O registro de contas próprias ainda não está disponível publicamente. Assim que estiver, ao se registrar processaremos: seu endereço de e-mail, uma senha com hash seguro (nunca armazenamos sua senha real em texto simples), o nome de exibição escolhido e, opcionalmente, seu nome de usuário do Minecraft, seu país e — caso você vincule sua conta através do nosso bot do Discord — seu ID do Discord. Esses dados são processados para fornecer e gerenciar sua conta (Art. 6(1)(b) do RGPD — execução de contrato).",
    "s5Body2": "Você pode desativar ou excluir permanentemente sua conta a qualquer momento nas configurações da conta. A exclusão permanente é confirmada previamente por e-mail e não pode ser desfeita depois.",
    "s6Title": "6. Dados de Classificação e Testes",
    "s6Body": "Quando você se inscreve para um teste através do nosso servidor do Discord, processamos seu nome de usuário do Minecraft, o país informado, o resultado do teste (o tier atribuído por kit) e quem testou você ou quem você testou. Esses dados são exibidos publicamente na lista de tiers — esse é o propósito real do serviço. A base legal é sua participação ativa e voluntária no processo de teste (Art. 6(1)(a) ou (b) do RGPD).",
    "s7Title": "7. Nosso Servidor do Discord",
    "s7Pre": "Nosso servidor do Discord e o bot nele executado processam os dados que o próprio Discord fornece (por ex. seu ID do Discord e nome de usuário do Discord) para executar comandos como ",
    "s7Sep1": ", ",
    "s7Sep2": " ou ",
    "s7Post": ", e para vincular sua conta do Discord ao seu perfil da PureTiers, caso você opte por isso. A própria política de privacidade do Discord também se aplica ao seu uso do Discord.",
    "s8Title": "8. Envio de E-mails",
    "s8Body": "Para e-mails automatizados (por ex. para confirmar o registro, notificar alterações de senha ou enviar links de confirmação para exclusão de conta), usamos o serviço Resend. Seu endereço de e-mail e o conteúdo do e-mail relevante são transmitidos à Resend para permitir a entrega. A Resend também pode processar dados fora da UE/EEE; garantias de proteção de dados apropriadas também se aplicam nesse caso.",
    "s9Title": "9. Conteúdo Externo Incorporado",
    "s9Body1": "Para avatares de jogadores, incorporamos imagens do mc-heads.net, e para alguns ícones de kits, imagens de raw.githubusercontent.com (GitHub) e ccvaults.com. Carregar essas imagens transmite seu endereço IP ao respectivo provedor — isso é tecnicamente necessário para que a imagem seja exibida, e se baseia em nosso interesse legítimo em um site com funcionamento adequado (Art. 6(1)(f) do RGPD). Nenhum cookie é definido por esses provedores nesse processo.",
    "s9Body2": "Nossa fonte (Inter) é incluída com o site e não é carregada dos servidores do Google em tempo de execução — portanto, nenhum dado é transmitido ao Google em relação a ela.",
    "s10Title": "10. Seus Direitos",
    "s10Intro": "Você tem o direito, a qualquer momento, de:",
    "s10Rights": [
      "Solicitar informações sobre os dados que processamos sobre você (Art. 15 RGPD)",
      "Solicitar a correção de dados imprecisos (Art. 16 RGPD)",
      "Solicitar a exclusão de seus dados (Art. 17 RGPD)",
      "Solicitar a restrição do processamento (Art. 18 RGPD)",
      "Solicitar a portabilidade de dados (Art. 20 RGPD)",
      "Opor-se ao processamento (Art. 21 RGPD)",
      "Retirar qualquer consentimento dado, com efeito para o futuro",
      "Apresentar uma reclamação a uma autoridade de supervisão de proteção de dados"
    ],
    "s11Title": "11. Menores",
    "s11Body": "Este serviço não é especificamente direcionado a crianças com menos de 16 anos. Pais ou responsáveis que acreditem que seu filho nos forneceu dados pessoais podem nos contatar através do nosso servidor do Discord para que possamos excluí-los.",
    "s12Title": "12. Alterações nesta Política",
    "s12Body": "Atualizaremos esta política de privacidade sempre que o processamento de dados na PureTiers mudar — por exemplo, quando novos recursos (como contas) forem lançados ou novos serviços forem adicionados. A versão atualmente publicada nesta página é sempre a que se aplica."
  },
  "ru": {
    "eyebrow": "Правовая информация",
    "title": "Политика Конфиденциальности",
    "lastUpdated": "Последнее обновление: 5 декабря 2026 г.",
    "introPre": "Эта политика описывает, какие персональные данные мы обрабатываем на PureTiers и почему. Она будет обновлена, как только будет назначено совершеннолетнее ответственное лицо (например, родитель или опекун) для указания полных контактных данных — а пока вы можете связаться с нами через наш ",
    "introLinkLabel": "сервер Discord",
    "introPost": ".",
    "s1Title": "1. Ответственный за Обработку Данных",
    "s1Body": "Ответственным за обработку данных (в значении Общего регламента ЕС по защите данных, GDPR) на этом сайте является команда PurePixz.",
    "s1NoteLabel": "Примечание:",
    "s1Note": "имя и юридический адрес конкретного ответственного лица будут добавлены здесь, как только этот вопрос будет урегулирован. А пока вы можете связаться с нами через наш сервер Discord.",
    "s2Title": "2. Общая Информация",
    "s2Body": "Мы обрабатываем персональные данные наших пользователей только в той мере, в какой это необходимо для предоставления функционирующего веб-сайта, а также наших материалов и услуг, или если это разрешено законом либо вы дали на это согласие.",
    "s3Title": "3. Хостинг",
    "s3Body": "Этот сайт размещён на Cloudflare. При посещении сайта Cloudflare автоматически обрабатывает технические данные доступа (включая ваш IP-адрес, дату и время обращения, запрошенную страницу и используемый браузер) в так называемых лог-файлах сервера. Эта обработка служит технической доставке, стабильности и безопасности сайта (например, защите от атак) и основана на нашем законном интересе (ст. 6(1)(f) GDPR). Cloudflare может также обрабатывать данные за пределами ЕС/ЕЭЗ (в частности, в США); в этом случае мы обеспечиваем надлежащий уровень защиты данных, в том числе с помощью стандартных договорных положений ЕС.",
    "s4Title": "4. Файлы Cookie",
    "s4Intro": "Мы используем файлы cookie — небольшие текстовые файлы, сохраняемые в вашем браузере. При первом посещении мы спрашиваем вас через баннер, какие категории вы разрешаете.",
    "cookieHeaders": [
      "Cookie",
      "Назначение",
      "Срок действия",
      "Категория"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Сохраняет выбранный язык",
        "duration": "1 год",
        "category": "Необходимый"
      },
      {
        "name": "pt_theme",
        "purpose": "Сохраняет светлый/тёмный режим",
        "duration": "1 год",
        "category": "Необходимый"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Сохраняет ваш выбор cookie",
        "duration": "180 дней",
        "category": "Необходимый"
      },
      {
        "name": "px_session",
        "purpose": "Поддерживает вашу сессию входа (когда аккаунты станут активны)",
        "duration": "30 дней",
        "category": "Необходимый"
      }
    ],
    "s4Outro": "В настоящее время мы устанавливаем только необходимые файлы cookie, требуемые для работы сайта. Дополнительные категории, которые можно выбрать в баннере cookie — «Функциональные», «Аналитические» и «Маркетинговые» — подготовлены в интерфейсе, но в настоящее время не связаны ни с какими реальными файлами cookie или сторонними инструментами, поэтому обработка аналитических или маркетинговых данных в данный момент не производится. Если это изменится, мы соответствующим образом обновим эту политику до установки таких файлов cookie.",
    "s5Title": "5. Данные Аккаунта",
    "s5Body1": "Регистрация собственных аккаунтов пока недоступна публично. Как только она станет доступна, при регистрации мы будем обрабатывать: ваш адрес электронной почты, надёжно хешированный пароль (мы никогда не храним ваш реальный пароль в открытом виде), выбранное отображаемое имя, а также, по желанию, ваш никнейм в Minecraft, вашу страну и — если вы свяжете свой аккаунт через нашего Discord-бота — ваш Discord ID. Эти данные обрабатываются для предоставления и управления вашим аккаунтом (ст. 6(1)(b) GDPR — исполнение договора).",
    "s5Body2": "Вы можете деактивировать или безвозвратно удалить свой аккаунт в любое время в настройках аккаунта. Безвозвратное удаление подтверждается вам заранее по электронной почте и после этого не может быть отменено.",
    "s6Title": "6. Данные о Рангах и Тестах",
    "s6Body": "Когда вы записываетесь на тестирование через наш Discord-сервер, мы обрабатываем ваш никнейм в Minecraft, указанную вами страну, результат теста (присвоенный тир по каждому киту), а также кто тестировал вас или кого тестировали вы. Эти данные публично отображаются в списке тиров — это и есть основная цель сервиса. Правовым основанием является ваше активное, добровольное участие в процессе тестирования (ст. 6(1)(a) или (b) GDPR).",
    "s7Title": "7. Наш Discord-Сервер",
    "s7Pre": "Наш Discord-сервер и работающий на нём бот обрабатывают данные, которые предоставляет сам Discord (например, ваш Discord ID и имя пользователя Discord), чтобы выполнять такие команды, как ",
    "s7Sep1": ", ",
    "s7Sep2": " или ",
    "s7Post": ", а также чтобы связать ваш аккаунт Discord с вашим профилем PureTiers, если вы этого захотите. К использованию вами Discord также применяется собственная политика конфиденциальности Discord.",
    "s8Title": "8. Отправка Электронных Писем",
    "s8Body": "Для автоматизированных писем (например, для подтверждения регистрации, уведомления об изменении пароля или отправки ссылок для подтверждения удаления аккаунта) мы используем сервис Resend. Ваш адрес электронной почты и соответствующее содержимое письма передаются в Resend для обеспечения доставки. Resend также может обрабатывать данные за пределами ЕС/ЕЭЗ; в этом случае также применяются соответствующие гарантии защиты данных.",
    "s9Title": "9. Встроенный Внешний Контент",
    "s9Body1": "Для аватаров игроков мы встраиваем изображения с mc-heads.net, а для некоторых значков китов — изображения с raw.githubusercontent.com (GitHub) и ccvaults.com. Загрузка этих изображений передаёт ваш IP-адрес соответствующему поставщику — это технически необходимо для отображения изображения и основано на нашем законном интересе в корректной работе сайта (ст. 6(1)(f) GDPR). При этом эти поставщики не устанавливают никаких файлов cookie.",
    "s9Body2": "Наш шрифт (Inter) включён в состав сайта и не загружается с серверов Google во время выполнения — поэтому в связи с ним никакие данные Google не передаются.",
    "s10Title": "10. Ваши Права",
    "s10Intro": "В любое время вы имеете право:",
    "s10Rights": [
      "Запросить информацию об обрабатываемых нами данных о вас (ст. 15 GDPR)",
      "Запросить исправление неточных данных (ст. 16 GDPR)",
      "Запросить удаление ваших данных (ст. 17 GDPR)",
      "Запросить ограничение обработки (ст. 18 GDPR)",
      "Запросить переносимость данных (ст. 20 GDPR)",
      "Возразить против обработки (ст. 21 GDPR)",
      "Отозвать любое данное вами согласие с действием на будущее",
      "Подать жалобу в надзорный орган по защите данных"
    ],
    "s11Title": "11. Несовершеннолетние",
    "s11Body": "Этот сервис не ориентирован специально на детей младше 16 лет. Родители или опекуны, считающие, что их ребёнок предоставил нам персональные данные, могут связаться с нами через наш Discord-сервер, чтобы мы могли их удалить.",
    "s12Title": "12. Изменения в Данной Политике",
    "s12Body": "Мы будем обновлять эту политику конфиденциальности каждый раз, когда изменится обработка данных на PureTiers — например, при запуске новых функций (таких как аккаунты) или добавлении новых сервисов. Всегда действует версия, опубликованная на этой странице в данный момент."
  },
  "zh": {
    "eyebrow": "法律信息",
    "title": "隐私政策",
    "lastUpdated": "最后更新：2026年12月5日",
    "introPre": "本政策说明了我们在 PureTiers 上处理哪些个人数据以及原因。一旦指定了负责完整联系方式的成年责任人（例如家长或监护人），本政策将会更新——在此之前，您可以通过我们的 ",
    "introLinkLabel": "Discord 服务器",
    "introPost": "与我们联系。",
    "s1Title": "1. 数据控制者",
    "s1Body": "根据欧盟《通用数据保护条例》（GDPR），负责本网站数据处理的数据控制者是 PurePixz 团队。",
    "s1NoteLabel": "提示：",
    "s1Note": "具体负责人的姓名和法定地址将在确定后添加于此。在此之前，您可以通过我们的 Discord 服务器与我们联系。",
    "s2Title": "2. 一般说明",
    "s2Body": "我们仅在提供可正常运行的网站及我们的内容和服务所必需的范围内，处理用户的个人数据，或在法律允许或您已同意的情况下进行处理。",
    "s3Title": "3. 托管",
    "s3Body": "本网站通过 Cloudflare 托管。当您访问本网站时，Cloudflare 会自动在所谓的服务器日志文件中处理技术性访问数据（包括您的 IP 地址、访问日期和时间、请求的页面以及您使用的浏览器）。此处理旨在支持网站的技术交付、稳定性和安全性（例如防范攻击），其依据是我们的正当利益（GDPR 第 6(1)(f) 条）。Cloudflare 也可能在欧盟/欧洲经济区以外（尤其是美国）处理数据；在这种情况下，我们会确保采取适当的数据保护措施，包括欧盟标准合同条款。",
    "s4Title": "4. Cookie",
    "s4Intro": "我们使用 Cookie——存储在您浏览器中的小型文本文件。首次访问时，我们会通过横幅询问您允许哪些类别。",
    "cookieHeaders": [
      "Cookie",
      "用途",
      "有效期",
      "类别"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "存储您选择的语言",
        "duration": "1 年",
        "category": "必要"
      },
      {
        "name": "pt_theme",
        "purpose": "存储浅色/深色模式",
        "duration": "1 年",
        "category": "必要"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "存储您的 Cookie 选择",
        "duration": "180 天",
        "category": "必要"
      },
      {
        "name": "px_session",
        "purpose": "保持登录状态（账户功能启用后）",
        "duration": "30 天",
        "category": "必要"
      }
    ],
    "s4Outro": "目前我们仅设置网站运行所必需的基本 Cookie。Cookie 横幅中可供选择的其他类别——“功能性”、“分析”和“营销”——已在界面中准备就绪，但目前尚未与任何实际的 Cookie 或第三方工具关联，因此目前不进行任何分析或营销数据处理。如果这一情况发生变化，我们将在设置相关 Cookie 之前相应更新本政策。",
    "s5Title": "5. 账户数据",
    "s5Body1": "目前尚未公开开放自助账户注册功能。一旦开放，注册时我们将处理：您的电子邮件地址、经过安全哈希处理的密码（我们绝不会以明文形式存储您的真实密码）、您选择的显示名称，以及可选的 Minecraft 用户名、所在国家/地区，以及——如果您通过我们的 Discord 机器人关联账户——您的 Discord ID。处理这些数据是为了向您提供并管理您的账户（GDPR 第 6(1)(b) 条——履行合同）。",
    "s5Body2": "您可以随时在账户设置中停用或永久删除您的账户。永久删除会事先通过电子邮件向您确认，且之后无法撤销。",
    "s6Title": "6. 排名与测试数据",
    "s6Body": "当您通过我们的 Discord 服务器报名参加测试时，我们会处理您的 Minecraft 用户名、您填写的国家/地区、测试结果（每个套件所获得的 tier），以及谁测试了您或您测试了谁。这些数据会公开显示在 tier 列表中——这正是本服务的核心目的。其法律依据是您积极、自愿参与测试过程（GDPR 第 6(1)(a) 或 (b) 条）。",
    "s7Title": "7. 我们的 Discord 服务器",
    "s7Pre": "我们的 Discord 服务器及其运行的机器人会处理 Discord 本身提供的数据（例如您的 Discord ID 和 Discord 用户名），以执行诸如 ",
    "s7Sep1": "、",
    "s7Sep2": " 或 ",
    "s7Post": " 之类的命令，并在您选择的情况下将您的 Discord 账户与您的 PureTiers 资料关联。Discord 自身的隐私政策也适用于您对 Discord 的使用。",
    "s8Title": "8. 电子邮件发送",
    "s8Body": "对于自动化电子邮件（例如确认注册、通知密码更改或发送账户删除确认链接），我们使用 Resend 服务。您的电子邮件地址及相关邮件内容将被传输至 Resend 以实现投递。Resend 也可能在欧盟/欧洲经济区以外处理数据；在此情况下也适用相应的数据保护保障措施。",
    "s9Title": "9. 嵌入的外部内容",
    "s9Body1": "对于玩家头像，我们嵌入了来自 mc-heads.net 的图片，对于部分套件图标，则嵌入了来自 raw.githubusercontent.com（GitHub）和 ccvaults.com 的图片。加载这些图片会将您的 IP 地址传输给相应的提供商——这在技术上是显示图片所必需的，其依据是我们对网站正常运行的正当利益（GDPR 第 6(1)(f) 条）。在此过程中，这些提供商不会设置任何 Cookie。",
    "s9Body2": "我们的字体（Inter）已随网站一同打包，运行时不会从 Google 服务器加载——因此不会因此向 Google 传输任何数据。",
    "s10Title": "10. 您的权利",
    "s10Intro": "您随时有权：",
    "s10Rights": [
      "要求获取我们处理的关于您的数据信息（GDPR 第 15 条）",
      "要求更正不准确的数据（GDPR 第 16 条）",
      "要求删除您的数据（GDPR 第 17 条）",
      "要求限制处理（GDPR 第 18 条）",
      "要求数据可携带性（GDPR 第 20 条）",
      "反对数据处理（GDPR 第 21 条）",
      "撤回您已给予的任何同意，撤回自此生效",
      "向数据保护监管机构投诉"
    ],
    "s11Title": "11. 未成年人",
    "s11Body": "本服务并非专门面向 16 岁以下儿童。如果家长或监护人认为其子女向我们提供了个人数据，可以通过我们的 Discord 服务器与我们联系，以便我们删除这些数据。",
    "s12Title": "12. 本政策的变更",
    "s12Body": "每当 PureTiers 上的数据处理发生变化时——例如推出新功能（如账户功能）或新增服务时——我们都会相应更新本隐私政策。本页面当前发布的版本始终为适用版本。"
  },
  "ja": {
    "eyebrow": "法的情報",
    "title": "プライバシーポリシー",
    "lastUpdated": "最終更新日：2026年12月5日",
    "introPre": "本ポリシーでは、PureTiers上で当方が処理する個人データの内容とその理由について説明します。連絡先の詳細について責任を負う成人（保護者など）が指定され次第、本ポリシーは更新されます。それまでの間は、私たちの ",
    "introLinkLabel": "Discordサーバー",
    "introPost": "からご連絡ください。",
    "s1Title": "1. 管理者",
    "s1Body": "本ウェブサイト上のデータ処理に関するEU一般データ保護規則（GDPR）上の管理者は、PurePixzチームです。",
    "s1NoteLabel": "注記：",
    "s1Note": "具体的な責任者の氏名および法的住所は、確定次第ここに追加されます。それまでの間は、私たちのDiscordサーバーからご連絡ください。",
    "s2Title": "2. 一般事項",
    "s2Body": "当方は、機能するウェブサイトおよび当方のコンテンツ・サービスを提供するために必要な範囲内でのみ、ユーザーの個人データを処理します。または、法律で認められている場合、もしくはお客様が同意された場合にのみ処理します。",
    "s3Title": "3. ホスティング",
    "s3Body": "本ウェブサイトはCloudflareを通じてホスティングされています。ウェブサイトにアクセスすると、Cloudflareは自動的に技術的なアクセスデータ（IPアドレス、アクセス日時、要求されたページ、使用ブラウザなど）をいわゆるサーバーログファイルに処理します。この処理は、ウェブサイトの技術的な提供、安定性、セキュリティ（攻撃からの保護など）のためのものであり、当方の正当な利益（GDPR第6条1項(f)）に基づいています。Cloudflareは、EU/EEA域外（特に米国）でデータを処理することもあります。その場合、EU標準契約条項などを通じて適切なデータ保護水準を確保します。",
    "s4Title": "4. Cookie",
    "s4Intro": "当方はCookie（ブラウザに保存される小さなテキストファイル）を使用しています。初回訪問時には、バナーを通じてどのカテゴリーを許可するかをお尋ねします。",
    "cookieHeaders": [
      "Cookie",
      "目的",
      "保存期間",
      "カテゴリー"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "選択した言語を保存",
        "duration": "1年",
        "category": "必須"
      },
      {
        "name": "pt_theme",
        "purpose": "ライト/ダークモードを保存",
        "duration": "1年",
        "category": "必須"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Cookieの選択を保存",
        "duration": "180日",
        "category": "必須"
      },
      {
        "name": "px_session",
        "purpose": "ログイン状態を維持（アカウント機能が有効になった場合）",
        "duration": "30日",
        "category": "必須"
      }
    ],
    "s4Outro": "現在、当方はウェブサイトの運営に必要な必須Cookieのみを設定しています。Cookieバナーで選択可能な追加カテゴリー「機能」「分析」「マーケティング」はインターフェース上で準備されていますが、現時点では実際のCookieやサードパーティツールとは連携しておらず、分析やマーケティングのためのデータ処理は現在行われていません。これが変更される場合は、該当するCookieを設定する前に本ポリシーを適宜更新します。",
    "s5Title": "5. アカウントデータ",
    "s5Body1": "独自アカウントの登録機能は現時点では一般公開されていません。公開され次第、登録時には以下を処理します：メールアドレス、安全にハッシュ化されたパスワード（実際のパスワードを平文で保存することはありません）、選択した表示名、および任意でMinecraftのユーザー名、国、そしてDiscordボット経由でアカウントを連携する場合はDiscord IDです。これらのデータは、アカウントの提供および管理のために処理されます（GDPR第6条1項(b)—契約の履行）。",
    "s5Body2": "アカウント設定からいつでもアカウントを無効化、または完全に削除することができます。完全削除の前には事前にメールで確認が送られ、削除後は取り消すことができません。",
    "s6Title": "6. ランクおよびテストデータ",
    "s6Body": "Discordサーバーを通じてテストに申し込むと、当方はあなたのMinecraftユーザー名、申告された国、テスト結果（キットごとに付与されたtier）、そして誰があなたをテストしたか、またはあなたが誰をテストしたかを処理します。これらのデータはtierリスト上で公開表示されます——それが本サービスの本来の目的です。法的根拠は、テストプロセスへのお客様の積極的かつ自発的な参加です（GDPR第6条1項(a)または(b)）。",
    "s7Title": "7. Discordサーバーについて",
    "s7Pre": "当方のDiscordサーバーおよびそこで稼働するボットは、Discord自体が提供するデータ（Discord IDやDiscordユーザー名など）を処理し、",
    "s7Sep1": "、",
    "s7Sep2": "や",
    "s7Post": "などのコマンドを実行し、またご希望に応じてDiscordアカウントをPureTiersのプロフィールと連携させます。Discordの利用については、Discord自体のプライバシーポリシーも適用されます。",
    "s8Title": "8. メールの送信",
    "s8Body": "自動送信メール（登録確認、パスワード変更の通知、アカウント削除確認リンクの送信など）には、Resendというサービスを使用しています。配信を可能にするため、メールアドレスおよび該当するメール内容がResendに送信されます。Resendも EU/EEA域外でデータを処理する場合がありますが、その場合も適切なデータ保護措置が適用されます。",
    "s9Title": "9. 埋め込まれた外部コンテンツ",
    "s9Body1": "プレイヤーのアバターにはmc-heads.netの画像を、一部のキットアイコンにはraw.githubusercontent.com（GitHub）およびccvaults.comの画像を埋め込んでいます。これらの画像を読み込むと、IPアドレスが該当するプロバイダーに送信されます——これは画像を表示するために技術的に必要なものであり、ウェブサイトが正しく機能することへの当方の正当な利益に基づいています（GDPR第6条1項(f)）。その際、これらのプロバイダーによってCookieが設定されることはありません。",
    "s9Body2": "当方のフォント（Inter）はウェブサイトに同梱されており、実行時にGoogleのサーバーから読み込まれることはありません——そのため、これに関連してGoogleにデータが送信されることはありません。",
    "s10Title": "10. お客様の権利",
    "s10Intro": "お客様はいつでも以下の権利を有します：",
    "s10Rights": [
      "当方が処理しているお客様に関するデータについて開示を求める権利（GDPR第15条）",
      "不正確なデータの訂正を求める権利（GDPR第16条）",
      "データの削除を求める権利（GDPR第17条）",
      "処理の制限を求める権利（GDPR第18条）",
      "データポータビリティを求める権利（GDPR第20条）",
      "処理に異議を申し立てる権利（GDPR第21条）",
      "一度与えた同意を、将来に向けて撤回する権利",
      "データ保護監督機関に苦情を申し立てる権利"
    ],
    "s11Title": "11. 未成年者について",
    "s11Body": "本サービスは16歳未満の子供を特に対象としたものではありません。お子様が当方に個人データを提供したと思われる保護者の方は、Discordサーバーを通じてご連絡いただければ、当該データを削除いたします。",
    "s12Title": "12. 本ポリシーの変更",
    "s12Body": "PureTiers上のデータ処理に変更があった場合——例えば新機能（アカウント機能など）が公開された場合や新しいサービスが追加された場合——その都度本プライバシーポリシーを更新します。本ページに現在公開されているバージョンが常に適用されます。"
  },
  "ar": {
    "eyebrow": "قانوني",
    "title": "سياسة الخصوصية",
    "lastUpdated": "آخر تحديث: 5 ديسمبر 2026",
    "introPre": "تصف هذه السياسة البيانات الشخصية التي نعالجها على PureTiers وسبب ذلك. سيتم تحديثها بمجرد تحديد شخص بالغ مسؤول (مثل أحد الوالدين أو ولي الأمر) لبيانات الاتصال الكاملة — وحتى ذلك الحين، يمكنك التواصل معنا عبر ",
    "introLinkLabel": "خادم Discord",
    "introPost": " الخاص بنا.",
    "s1Title": "1. الجهة المسؤولة عن المعالجة",
    "s1Body": "الجهة المسؤولة عن معالجة البيانات على هذا الموقع (بموجب اللائحة العامة لحماية البيانات في الاتحاد الأوروبي، GDPR) هي فريق PurePixz.",
    "s1NoteLabel": "ملاحظة:",
    "s1Note": "سيتم إضافة اسم الشخص المسؤول المحدد وعنوانه القانوني هنا بمجرد توضيح ذلك. وحتى ذلك الحين، يمكنك التواصل معنا عبر خادم Discord الخاص بنا.",
    "s2Title": "2. معلومات عامة",
    "s2Body": "نقوم بمعالجة البيانات الشخصية لمستخدمينا فقط في الحدود اللازمة لتوفير موقع إلكتروني يعمل بشكل سليم ومحتوانا وخدماتنا، أو عندما يسمح القانون بذلك أو عندما تكون قد أعطيت موافقتك.",
    "s3Title": "3. الاستضافة",
    "s3Body": "يتم استضافة هذا الموقع عبر Cloudflare. عند زيارتك للموقع، تقوم Cloudflare تلقائيًا بمعالجة بيانات الوصول التقنية (بما في ذلك عنوان IP الخاص بك، وتاريخ ووقت الوصول، والصفحة المطلوبة، والمتصفح المستخدم) فيما يُعرف بملفات سجلات الخادم. تخدم هذه المعالجة التسليم التقني واستقرار الموقع وأمانه (مثل الحماية من الهجمات)، وتستند إلى مصلحتنا المشروعة (المادة 6(1)(و) من GDPR). قد تقوم Cloudflare أيضًا بمعالجة البيانات خارج الاتحاد الأوروبي/المنطقة الاقتصادية الأوروبية (لا سيما في الولايات المتحدة)؛ وفي هذه الحالة، نضمن مستوى ملائمًا من حماية البيانات، بما في ذلك عبر البنود التعاقدية القياسية للاتحاد الأوروبي.",
    "s4Title": "4. ملفات تعريف الارتباط (Cookies)",
    "s4Intro": "نستخدم ملفات تعريف الارتباط — وهي ملفات نصية صغيرة تُخزَّن في متصفحك. عند زيارتك الأولى، نسألك عبر لافتة عن الفئات التي تسمح بها.",
    "cookieHeaders": [
      "ملف تعريف الارتباط",
      "الغرض",
      "المدة",
      "الفئة"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "يحفظ اللغة التي اخترتها",
        "duration": "سنة واحدة",
        "category": "أساسي"
      },
      {
        "name": "pt_theme",
        "purpose": "يحفظ الوضع الفاتح/الداكن",
        "duration": "سنة واحدة",
        "category": "أساسي"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "يحفظ اختيارك لملفات تعريف الارتباط",
        "duration": "180 يومًا",
        "category": "أساسي"
      },
      {
        "name": "px_session",
        "purpose": "يبقيك مسجلاً للدخول (بمجرد تفعيل الحسابات)",
        "duration": "30 يومًا",
        "category": "أساسي"
      }
    ],
    "s4Outro": "نقوم حاليًا بتعيين ملفات تعريف الارتباط الأساسية فقط، اللازمة لتشغيل الموقع. أما الفئات الإضافية القابلة للاختيار في لافتة ملفات تعريف الارتباط — «وظيفي» و«تحليلي» و«تسويقي» — فهي معدة في الواجهة لكنها غير مرتبطة حاليًا بأي ملفات تعريف ارتباط فعلية أو أدوات تابعة لجهات خارجية، وبالتالي لا تتم حاليًا أي معالجة لبيانات التحليل أو التسويق. وإذا تغير ذلك، سنقوم بتحديث هذه السياسة وفقًا لذلك قبل تعيين تلك الملفات.",
    "s5Title": "5. بيانات الحساب",
    "s5Body1": "لم يتم بعد إتاحة تسجيل الحسابات الخاصة للعامة. وبمجرد إتاحته، سنقوم عند التسجيل بمعالجة: عنوان بريدك الإلكتروني، وكلمة مرور مُشفّرة بشكل آمن (لا نقوم أبدًا بتخزين كلمة مرورك الفعلية كنص عادي)، واسم العرض الذي تختاره، واختياريًا اسم مستخدمك في Minecraft، وبلدك — وإذا قمت بربط حسابك عبر بوت Discord الخاص بنا — معرّف Discord الخاص بك. تتم معالجة هذه البيانات لتزويدك بحساب وإدارته (المادة 6(1)(ب) من GDPR — تنفيذ العقد).",
    "s5Body2": "يمكنك تعطيل حسابك أو حذفه نهائيًا في أي وقت من إعدادات الحساب. يتم تأكيد الحذف النهائي لك مسبقًا عبر البريد الإلكتروني، ولا يمكن التراجع عنه بعد ذلك.",
    "s6Title": "6. بيانات الرتب والاختبارات",
    "s6Body": "عندما تسجل للحصول على اختبار عبر خادم Discord الخاص بنا، نقوم بمعالجة اسم مستخدمك في Minecraft، والبلد الذي ذكرته، ونتيجة الاختبار (الرتبة الممنوحة لكل طقم)، ومن قام باختبارك أو من اختبرته أنت. تُعرض هذه البيانات علنًا في قائمة الرتب — وهذا هو الغرض الفعلي من الخدمة. الأساس القانوني هو مشاركتك النشطة والطوعية في عملية الاختبار (المادة 6(1)(أ) أو (ب) من GDPR).",
    "s7Title": "7. خادم Discord الخاص بنا",
    "s7Pre": "يقوم خادم Discord الخاص بنا والبوت العامل عليه بمعالجة البيانات التي يوفرها Discord نفسه (مثل معرّف Discord واسم مستخدم Discord الخاصين بك) لتنفيذ أوامر مثل ",
    "s7Sep1": "، ",
    "s7Sep2": " أو ",
    "s7Post": "، ولربط حسابك في Discord بملفك الشخصي في PureTiers إذا اخترت ذلك. تنطبق أيضًا سياسة خصوصية Discord الخاصة بها على استخدامك لـ Discord.",
    "s8Title": "8. إرسال رسائل البريد الإلكتروني",
    "s8Body": "بالنسبة للرسائل الآلية (مثل تأكيد التسجيل، أو إشعار تغيير كلمة المرور، أو إرسال روابط تأكيد حذف الحساب)، نستخدم خدمة Resend. يتم نقل عنوان بريدك الإلكتروني ومحتوى الرسالة ذات الصلة إلى Resend لتمكين عملية التسليم. قد تقوم Resend أيضًا بمعالجة البيانات خارج الاتحاد الأوروبي/المنطقة الاقتصادية الأوروبية؛ وتنطبق في هذه الحالة أيضًا ضمانات حماية بيانات مناسبة.",
    "s9Title": "9. المحتوى الخارجي المضمّن",
    "s9Body1": "بالنسبة لصور اللاعبين الرمزية، نقوم بتضمين صور من mc-heads.net، وبالنسبة لبعض أيقونات الأطقم، صور من raw.githubusercontent.com (GitHub) وccvaults.com. يؤدي تحميل هذه الصور إلى نقل عنوان IP الخاص بك إلى الجهة المعنية — وهذا ضروري تقنيًا لعرض الصورة، ويستند إلى مصلحتنا المشروعة في موقع يعمل بشكل سليم (المادة 6(1)(و) من GDPR). ولا يتم تعيين أي ملفات تعريف ارتباط من قِبل هذه الجهات في هذه العملية.",
    "s9Body2": "يتم تضمين خطنا (Inter) مع الموقع ولا يتم تحميله من خوادم Google أثناء التشغيل — وبالتالي لا يتم نقل أي بيانات إلى Google فيما يتعلق به.",
    "s10Title": "10. حقوقك",
    "s10Intro": "لديك الحق في أي وقت في:",
    "s10Rights": [
      "طلب معلومات حول البيانات التي نعالجها بشأنك (المادة 15 من GDPR)",
      "طلب تصحيح البيانات غير الدقيقة (المادة 16 من GDPR)",
      "طلب حذف بياناتك (المادة 17 من GDPR)",
      "طلب تقييد المعالجة (المادة 18 من GDPR)",
      "طلب نقل البيانات (المادة 20 من GDPR)",
      "الاعتراض على المعالجة (المادة 21 من GDPR)",
      "سحب أي موافقة قدمتها، مع سريان ذلك مستقبلاً",
      "تقديم شكوى لدى سلطة إشرافية معنية بحماية البيانات"
    ],
    "s11Title": "11. القُصَّر",
    "s11Body": "هذه الخدمة غير موجهة تحديدًا للأطفال دون سن 16 عامًا. يمكن للآباء أو أولياء الأمور الذين يعتقدون أن طفلهم قد زودنا ببيانات شخصية التواصل معنا عبر خادم Discord الخاص بنا حتى نتمكن من حذفها.",
    "s12Title": "12. التغييرات على هذه السياسة",
    "s12Body": "سنقوم بتحديث سياسة الخصوصية هذه كلما تغيرت معالجة البيانات على PureTiers — على سبيل المثال عند إطلاق ميزات جديدة (مثل الحسابات) أو إضافة خدمات جديدة. النسخة المنشورة حاليًا على هذه الصفحة هي دائمًا النسخة السارية."
  },
  "hi": {
    "eyebrow": "कानूनी",
    "title": "गोपनीयता नीति",
    "lastUpdated": "अंतिम अपडेट: 5 दिसंबर 2026",
    "introPre": "यह नीति बताती है कि हम PureTiers पर कौन-सा व्यक्तिगत डेटा और क्यों संसाधित करते हैं। पूर्ण संपर्क विवरण के लिए एक वयस्क जिम्मेदार व्यक्ति (जैसे कि माता-पिता या अभिभावक) नामित किए जाने के बाद इसे अपडेट किया जाएगा — तब तक आप हमारे ",
    "introLinkLabel": "Discord सर्वर",
    "introPost": " के माध्यम से हमसे संपर्क कर सकते हैं।",
    "s1Title": "1. डेटा नियंत्रक",
    "s1Body": "इस वेबसाइट पर डेटा प्रोसेसिंग के लिए यूरोपीय संघ के सामान्य डेटा संरक्षण विनियमन (GDPR) के अर्थ में डेटा नियंत्रक PurePixz टीम है।",
    "s1NoteLabel": "नोट:",
    "s1Note": "स्पष्ट होते ही विशिष्ट जिम्मेदार व्यक्ति का नाम और कानूनी पता यहाँ जोड़ा जाएगा। तब तक आप हमारे Discord सर्वर के माध्यम से हमसे संपर्क कर सकते हैं।",
    "s2Title": "2. सामान्य जानकारी",
    "s2Body": "हम अपने उपयोगकर्ताओं के व्यक्तिगत डेटा को केवल उस सीमा तक संसाधित करते हैं जो एक कार्यशील वेबसाइट और हमारी सामग्री व सेवाएँ प्रदान करने के लिए आवश्यक है, या जहाँ कानून अनुमति देता है या आपने सहमति दी है।",
    "s3Title": "3. होस्टिंग",
    "s3Body": "यह वेबसाइट Cloudflare के माध्यम से होस्ट की जाती है। जब आप वेबसाइट पर जाते हैं, तो Cloudflare स्वचालित रूप से तकनीकी एक्सेस डेटा (जिसमें आपका IP पता, एक्सेस की तारीख और समय, अनुरोधित पृष्ठ, और आपका ब्राउज़र शामिल है) को तथाकथित सर्वर लॉग फाइलों में संसाधित करता है। यह प्रोसेसिंग वेबसाइट की तकनीकी डिलीवरी, स्थिरता और सुरक्षा (जैसे हमलों से सुरक्षा) के लिए है और हमारे वैध हित (GDPR अनुच्छेद 6(1)(f)) पर आधारित है। Cloudflare EU/EEA के बाहर (विशेष रूप से अमेरिका में) भी डेटा संसाधित कर सकता है; ऐसी स्थिति में, हम EU मानक संविदात्मक खंडों सहित उचित डेटा सुरक्षा स्तर सुनिश्चित करते हैं।",
    "s4Title": "4. कुकीज़",
    "s4Intro": "हम कुकीज़ का उपयोग करते हैं — छोटी टेक्स्ट फाइलें जो आपके ब्राउज़र में संग्रहीत होती हैं। आपकी पहली विज़िट पर, हम एक बैनर के माध्यम से पूछते हैं कि आप कौन-सी श्रेणियों की अनुमति देते हैं।",
    "cookieHeaders": [
      "कुकी",
      "उद्देश्य",
      "अवधि",
      "श्रेणी"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "आपकी चुनी हुई भाषा सहेजता है",
        "duration": "1 वर्ष",
        "category": "आवश्यक"
      },
      {
        "name": "pt_theme",
        "purpose": "लाइट/डार्क मोड सहेजता है",
        "duration": "1 वर्ष",
        "category": "आवश्यक"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "आपकी कुकी पसंद सहेजता है",
        "duration": "180 दिन",
        "category": "आवश्यक"
      },
      {
        "name": "px_session",
        "purpose": "आपको लॉग इन रखता है (जब अकाउंट सक्रिय हों)",
        "duration": "30 दिन",
        "category": "आवश्यक"
      }
    ],
    "s4Outro": "वर्तमान में हम केवल आवश्यक कुकीज़ सेट करते हैं, जो वेबसाइट के संचालन के लिए ज़रूरी हैं। कुकी बैनर में चुनने योग्य अतिरिक्त श्रेणियाँ — “कार्यात्मक”, “एनालिटिक्स” और “मार्केटिंग” — इंटरफ़ेस में तैयार हैं, लेकिन वर्तमान में किसी वास्तविक कुकी या थर्ड-पार्टी टूल से जुड़ी नहीं हैं, इसलिए फिलहाल कोई एनालिटिक्स या मार्केटिंग डेटा प्रोसेसिंग नहीं हो रही है। यदि यह बदलता है, तो हम संबंधित कुकीज़ सेट करने से पहले इस नीति को तदनुसार अपडेट करेंगे।",
    "s5Title": "5. अकाउंट डेटा",
    "s5Body1": "स्वयं के अकाउंट का पंजीकरण अभी सार्वजनिक रूप से उपलब्ध नहीं है। एक बार उपलब्ध होने पर, पंजीकरण के समय हम प्रोसेस करेंगे: आपका ईमेल पता, सुरक्षित रूप से हैश किया गया पासवर्ड (हम आपका वास्तविक पासवर्ड कभी भी प्लेन टेक्स्ट में संग्रहीत नहीं करते), आपका चुना हुआ डिस्प्ले नाम, और वैकल्पिक रूप से आपका Minecraft यूज़रनेम, आपका देश, और — यदि आप अपने अकाउंट को हमारे Discord बॉट के माध्यम से लिंक करते हैं — आपकी Discord ID। इस डेटा को आपका अकाउंट प्रदान करने और प्रबंधित करने के लिए संसाधित किया जाता है (GDPR अनुच्छेद 6(1)(b) — अनुबंध का निष्पादन)।",
    "s5Body2": "आप किसी भी समय अकाउंट सेटिंग्स से अपना अकाउंट निष्क्रिय या स्थायी रूप से हटा सकते हैं। स्थायी हटाने की पुष्टि आपको पहले ईमेल द्वारा की जाती है और इसके बाद इसे पूर्ववत नहीं किया जा सकता।",
    "s6Title": "6. रैंक और टेस्ट डेटा",
    "s6Body": "जब आप हमारे Discord सर्वर के माध्यम से टेस्ट के लिए साइन अप करते हैं, तो हम आपका Minecraft यूज़रनेम, आपके द्वारा बताया गया देश, टेस्ट का परिणाम (प्रत्येक किट के लिए दिया गया टियर), और यह कि किसने आपको टेस्ट किया या आपने किसे टेस्ट किया, संसाधित करते हैं। यह डेटा टियर लिस्ट पर सार्वजनिक रूप से प्रदर्शित होता है — यही इस सेवा का वास्तविक उद्देश्य है। कानूनी आधार टेस्टिंग प्रक्रिया में आपकी सक्रिय, स्वैच्छिक भागीदारी है (GDPR अनुच्छेद 6(1)(a) या (b))।",
    "s7Title": "7. हमारा Discord सर्वर",
    "s7Pre": "हमारा Discord सर्वर और उस पर चल रहा बॉट Discord द्वारा स्वयं प्रदान किए गए डेटा (जैसे आपकी Discord ID और Discord यूज़रनेम) को ",
    "s7Sep1": ", ",
    "s7Sep2": " या ",
    "s7Post": " जैसे कमांड चलाने और यदि आप चाहें तो आपके Discord अकाउंट को आपकी PureTiers प्रोफ़ाइल से लिंक करने के लिए संसाधित करता है। Discord के स्वयं के उपयोग पर Discord की अपनी गोपनीयता नीति भी लागू होती है।",
    "s8Title": "8. ईमेल भेजना",
    "s8Body": "स्वचालित ईमेल (जैसे पंजीकरण की पुष्टि, पासवर्ड परिवर्तन की सूचना, या अकाउंट हटाने की पुष्टि लिंक भेजने) के लिए हम Resend सेवा का उपयोग करते हैं। डिलीवरी सक्षम करने के लिए आपका ईमेल पता और संबंधित ईमेल सामग्री Resend को भेजी जाती है। Resend EU/EEA के बाहर भी डेटा संसाधित कर सकता है; ऐसी स्थिति में भी उचित डेटा सुरक्षा सुरक्षा उपाय लागू होते हैं।",
    "s9Title": "9. एम्बेडेड बाहरी सामग्री",
    "s9Body1": "प्लेयर अवतार के लिए हम mc-heads.net से छवियाँ एम्बेड करते हैं, और कुछ किट आइकन के लिए raw.githubusercontent.com (GitHub) और ccvaults.com से छवियाँ। इन छवियों को लोड करने पर आपका IP पता संबंधित प्रदाता को भेजा जाता है — छवि प्रदर्शित करने के लिए यह तकनीकी रूप से आवश्यक है, और यह वेबसाइट के सही ढंग से काम करने में हमारे वैध हित पर आधारित है (GDPR अनुच्छेद 6(1)(f))। इस प्रक्रिया में इन प्रदाताओं द्वारा कोई कुकी सेट नहीं की जाती।",
    "s9Body2": "हमारा फ़ॉन्ट (Inter) वेबसाइट के साथ बंडल किया गया है और रनटाइम पर Google के सर्वर से लोड नहीं किया जाता — इसलिए इससे संबंधित कोई डेटा Google को नहीं भेजा जाता।",
    "s10Title": "10. आपके अधिकार",
    "s10Intro": "आपको किसी भी समय यह अधिकार है कि आप:",
    "s10Rights": [
      "हमारे द्वारा संसाधित आपके डेटा के बारे में जानकारी मांगें (GDPR अनुच्छेद 15)",
      "गलत डेटा के सुधार का अनुरोध करें (GDPR अनुच्छेद 16)",
      "अपने डेटा को हटाने का अनुरोध करें (GDPR अनुच्छेद 17)",
      "प्रोसेसिंग को सीमित करने का अनुरोध करें (GDPR अनुच्छेद 18)",
      "डेटा पोर्टेबिलिटी का अनुरोध करें (GDPR अनुच्छेद 20)",
      "प्रोसेसिंग पर आपत्ति करें (GDPR अनुच्छेद 21)",
      "दी गई किसी भी सहमति को भविष्य के प्रभाव से वापस लें",
      "डेटा सुरक्षा पर्यवेक्षी प्राधिकरण के पास शिकायत दर्ज करें"
    ],
    "s11Title": "11. नाबालिग",
    "s11Body": "यह सेवा विशेष रूप से 16 वर्ष से कम उम्र के बच्चों को लक्षित नहीं करती। यदि माता-पिता या अभिभावकों को लगता है कि उनके बच्चे ने हमें व्यक्तिगत डेटा प्रदान किया है, तो वे हमारे Discord सर्वर के माध्यम से हमसे संपर्क कर सकते हैं ताकि हम उसे हटा सकें।",
    "s12Title": "12. इस नीति में परिवर्तन",
    "s12Body": "जब भी PureTiers पर डेटा प्रोसेसिंग में बदलाव होगा — उदाहरण के लिए जब नई सुविधाएँ (जैसे अकाउंट) लॉन्च होंगी या नई सेवाएँ जोड़ी जाएँगी — हम इस गोपनीयता नीति को अपडेट करेंगे। इस पृष्ठ पर वर्तमान में प्रकाशित संस्करण हमेशा लागू होने वाला संस्करण है।"
  },
  "tr": {
    "eyebrow": "Yasal",
    "title": "Gizlilik Politikası",
    "lastUpdated": "Son güncelleme: 5 Aralık 2026",
    "introPre": "Bu politika, PureTiers'da hangi kişisel verileri neden işlediğimizi açıklar. Tam iletişim bilgileri için sorumlu bir yetişkin (örneğin bir ebeveyn veya vasi) belirlenir belirlenmez güncellenecektir — o zamana kadar bize ",
    "introLinkLabel": "Discord sunucumuz",
    "introPost": " üzerinden ulaşabilirsiniz.",
    "s1Title": "1. Veri Sorumlusu",
    "s1Body": "Bu web sitesindeki veri işleme için AB Genel Veri Koruma Tüzüğü (GDPR) anlamında veri sorumlusu PurePixz ekibidir.",
    "s1NoteLabel": "Not:",
    "s1Note": "Belirli sorumlu kişinin adı ve yasal adresi, bu konu netleştiğinde buraya eklenecektir. O zamana kadar bize Discord sunucumuz üzerinden ulaşabilirsiniz.",
    "s2Title": "2. Genel Bilgiler",
    "s2Body": "Kullanıcılarımızın kişisel verilerini yalnızca işlevsel bir web sitesi ile içerik ve hizmetlerimizi sunmak için gerekli olduğu ölçüde, ya da kanunen izin verildiğinde veya onayınızı verdiğinizde işliyoruz.",
    "s3Title": "3. Barındırma (Hosting)",
    "s3Body": "Bu web sitesi Cloudflare üzerinden barındırılmaktadır. Web sitesini ziyaret ettiğinizde, Cloudflare otomatik olarak teknik erişim verilerini (IP adresiniz, erişim tarihi ve saati, talep edilen sayfa ve kullandığınız tarayıcı dahil) sözde sunucu günlük dosyalarında işler. Bu işleme, web sitesinin teknik olarak sunulması, kararlılığı ve güvenliği (örneğin saldırılara karşı koruma) amacına hizmet eder ve meşru menfaatimize dayanır (GDPR Madde 6(1)(f)). Cloudflare, verileri AB/AEA dışında (özellikle ABD'de) de işleyebilir; bu durumda, AB Standart Sözleşme Hükümleri dahil olmak üzere yeterli bir veri koruma düzeyi sağlarız.",
    "s4Title": "4. Çerezler",
    "s4Intro": "Tarayıcınızda saklanan küçük metin dosyaları olan çerezleri kullanıyoruz. İlk ziyaretinizde, hangi kategorilere izin verdiğinizi bir banner aracılığıyla soruyoruz.",
    "cookieHeaders": [
      "Çerez",
      "Amaç",
      "Süre",
      "Kategori"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Seçtiğiniz dili kaydeder",
        "duration": "1 yıl",
        "category": "Gerekli"
      },
      {
        "name": "pt_theme",
        "purpose": "Açık/koyu modu kaydeder",
        "duration": "1 yıl",
        "category": "Gerekli"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Çerez tercihinizi kaydeder",
        "duration": "180 gün",
        "category": "Gerekli"
      },
      {
        "name": "px_session",
        "purpose": "Sizi oturum açık tutar (hesaplar etkinleştiğinde)",
        "duration": "30 gün",
        "category": "Gerekli"
      }
    ],
    "s4Outro": "Şu anda yalnızca web sitesinin çalışması için gerekli olan temel çerezleri ayarlıyoruz. Çerez bannerında seçilebilen ek kategoriler — “İşlevsel”, “Analitik” ve “Pazarlama” — arayüzde hazırlanmış olsa da şu anda herhangi bir gerçek çerez veya üçüncü taraf aracıyla ilişkilendirilmemiştir, bu nedenle şu anda herhangi bir analitik veya pazarlama veri işleme faaliyeti gerçekleşmemektedir. Bu değişirse, söz konusu çerezler ayarlanmadan önce bu politikayı buna göre güncelleyeceğiz.",
    "s5Title": "5. Hesap Verileri",
    "s5Body1": "Kendi hesabınızı kaydetme özelliği henüz herkese açık değildir. Etkinleştirildiğinde, kayıt sırasında şunları işleyeceğiz: e-posta adresiniz, güvenli bir şekilde hash'lenmiş bir şifre (gerçek şifrenizi asla düz metin olarak saklamayız), seçtiğiniz görünen ad ve isteğe bağlı olarak Minecraft kullanıcı adınız, ülkeniz ve — hesabınızı Discord botumuz aracılığıyla bağlarsanız — Discord kimliğiniz. Bu veriler, size bir hesap sağlamak ve yönetmek için işlenir (GDPR Madde 6(1)(b) — sözleşmenin ifası).",
    "s5Body2": "Hesabınızı istediğiniz zaman hesap ayarlarından devre dışı bırakabilir veya kalıcı olarak silebilirsiniz. Kalıcı silme işlemi önceden size e-posta ile onaylanır ve sonrasında geri alınamaz.",
    "s6Title": "6. Sıralama ve Test Verileri",
    "s6Body": "Discord sunucumuz üzerinden bir teste kaydolduğunuzda, Minecraft kullanıcı adınızı, belirttiğiniz ülkeyi, test sonucunu (her kit için verilen tier'ı) ve sizi kimin test ettiğini veya kimi test ettiğinizi işliyoruz. Bu veriler tier listesinde herkese açık olarak gösterilir — bu hizmetin asıl amacı budur. Yasal dayanak, test sürecine aktif ve gönüllü katılımınızdır (GDPR Madde 6(1)(a) veya (b)).",
    "s7Title": "7. Discord Sunucumuz",
    "s7Pre": "Discord sunucumuz ve üzerinde çalışan bot, Discord'un kendisinin sağladığı verileri (örneğin Discord kimliğiniz ve Discord kullanıcı adınız) ",
    "s7Sep1": ", ",
    "s7Sep2": " veya ",
    "s7Post": " gibi komutları çalıştırmak ve isterseniz Discord hesabınızı PureTiers profilinizle bağlamak için işler. Discord'un kendi gizlilik politikası da Discord'u kullanımınız için geçerlidir.",
    "s8Title": "8. E-posta Gönderimi",
    "s8Body": "Otomatik e-postalar için (örneğin kaydı onaylamak, şifre değişikliklerini bildirmek veya hesap silme onay bağlantıları göndermek) Resend hizmetini kullanıyoruz. Teslimatı mümkün kılmak için e-posta adresiniz ve ilgili e-posta içeriği Resend'e iletilir. Resend, verileri AB/AEA dışında da işleyebilir; bu durumda da uygun veri koruma güvenceleri geçerlidir.",
    "s9Title": "9. Gömülü Harici İçerik",
    "s9Body1": "Oyuncu avatarları için mc-heads.net'ten, bazı kit simgeleri için ise raw.githubusercontent.com (GitHub) ve ccvaults.com'dan görseller gömüyoruz. Bu görsellerin yüklenmesi, IP adresinizi ilgili sağlayıcıya iletir — bu, görselin görüntülenebilmesi için teknik olarak gereklidir ve web sitesinin düzgün çalışmasına yönelik meşru menfaatimize dayanır (GDPR Madde 6(1)(f)). Bu süreçte bu sağlayıcılar tarafından herhangi bir çerez ayarlanmaz.",
    "s9Body2": "Yazı tipimiz (Inter) web sitesiyle birlikte paketlenmiştir ve çalışma zamanında Google sunucularından yüklenmez — bu nedenle buna ilişkin Google'a herhangi bir veri iletilmez.",
    "s10Title": "10. Haklarınız",
    "s10Intro": "Her zaman şu haklara sahipsiniz:",
    "s10Rights": [
      "Hakkınızda işlediğimiz veriler hakkında bilgi talep etme (GDPR Madde 15)",
      "Yanlış verilerin düzeltilmesini talep etme (GDPR Madde 16)",
      "Verilerinizin silinmesini talep etme (GDPR Madde 17)",
      "İşlemenin kısıtlanmasını talep etme (GDPR Madde 18)",
      "Veri taşınabilirliğini talep etme (GDPR Madde 20)",
      "İşlemeye itiraz etme (GDPR Madde 21)",
      "Verdiğiniz herhangi bir onayı, gelecek için geçerli olmak üzere geri çekme",
      "Bir veri koruma denetim makamına şikayette bulunma"
    ],
    "s11Title": "11. Küçükler",
    "s11Body": "Bu hizmet özellikle 16 yaşından küçük çocukları hedeflememektedir. Çocuklarının bize kişisel veri sağladığını düşünen ebeveynler veya vasiler, bu verileri silebilmemiz için Discord sunucumuz üzerinden bizimle iletişime geçebilir.",
    "s12Title": "12. Bu Politikadaki Değişiklikler",
    "s12Body": "PureTiers'daki veri işleme değiştiğinde — örneğin yeni özellikler (hesaplar gibi) yayına girdiğinde veya yeni hizmetler eklendiğinde — bu gizlilik politikasını güncelleyeceğiz. Bu sayfada o anda yayınlanan sürüm her zaman geçerli olan sürümdür."
  },
  "it": {
    "eyebrow": "Legale",
    "title": "Informativa sulla Privacy",
    "lastUpdated": "Ultimo aggiornamento: 5 dicembre 2026",
    "introPre": "Questa informativa descrive quali dati personali trattiamo su PureTiers e perché. Verrà aggiornata non appena sarà designata una persona maggiorenne responsabile (ad es. un genitore o tutore) per i dati di contatto completi — nel frattempo, puoi contattarci tramite il nostro ",
    "introLinkLabel": "server Discord",
    "introPost": ".",
    "s1Title": "1. Titolare del Trattamento",
    "s1Body": "Il titolare del trattamento (ai sensi del Regolamento generale sulla protezione dei dati dell'UE, GDPR) dei dati trattati su questo sito è il team PurePixz.",
    "s1NoteLabel": "Nota:",
    "s1Note": "il nome e l'indirizzo legale della persona responsabile specifica verranno aggiunti qui non appena sarà chiarito. Nel frattempo, puoi contattarci tramite il nostro server Discord.",
    "s2Title": "2. Informazioni Generali",
    "s2Body": "Trattiamo i dati personali dei nostri utenti solo nella misura necessaria a fornire un sito web funzionante e i nostri contenuti e servizi, oppure quando la legge lo consente o hai fornito il tuo consenso.",
    "s3Title": "3. Hosting",
    "s3Body": "Questo sito è ospitato tramite Cloudflare. Quando visiti il sito, Cloudflare elabora automaticamente dati tecnici di accesso (incluso il tuo indirizzo IP, data e ora dell'accesso, pagina richiesta e browser utilizzato) nei cosiddetti file di log del server. Questo trattamento serve alla fornitura tecnica, alla stabilità e alla sicurezza del sito (ad es. protezione da attacchi) e si basa sul nostro legittimo interesse (Art. 6(1)(f) GDPR). Cloudflare può anche trattare dati al di fuori dell'UE/SEE (in particolare negli USA); in tal caso garantiamo un livello adeguato di protezione dei dati, anche tramite le clausole contrattuali standard dell'UE.",
    "s4Title": "4. Cookie",
    "s4Intro": "Utilizziamo cookie — piccoli file di testo memorizzati nel tuo browser. Alla tua prima visita, ti chiediamo tramite un banner quali categorie consenti.",
    "cookieHeaders": [
      "Cookie",
      "Finalità",
      "Durata",
      "Categoria"
    ],
    "cookieRows": [
      {
        "name": "pt_lang",
        "purpose": "Memorizza la lingua selezionata",
        "duration": "1 anno",
        "category": "Essenziale"
      },
      {
        "name": "pt_theme",
        "purpose": "Memorizza la modalità chiara/scura",
        "duration": "1 anno",
        "category": "Essenziale"
      },
      {
        "name": "pt_cookie_consent",
        "purpose": "Memorizza la tua scelta sui cookie",
        "duration": "180 giorni",
        "category": "Essenziale"
      },
      {
        "name": "px_session",
        "purpose": "Ti mantiene connesso (una volta attivi gli account)",
        "duration": "30 giorni",
        "category": "Essenziale"
      }
    ],
    "s4Outro": "Attualmente impostiamo solo cookie essenziali, necessari per il funzionamento del sito. Le categorie aggiuntive selezionabili nel banner dei cookie — “Funzionale”, “Analitico” e “Marketing” — sono predisposte nell'interfaccia ma attualmente non sono collegate a nessun cookie reale o strumento di terze parti, pertanto al momento non viene effettuato alcun trattamento di dati analitici o di marketing. Se ciò dovesse cambiare, aggiorneremo questa informativa di conseguenza prima di impostare tali cookie.",
    "s5Title": "5. Dati dell'Account",
    "s5Body1": "La registrazione di account personali non è ancora disponibile pubblicamente. Una volta disponibile, al momento della registrazione tratteremo: il tuo indirizzo email, una password sottoposta a hash sicuro (non memorizziamo mai la tua password reale in chiaro), il nome visualizzato scelto e, facoltativamente, il tuo nome utente Minecraft, il tuo paese e — se colleghi il tuo account tramite il nostro bot Discord — il tuo ID Discord. Questi dati vengono trattati per fornirti e gestire il tuo account (Art. 6(1)(b) GDPR — esecuzione di un contratto).",
    "s5Body2": "Puoi disattivare o eliminare definitivamente il tuo account in qualsiasi momento dalle impostazioni dell'account. L'eliminazione definitiva ti viene confermata preventivamente via email e non può essere annullata in seguito.",
    "s6Title": "6. Dati di Rango e Test",
    "s6Body": "Quando ti iscrivi per un test tramite il nostro server Discord, trattiamo il tuo nome utente Minecraft, il paese indicato, il risultato del test (il tier assegnato per kit) e chi ti ha testato o chi hai testato. Questi dati vengono mostrati pubblicamente nella classifica dei tier — questo è lo scopo effettivo del servizio. La base giuridica è la tua partecipazione attiva e volontaria al processo di test (Art. 6(1)(a) o (b) GDPR).",
    "s7Title": "7. Il Nostro Server Discord",
    "s7Pre": "Il nostro server Discord e il bot che vi opera trattano i dati che Discord stesso fornisce (ad es. il tuo ID Discord e il tuo nome utente Discord) per eseguire comandi come ",
    "s7Sep1": ", ",
    "s7Sep2": " o ",
    "s7Post": ", e per collegare il tuo account Discord al tuo profilo PureTiers, se scegli di farlo. Anche l'informativa sulla privacy di Discord si applica al tuo utilizzo di Discord.",
    "s8Title": "8. Invio di Email",
    "s8Body": "Per le email automatizzate (ad es. per confermare la registrazione, notificare modifiche alla password o inviare link di conferma per l'eliminazione dell'account) utilizziamo il servizio Resend. Il tuo indirizzo email e il relativo contenuto dell'email vengono trasmessi a Resend per consentire la consegna. Resend può anche trattare dati al di fuori dell'UE/SEE; anche in tal caso si applicano adeguate garanzie di protezione dei dati.",
    "s9Title": "9. Contenuti Esterni Incorporati",
    "s9Body1": "Per gli avatar dei giocatori incorporiamo immagini da mc-heads.net, e per alcune icone dei kit, immagini da raw.githubusercontent.com (GitHub) e ccvaults.com. Il caricamento di queste immagini trasmette il tuo indirizzo IP al rispettivo fornitore — ciò è tecnicamente necessario affinché l'immagine venga visualizzata, e si basa sul nostro legittimo interesse a un sito funzionante correttamente (Art. 6(1)(f) GDPR). Nessun cookie viene impostato da questi fornitori nel processo.",
    "s9Body2": "Il nostro font (Inter) è incluso nel sito e non viene caricato dai server di Google in fase di esecuzione — pertanto non viene trasmesso alcun dato a Google in relazione ad esso.",
    "s10Title": "10. I Tuoi Diritti",
    "s10Intro": "Hai il diritto, in qualsiasi momento, di:",
    "s10Rights": [
      "Richiedere informazioni sui dati che trattiamo su di te (Art. 15 GDPR)",
      "Richiedere la rettifica di dati inesatti (Art. 16 GDPR)",
      "Richiedere la cancellazione dei tuoi dati (Art. 17 GDPR)",
      "Richiedere la limitazione del trattamento (Art. 18 GDPR)",
      "Richiedere la portabilità dei dati (Art. 20 GDPR)",
      "Opporti al trattamento (Art. 21 GDPR)",
      "Revocare qualsiasi consenso dato, con effetto per il futuro",
      "Presentare un reclamo a un'autorità di controllo per la protezione dei dati"
    ],
    "s11Title": "11. Minori",
    "s11Body": "Questo servizio non è specificamente rivolto a bambini sotto i 16 anni. I genitori o tutori che ritengono che il proprio figlio ci abbia fornito dati personali possono contattarci tramite il nostro server Discord affinché possiamo eliminarli.",
    "s12Title": "12. Modifiche a Questa Informativa",
    "s12Body": "Aggiorneremo questa informativa sulla privacy ogni volta che il trattamento dei dati su PureTiers cambierà — ad esempio quando nuove funzionalità (come gli account) saranno disponibili o verranno aggiunti nuovi servizi. La versione attualmente pubblicata su questa pagina è sempre quella applicabile."
  }
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-9">
      <h2 className="mb-3 text-xl font-black uppercase tracking-tight">{title}</h2>
      <div className="flex flex-col gap-3 leading-relaxed text-fg/70">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  const locale = getLocale();
  const c = CONTENT[locale];

  return (
    <div className="mx-auto max-w-[760px] px-6 pb-24 pt-[140px] sm:px-8">
      <div className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{c.eyebrow}</p>
        <h1 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">{c.title}</h1>
        <p className="mx-auto mt-3.5 text-sm text-fg/40">{c.lastUpdated}</p>
      </div>

      <div className="glass-card mb-9 border-accent/25 bg-accent/5 p-5 text-sm leading-relaxed text-fg/70">
        {c.introPre}
        <a href="https://discord.gg/6mUrNJ7Urs" target="_blank" rel="noopener" className="text-accent underline">
          {c.introLinkLabel}
        </a>
        {c.introPost}
      </div>

      <Section title={c.s1Title}>
        <p>{c.s1Body}</p>
        <p className="rounded-xl border border-dashed border-fg/15 bg-fg/[0.03] p-4 text-sm text-fg/50">
          <strong className="text-fg/70">{c.s1NoteLabel}</strong> {c.s1Note}
        </p>
      </Section>

      <Section title={c.s2Title}>
        <p>{c.s2Body}</p>
      </Section>

      <Section title={c.s3Title}>
        <p>{c.s3Body}</p>
      </Section>

      <Section title={c.s4Title}>
        <p>{c.s4Intro}</p>
        <div className="overflow-x-auto rounded-xl border border-fg/10">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-fg/10 text-xs uppercase tracking-wide text-fg/40">
                {c.cookieHeaders.map((h) => (
                  <th key={h} className="px-3 py-2.5">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.cookieRows.map((row, i) => (
                <tr key={row.name} className={i < c.cookieRows.length - 1 ? 'border-b border-fg/5' : undefined}>
                  <td className="px-3 py-2.5 font-mono text-xs">{row.name}</td>
                  <td className="px-3 py-2.5">{row.purpose}</td>
                  <td className="px-3 py-2.5">{row.duration}</td>
                  <td className="px-3 py-2.5">{row.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{c.s4Outro}</p>
      </Section>

      <Section title={c.s5Title}>
        <p>{c.s5Body1}</p>
        <p>{c.s5Body2}</p>
      </Section>

      <Section title={c.s6Title}>
        <p>{c.s6Body}</p>
      </Section>

      <Section title={c.s7Title}>
        <p>
          {c.s7Pre}
          <code className="rounded bg-fg/10 px-1.5 py-0.5 text-xs">/verify</code>
          {c.s7Sep1}
          <code className="rounded bg-fg/10 px-1.5 py-0.5 text-xs">/result</code>
          {c.s7Sep2}
          <code className="rounded bg-fg/10 px-1.5 py-0.5 text-xs">/addtester</code>
          {c.s7Post}
        </p>
      </Section>

      <Section title={c.s8Title}>
        <p>{c.s8Body}</p>
      </Section>

      <Section title={c.s9Title}>
        <p>{c.s9Body1}</p>
        <p>{c.s9Body2}</p>
      </Section>

      <Section title={c.s10Title}>
        <p>{c.s10Intro}</p>
        <ul className="ml-5 list-disc space-y-1">
          {c.s10Rights.map((right) => (
            <li key={right}>{right}</li>
          ))}
        </ul>
      </Section>

      <Section title={c.s11Title}>
        <p>{c.s11Body}</p>
      </Section>

      <Section title={c.s12Title}>
        <p>{c.s12Body}</p>
      </Section>
    </div>
  );
}
