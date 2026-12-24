import type { Locale } from "./i18n";

export type LegalDocument = "privacy" | "terms" | "cookies";

const documents: Record<Locale, Record<LegalDocument, string>> = {
  fr: {
    privacy: `1. Responsable du traitement
REDCORE EXPRESS.
Adresse : 10 rue Exemple, 00000 Ville Exemple, France.
Téléphone : +33 0 00 00 00 00.
Pour toute question relative à vos données, utilisez la page Contact.

2. Données traitées
Selon votre demande, le site peut traiter votre nom, vos coordonnées, le contenu de vos messages, les informations nécessaires à une demande de devis ou à une expédition (origines, destinations, type de marchandises et instructions), ainsi que les informations techniques indispensables à la sécurité du site. La préférence de langue est conservée dans le stockage local du navigateur uniquement lorsque la catégorie « Préférences » est acceptée. Le choix de consentement aux cookies est enregistré dans un cookie nécessaire.

3. Utilisation et fondements
Ces données servent à répondre aux demandes, préparer et suivre les prestations de transport, administrer les comptes autorisés et protéger le site contre les abus. Selon le contexte, le traitement repose sur votre demande précontractuelle, l'exécution d'un contrat, une obligation légale, votre consentement ou l'intérêt légitime à sécuriser et gérer le service.

4. Destinataires et sécurité
Les données sont accessibles uniquement aux personnes autorisées et aux prestataires nécessaires au fonctionnement du service. Supabase est utilisé pour certaines fonctions de base de données et d'authentification. La carte Google Maps intégrée peut transmettre à Google des données techniques, comme votre adresse IP et l'adresse recherchée, lors de son chargement. Les règles de confidentialité de Google s'appliquent alors. Si des données sont transférées hors de l'Espace économique européen, des garanties conformes aux règles applicables sont mises en place. Des mesures techniques et organisationnelles sont appliquées pour protéger les informations.

5. Conservation et vos droits
Les données sont conservées pendant la durée nécessaire au traitement de la demande, puis selon les obligations légales applicables. Selon la loi applicable, vous pouvez demander l'accès, la rectification, l'effacement, la limitation ou la portabilité de vos données, vous opposer à certains traitements et retirer votre consentement lorsque le traitement repose sur celui-ci. Vous pouvez également saisir l'autorité de protection des données compétente de votre pays.

6. Contact et mise à jour
Pour exercer vos droits, contactez REDCORE EXPRESS via la page Contact en indiquant votre demande. Cette politique peut être mise à jour en fonction de l'évolution des services et des règles applicables.`,
    terms: `1. Objet et acceptation
Les présentes conditions encadrent l'accès au site REDCORE EXPRESS et l'utilisation de ses formulaires d'information, de contact, de devis et de suivi. En naviguant sur le site, vous acceptez ces conditions. Les conditions propres à une prestation de transport sont celles confirmées dans le devis, la commande ou le contrat correspondant.

2. Demandes et prestations
Une demande envoyée par le site ne constitue pas, à elle seule, une acceptation de commande ni un contrat de transport. Toute prestation, son prix, son calendrier, les assurances éventuelles, les limites de responsabilité et les conditions d'annulation doivent être confirmés par écrit avant le départ. Les informations et estimations publiées sur le site sont générales et peuvent être modifiées.

3. Obligations de l'utilisateur
Vous vous engagez à fournir des informations exactes et à jour, à utiliser le site de manière licite et à ne pas tenter d'en perturber le fonctionnement ou la sécurité. Pour une demande de transport, vous devez décrire correctement les marchandises et fournir les documents et autorisations requis. Les marchandises interdites ou réglementées sont soumises aux lois applicables et à l'acceptation expresse du transporteur.

4. Transport, prix et responsabilité
Les tarifs, taxes, délais, conditions de paiement et services inclus sont précisés dans l'offre ou le contrat applicable. Les délais communiqués avant confirmation sont indicatifs et peuvent être affectés par les contrôles, formalités, conditions de circulation, météo ou autres événements hors du contrôle raisonnable de l'exploitant. La responsabilité relative au transport est déterminée par le contrat et les règles impératives ou conventions de transport applicables. Rien dans ces conditions ne limite les droits qui ne peuvent être exclus par la loi.

5. Propriété intellectuelle et disponibilité
Les contenus, marques, textes, images et éléments graphiques du site sont protégés par les règles applicables. Leur reproduction sans autorisation est interdite, sauf exceptions prévues par la loi. Le site est fourni tel quel et peut être temporairement indisponible pour maintenance ou raison technique.

6. Droit applicable et contact
Le droit applicable et la juridiction compétente sont déterminés conformément aux règles en vigueur et aux dispositions impératives applicables.
REDCORE EXPRESS
Adresse : 10 rue Exemple, 00000 Ville Exemple, France.
Téléphone : +33 0 00 00 00 00.`,
    cookies: `1. Comment le site utilise le stockage
REDCORE EXPRESS utilise un cookie strictement nécessaire pour enregistrer votre choix de consentement. Le cookie « redcore_cookie_consent » contient la sélection des catégories et la date du choix. Il est conservé pendant 180 jours, est limité au site et utilise l'attribut SameSite=Lax ; l'attribut Secure est ajouté lorsque le site est servi en HTTPS.

2. Catégories
Les cookies nécessaires sont toujours actifs pour mémoriser votre consentement. Si vous acceptez la catégorie « Préférences », le choix de langue peut être conservé dans le stockage local de votre navigateur. Les catégories « Mesure d'audience » et « Marketing » sont proposées dans le panneau de choix, mais aucun outil d'analyse d'audience ni de publicité n'est actuellement activé sur le site. L'acceptation de ces catégories n'active donc pas de service tiers absent.

3. Modifier ou retirer votre choix
Vous pouvez accepter, refuser les catégories facultatives ou les sélectionner une par une dans le panneau de préférences. Après votre choix, utilisez l'icône cookie flottante pour rouvrir ce panneau et modifier vos préférences. Vous pouvez aussi supprimer les données du site depuis les réglages de votre navigateur ; le bandeau de consentement pourra alors réapparaître.

4. Coordonnées et mise à jour
Pour toute question, utilisez la page Contact. Adresse : 10 rue Exemple, 00000 Ville Exemple, France. Téléphone : +33 0 00 00 00 00. Cette politique peut être mise à jour si les modalités de stockage évoluent.`,
  },
  en: {
    privacy: `1. Data controller
REDCORE EXPRESS.
Address: 10 Example Street, 00000 Example City, France.
Telephone: +33 0 00 00 00 00.
For questions about your data, use the Contact page.

2. Data we process
Depending on your request, the site may process your name and contact details, messages, information needed for a quote or shipment (origin, destination, goods and instructions), and technical information needed to protect the site. Your language choice is stored in your browser's local storage only when the “Preferences” category is accepted. Your cookie consent choice is recorded in a necessary cookie.

3. Purposes and legal grounds
We use this information to answer enquiries, prepare and track transport services, manage authorized accounts and protect the site from abuse. Depending on the context, processing is based on your pre-contract request, a contract, a legal obligation, your consent, or our legitimate interest in operating and securing the service.

4. Recipients and security
Data is available only to authorized personnel and service providers needed to operate the service. Supabase is used for certain database and authentication functions. When the embedded Google Maps map loads, Google may receive technical data such as your IP address and the address searched. Google's privacy terms then apply. If data is transferred outside the European Economic Area, safeguards required by applicable law are used. Technical and organizational measures are used to protect information.

5. Retention and your rights
Data is kept for as long as needed to handle your request and then as required by applicable law. Depending on applicable law, you may request access, correction, erasure, restriction or portability, object to certain processing, and withdraw consent where processing relies on it. You may also contact the data protection authority in your country.

6. Contact and updates
To exercise your rights, contact REDCORE EXPRESS through the Contact page and describe your request. This policy may be updated as the services or applicable rules change.`,
    terms: `1. Scope and acceptance
These terms govern access to the REDCORE EXPRESS website and the use of its information, contact, quote and tracking forms. By using the site, you accept these terms. The terms for a transport service are those confirmed in the relevant quote, order or contract.

2. Enquiries and services
Submitting a form does not by itself mean that an order has been accepted or that a transport contract exists. The service, price, schedule, any insurance, liability limits and cancellation terms must be confirmed in writing before shipment. Website descriptions and estimates are general information and may change.

3. Your responsibilities
You agree to provide accurate, current information, use the site lawfully and not interfere with its operation or security. For transport enquiries, you must describe goods accurately and provide required documents and permits. Prohibited or regulated goods remain subject to applicable law and the carrier's express acceptance.

4. Transport, prices and liability
Rates, taxes, delivery estimates, payment terms and included services are stated in the applicable offer or contract. Unconfirmed delivery estimates are indicative and may be affected by inspections, formalities, traffic, weather or other events beyond the operator's reasonable control. Transport liability is governed by the contract and applicable mandatory rules or transport conventions. Nothing in these terms limits rights that cannot be excluded by law.

5. Intellectual property and availability
Website content, trademarks, text, images and graphics are protected by applicable law. Reproduction without permission is prohibited except where the law allows it. The site is provided as available and may be temporarily unavailable for maintenance or technical reasons.

6. Governing law and contact
The governing law and competent court are determined under applicable law and mandatory rules.
REDCORE EXPRESS
Address: 10 Example Street, 00000 Example City, France.
Telephone: +33 0 00 00 00 00.`,
    cookies: `1. How this site uses storage
REDCORE EXPRESS uses one strictly necessary cookie to record your consent choice. The “redcore_cookie_consent” cookie stores the selected categories and the date of the choice. It lasts 180 days, is limited to this site and uses SameSite=Lax; Secure is added when the site is served over HTTPS.

2. Categories
Necessary cookies are always active so your consent can be remembered. If you accept “Preferences”, your language choice may be stored in your browser's local storage. “Analytics” and “Marketing” categories are offered in the preference panel, but no analytics or advertising tools are currently active on this site. Accepting these categories therefore does not activate a third-party service that is not present.

3. Change or withdraw your choice
You can accept, reject optional categories or choose them individually in the preferences panel. After making a choice, use the floating cookie icon to reopen the panel and update your preferences. You can also clear this site's data in your browser settings; the consent banner may then appear again.

4. Contact and updates
For questions, use the Contact page. Address: 10 Example Street, 00000 Example City, France. Telephone: +33 0 00 00 00 00. This policy may be updated if storage practices change.`,
  },
  de: {
    privacy: `1. Verantwortliche Stelle
REDCORE EXPRESS.
Anschrift: 10 rue Exemple, 00000 Ville Exemple, Frankreich.
Telefon: +33 0 00 00 00 00.
Bei Fragen zu Ihren Daten nutzen Sie bitte die Kontaktseite.

2. Verarbeitete Daten
Je nach Anfrage verarbeitet die Website Ihren Namen und Ihre Kontaktdaten, Nachrichten, Angaben für ein Angebot oder eine Sendung (Abhol- und Zielort, Waren und Hinweise) sowie technische Informationen zum Schutz der Website. Ihre Sprachauswahl wird nur dann im lokalen Browserspeicher gespeichert, wenn Sie der Kategorie „Einstellungen“ zustimmen. Ihre Cookie-Einwilligung wird in einem notwendigen Cookie gespeichert.

3. Zwecke und Rechtsgrundlagen
Die Daten dienen der Beantwortung von Anfragen, der Vorbereitung und Sendungsverfolgung von Transportleistungen, der Verwaltung autorisierter Konten und dem Schutz vor Missbrauch. Je nach Fall erfolgt die Verarbeitung aufgrund Ihrer vorvertraglichen Anfrage, eines Vertrags, einer gesetzlichen Pflicht, Ihrer Einwilligung oder unseres berechtigten Interesses am sicheren Betrieb des Dienstes.

4. Empfänger und Sicherheit
Zugriff haben nur befugte Personen und notwendige Dienstleister. Supabase wird für bestimmte Datenbank- und Authentifizierungsfunktionen eingesetzt. Beim Laden der eingebetteten Google-Maps-Karte kann Google technische Daten wie Ihre IP-Adresse und die gesuchte Adresse erhalten; es gelten dann die Datenschutzbestimmungen von Google. Bei Übermittlungen außerhalb des Europäischen Wirtschaftsraums werden die gesetzlich erforderlichen Schutzmaßnahmen angewendet. Technische und organisatorische Maßnahmen schützen die Daten.

5. Speicherdauer und Rechte
Daten werden so lange gespeichert, wie es für die Bearbeitung erforderlich ist, und danach gemäß geltenden gesetzlichen Pflichten. Je nach anwendbarem Recht können Sie Auskunft, Berichtigung, Löschung, Einschränkung oder Übertragbarkeit verlangen, bestimmten Verarbeitungen widersprechen und eine Einwilligung widerrufen. Sie können sich auch an die Datenschutzaufsicht Ihres Landes wenden.

6. Kontakt und Aktualisierung
Zur Ausübung Ihrer Rechte kontaktieren Sie REDCORE EXPRESS über die Kontaktseite. Diese Erklärung kann bei Änderungen der Dienste oder der geltenden Vorschriften aktualisiert werden.`,
    terms: `1. Geltungsbereich und Zustimmung
Diese Bedingungen regeln den Zugriff auf die Website REDCORE EXPRESS und die Nutzung der Informations-, Kontakt-, Angebots- und Trackingformulare. Mit der Nutzung der Website stimmen Sie diesen Bedingungen zu. Für eine Transportleistung gelten die Bedingungen des bestätigten Angebots, Auftrags oder Vertrags.

2. Anfragen und Leistungen
Das Absenden eines Formulars bedeutet für sich allein weder die Annahme eines Auftrags noch den Abschluss eines Transportvertrags. Leistung, Preis, Zeitplan, eine etwaige Versicherung, Haftungsgrenzen und Stornierungsbedingungen müssen vor dem Versand schriftlich bestätigt werden. Beschreibungen und Schätzungen auf der Website sind allgemeine Informationen und können sich ändern.

3. Pflichten der Nutzer
Sie verpflichten sich, richtige und aktuelle Angaben zu machen, die Website rechtmäßig zu nutzen und ihren Betrieb oder ihre Sicherheit nicht zu beeinträchtigen. Bei Transportanfragen müssen Waren korrekt beschrieben und erforderliche Unterlagen sowie Genehmigungen vorgelegt werden. Für verbotene oder reglementierte Waren gelten die anwendbaren Gesetze und die ausdrückliche Annahme durch den Transporteur.

4. Transport, Preise und Haftung
Preise, Steuern, Lieferzeiten, Zahlungsbedingungen und enthaltene Leistungen ergeben sich aus dem jeweiligen Angebot oder Vertrag. Nicht bestätigte Lieferzeiten sind unverbindlich und können durch Kontrollen, Formalitäten, Verkehr, Wetter oder andere nicht zumutbar kontrollierbare Ereignisse beeinflusst werden. Die Transporthaftung richtet sich nach dem Vertrag und den geltenden zwingenden Vorschriften oder Transportabkommen. Gesetzlich unabdingbare Rechte bleiben unberührt.

5. Geistiges Eigentum und Verfügbarkeit
Inhalte, Marken, Texte, Bilder und Grafiken der Website sind gesetzlich geschützt. Eine nicht genehmigte Vervielfältigung ist untersagt, soweit das Gesetz keine Ausnahme vorsieht. Die Website wird nach Verfügbarkeit bereitgestellt und kann wegen Wartung oder technischer Gründe zeitweise ausfallen.

6. Anwendbares Recht und Kontakt
Das anwendbare Recht und das zuständige Gericht richten sich nach den geltenden Rechtsvorschriften und zwingenden Bestimmungen.
REDCORE EXPRESS
Anschrift: 10 rue Exemple, 00000 Ville Exemple, Frankreich.
Telefon: +33 0 00 00 00 00.`,
    cookies: `1. Verwendung von Speichertechnologien
REDCORE EXPRESS verwendet ein unbedingt notwendiges Cookie, um Ihre Einwilligung zu speichern. Das Cookie „redcore_cookie_consent“ speichert die ausgewählten Kategorien und den Zeitpunkt der Auswahl. Es ist 180 Tage gültig, auf diese Website beschränkt und verwendet SameSite=Lax; bei HTTPS wird zusätzlich Secure gesetzt.

2. Kategorien
Notwendige Cookies sind immer aktiv, damit Ihre Einwilligung gespeichert werden kann. Wenn Sie „Einstellungen“ erlauben, kann Ihre Sprachauswahl im lokalen Browserspeicher gespeichert werden. Die Kategorien „Reichweitenmessung“ und „Marketing“ werden angeboten, derzeit sind jedoch keine Analyse- oder Werbedienste auf der Website aktiv. Eine Zustimmung aktiviert daher keinen nicht vorhandenen Drittanbieterdienst.

3. Auswahl aendern oder widerrufen
Sie können alle optionalen Kategorien akzeptieren, ablehnen oder einzeln auswählen. Mit dem schwebenden Cookie-Symbol können Sie das Einstellungsfenster jederzeit erneut öffnen und Ihre Auswahl ändern. Sie können Website-Daten auch in den Browsereinstellungen löschen; danach kann das Einwilligungsbanner erneut erscheinen.

4. Kontakt und Aktualisierung
Bei Fragen nutzen Sie bitte die Kontaktseite. Anschrift: 10 rue Exemple, 00000 Ville Exemple, Frankreich. Telefon: +33 0 00 00 00 00. Diese Erklärung kann bei Änderungen der Speicherpraktiken aktualisiert werden.`,
  },
  it: {
    privacy: `1. Titolare del trattamento
REDCORE EXPRESS.
Indirizzo: 10 rue Exemple, 00000 Ville Exemple, Francia.
Telefono: +33 0 00 00 00 00.
Per domande sui tuoi dati, usa la pagina Contatti.

2. Dati trattati
In base alla richiesta, il sito può trattare nome e recapiti, messaggi, informazioni necessarie per un preventivo o una spedizione (origine, destinazione, merci e istruzioni) e dati tecnici necessari a proteggere il sito. La lingua scelta viene salvata nella memoria locale del browser solo se accetti la categoria «Preferenze». La scelta di consenso ai cookie viene registrata in un cookie necessario.

3. Finalita e basi giuridiche
I dati servono a rispondere alle richieste, preparare e seguire i servizi di trasporto, gestire gli account autorizzati e proteggere il sito dagli abusi. A seconda del caso, il trattamento si basa sulla richiesta precontrattuale, sull'esecuzione di un contratto, su un obbligo di legge, sul consenso o sul legittimo interesse a gestire e proteggere il servizio.

4. Destinatari e sicurezza
I dati sono accessibili solo al personale autorizzato e ai fornitori necessari per il servizio. Supabase è utilizzato per alcune funzioni di database e autenticazione. Quando viene caricata la mappa Google Maps incorporata, Google può ricevere dati tecnici come l'indirizzo IP e l'indirizzo cercato; si applicano quindi le norme sulla privacy di Google. In caso di trasferimenti fuori dallo Spazio economico europeo, vengono applicate le garanzie previste dalla normativa vigente. Sono applicate misure tecniche e organizzative di protezione.

5. Conservazione e diritti
I dati sono conservati per il tempo necessario a gestire la richiesta e successivamente secondo gli obblighi di legge applicabili. In base alla legge applicabile, puoi chiedere accesso, rettifica, cancellazione, limitazione o portabilità, opporti a determinati trattamenti e revocare il consenso quando il trattamento si basa su di esso. Puoi inoltre rivolgerti all'autorità per la protezione dei dati del tuo Paese.

6. Contatti e aggiornamenti
Per esercitare i tuoi diritti, contatta REDCORE EXPRESS tramite la pagina Contatti. Questa informativa può essere aggiornata in caso di modifiche ai servizi o alla normativa applicabile.`,
    terms: `1. Oggetto e accettazione
Le presenti condizioni regolano l'accesso al sito REDCORE EXPRESS e l'uso dei moduli informativi, di contatto, preventivo e tracciamento. Utilizzando il sito accetti queste condizioni. Per il servizio di trasporto valgono le condizioni confermate nel preventivo, ordine o contratto corrispondente.

2. Richieste e servizi
L'invio di un modulo non equivale, da solo, all'accettazione dell'ordine o alla conclusione di un contratto di trasporto. Servizio, prezzo, programma, eventuale assicurazione, limiti di responsabilità e condizioni di annullamento devono essere confermati per iscritto prima della spedizione. Descrizioni e stime sul sito sono informazioni generali e possono cambiare.

3. Responsabilità dell'utente
Ti impegni a fornire informazioni corrette e aggiornate, usare il sito in modo lecito e non comprometterne funzionamento o sicurezza. Per le richieste di trasporto devi descrivere correttamente le merci e fornire documenti e autorizzazioni richiesti. Le merci vietate o regolamentate restano soggette alle leggi applicabili e all'accettazione esplicita del vettore.

4. Trasporto, prezzi e responsabilita
Tariffe, imposte, tempi di consegna, condizioni di pagamento e servizi inclusi sono indicati nell'offerta o nel contratto applicabile. I tempi non confermati sono indicativi e possono essere influenzati da controlli, formalità, traffico, condizioni meteo o altri eventi non ragionevolmente controllabili dal gestore. La responsabilità del trasporto è disciplinata dal contratto e dalle norme inderogabili o convenzioni applicabili. Restano salvi i diritti che la legge non consente di escludere.

5. Proprietà intellettuale e disponibilità
Contenuti, marchi, testi, immagini e grafica del sito sono protetti dalle norme applicabili. La riproduzione senza autorizzazione è vietata salvo eccezioni di legge. Il sito è fornito secondo disponibilità e può essere temporaneamente sospeso per manutenzione o motivi tecnici.

6. Legge applicabile e contatti
La legge applicabile e il foro competente sono determinati secondo la normativa vigente e le disposizioni inderogabili.
REDCORE EXPRESS
Indirizzo: 10 rue Exemple, 00000 Ville Exemple, Francia.
Telefono: +33 0 00 00 00 00.`,
    cookies: `1. Uso delle tecnologie di archiviazione
REDCORE EXPRESS utilizza un cookie strettamente necessario per registrare la scelta di consenso. Il cookie «redcore_cookie_consent» conserva le categorie selezionate e la data della scelta. Dura 180 giorni, è limitato al sito e usa SameSite=Lax; Secure viene aggiunto quando il sito è servito tramite HTTPS.

2. Categorie
I cookie necessari sono sempre attivi per ricordare il consenso. Se accetti «Preferenze», la lingua scelta può essere salvata nella memoria locale del browser. Le categorie «Analisi» e «Marketing» sono disponibili nel pannello, ma attualmente sul sito non è attivo alcuno strumento di analisi o pubblicità. Accettarle quindi non attiva servizi di terze parti non presenti.

3. Modificare o revocare la scelta
Puoi accettare, rifiutare le categorie facoltative o selezionarle singolarmente. Dopo la scelta, usa l'icona cookie mobile per riaprire il pannello e modificare le preferenze. Puoi anche cancellare i dati del sito dalle impostazioni del browser; il banner potrebbe ricomparire.

4. Contatti e aggiornamenti
Per domande, usa la pagina Contatti. Indirizzo: 10 rue Exemple, 00000 Ville Exemple, Francia. Telefono: +33 0 00 00 00 00. Questa informativa può essere aggiornata se cambiano le modalità di archiviazione.`,
  },
  es: {
    privacy: `1. Responsable del tratamiento
REDCORE EXPRESS.
Dirección: 10 rue Exemple, 00000 Ville Exemple, Francia.
Teléfono: +33 0 00 00 00 00.
Para consultas sobre tus datos, utiliza la página de Contacto.

2. Datos tratados
Según tu solicitud, el sitio puede tratar tu nombre y datos de contacto, mensajes, información necesaria para un presupuesto o envío (origen, destino, mercancía e instrucciones) y datos técnicos necesarios para proteger el sitio. El idioma elegido se guarda en el almacenamiento local del navegador solo si aceptas la categoría «Preferencias». La elección de consentimiento de cookies se registra en una cookie necesaria.

3. Finalidades y bases juridicas
Los datos se utilizan para responder solicitudes, preparar y seguir servicios de transporte, gestionar cuentas autorizadas y proteger el sitio frente a abusos. Segun el caso, el tratamiento se basa en tu solicitud precontractual, la ejecucion de un contrato, una obligacion legal, tu consentimiento o el interes legitimo de gestionar y proteger el servicio.

4. Destinatarios y seguridad
Los datos solo son accesibles para el personal autorizado y los proveedores necesarios para prestar el servicio. Supabase se utiliza para algunas funciones de base de datos y autenticación. Al cargarse el mapa integrado de Google Maps, Google puede recibir datos técnicos como tu dirección IP y la dirección buscada; se aplican entonces las políticas de privacidad de Google. Si se transfieren datos fuera del Espacio Económico Europeo, se aplican las garantías exigidas por la normativa vigente. Se aplican medidas técnicas y organizativas para proteger la información.

5. Conservacion y derechos
Los datos se conservan durante el tiempo necesario para gestionar la solicitud y después conforme a las obligaciones legales aplicables. El responsable debe definir y publicar los plazos concretos. Según la ley aplicable, puedes solicitar acceso, rectificación, supresión, limitación o portabilidad, oponerte a ciertos tratamientos y retirar el consentimiento cuando el tratamiento se base en él. También puedes dirigirte a la autoridad de protección de datos de tu país.

6. Contacto y actualizaciones
Para ejercer tus derechos, contacta con REDCORE EXPRESS mediante la página de Contacto. Esta política puede actualizarse si cambian los servicios o la normativa aplicable.`,
    terms: `1. Objeto y aceptacion
Estas condiciones regulan el acceso al sitio REDCORE EXPRESS y el uso de sus formularios de información, contacto, presupuesto y seguimiento. Al utilizar el sitio, aceptas estas condiciones. Para los servicios de transporte se aplican las condiciones confirmadas en el presupuesto, pedido o contrato correspondiente.

2. Solicitudes y servicios
Enviar un formulario no implica por sí solo la aceptación del pedido ni la celebración de un contrato de transporte. El servicio, precio, calendario, posibles seguros, límites de responsabilidad y condiciones de cancelación deben confirmarse por escrito antes del envío. Las descripciones y estimaciones del sitio son informativas y pueden cambiar.

3. Responsabilidades del usuario
Te comprometes a proporcionar información exacta y actualizada, utilizar el sitio legalmente y no interferir en su funcionamiento o seguridad. Para solicitar un transporte, debes describir correctamente la mercancía y aportar los documentos y permisos necesarios. Las mercancías prohibidas o reguladas están sujetas a la legislación aplicable y a la aceptación expresa del transportista.

4. Transporte, precios y responsabilidad
Las tarifas, impuestos, plazos, condiciones de pago y servicios incluidos se indican en la oferta o contrato aplicable. Los plazos no confirmados son orientativos y pueden verse afectados por inspecciones, trámites, tráfico, condiciones meteorológicas u otros acontecimientos fuera del control razonable del responsable. La responsabilidad del transporte se rige por el contrato y las normas imperativas o convenios aplicables. Nada de estas condiciones limita derechos que la ley no permita excluir.

5. Propiedad intelectual y disponibilidad
Los contenidos, marcas, textos, imagenes y elementos graficos del sitio estan protegidos por la legislacion aplicable. Se prohibe su reproduccion sin autorizacion, salvo excepciones legales. El sitio se ofrece segun disponibilidad y puede interrumpirse temporalmente por mantenimiento o motivos tecnicos.

6. Ley aplicable y contacto
La ley aplicable y los tribunales competentes se determinan conforme a la normativa vigente y a las disposiciones imperativas.
REDCORE EXPRESS
Dirección: 10 rue Exemple, 00000 Ville Exemple, Francia.
Teléfono: +33 0 00 00 00 00.`,
    cookies: `1. Uso de almacenamiento
REDCORE EXPRESS utiliza una cookie estrictamente necesaria para registrar tu elección de consentimiento. La cookie «redcore_cookie_consent» guarda las categorías seleccionadas y la fecha de la elección. Dura 180 días, se limita a este sitio y utiliza SameSite=Lax; se añade Secure cuando el sitio se sirve mediante HTTPS.

2. Categorias
Las cookies necesarias están siempre activas para recordar tu consentimiento. Si aceptas «Preferencias», el idioma elegido puede guardarse en el almacenamiento local del navegador. Las categorías «Estadísticas» y «Marketing» aparecen en el panel, pero actualmente no hay herramientas de análisis ni publicidad activas en el sitio. Aceptarlas no activa servicios de terceros que no estén instalados.

3. Cambiar o retirar tu eleccion
Puedes aceptar, rechazar las categorias opcionales o seleccionarlas individualmente. Despues de elegir, utiliza el icono flotante de cookies para volver a abrir el panel y cambiar tus preferencias. Tambien puedes borrar los datos del sitio desde los ajustes del navegador; en ese caso, el banner puede aparecer de nuevo.

4. Contacto y actualizaciones
Para consultas, utiliza la página de Contacto. Dirección: 10 rue Exemple, 00000 Ville Exemple, Francia. Teléfono: +33 0 00 00 00 00. Esta política puede actualizarse si cambian las prácticas de almacenamiento.`,
  },
  pt: {
    privacy: `1. Responsavel pelo tratamento
REDCORE EXPRESS.
Morada: 10 rue Exemple, 00000 Ville Exemple, França.
Telefone: +33 0 00 00 00 00.
Para questões sobre os seus dados, utilize a página de Contacto.

2. Dados tratados
Consoante o pedido, o site pode tratar o seu nome e contactos, mensagens, informações necessárias para um orçamento ou envio (origem, destino, mercadorias e instruções) e dados técnicos necessários para proteger o site. O idioma escolhido é guardado no armazenamento local do navegador apenas se aceitar a categoria «Preferências». A escolha de consentimento de cookies é registada num cookie necessário.

3. Finalidades e fundamentos
Os dados são utilizados para responder a pedidos, preparar e acompanhar serviços de transporte, gerir contas autorizadas e proteger o site contra abusos. Consoante o caso, o tratamento baseia-se no seu pedido pré-contratual, na execução de um contrato, numa obrigação legal, no seu consentimento ou no interesse legítimo de gerir e proteger o serviço.

4. Destinatários e segurança
Os dados só estão acessíveis a pessoas autorizadas e a prestadores necessários ao serviço. O Supabase é utilizado para algumas funções de base de dados e autenticação. Quando o mapa integrado do Google Maps é carregado, a Google pode receber dados técnicos, como o endereço IP e a morada pesquisada; aplicam-se então as regras de privacidade da Google. Se houver transferências para fora do Espaço Económico Europeu, são aplicadas as garantias exigidas pela legislação em vigor. São aplicadas medidas técnicas e organizativas para proteger as informações.

5. Conservacao e direitos
Os dados são conservados durante o tempo necessário para tratar o pedido e depois segundo as obrigações legais aplicáveis. Nos termos da lei aplicável, pode solicitar acesso, retificação, apagamento, limitação ou portabilidade, opor-se a certos tratamentos e retirar o consentimento quando o tratamento se baseia nele. Pode também contactar a autoridade de proteção de dados do seu país.

6. Contacto e atualizacoes
Para exercer os seus direitos, contacte a REDCORE EXPRESS através da página de Contacto. Esta política pode ser atualizada caso os serviços ou a legislação aplicável se alterem.`,
    terms: `1. Objeto e aceitacao
Estas condições regulam o acesso ao site REDCORE EXPRESS e a utilização dos formulários de informação, contacto, orçamento e acompanhamento. Ao utilizar o site, aceita estas condições. Para os serviços de transporte aplicam-se as condições confirmadas no orçamento, pedido ou contrato correspondente.

2. Pedidos e servicos
O envio de um formulário não significa, por si só, a aceitação do pedido nem a celebração de um contrato de transporte. O serviço, preço, calendário, eventuais seguros, limites de responsabilidade e condições de cancelamento devem ser confirmados por escrito antes do envio. As descrições e estimativas do site são informativas e podem ser alteradas.

3. Responsabilidades do utilizador
Compromete-se a fornecer informações corretas e atualizadas, a utilizar o site legalmente e a não interferir no seu funcionamento ou segurança. Nos pedidos de transporte, deve descrever corretamente as mercadorias e fornecer os documentos e autorizações necessários. As mercadorias proibidas ou regulamentadas estão sujeitas à lei aplicável e à aceitação expressa do transportador.

4. Transporte, precos e responsabilidade
Tarifas, impostos, prazos, condições de pagamento e serviços incluídos constam da proposta ou contrato aplicável. Os prazos não confirmados são indicativos e podem ser afetados por inspeções, formalidades, trânsito, condições meteorológicas ou outros acontecimentos fora do controlo razoável do responsável. A responsabilidade pelo transporte é determinada pelo contrato e pelas normas imperativas ou convenções aplicáveis. Estas condições não limitam direitos que a lei não permita excluir.

5. Propriedade intelectual e disponibilidade
Conteudos, marcas, textos, imagens e elementos graficos do site estao protegidos pela lei aplicavel. A reproducao sem autorizacao e proibida, salvo excecoes legais. O site e disponibilizado conforme a sua disponibilidade e pode ficar temporariamente indisponivel para manutencao ou por motivos tecnicos.

6. Lei aplicavel e contacto
A lei aplicável e o tribunal competente são determinados de acordo com a legislação em vigor e as disposições imperativas.
REDCORE EXPRESS
Morada: 10 rue Exemple, 00000 Ville Exemple, França.
Telefone: +33 0 00 00 00 00.`,
    cookies: `1. Utilizacao do armazenamento
A REDCORE EXPRESS utiliza um cookie estritamente necessario para registar a sua escolha de consentimento. O cookie «redcore_cookie_consent» guarda as categorias selecionadas e a data da escolha. Tem a duracao de 180 dias, e limitado a este site e utiliza SameSite=Lax; Secure e adicionado quando o site e servido por HTTPS.

2. Categorias
Os cookies necessarios estao sempre ativos para guardar o consentimento. Se aceitar «Preferencias», o idioma escolhido pode ser guardado no armazenamento local do navegador. As categorias «Analise» e «Marketing» estao disponiveis no painel, mas atualmente nao existe qualquer ferramenta de analise ou publicidade ativa no site. Aceita-las nao ativa servicos de terceiros que nao estejam instalados.

3. Alterar ou retirar a escolha
Pode aceitar, recusar as categorias opcionais ou seleciona-las individualmente. Depois da escolha, utilize o icone flutuante de cookies para voltar a abrir o painel e alterar as preferencias. Tambem pode apagar os dados deste site nas definicoes do navegador; nesse caso, o aviso de consentimento pode voltar a aparecer.

4. Contacto e atualizacoes
Para questões, utilize a página de Contacto. Morada: 10 rue Exemple, 00000 Ville Exemple, França. Telefone: +33 0 00 00 00 00. Esta política pode ser atualizada se as práticas de armazenamento se alterarem.`,
  },
};

export function getLegalContent(locale: Locale, document: LegalDocument): string {
  return documents[locale][document];
}
