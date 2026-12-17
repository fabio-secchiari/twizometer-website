/*
 * Testi del sito, schede prodotto e opzioni d'ordine, in quattro lingue.
 * Per cambiare un prezzo o un prodotto basta modificare questo file:
 * le pagine si costruiscono da sole.
 */

/* Spedizione aggiunta a ogni ordine (UPS, dentro l'UE). */
window.SHIPPING_EUR = 20;

/* Le opzioni del modulo d'ordine, con il prezzo in euro. */
window.ORDER_OPTIONS = [
    { id: "tom",            price: 185, it: "ToM+",                                   en: "ToM+",                                   de: "ToM+",                                      fr: "ToM+" },
    { id: "tom-stand",      price: 200, it: "ToM+ con supporto 3D",                   en: "ToM+ with 3D stand",                     de: "ToM+ mit 3D-Ständer",                       fr: "ToM+ avec support 3D" },
    { id: "tom-twin",       price: 265, it: "ToM+ con Twin ToM",                      en: "ToM+ with Twin ToM",                     de: "ToM+ mit Twin ToM",                         fr: "ToM+ avec Twin ToM" },
    { id: "tom-twin-stand", price: 280, it: "ToM+ con Twin ToM e supporto",           en: "ToM+ with Twin ToM and stand",           de: "ToM+ mit Twin ToM und Ständer",             fr: "ToM+ avec Twin ToM et support" },
    { id: "twin",           price: 80,  it: "Twin ToM (solo con un ToM+ già tuo)",    en: "Twin ToM (only with an existing ToM+)",  de: "Twin ToM (nur bei bereits vorhandenem ToM+)", fr: "Twin ToM (uniquement avec un ToM+ existant)" }
];

window.SITE_TEXT = {

    it: {
        price_request: "Prezzo su richiesta",
        price_extra: "in più rispetto a ToM+",
        nav_manual: "Manuale",
        nav_products: "Prodotti",
        theme_dark: "🌙 Scuro",
        theme_light: "☀️ Chiaro",
        hero_title: "ToM+ — il cruscotto che il tuo Twizy non ha",
        hero_text: "ToM+ (Twiz O'Meter) legge i dati del Twizy dalla presa OBD e li mostra su un display touch: percentuale esatta della batteria, tensioni delle 14 celle, temperature, consumi, storico dei viaggi e delle ricariche, allarmi, WiFi e MQTT. Si monta in pochi minuti, senza modificare l'auto.",
        hero_products: "Ordina ToM+",
        hero_manual: "Leggi il manuale",
        products_title: "Prodotti",
        products_lead: "Ogni unità è assemblata a mano. Prezzi in euro; a ogni ordine si aggiungono 20 € di spedizione UPS nell'UE.",
        ask_button: "Ordina",
        notice: "ToM+ e Twin ToM sono prototipi costruiti a mano da un hobbista, non prodotti di serie: ogni unità è unica, senza marcatura CE né test ufficiali. ToM+ legge i dati dal CAN bus senza modificare l'auto; installazione e uso sono a tuo rischio. ToM+ è un progetto indipendente, non legato a Renault.",
        demo_title: "Prova il web server",
        demo_lead: "Questa è una copia funzionante del web server che ToM+ apre sul tuo telefono, con dati simulati: puoi cliccare ovunque e cambiare le impostazioni.",
        demo_3d: "Vuoi vedere anche il display? Esplora ToM+ dentro una Twizy 3D su fabiojava.it →",
        form_title: "Ordine",
        form_lead: "Scegli cosa vuoi nel modulo. ToM+ si può ordinare da solo, con il supporto 3D o con l'estensione Twin ToM; il Twin ToM da solo solo se hai già un ToM+. L'ordine arriva a me via email e ti scrivo per la conferma e il pagamento con PayPal.",
        f_items: "Vorrei ordinare:",
        f_items_error: "Scegli almeno un'opzione.",
        f_shipping: "più {n} € di spedizione nell'UE",
        f_total: "Totale indicativo: {t} € (spedizione inclusa). Il totale finale è nella conferma.",
        f_name: "Nome e cognome",
        f_forum: "Nome utente su Twizy-Forum.de (se ce l'hai)",
        f_email: "Email (serve per PayPal)",
        f_address: "Indirizzo di spedizione",
        f_address_ph: "Via e numero, CAP, città, paese",
        f_notes: "Note (facoltative)",
        f_notes_ph: "Ad esempio: domande, upgrade da un vecchio ToM…",
        f_consent: "Ho letto l'<a href=\"privacy.html\">informativa privacy</a> e acconsento all'uso dei miei dati per gestire l'ordine.",
        f_send: "Invia ordine",
        f_sending: "Invio in corso…",
        f_ok: "Grazie! L'ordine è stato inviato: Fabio ti contatterà presto via email.",
        f_error: "Invio non riuscito. Riprova o scrivi direttamente a info.twizometer@gmail.com.",
        f_mailto: "Si apre il tuo programma di posta con l'ordine già pronto: basta premere Invia.",
        mail_subject: "Ordine ToM+",
        footer_privacy: "Privacy",
        footer_contact: "Contatti",
        privacy_title: "Informativa privacy"
    },

    en: {
        price_request: "Price on request",
        price_extra: "on top of ToM+",
        nav_manual: "Manual",
        nav_products: "Products",
        theme_dark: "🌙 Dark",
        theme_light: "☀️ Light",
        hero_title: "ToM+ — the dashboard your Twizy is missing",
        hero_text: "ToM+ (Twiz O'Meter) reads your Twizy's data from the OBD port and shows it on a touch display: exact battery percentage, all 14 cell voltages, temperatures, consumption, trip and charging history, alarms, WiFi and MQTT. Installed in a few minutes, without modifying the car.",
        hero_products: "Order ToM+",
        hero_manual: "Read the manual",
        products_title: "Products",
        products_lead: "Every unit is assembled by hand. Prices in euro; €20 UPS shipping within the EU is added to each order.",
        ask_button: "Order",
        notice: "ToM+ and Twin ToM are hand-built prototypes by a hobbyist, not series products: each unit is one of a kind, without CE marking or official tests. ToM+ reads data from the CAN bus without modifying the car; installation and use are at your own risk. ToM+ is an independent project, not affiliated with Renault.",
        demo_title: "Try the web server",
        demo_lead: "This is a working copy of the web server that ToM+ opens on your phone, with simulated data: click anywhere and change the settings.",
        demo_3d: "Want to see the display too? Explore ToM+ inside a 3D Twizy on fabiojava.it →",
        form_title: "Order",
        form_lead: "Choose what you want in the form. ToM+ can be ordered alone, with the 3D stand or with the Twin ToM extension; Twin ToM on its own only if you already own a ToM+. The order reaches me by email and I will write to you to confirm it and for the PayPal payment.",
        f_items: "I would like to order:",
        f_items_error: "Choose at least one option.",
        f_shipping: "plus €{n} shipping within the EU",
        f_total: "Estimated total: €{t} (shipping included). The final total is in the confirmation.",
        f_name: "Full name",
        f_forum: "Username on Twizy-Forum.de (if you have one)",
        f_email: "Email (needed for PayPal)",
        f_address: "Shipping address",
        f_address_ph: "Street and number, postcode, city, country",
        f_notes: "Notes (optional)",
        f_notes_ph: "For example: questions, upgrade from an old ToM…",
        f_consent: "I have read the <a href=\"privacy.html\">privacy notice</a> and agree to my data being used to handle the order.",
        f_send: "Send order",
        f_sending: "Sending…",
        f_ok: "Thank you! Your order has been sent: Fabio will get in touch with you shortly by email.",
        f_error: "Sending failed. Please try again or write directly to info.twizometer@gmail.com.",
        f_mailto: "Your email app opens with the order ready: just press Send.",
        mail_subject: "ToM+ order",
        footer_privacy: "Privacy",
        footer_contact: "Contact",
        privacy_title: "Privacy notice"
    },

    de: {
        price_request: "Preis auf Anfrage",
        price_extra: "Aufpreis zu ToM+",
        nav_manual: "Handbuch",
        nav_products: "Produkte",
        theme_dark: "🌙 Dunkel",
        theme_light: "☀️ Hell",
        hero_title: "ToM+ — das Cockpit, das Ihrem Twizy fehlt",
        hero_text: "ToM+ (Twiz O'Meter) liest die Daten Ihres Twizy über die OBD-Buchse und zeigt sie auf einem Touch-Display: genauer Ladestand in Prozent, Spannungen aller 14 Zellen, Temperaturen, Verbrauch, Fahrten- und Ladeverlauf, Alarme, WLAN und MQTT. In wenigen Minuten eingebaut, ohne Eingriff ins Fahrzeug.",
        hero_products: "ToM+ bestellen",
        hero_manual: "Handbuch lesen",
        products_title: "Produkte",
        products_lead: "Jedes Gerät wird von Hand gebaut. Preise in Euro; zu jeder Bestellung kommen 20 € Versand mit UPS innerhalb der EU.",
        ask_button: "Bestellen",
        notice: "ToM+ und Twin ToM sind handgebaute Prototypen eines Hobbyentwicklers, keine Serienprodukte: Jedes Gerät ist ein Einzelstück, ohne CE-Kennzeichnung und ohne offizielle Prüfungen. ToM+ liest die Daten vom CAN-Bus, ohne das Fahrzeug zu verändern; Einbau und Nutzung erfolgen auf eigene Gefahr. ToM+ ist ein unabhängiges Projekt und steht in keiner Verbindung zu Renault.",
        demo_title: "Webserver ausprobieren",
        demo_lead: "Dies ist eine funktionierende Kopie des Webservers, den ToM+ auf Ihrem Handy öffnet, mit simulierten Daten: Klicken Sie überall hin und ändern Sie die Einstellungen.",
        demo_3d: "Möchten Sie auch das Display sehen? Entdecken Sie ToM+ in einem 3D-Twizy auf fabiojava.it →",
        form_title: "Bestellung",
        form_lead: "Wählen Sie im Formular Ihre Ausstattung. ToM+ gibt es allein, mit 3D-Ständer oder mit der Erweiterung Twin ToM; Twin ToM allein nur, wenn Sie bereits einen ToM+ besitzen. Die Bestellung kommt per E-Mail bei mir an, und ich melde mich zur Bestätigung und für die Zahlung per PayPal.",
        f_items: "Ich möchte folgendes bestellen:",
        f_items_error: "Bitte mindestens eine Option wählen.",
        f_shipping: "zzgl. {n} € Versand innerhalb der EU",
        f_total: "Voraussichtliche Summe: {t} € (inkl. Versand). Die endgültige Summe steht in der Bestätigung.",
        f_name: "Vor- und Nachname",
        f_forum: "Benutzername im Twizy-Forum.de (falls vorhanden)",
        f_email: "E-Mail (erforderlich für PayPal)",
        f_address: "Versandadresse",
        f_address_ph: "Straße und Hausnummer, PLZ, Ort, Land",
        f_notes: "Anmerkungen (optional)",
        f_notes_ph: "Zum Beispiel: Fragen, Upgrade von einem alten ToM…",
        f_consent: "Ich habe die <a href=\"privacy.html\">Datenschutzerklärung</a> gelesen und bin einverstanden, dass meine Daten zur Abwicklung der Bestellung verwendet werden.",
        f_send: "Bestellung senden",
        f_sending: "Wird gesendet…",
        f_ok: "Vielen Dank! Ihre Bestellung wurde gesendet: Fabio meldet sich in Kürze per E-Mail.",
        f_error: "Senden fehlgeschlagen. Bitte erneut versuchen oder direkt an info.twizometer@gmail.com schreiben.",
        f_mailto: "Ihr E-Mail-Programm öffnet sich mit der fertigen Bestellung: Klicken Sie einfach auf Senden.",
        mail_subject: "Bestellung ToM+",
        footer_privacy: "Datenschutz",
        footer_contact: "Kontakt",
        privacy_title: "Datenschutzerklärung"
    },

    fr: {
        price_request: "Prix sur demande",
        price_extra: "en plus de ToM+",
        nav_manual: "Manuel",
        nav_products: "Produits",
        theme_dark: "🌙 Sombre",
        theme_light: "☀️ Clair",
        hero_title: "ToM+ — le tableau de bord qui manque à votre Twizy",
        hero_text: "ToM+ (Twiz O'Meter) lit les données de votre Twizy sur la prise OBD et les affiche sur un écran tactile : pourcentage exact de la batterie, tensions des 14 cellules, températures, consommation, historique des trajets et des charges, alarmes, Wi-Fi et MQTT. S'installe en quelques minutes, sans modifier la voiture.",
        hero_products: "Commander ToM+",
        hero_manual: "Lire le manuel",
        products_title: "Produits",
        products_lead: "Chaque unité est assemblée à la main. Prix en euros ; 20 € de livraison UPS dans l'UE s'ajoutent à chaque commande.",
        ask_button: "Commander",
        notice: "ToM+ et Twin ToM sont des prototypes fabriqués à la main par un amateur, pas des produits de série : chaque unité est unique, sans marquage CE ni tests officiels. ToM+ lit les données du bus CAN sans modifier la voiture ; l'installation et l'utilisation se font à vos risques. ToM+ est un projet indépendant, sans lien avec Renault.",
        demo_title: "Essayez le serveur web",
        demo_lead: "Voici une copie fonctionnelle du serveur web que ToM+ ouvre sur votre téléphone, avec des données simulées : cliquez partout et changez les réglages.",
        demo_3d: "Vous voulez voir l'écran aussi ? Découvrez ToM+ dans un Twizy en 3D sur fabiojava.it →",
        form_title: "Commande",
        form_lead: "Choisissez votre équipement dans le formulaire. ToM+ se commande seul, avec le support 3D ou avec l'extension Twin ToM ; le Twin ToM seul uniquement si vous avez déjà un ToM+. La commande m'arrive par e-mail et je vous écris pour la confirmer et pour le paiement PayPal.",
        f_items: "Je souhaite commander :",
        f_items_error: "Choisissez au moins une option.",
        f_shipping: "plus {n} € de livraison dans l'UE",
        f_total: "Total estimé : {t} € (livraison comprise). Le total définitif figure dans la confirmation.",
        f_name: "Nom et prénom",
        f_forum: "Nom d'utilisateur sur Twizy-Forum.de (si vous en avez un)",
        f_email: "E-mail (nécessaire pour PayPal)",
        f_address: "Adresse de livraison",
        f_address_ph: "Rue et numéro, code postal, ville, pays",
        f_notes: "Remarques (facultatif)",
        f_notes_ph: "Par exemple : questions, passage d'un ancien ToM…",
        f_consent: "J'ai lu la <a href=\"privacy.html\">politique de confidentialité</a> et j'accepte que mes données soient utilisées pour traiter la commande.",
        f_send: "Envoyer la commande",
        f_sending: "Envoi en cours…",
        f_ok: "Merci ! Votre commande a été envoyée : Fabio vous contactera bientôt par e-mail.",
        f_error: "L'envoi a échoué. Réessayez ou écrivez directement à info.twizometer@gmail.com.",
        f_mailto: "Votre messagerie s'ouvre avec la commande prête : il suffit d'appuyer sur Envoyer.",
        mail_subject: "Commande ToM+",
        footer_privacy: "Confidentialité",
        footer_contact: "Contact",
        privacy_title: "Politique de confidentialité"
    }
};


window.PRODUCTS = [

    {
        id: "tomplus",
        price: 185,
        order: "tom",
        image: "figures/box.png",
        it: {
            tag: "Kit completo",
            name: "ToM+",
            text: "Il kit principale: una scatola nera che si collega alla presa OBD del Twizy e un display touch che si aggancia sopra il cruscotto originale, senza viti né nastro.",
            points: [
                "Display touch resistivo con supporto a clip sul cruscotto",
                "Scatola nera con ESP32: WiFi, web server, MQTT e aggiornamenti OTA",
                "Pulsante per la leva tergicristallo, con fascetta per fissarlo",
                "Connettore di espansione con due pin configurabili",
                "Adesivo ToM in omaggio"
            ]
        },
        en: {
            tag: "Complete kit",
            name: "ToM+",
            text: "The main kit: a black box that plugs into the Twizy's OBD port and a touch display that clips on top of the original dashboard, with no screws or tape.",
            points: [
                "Resistive touch display with clip-on dashboard mount",
                "ESP32 black box: WiFi, web server, MQTT and OTA updates",
                "Wiper stalk button, with a cable tie to fix it",
                "Expansion connector with two configurable pins",
                "Bonus ToM sticker"
            ]
        },
        de: {
            tag: "Komplettset",
            name: "ToM+",
            text: "Das Hauptset: eine Black Box für die OBD-Buchse des Twizy und ein Touch-Display, das ohne Schrauben oder Klebeband auf den originalen Tacho geklipst wird.",
            points: [
                "Resistives Touch-Display mit Clip-Halterung für den Tacho",
                "Black Box mit ESP32: WLAN, Webserver, MQTT und OTA-Updates",
                "Taster für den Scheibenwischerhebel, mit Kabelbinder zur Befestigung",
                "Erweiterungsanschluss mit zwei konfigurierbaren Pins",
                "ToM-Aufkleber als Geschenk"
            ]
        },
        fr: {
            tag: "Kit complet",
            name: "ToM+",
            text: "Le kit principal : un boîtier noir qui se branche sur la prise OBD du Twizy et un écran tactile qui se clipse sur le tableau de bord d'origine, sans vis ni ruban adhésif.",
            points: [
                "Écran tactile résistif avec support à clipser sur le tableau de bord",
                "Boîtier noir ESP32 : Wi-Fi, serveur web, MQTT et mises à jour OTA",
                "Bouton pour la commande d'essuie-glace, avec collier de serrage",
                "Connecteur d'extension avec deux broches configurables",
                "Autocollant ToM offert"
            ]
        }
    },

    {
        id: "stand",
        price: 15,
        extra: true,
        order: "tom-stand",
        image: "figures/3d_stand_wdisplay.png",
        it: {
            tag: "Accessorio",
            name: "Supporto 3D da appoggio",
            text: "Un supporto stampato in 3D, orientabile, per montare il display sul vano portaoggetti come il ToM classico. Il display passa dal supporto a clip a questo in pochi secondi.",
            points: [
                "Coperchio posteriore e viti inclusi",
                "Fori sulla base per avvitarlo al vano portaoggetti",
                "Si può richiedere insieme al kit ToM+"
            ]
        },
        en: {
            tag: "Accessory",
            name: "3D standalone stand",
            text: "An adjustable 3D printed stand to mount the display on the glove box, like the classic ToM. The display moves from the clip-on mount to this stand in seconds.",
            points: [
                "Back cover and screws included",
                "Holes in the base to screw it to the glove box",
                "Can be requested together with the ToM+ kit"
            ]
        },
        de: {
            tag: "Zubehör",
            name: "3D-Standhalterung",
            text: "Eine verstellbare Halterung aus dem 3D-Drucker, um das Display wie beim klassischen ToM auf dem Handschuhfach zu montieren. Das Display wechselt in Sekunden von der Clip-Halterung in diesen Ständer.",
            points: [
                "Rückdeckel und Schrauben inklusive",
                "Löcher im Sockel zum Festschrauben am Handschuhfach",
                "Kann zusammen mit dem ToM+-Set angefragt werden"
            ]
        },
        fr: {
            tag: "Accessoire",
            name: "Support 3D autonome",
            text: "Un support orientable imprimé en 3D pour fixer l'écran sur la boîte à gants, comme le ToM classique. L'écran passe du support à clipser à celui-ci en quelques secondes.",
            points: [
                "Couvercle arrière et vis inclus",
                "Trous dans la base pour le visser sur la boîte à gants",
                "Peut être demandé avec le kit ToM+"
            ]
        }
    },

    {
        id: "twintom",
        price: 80,
        order: "twin",
        image: "figures/twintom_adapter.jpg",
        it: {
            tag: "Estensione",
            name: "Twin ToM",
            text: "Un secondo display collegato alla stessa scatola nera di ToM+, per vedere un'altra pagina accanto alla schermata di guida: per esempio i dati del motore mentre il display principale mostra il cruscotto.",
            points: [
                "Funziona solo insieme a un ToM+: non serve una seconda scatola nera",
                "Adattatore USB incluso; si attiva dal web server dopo l'aggiornamento del firmware",
                "Pagina iniziale a scelta, o l'ultima pagina mostrata",
                "La pagina cruscotto e la ricarica 3D restano solo sul display principale"
            ]
        },
        en: {
            tag: "Extension",
            name: "Twin ToM",
            text: "A second display on the same black box as ToM+, to see another page next to the driving screen: for example the motor data while the main display shows the dashboard.",
            points: [
                "Works only together with a ToM+: no second black box needed",
                "USB adapter included; enabled from the web server after a firmware update",
                "Start page of your choice, or the last page shown",
                "The dashboard page and the 3D charging page stay on the main display only"
            ]
        },
        de: {
            tag: "Erweiterung",
            name: "Twin ToM",
            text: "Ein zweites Display an derselben Black Box wie ToM+, um neben der Fahranzeige eine weitere Seite zu sehen: zum Beispiel die Motordaten, während das Hauptdisplay den Tacho zeigt.",
            points: [
                "Funktioniert nur zusammen mit einem ToM+: keine zweite Black Box nötig",
                "USB-Adapter inklusive; Aktivierung über den Webserver nach einem Firmware-Update",
                "Startseite frei wählbar oder zuletzt angezeigte Seite",
                "Tachoseite und 3D-Ladeseite bleiben dem Hauptdisplay vorbehalten"
            ]
        },
        fr: {
            tag: "Extension",
            name: "Twin ToM",
            text: "Un second écran sur le même boîtier noir que ToM+, pour voir une autre page à côté de l'écran de conduite : par exemple les données moteur pendant que l'écran principal affiche le tableau de bord.",
            points: [
                "Fonctionne uniquement avec un ToM+ : pas besoin d'un second boîtier noir",
                "Adaptateur USB inclus ; s'active depuis le serveur web après une mise à jour du firmware",
                "Page d'accueil au choix, ou dernière page affichée",
                "La page tableau de bord et la page de charge 3D restent sur l'écran principal"
            ]
        }
    },

    {
        id: "upgrade",
        price: null,
        image: "figures/hw_upgrade.png",
        it: {
            tag: "Aggiornamento",
            name: "Da ToM a ToM+",
            text: "Se hai un ToM di una versione precedente, puoi passare a ToM+ senza cambiare la scatola nera: ricevi una password da inserire nella pagina OTA del web server.",
            points: [
                "Nessun hardware da sostituire",
                "Si attiva dalla pagina OTA Update del web server"
            ]
        },
        en: {
            tag: "Upgrade",
            name: "From ToM to ToM+",
            text: "If you own an older ToM, you can move to ToM+ without changing the black box: you get a password to enter on the OTA page of the web server.",
            points: [
                "No hardware to replace",
                "Activated from the OTA Update page of the web server"
            ]
        },
        de: {
            tag: "Erweiterung",
            name: "Von ToM zu ToM+",
            text: "Wenn Sie einen älteren ToM haben, können Sie ohne Austausch der Black Box auf ToM+ umsteigen: Sie erhalten ein Passwort für die OTA-Seite des Webservers.",
            points: [
                "Keine Hardware zu tauschen",
                "Aktivierung über die Seite OTA Update des Webservers"
            ]
        },
        fr: {
            tag: "Évolution",
            name: "De ToM à ToM+",
            text: "Si vous avez un ToM d'une version précédente, vous pouvez passer à ToM+ sans changer le boîtier noir : vous recevez un mot de passe à saisir sur la page OTA du serveur web.",
            points: [
                "Aucun matériel à remplacer",
                "S'active depuis la page OTA Update du serveur web"
            ]
        }
    }
];
