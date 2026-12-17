::: titlepage
**TOM+ User Manual**

Version 2.0

![image](figures/tom_plus.png){width="85%"}

Fabio Java

01/09/2026
:::

# Préface {#préface .unnumbered}

*Ceci est le manuel d'utilisation officiel de ToM+, écrit à la main par moi (Fabio Java) en anglais, sans utiliser aucun outil d'IA, ni pour ce guide ni pour le code qui fait fonctionner ToM+. Les autres langues ont été traduites automatiquement, soit avec un modèle de langage d'IA (LLM), soit avec* [DeepL](https://www.deepl.com/en/translator).\
*À l'heure des contenus générés automatiquement, ce manuel se distingue et vous pouvez être certain que toutes les fonctions et l'interface utilisateur décrites ont été écrites par un humain. C'est ce qui rend ce projet unique parmi toutes les alternatives : savoir exactement ce que fait le code est la clé pour développer consciemment de nouvelles fonctions, corriger les bugs et garantir une assistance aux autres propriétaires de ToM+ en cas de besoin.*\
*ToM+ évolue constamment grâce à sa grande communauté, née sur le* [forum allemand du Twizy](https://www.twizy-forum.de/twiz-o-meter). *Si vous souhaitez obtenir un ToM+, écrivez-moi à* **info.twizometer@gmail.com**. *Si vous souhaitez proposer une nouvelle fonction, signaler un bug ou même une faute de frappe dans ce manuel, écrivez-moi ou ouvrez une pull request sur* [Codeberg](https://codeberg.org/fabio-java/ToM-Wizard).\
*Si vous possédez un ToM standard ou un BigToM, vous pouvez également vous référer à ce manuel, car les fonctions sont pour l'essentiel les mêmes, sauf pour le ToM standard, auquel il manque la page tableau de bord et les pages de charge 3D.*\
*ToM n'est pas un produit commercial : il est fabriqué à la main par un amateur comme moi. Chaque appareil est unique et doit être considéré comme un prototype, sans marquage CE ni aucun autre test officiel. Twiz O'meter lit les données du bus CAN sans apporter aucune modification à la voiture, mais je décline toute responsabilité quant à son installation et à son utilisation.*\
*Ce manuel d'utilisation est à jour pour la version 2.4 du firmware ESP, à la date du 03/09/2026.*

# Description et liste des fonctions

## Les points forts de ToM+

ToM+ offre de nombreuses fonctions et peut être mis à jour en permanence au fil du développement du firmware. Dans les paragraphes suivants, je vous présente brièvement ses fonctions, pour vous donner une idée du produit que j'expliquerai plus loin dans le manuel.

### Un nouveau tableau de bord pour le Twizy

Comme le tableau de bord de notre Twizy n'affiche que quelques valeurs, comme la vitesse et les kilomètres restants, j'ai décidé de développer cet écran sympa, qui affiche beaucoup plus de données en les lisant directement sur le bus CAN du Twizy, via le connecteur OBD situé dans la boîte à gants gauche. ToM se contente d'« écouter » les valeurs envoyées par le Twizy, puis les affiche sur l'écran LCD, ce qui permet bien d'autres fonctions. ToM dispose d'une mémoire petite mais puissante, capable d'enregistrer certaines de ces valeurs pendant la conduite pour vous fournir un historique des trajets. Grâce à cette capacité de mémorisation, vos réglages et personnalisations restent enregistrés sur le ToM, même après une mise à jour du firmware.

<figure>
<img src="figures/dashboard.jpg" style="width:80.0%" />
<figcaption>Tableau de bord du ToM+</figcaption>
</figure>

Il cherche à garder le style du tableau de bord d'origine du Twizy, mais avec un aspect plus moderne et en 3D. Comme sur l'original, vous avez la batterie, la vitesse engagée, les kilomètres restants, la vitesse et l'heure. Mais j'ai ajouté le **pourcentage exact de la batterie**, le couple moteur, des icônes d'état, des informations de trajet et bien d'autres choses que vous pouvez configurer à votre guise et que nous verrons en détail plus loin.

La page principale est personnalisable : vous pouvez choisir ce qui y est affiché, de même que sur les autres pages, que vous pouvez faire défiler avec le bouton à monter sur la commande d'essuie-glace. L'aspect général des autres pages est visible sur l'image : une valeur au premier plan et les autres sur le côté gauche. En bas, vous pouvez changer de page en touchant son icône.

<figure>
<img src="figures/engine_page.jpg" style="width:80.0%" />
<figcaption>Page moteur du ToM+</figcaption>
</figure>

### Connectivité WiFi

La carte ESP32 contenue dans le boîtier noir peut se connecter à un point d'accès WiFi. Une fois ToM+ connecté, vous pouvez faire beaucoup de choses. Par exemple, l'appareil peut transférer les données de votre Twizy vers votre propre broker **MQTT**, où vous pouvez utiliser ces valeurs pour intégrer votre voiture à votre système domotique et IoT.

Ce n'est pas la seule fonction liée au WiFi de ToM+. Il peut aussi servir lui-même de point d'accès, avec son propre SSID et son mot de passe, en créant un réseau privé sans connexion Internet. Vous pouvez ainsi vous connecter en toute sécurité, **en acceptant de garder la connexion** active même si elle ne fournit pas d'accès à Internet (sur les téléphones Android, une notification apparaît généralement 10 secondes après la première connexion), puis effectuer vos réglages supplémentaires sur les pages du serveur web hébergé par ToM+ lui-même. Tapez simplement dans votre navigateur préféré l'adresse IPv4 privée fixe de ToM (***192.188.1.188***) et profitez-en !

<figure>
<img src="figures/landing_page.png" style="width:100.0%" />
<figcaption>Page d’accueil du serveur web</figcaption>
</figure>

Comme vous pouvez le voir, dans cette nouvelle version de ToM, le serveur web est beaucoup plus complet et facile à utiliser. Vous pouvez naviguer facilement entre les pages et configurer votre appareil comme vous le souhaitez. Le serveur web est également responsive : vous pouvez donc l'utiliser aussi sur votre smartphone ou votre tablette.

### L'application ToM pour téléphone

En parallèle des mises à jour du firmware de l'écran LCD et du boîtier noir, une application Android minimale est elle aussi maintenue à jour : elle vous permet de suivre les données de votre Twizy en temps réel sur votre smartphone.

Sa présentation imite l'interface graphique d'origine de ToM et s'appuie sur le protocole **MQTT** pour échanger et transférer les valeurs de ToM+ vers l'application. Vous devrez donc configurer MQTT à la fois dans l'application et sur la page MQTT de ToM+, en inversant les topics IN et OUT. L'application est distribuée sous forme de fichier **APK**, un installateur pour applications Android qui permet de l'installer même sans connexion Internet. Elle est disponible [en cliquant ici](https://www.mediafire.com/file/du7px1bzq0zzdxu/TwizOMeter_v3.1.2.apk/file).

Il faudra peut-être activer l'option « Installer des applications de sources inconnues » dans les réglages de votre téléphone pour ouvrir un fichier avec cette extension *(.apk)*. Au premier lancement, si votre téléphone est récent, un message peut indiquer que cette application a été conçue pour une version plus ancienne d'Android : appuyez simplement sur OK et ignorez-le (elle fonctionnera correctement). Voici un aperçu des pages de charge et de réglages de l'application :

<figure>
<img src="figures/tom_app_charging.png" style="width:80.0%" />
<figcaption>Page de charge de l’application Android ToM+</figcaption>
</figure>

<figure>
<img src="figures/tom_app_settings.png" style="width:65.0%" />
<figcaption>Page des réglages de l’application Android ToM+</figcaption>
</figure>

### Aperçu de la consommation

ToM est alimenté par la batterie 12V, directement via le connecteur OBD, et consomme peu, comme le montrent les mesures ci-dessous.

<figure>
<img src="figures/consumption_off.png" style="width:65.0%" />
<figcaption>Consommation quand le Twizy est éteint</figcaption>
</figure>

Lorsque la carte mère est active et l'écran allumé, il consomme environ 90 mA. Si le WiFi est également activé, la consommation se situe autour de la valeur indiquée ci-dessous (peut-être un peu plus, à cause des dernières mises à jour qui ont introduit le graphisme 3D).

<figure>
<img src="figures/consumption_on_wifi.png" style="width:65.0%" />
<figcaption>Consommation de ToM+ allumé avec le WiFi</figcaption>
</figure>

Quand le Twizy est éteint, le boîtier noir passe en mode veille et consomme 18 mA. De plus, la fonction tactile vous permet d'interagir bien plus facilement avec l'appareil et son écran LCD. Comme il utilise une technologie tactile résistive, vous pouvez appuyer sur les boutons avec les doigts ou avec un petit stylet en plastique dur. Il n'est pas aussi performant que les tableaux de bord à écran tactile capacitif, mais une fois que vous l'aurez essayé, vous ne pourrez plus vous en passer, croyez-moi !

## Contenu du kit ToM+

ToM+ est généralement expédié dans une boîte en carton brun qui protège les cartes internes et les capteurs des chocs pendant le transport. Dans cette nouvelle version, plus besoin de longs câbles : un seul câble plus court est relié à la carte mère interne de ToM+, logée dans un petit boîtier en plastique noir que j'appelle habituellement « boîtier noir ». Bien sûr, l'écran tactile LCD résistif est fourni avec, et vous permet de tout afficher et de tout configurer. Plus besoin de vis ni de ruban adhésif ! L'écran se clipse simplement, directement sur le tableau de bord d'origine.

<figure>
<img src="figures/box.png" style="width:80.0%" />
<figcaption>Contenu du kit ToM+</figcaption>
</figure>

### Le boîtier noir

Le boîtier noir est la carte mère de ToM+ et contient la plupart des composants nécessaires au fonctionnement du système. Il comprend :

-   Un connecteur externe pour l'écran LCD ;

-   Un connecteur d'extension avec alimentation et broches GPIO ;

-   Une prise OBD femelle intégrée pour le bus CAN du Twizy ;

-   Un port microUSB pour les mises à jour du firmware ;

-   Un connecteur femelle pour le bouton de la commande d'essuie-glace.

-   L'interrupteur marche/arrêt de ToM+

<figure id="fig:blackbox_components">
<img src="figures/black_box.jpg" style="width:75.0%" />
<figcaption>Le boîtier noir</figcaption>
</figure>

### Le connecteur d'extension

Si vous souhaitez personnaliser davantage votre ToM+, vous pouvez le faire facilement avec le connecteur visible sur l'image. Il fournit en effet une alimentation supplémentaire de 5V via VCC (ancien câble rouge) et GND (ancien câble noir), pour alimenter une LED externe, un petit buzzer ou tout ce que vous voulez. Les deux autres câbles sont des broches d'entrée/sortie à usage général, PIN1 (ancien jaune) et PIN2 (ancien bleu). Elles peuvent servir d'entrée ou de sortie, selon ce que vous choisirez sur la *page « Expansion »* du **serveur web** de ToM. Dans cette dernière version de l'appareil, le connecteur d'extension est intégré au boîtier noir (sans câbles colorés), mais le brochage reste le même. N'oubliez pas de retirer le capuchon de protection avant de l'utiliser et d'appliquer une tension d'entrée de **3,3V maximum**. Pour une tension plus élevée, prévoyez un diviseur de tension adapté.

<figure id="fig:expansion_pinout">
<img src="figures/expansion_bb.jpg" style="width:70.0%" />
<figcaption>Connecteur d’extension</figcaption>
</figure>

### L'écran LCD et son support

L'écran tactile LCD résistif est intégré dans un support imprimé en 3D qui se clipse sur le tableau de bord d'origine. Sur demande, vous pouvez aussi obtenir un support 3D autonome pour monter l'écran sur la boîte à gants, comme le ToM standard. Vous disposez ainsi d'un appareil 2 en 1, à clipser ou autonome selon vos envies. Un emplacement microSD est accessible pour les mises à jour du firmware.

<figure>
<img src="figures/display.png" style="width:80.0%" />
<figcaption>Écran LCD à clipser</figcaption>
</figure>

L'écran, livré avec un film de protection comme on le voit sur les images, peut être placé dans le boîtier 3D pour obtenir un support réglable que vous pouvez poser où vous voulez.

<figure>
<img src="figures/3d_stand_wdisplay.png" style="width:80.0%" />
<figcaption>Écran LCD autonome</figcaption>
</figure>

Dans la version autonome, vous pouvez le fixer avec le couvercle et les vis fournis dans le paquet avec le support 3D pliable, comme le montrent les images ci-dessous.

<figure id="fig:back_cover">
<img src="figures/back_cover.png" style="width:80.0%" />
<figcaption>Couvercle de l’écran LCD fourni</figcaption>
</figure>

Le support 3D comporte aussi des trous sur sa base si vous voulez le visser sur la boîte à gants. Les autres trous du cadre servent à visser le couvercle arrière pour maintenir l'écran en place à l'intérieur.

<figure id="fig:bottom_cover_screwholes">
<img src="figures/bottom_cover_screwholes.png" style="width:80.0%" />
<figcaption>Fixation du couvercle de l’écran LCD par vis</figcaption>
</figure>

### Autres composants utiles

Le paquet contient un collier de serrage pour fixer le support imprimé en 3D du bouton sur la commande d'essuie-glace droite (également fourni). Il y a aussi un autocollant en bonus, si vous voulez soutenir le projet en le collant quelque part sur votre Twizy.

<figure id="fig:cable_tie">
<img src="figures/cable_tie.jpg" style="width:80.0%" />
<figcaption>Collier de serrage</figcaption>
</figure>

<figure id="fig:wiper_stalk_button">
<img src="figures/wiper_stalk_button.jpg" style="width:80.0%" />
<figcaption>Bouton imprimé en 3D pour la commande d’essuie-glace</figcaption>
</figure>

<figure>
<img src="figures/sticker.png" style="width:80.0%" />
<figcaption>Autocollant ToM</figcaption>
</figure>

# Installer le Twiz O' Meter sur votre voiture

Installer ToM+ sur votre Twizy est vraiment simple et ne demande aucune connaissance particulière puisque, comme je le dis souvent, c'est un appareil « plug and drive » ! Suivez donc ces quelques étapes pour l'installer correctement et rapidement, ou essayez vous-même un autre emplacement.

## Position de l'écran LCD

En commandant l'appareil, vous pouvez choisir de recevoir le support 3D en plus de l'écran à clipser. Vous pouvez donc installer l'écran de deux façons : en mode clipsé ou avec le support 3D. Le mode clipsé est le plus courant et permet de fixer l'écran sur le tableau de bord de la voiture, tandis que le support 3D permet de poser l'écran sur une surface plane dans l'habitacle (je conseille généralement la boîte à gants droite ou gauche).

### Mode clipsé

Si vous choisissez ce mode, c'est vraiment simple. Il suffit de clipser l'écran sur le tableau de bord, dans une position confortable pour le voir en conduisant. Posez la partie supérieure de l'écran sur le tableau de bord, puis poussez la partie inférieure jusqu'à ce qu'elle s'enclenche.

<figure>
<img src="figures/clip_on.jpg" style="width:80.0%" />
<figcaption>Installation en mode clipsé</figcaption>
</figure>

Vérifiez que le câble n'est pas pincé dans la partie inférieure de l'écran mais qu'il peut bouger librement dans le trou prévu à cet effet, sinon vous risquez de l'endommager. Retirez ensuite le film de protection, si vous le souhaitez.

### Mode support 3D

S'il est fourni, vous pouvez utiliser le support 3D pour poser l'écran sur une surface plane dans la voiture. Vous pouvez mettre du ruban adhésif double face sous la base pour le coller sur la surface. Ou bien utiliser les trous de vis sous le support pour le fixer avec deux vis.

Comme pour le mode clipsé, en posant le couvercle, vérifiez que le câble n'est pas pincé dans la partie arrière de l'écran mais qu'il peut bouger librement dans le trou prévu à cet effet, sinon vous risquez de l'endommager. Reportez-vous à la Figure [1.3](#fig:back_cover){reference-type="ref" reference="fig:back_cover"} et à la Figure [1.4](#fig:bottom_cover_screwholes){reference-type="ref" reference="fig:bottom_cover_screwholes"} en page  pour voir les pièces mentionnées. Voici à quoi ressemble le support 3D sans l'écran installé.

<figure>
<img src="figures/3d_stand.jpg" style="width:80.0%" />
<figcaption>Support imprimé en 3D, vide</figcaption>
</figure>

### Branchement du câble

Vous pouvez ensuite retirer le film de protection de l'écran et brancher le câble pour l'alimenter. L'autre extrémité du câble doit être reliée au boîtier noir, qui sera installé à l'étape suivante. Il ne s'insère que dans un sens : alignez donc bien le connecteur avant de le brancher.

<figure>
<img src="figures/bb_connection.jpg" style="width:80.0%" />
<figcaption>Branchement du boîtier noir</figcaption>
</figure>

## Position du boîtier noir

Une fois l'emplacement de l'écran choisi, il faut brancher le boîtier noir.

Le boîtier noir se branche sur la prise OBD2 de la voiture, située dans la boîte à gants gauche du Twizy. Si vous ne l'avez jamais ouverte, vous trouverez un petit cache en plastique à retirer pour accéder à la prise OBD2. Une fois l'accès dégagé, branchez simplement le boîtier noir et vérifiez qu'il est bien enfoncé. Il ne s'insère que dans un sens : alignez donc bien le connecteur avant de le brancher.

<figure>
<img src="figures/obd_connector.png" style="width:80.0%" />
<figcaption>Emplacement de la prise OBD2 dans le Twizy</figcaption>
</figure>

**Seulement après avoir branché l'écran**, vous pouvez allumer l'interrupteur du boîtier noir. Et l'installation est terminée ! Vous pouvez maintenant démarrer votre Twizy et profiter des fonctions de ToM+.

## Position du bouton sur la commande d'essuie-glace

Il est temps maintenant d'installer, s'il est fourni, le bouton de la commande d'essuie-glace pour piloter ToM+ ou BigToM sans utiliser l'écran tactile. Pour être clair, ce bouton est visible sur la Figure [1.6](#fig:wiper_stalk_button){reference-type="ref" reference="fig:wiper_stalk_button"} et doit être branché sur la prise située à côté de l'interrupteur du boîtier noir, comme indiqué sur la Figure [1.1](#fig:blackbox_components){reference-type="ref" reference="fig:blackbox_components"} et ci-dessous.\

<figure>
<img src="figures/ButtonConnector.JPG" style="width:70.0%" />
<figcaption>Branchement du bouton d’essuie-glace sur le boîtier noir.</figcaption>
</figure>

Pour fixer solidement le bouton sur la commande d'essuie-glace (je conseille personnellement celle de droite), vous aurez besoin d'un collier de serrage, fourni dans le kit comme le montre la Figure [1.5](#fig:cable_tie){reference-type="ref" reference="fig:cable_tie"}.

<figure>
<img src="figures/button_installed.jpg" style="width:80.0%" />
<figcaption>Position du bouton sur la commande d’essuie-glace.</figcaption>
</figure>

Pour savoir comment utiliser le bouton de la commande d'essuie-glace, reportez-vous à la Section [4.4.7.5](#sec:web_wiper_stalk){reference-type="ref" reference="sec:web_wiper_stalk"}, où l'on explique aussi comment personnaliser les appuis sur le bouton et les actions effectuées.

## Twin ToM --- Installation d'un écran secondaire

Le Twin ToM a été conçu pour que les propriétaires du **ToM standard** d'origine puissent réutiliser le petit écran LCD comme écran auxiliaire. Les deux écrans fonctionnent simultanément avec le même boîtier noir et vous pouvez afficher des pages différentes en même temps. Si vous possédez un ToM+, vous pouvez demander le petit écran et disposer vous aussi d'un écran auxiliaire.\
L'usage conseillé est d'afficher la page tableau de bord sur le grand écran (car cette page n'existe pas sur le petit) et n'importe quelle autre page sur l'écran du ToM standard, par exemple pour surveiller les données du moteur.\
Cela fonctionne avec la version d'origine du boîtier noir, à condition de passer à la dernière version du firmware. Pour brancher les deux écrans, en revanche, il vous faudra un adaptateur de commutation USB semblable à celui de l'image ci-dessous. Pour obtenir le **Twin ToM**, écrivez-moi simplement pour demander la mise à niveau : vous recevrez le grand écran ToM+ avec l'adaptateur illustré.

<figure>
<img src="figures/twintom_adapter.jpg" style="width:70.0%" />
<figcaption>Adaptateur double USB fourni pour le Twin ToM.</figcaption>
</figure>

Comme indiqué plus haut, le Twin ToM est compatible avec ToM+ mais nécessite un autre adaptateur, que vous recevrez avec le petit écran auxiliaire si vous me contactez par e-mail à **info.twizometer@gmail.com**.

# Présentation de l'interface utilisateur de base

## Liste des icônes et de leur signification {#sec:icon_list}

L'interface utilisateur (UI) de ToM est vraiment intuitive et facile à utiliser, et chaque donnée est représentée par une icône spécifique qui rappelle généralement à quoi cette donnée peut servir. Voici la liste de toutes les icônes que vous pouvez trouver sur le ToM, avec leur signification.

### Icônes des pages {#sec:page_icon_list}

Les icônes des pages sont celles que vous trouvez sur la ligne du bas de l'écran ToM+. Elles servent à passer d'une page à l'autre. Depuis la dernière mise à jour, elles ont un nouvel aspect métallique en 3D.

::: tcolorbox
![image](icons/BatteryV2.png){height="8mm"} **Page batterie**\
Affiche les principales valeurs de la batterie.
:::

::: tcolorbox
![image](icons/Motor.png){height="8mm"} **Page moteur**\
Affiche les principales valeurs du moteur.
:::

::: tcolorbox
![image](icons/BatteryInfo2.png){height="8mm"} **Page infos batterie**\
Affiche des informations détaillées sur les cellules de la batterie.
:::

::: tcolorbox
![image](icons/Alarm.PNG){height="8mm"} **Page journal des alarmes**\
Affiche la liste des dernières alarmes déclenchées et leurs détails.
:::

::: tcolorbox
![image](icons/Error.png){height="8mm"} **Page journal des erreurs**\
Affiche la liste des dernières erreurs et leurs détails.
:::

::: tcolorbox
![image](icons/TripLog.png){height="8mm"} **Page journal des trajets**\
Affiche la liste des derniers trajets et leurs détails.
:::

::: tcolorbox
![image](icons/Gyroscope.PNG){height="8mm"} **Page gyroscope**\
Affiche les principales valeurs du gyroscope et des informations diverses.
:::

::: tcolorbox
![image](icons/Street0Ok_v2.png){height="8mm"} **Page trajet**\
Affiche les principales valeurs du trajet sélectionné.
:::

::: tcolorbox
![image](icons/3Dots.PNG){height="8mm"} **Page des réglages**\
Affiche les différents réglages et options du ToM+.
:::

### Groupe batterie {#sec:item_numbers}

::: tcolorbox
![image](icons/BatterySoc.jpg){height="8mm"} **(1) État de charge, SOC (%)**\
L'état de charge actuel de la batterie.
:::

::: tcolorbox
![image](icons/BatterySoh.jpg){height="8mm"} **(2) État de santé, SOH (%)**\
L'état de santé actuel de la batterie.
:::

::: tcolorbox
![image](icons/BatteryKwh.jpg){height="8mm"} **(6) Capacité restante de la batterie ($kWh$)**\
L'énergie encore stockée dans la batterie.
:::

::: tcolorbox
![image](icons/BatteryA.jpg){height="8mm"} **(7) Courant instantané de la batterie ($A$)**\
Le courant qui traverse la batterie.
:::

::: tcolorbox
![image](icons/BatteryA_red.png){height="8mm"} **(7) Courant de recharge de la batterie ($A$)**\
Le courant de recharge produit par le freinage régénératif.
:::

::: tcolorbox
![image](icons/BatteryKw.png){height="8mm"} **(54) Puissance instantanée de la batterie ($kW$)**\
La puissance qui traverse la batterie.
:::

::: tcolorbox
![image](icons/Battery3_deg.jpg){height="8mm"} **(3) Température de la batterie (°C)**\
La température actuelle de la batterie.
:::

::: tcolorbox
![image](icons/BatteryV2.jpg){height="8mm"} **(25) Tension de la batterie ($V$)**\
La tension actuelle de la batterie de traction.
:::

::: tcolorbox
![image](icons/BatteryV.jpg){height="8mm"} **(39) Tension de la batterie 12V ($V$)**\
La tension actuelle de la batterie 12V.
:::

::: tcolorbox
![image](icons/BatteryDiff.png){height="8mm"} **(5) Écart min-max entre les cellules ($V$)**\
La différence entre la tension de cellule la plus basse et la plus haute.
:::

### Groupe charge

::: tcolorbox
![image](icons/CEta.png){height="8mm"} **(55) Temps de charge restant ($min$)**\
Le temps estimé avant que la batterie soit complètement chargée.
:::

::: tcolorbox
![image](icons/Charge_deg.png){height="8mm"} **(57) Température du chargeur (°C)**\
La température actuelle du chargeur.
:::

::: tcolorbox
![image](icons/ChargedKwh.png){height="8mm"} **(56) Énergie chargée ($kWh$)**\
La quantité d'énergie chargée dans la batterie.
:::

::: tcolorbox
![image](icons/ChargeKwh.png){height="8mm"} **(58) Puissance de charge instantanée ($kW$)**\
La puissance actuellement fournie à la batterie.
:::

### Groupe moteur

::: tcolorbox
![image](icons/MotoRPM2.jpg){height="8mm"} **(8) Régime moteur ($rpm$)**\
Le nombre actuel de tours par minute du moteur.
:::

::: tcolorbox
![image](icons/MotorNm.jpg){height="8mm"} **(9) Couple moteur ($Nm$)**\
Le couple actuellement produit par le moteur.
:::

::: tcolorbox
![image](icons/Motor_deg2.jpg){height="8mm"} **(4) Température du moteur (°C)**\
La température actuelle du moteur.
:::

::: tcolorbox
![image](icons/Sev_deg.png){height="8mm"} **(45) Température du Sevcon (°C)**\
La température actuelle du contrôleur Sevcon.
:::

### Groupe connecteur d'extension

::: tcolorbox
![image](icons/Pin1.png){height="8mm"} **(40) Connecteur d'extension PIN1 ($0/1$)**\
L'état binaire de la broche PIN1 du connecteur d'extension.
:::

::: tcolorbox
![image](icons/Pin2.png){height="8mm"} **(41) Connecteur d'extension PIN2 ($0/1$)**\
L'état binaire de la broche PIN2 du connecteur d'extension.
:::

### Groupe gyroscope

::: tcolorbox
![image](icons/InclDx.PNG){height="8mm"} **(62) Gyroscope, axe X à droite (°)**\
L'angle actuel vers la droite selon l'axe X.
:::

::: tcolorbox
![image](icons/InclSx.PNG){height="8mm"} **(62) Gyroscope, axe X à gauche (°)**\
L'angle actuel vers la gauche selon l'axe X.
:::

::: tcolorbox
![image](icons/UphillTwizy.png){height="8mm"} **(63) Inclinaison frontale en montée (°)**\
L'angle de montée actuel, dans le sens de la marche.
:::

::: tcolorbox
![image](icons/DownhillTwizy.png){height="8mm"} **(63) Inclinaison frontale en descente (°)**\
L'angle de descente actuel, dans le sens de la marche.
:::

::: tcolorbox
![image](icons/GyroAcc.JPG){height="8mm"} **(61) Accélération mesurée par le gyroscope ($m/s^2$)**\
L'accélération actuelle de la voiture, mesurée par le gyroscope.
:::

::: tcolorbox
![image](icons/Gtemp.PNG){height="8mm"} **(60) Température du boîtier noir ToM+ (°C)**\
La température actuelle du boîtier noir ToM+.
:::

::: tcolorbox
![image](icons/Timer.PNG){height="8mm"} **(59) Temps écoulé ($min$)**\
Le temps écoulé depuis la mise sous tension.
:::

### Groupe trajet

::: tcolorbox
![image](icons/tKm.png){height="8mm"} **(46) Distance du trajet ($km$)**\
La distance parcourue pendant le trajet en cours.
:::

::: tcolorbox
![image](icons/tKmh.png){height="8mm"} **(53) Vitesse moyenne du trajet ($km/h$)**\
La vitesse moyenne actuelle du trajet en cours.
:::

::: tcolorbox
![image](icons/tKmR.png){height="8mm"} **(47) Kilomètres restants du trajet ($km$)**\
L'autonomie restante avec la consommation du trajet en cours.
:::

::: tcolorbox
![image](icons/tkWh.png){height="8mm"} **(49) Consommation totale d'énergie du trajet ($kWh$)**\
La consommation totale d'énergie du trajet en cours.
:::

::: tcolorbox
![image](icons/tkWh100.png){height="8mm"} **(50) Consommation d'énergie du trajet aux 100 kilomètres ($kWh/100km$)**\
La consommation d'énergie actuelle aux 100 kilomètres pendant le trajet en cours.
:::

::: tcolorbox
![image](icons/tkWh1min.png){height="8mm"} **(52) Consommation d'énergie du trajet par minute ($kWh/min$)**\
La consommation d'énergie actuelle par minute pendant le trajet en cours.
:::

::: tcolorbox
![image](icons/tTimer.png){height="8mm"} **(48) Durée du trajet ($min$)**\
Le temps écoulé pendant le trajet en cours.
:::

::: tcolorbox
![image](icons/tUphill.png){height="8mm"} **(38) Pente moyenne en montée du trajet (°)**\
L'inclinaison moyenne en montée pendant le trajet en cours.
:::

::: tcolorbox
![image](icons/tDownhill.png){height="8mm"} **(38) Pente moyenne en descente du trajet (°)**\
L'inclinaison moyenne en descente pendant le trajet en cours.
:::

### Groupe tableau de bord

::: tcolorbox
![image](icons/ODO.png){height="8mm"} **(42) Compteur kilométrique ($km$)**\
La distance totale parcourue par le véhicule.
:::

::: tcolorbox
![image](icons/Kmh.png){height="8mm"} **Vitesse actuelle ($km/h$)**\
(44) La vitesse actuelle du véhicule.
:::

::: tcolorbox
![image](icons/KmhR.png){height="8mm"} **(43) Kilomètres restants ($km$)**\
L'autonomie restante calculée par le tableau de bord d'origine.
:::

::: tcolorbox
![image](icons/KmRCalc.PNG){height="8mm"} **(51) Kilomètres restants calculés ($km$)**\
L'autonomie restante calculée par le ToM+ avec une moyenne pondérée personnalisable.
:::

[]{#fig:calculated_kilometers_left label="fig:calculated_kilometers_left"}

## Page tableau de bord

Cette section explique la page tableau de bord, qui est la page principale du ToM+ et donc probablement celle que vous utiliserez le plus. Sur l'image ci-dessous, j'ai numéroté les parties les plus importantes et je vais expliquer chacune d'elles dans les paragraphes suivants.

<figure id="fig:dashboard_layout">
<img src="figures/dashboard_numbers.PNG" style="width:80.0%" />
<figcaption>Page tableau de bord avec les parties numérotées.</figcaption>
</figure>

**1**

:   Vitesse engagée du véhicule, qui est généralement affichée aussi sur le tableau de bord d'origine.

**2**

:   Une valeur au choix parmi le couple, la puissance consommée et le courant consommé, qui sert à remplir la barre de puissance décrite au point 6. Touchez la valeur pour passer d'une option à l'autre.

**3**

:   Icône d'erreur, affichée lorsqu'une erreur est présente.

**4**

:   Indique le trajet actif. Touchez l'icône pour ouvrir la page trajet.

**5**

:   Icônes MQTT et WiFi. Grisées lorsqu'elles sont déconnectées, en couleur lorsqu'elles sont connectées. Touchez les icônes pour lancer une nouvelle recherche WiFi ou une reconnexion MQTT.

**6**

:   Barre de puissance affichant la valeur choisie au point 2. À partir de la ligne centrale, la barre se remplit de gauche à droite lors de l'accélération, et de droite à gauche lors du freinage régénératif. La barre se remplit avec un dégradé de couleurs dans chaque sens, et les **valeurs maximale et minimale sont personnalisables** sur la page BigToM du serveur web.

**7**

:   Affiche la vitesse instantanée du véhicule. Vous pouvez choisir entre km/h et mph sur la page « Advanced Info and Settings » du serveur web.

**8**

:   Icône moteur : touchez-la pour ouvrir la page moteur.

**9**

:   Icône de batterie avec dégradé de couleurs : touchez-la pour ouvrir la page infos batterie.

**10**

:   Valeurs supplémentaires affichées : touchez l'icône pour passer de l'une à l'autre.

**11**

:   Affiche l'heure et la date ; touchez pour passer de l'une à l'autre.

**12**

:   Alerte de vitesse limite personnalisable (vert, jaune ou rouge) ; pour l'activer, voir la Section [4.4.14](#sec:web_btom_tom_sets){reference-type="ref" reference="sec:web_btom_tom_sets"}.

## Disposition des pages {#sec:main-layout}

La disposition peut être divisée en deux parties principales, que nous verrons en détail dans les deux paragraphes suivants. La première est l'affichage des données, qui permet de changer la donnée affichée au premier plan en la choisissant parmi celles de la barre latérale. La seconde est la barre d'icônes d'état, généralement en bas de la page. Les pages batterie, moteur, gyroscope et trajet partagent la même disposition, visible sur l'image.

<figure>
<img src="figures/engine_page.jpg" style="width:80.0%" />
<figcaption>Exemple de la disposition commune (la page moteur).</figcaption>
</figure>

Sur le côté gauche de l'écran, comme vous pouvez le voir sur la photo, se trouve une liste de quatre valeurs, regroupées dans une grille épurée. Chaque valeur est accompagnée de son unité de mesure et d'une petite icône, propre à chaque donnée ; elles sont toutes listées dans la Section [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"}. Au-dessus de la valeur se trouve une barre de progression orange qui indique à quel point la valeur est grande (ou petite) par rapport à sa valeur maximale (ou minimale).\
La zone droite de l'écran est occupée principalement par la donnée au premier plan (ou simplement donnée sélectionnée). Elle comporte une grande icône de Twizy entourée d'une barre de progression en arc qui a la même fonction que la petite barre décrite plus haut, à la seule différence qu'elle compte 32 graduations au lieu de 16. Aux extrémités de la barre de progression figurent la plage ou le multiplicateur de la valeur affichée au centre de la page, c'est-à-dire celle associée à l'icône située juste au-dessus.\
En bas se trouve une rangée d'icônes qui servent à passer d'une page à l'autre du ToM+. Les icônes sont les mêmes sur toutes les pages, et elles sont toutes listées dans la Section [3.1.1](#sec:page_icon_list){reference-type="ref" reference="sec:page_icon_list"}. Dans le coin supérieur gauche, une petite icône indique la vitesse engagée du véhicule. Si vous appuyez dessus, **vous revenez à la page tableau de bord** que nous venons de voir. Dans le coin supérieur droit se trouvent trois petits points qui, si vous appuyez dessus, ouvrent la page des réglages. Enfin, sur la longue ligne blanche en bas de l'écran, se trouve la barre d'état avec quelques icônes que nous verrons plus loin.

### Changer la donnée au premier plan

Changer la donnée affichée au premier plan est vraiment simple et intuitif. Il suffit de toucher l'icône de la donnée que vous voulez afficher au premier plan, et les valeurs s'échangent. Vous pouvez ainsi réorganiser aussi les données du côté gauche de l'écran, ce qui est très pratique si vous voulez avoir certaines données dans l'ordre de votre choix.

<figure>
<img src="figures/change_foreground.jpg" style="width:70.0%" />
<figcaption>Exemple de changement de la donnée au premier plan (sur la page moteur).</figcaption>
</figure>

Par exemple, sur l'image ci-dessus, l'utilisateur a touché l'icône du régime moteur, qui était affiché sur le côté gauche de l'écran. Les deux valeurs se sont échangées : le régime moteur est maintenant affiché au premier plan, et le SOC de la batterie dans la grille de gauche.

### Changer la page active

Pour changer la page active, touchez l'icône de la page voulue, située sur la ligne du bas de l'écran. L'icône devient orange et la nouvelle page s'affiche. Sur l'image, la page active est la page moteur.

<figure>
<img src="figures/changing_page.jpg" style="width:70.0%" />
<figcaption>Exemple de changement de la page active (sur la page moteur).</figcaption>
</figure>

Chacune de ces actions peut aussi être effectuée avec le bouton de la commande d'essuie-glace droite, ce qui est très pratique en conduisant, puisque vous gardez les yeux sur la route et les mains sur le volant. Le bouton permet de passer d'une page à l'autre, de changer la donnée au premier plan, et plus encore. Il est décrit en détail dans la Section [4.4.7.5](#sec:web_wiper_stalk){reference-type="ref" reference="sec:web_wiper_stalk"}.

### La barre d'icônes d'état {#sec:status_icon_bar}

Sous les boutons de changement de page vus au paragraphe précédent se trouve une longue ligne blanche qui affiche l'état de la connexion réseau, ainsi que le déclenchement des alarmes ou des erreurs. Au début de la ligne, comme on le voit sur l'image, se trouve une petite icône de Twizy avec un numéro : c'est un bouton qui vous emmène à la page trajet, présentée plus loin dans la Section [3.6](#sec:trip_page){reference-type="ref" reference="sec:trip_page"}. Voyons maintenant la barre d'icônes d'état.

<figure>
<img src="figures/status_icon_bar.jpg" style="width:70.0%" />
<figcaption>La barre d’icônes d’état.</figcaption>
</figure>

En partant de la droite de l'image, vous voyez un symbole d'onde bleue qui représente l'état de la connexion **Wi-Fi**. S'il est allumé et fixe comme ci-dessus, ToM est connecté à un réseau Wi-Fi, qui peut être un réseau public ou l'un de ceux de la liste que vous avez définie. Quand l'icône est grisée, ToM n'est connecté à aucun réseau et recherchera de nouveau des réseaux Wi-Fi après un délai d'attente de cinq minutes. Vous pouvez aussi forcer immédiatement une nouvelle recherche en touchant l'icône. Enfin, si l'icône clignote, ToM a effectué une recherche Wi-Fi, a trouvé un ou plusieurs réseaux et essaie de se connecter à l'un d'eux.\
L'icône suivante est un nuage violet contenant le texte **« MQTT »** et, comme vous l'avez deviné, elle représente l'état de la connexion **MQTT**. La position de cette icône est fixe et ne peut pas être modifiée, comme pour celle du Wi-Fi. Autre point commun avec l'icône précédente : elle peut être fixe ou grisée, avec le même code couleur.\
Vient ensuite l'icône d'erreur, un rectangle rouge contenant le texte **« ERR »**. Elle s'affiche lorsqu'une erreur est présente et disparaît lorsqu'il n'y a pas d'erreur.\
Enfin, il y a les icônes d'alarme, représentées par des étoiles de couleur. Les étoiles disponibles sont celles de l'image ; vous choisissez laquelle utiliser pour chaque alarme sur la page « Alarm triggers » du serveur web. Vous pouvez aussi y choisir de les faire clignoter ou non.

<figure id="fig:alarm_icons">
<img src="figures/alarm_icons.png" style="width:70.0%" />
<figcaption>Les icônes d’alarme.</figcaption>
</figure>

### Pop-ups

Sur ces pages, des pop-ups apparaissent selon les réglages faits sur la page « Alarm triggers » du serveur web. Il existe deux types principaux de pop-ups : le premier ne disparaît pas tant que vous ne l'avez pas remarqué et touché (ce type bloque tout le système et met en pause les valeurs de la grille de gauche ainsi que la valeur au premier plan). Sinon, si vous ne voulez pas être dérangé en conduisant, vous pouvez utiliser le second type de pop-up, conçu spécialement pour disparaître automatiquement au bout de 10 secondes.\
Voici un exemple du type de pop-up le plus simple, où l'icône d'avertissement entourée continue de clignoter. Comme vous le voyez, il se compose d'un cadre jaune au contour pointillé qui contient l'icône de la valeur et la valeur elle-même qui a déclenché l'alarme définie auparavant sur la page du serveur web (température moteur = 35°C).

<figure>
<img src="figures/pop-up.PNG" style="width:70.0%" />
<figcaption>Exemple de pop-up.</figcaption>
</figure>

## La page infos batterie

La page infos batterie vous donne des informations plus détaillées sur chaque cellule de la batterie. Comme vous le savez peut-être, les batteries standard du Twizy ont 14 cellules et un capteur de température commun pour chaque paire de cellules. Sur cette page, vous pouvez surveiller la tension et la température de chaque cellule, et avoir aussi une vue d'ensemble de la tension totale de la batterie. L'image montre son aspect habituel.

<figure>
<img src="figures/binfo_page.jpg" style="width:80.0%" />
<figcaption>La page infos batterie.</figcaption>
</figure>

### Vérifier la tension et la température

Comme le montre l'image ci-dessus, le côté gauche de la page comporte une ligne blanche en forme de batterie qui contient un petit tableau avec les tensions des sept premières cellules. Pour voir les tensions des cellules restantes, appuyez sur le symbole de flèche orange et blanc (celui entouré sur la photo suivante) et la grille affichera les valeurs suivantes.

Si vous appuyez de nouveau sur la même flèche, les données affichées changent encore et deviennent les températures des cellules, en degrés Celsius. La valeur au premier plan change aussi, comme l'indique l'icône au-dessus : elle affiche la température de toute la batterie, identique à celle de chaque cellule dans cet exemple. Reportez-vous à l'image ci-dessous pour voir le changement.

<figure>
<figure>
<img src="figures/binfo_page2.jpg" style="width:100.0%" />
<figcaption>Tensions des cellules restantes.</figcaption>
</figure>
<figure>
<img src="figures/binfo_page3.jpg" style="width:100.0%" />
<figcaption>Températures des cellules.</figcaption>
</figure>
<figcaption>Températures des cellules.</figcaption>
</figure>

### La page infos batterie condensée {#sec:condensed_binfo}

Un nouvel appui sur le même bouton vous mène à une page spéciale qui contient toutes les données vues au paragraphe précédent en une seule fois.

<figure>
<img src="figures/binfo_page_condensed.png" style="width:80.0%" />
<figcaption>La page infos batterie condensée.</figcaption>
</figure>

Sur la photo ci-dessus, vous voyez que l'écran est divisé en deux parties. La première est la même ligne blanche en forme de batterie, un peu plus grande pour contenir toutes les valeurs de tension et de température. La température figure entre les deux cellules qui partagent ce capteur. Sur le côté droit de la page, vous voyez les valeurs qui étaient auparavant affichées au premier plan, c.-à-d. la tension totale et la température totale de la batterie. Le SOC figure aussi en première position, car il est toujours utile.\
Sur cette page, il n'y avait pas assez de place pour les boutons de changement de page, car il est plus important d'avoir les icônes d'état vues plus haut. Pour changer de page, appuyez sur le bouton de sortie dans le coin inférieur droit : vous arrivez alors sur une page qui dispose des commandes pour changer la page active.\
Une nouveauté importante de la dernière mise à jour est l'écart entre la cellule la plus basse et la plus haute en tension, représentées respectivement par un point bleu et un point rouge. Cette valeur est vraiment importante car elle indique si la batterie est en bonne santé ou non. Si l'écart est trop grand, cela signifie que la batterie est déséquilibrée, ce qui peut être le signe d'un problème. ToM+ affiche cette valeur sur la page infos batterie condensée, et vous pouvez aussi définir une alarme dans le serveur web pour être prévenu lorsque l'écart est trop grand.\
Dans les réglages, vous pouvez choisir si cette page batterie condensée s'affiche par défaut lorsque vous appuyez sur le bouton infos batterie. La procédure est décrite dans la Section [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"}. Si vous choisissez l'option qui inclut les quatre pages vues dans ce paragraphe, vous pouvez aussi appuyer sur la flèche depuis la page condensée pour revenir aux autres pages d'infos batterie.

## La page journal des alarmes {#sec:alarm_log}

Sur cette page, vous pouvez voir toutes les alarmes déclenchées, si vous en avez manqué une ou si vous les avez rendues silencieuses pour ne pas être dérangé en conduisant. Voyons à quoi elle ressemble.

<figure>
<img src="figures/alarm_page.jpg" style="width:80.0%" />
<figcaption>La page journal des alarmes en 3D.</figcaption>
</figure>

L'image montre un petit tableau contenant l'élément qui a déclenché l'alarme, avec son icône et sa valeur. J'ai aussi ajouté la date et l'heure (disponibles si ToM a été connecté à un réseau la première fois) pour savoir quand l'enregistrement a été ajouté à la liste.\
Sur les images suivantes (avec l'ancien design), la plupart des enregistrements concernent le SOC de la batterie, plus précisément lorsqu'il passe sous les 30%. Vous découvrirez comment définir vos propres alarmes sur le serveur web dans la Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}.

<figure>
<img src="figures/alarm_log_old1.png" style="width:70.0%" />
<figcaption>La page journal des alarmes en 3D.</figcaption>
</figure>

### Consulter les alarmes plus anciennes

Si vous voulez voir des alarmes plus anciennes, qui n'apparaissent pas parmi les sept premières de la liste, appuyez sur l'icône d'avertissement jaune en haut du tableau : les valeurs affichées sont alors remplacées par les plus anciennes. Vous pouvez le faire deux fois, car ToM peut mémoriser jusqu'à 21 alarmes et oublie les plus anciennes.

<figure>
<img src="figures/alarm_log_old2.png" style="width:100.0%" />
<figcaption>Changer les alarmes affichées.</figcaption>
</figure>

Comme vous le voyez sur ces deux photos de la page journal des alarmes, quand j'ai appuyé sur le bouton d'avertissement jaune entouré, les données affichées ont été remplacées par des plus anciennes, comme vous pouvez le constater en comparant les dates. Le compteur d'éléments à gauche a lui aussi changé (8--14).

### Supprimer une alarme {#sec:delete_log_record}

Si vous n'avez plus besoin d'un ou plusieurs enregistrements, vous pouvez les supprimer. Sélectionnez les enregistrements à effacer définitivement en appuyant sur leur date ou leur heure (une petite coche rouge apparaît à côté des enregistrements choisis). Appuyez ensuite sur l'icône de corbeille entourée en jaune sur la deuxième photo pour supprimer les enregistrements sélectionnés. Ces enregistrements disparaissent et sont remplacés par les suivants, ce qui décale toute la liste, comme vous le voyez sur la deuxième image.

<figure>
<img src="figures/alarm_log_old3.jpg" style="width:100.0%" />
<figcaption>Supprimer les alarmes sélectionnées.</figcaption>
</figure>

Sur cette page, il n'y a ni barre d'icônes d'état ni boutons de changement de page, car c'est plutôt une page de réglages qui n'a pas besoin de ces commandes. Pour en sortir, appuyez sur la flèche dans le coin inférieur droit : ToM vous ramène à la page que vous consultiez avant le journal des alarmes, et de là vous pouvez de nouveau changer la page active.

## La page trajet {#sec:trip_page}

Cette page enregistre les données d'un trajet *(un trajet correspond au temps entre le moment où vous commencez à rouler et celui où vous éteignez votre Twizy)*, puis vous laisse choisir de conserver ou d'effacer ces valeurs quand vous reprenez la route. Vous pouvez mémoriser simultanément jusqu'à cinq trajets. La disposition est la même que celle de la page principale ; les commandes pour changer l'ordre des valeurs ou la donnée au premier plan ont donc déjà été présentées dans la Section [3.3](#sec:main-layout){reference-type="ref" reference="sec:main-layout"}. Les paragraphes suivants expliquent comment réinitialiser un trajet et comment changer le trajet en cours.

<figure>
<img src="figures/trip_page_full.jpg" style="width:80.0%" />
<figcaption>La page trajet.</figcaption>
</figure>

### Changer le trajet en cours

Si vous voulez enregistrer les données dans un trajet précis, de 1 à 5, appuyez sur l'icône de trajet entourée en jaune sur l'image précédente. Au premier appui, vous arrivez au trajet n° 1, et des appuis successifs font défiler tous les trajets disponibles, pour choisir celui que vous voulez commencer ou poursuivre.\
Pour savoir dans quel trajet ToM enregistre actuellement, regardez le numéro orange dans l'icône de trajet. Une fois le trajet voulu choisi, vous pouvez aussi changer de page active si vous le souhaitez, sans perdre le trajet sélectionné, car ToM continue d'enregistrer les valeurs même si la page trajet n'est pas affichée.

### Désactiver l'enregistrement du trajet

Dans cet exemple, je suis sur la page moteur et j'enregistre les données dans le cinquième trajet, comme l'indique le petit numéro orange près de l'icône de trajet. Pour mettre l'enregistrement en pause, sur ToM+ **maintenez le bouton de trajet enfoncé pendant trois secondes** pendant qu'une autre page est active (dans cet exemple, la page batterie).\

<figure>
<figure>
<img src="figures/trip_page_on.jpg" style="width:100.0%" />
<figcaption>Enregistrement actif sur le trajet 5.</figcaption>
</figure>
<figure>
<img src="figures/trip_page_off.jpg" style="width:100.0%" />
<figcaption>Enregistrement du trajet en pause.</figcaption>
</figure>
<figcaption>Enregistrement du trajet en pause.</figcaption>
</figure>

Une fois le bouton relâché, ToM+ remplace le numéro dans la petite icône de trajet par un symbole de carte, pour vous indiquer qu'il n'enregistre plus de données (deuxième image). Quand vous voulez reprendre l'enregistrement, appuyez sur le bouton de trajet jusqu'à trouver le trajet voulu parmi ceux disponibles.

### Réinitialiser un trajet

Pour effacer les données d'un trajet précis, sélectionnez-le et **maintenez le bouton de trajet enfoncé pendant trois secondes**. Une fois le bouton relâché, toutes les valeurs du trajet sur la page doivent être réinitialisées (généralement à zéro). La différence avec l'action précédente est qu'ici les données du trajet sont effacées, alors que précédemment elles étaient seulement mises en pause. De plus, ici vous devez être sur la page trajet, alors que précédemment vous deviez être sur n'importe quelle autre page.

## La page historique des trajets {#sec:trip_history}

Cette page enregistre les données des vingt derniers trajets et sa disposition est la même que celle de la page journal des alarmes. Les valeurs ne sont mises à jour et enregistrées que lorsque le trajet sélectionné est le **numéro 5**.

### Accéder à la page historique des trajets

Cette page n'est pas accessible depuis la page principale, mais vous pouvez l'atteindre en **appuyant longuement sur l'icône du journal des alarmes** (c'est-à-dire la quatrième) sur la ligne du bas de l'écran, jusqu'à ce qu'elle change. En effet, la page historique des trajets n'est pas une page que vous utiliserez souvent ; elle a donc été masquée de la page principale pour gagner de la place, tout comme la page des erreurs. L'ordre des pages accessibles en **appuyant longuement sur l'icône du journal des alarmes** est donc : page journal des alarmes (Section [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"}) $\rightarrow$ page des erreurs (Section [3.8](#sec:error_page){reference-type="ref" reference="sec:error_page"}) $\rightarrow$ page historique des trajets $\rightarrow$ retour à la page journal des alarmes, chacune avec son icône. Au prochain démarrage de ToM+, la page historique des trajets sera la quatrième icône par défaut.\

<figure>
<img src="figures/enter_trip_log_page.jpg" style="width:80.0%" />
<figcaption>L’icône pour accéder à la page historique des trajets.</figcaption>
</figure>

### Commandes principales de la page historique des trajets

<figure>
<img src="figures/trip_history_page.jpg" style="width:80.0%" />
<figcaption>La page historique des trajets.</figcaption>
</figure>

Sur cette image, vous voyez les sept premiers trajets de la liste, avec leur date, leur heure et la distance parcourue. Vous pouvez facilement changer la donnée affichée sur chaque ligne en appuyant sur l'icône de la donnée, comme ci-dessous. L'affichage fait défiler la plupart des données de trajet disponibles, pour que vous choisissiez celle à afficher. Sur les images suivantes, vous voyez la même page avec la consommation d'énergie et la vitesse moyenne du trajet.

<figure>
<figure>
<img src="figures/trip_log_kwh.jpg" style="width:100.0%" />
<figcaption>Affichage de la consommation d’énergie du trajet.</figcaption>
</figure>
<figure>
<img src="figures/trip_log_kmh.jpg" style="width:100.0%" />
<figcaption>Affichage de la vitesse moyenne du trajet.</figcaption>
</figure>
<figcaption>Affichage de la vitesse moyenne du trajet.</figcaption>
</figure>

Sur le serveur web, vous pouvez toutes les voir en même temps ; nous en parlerons dans la Section [4.4.5](#sec:web_trip_history){reference-type="ref" reference="sec:web_trip_history"}.

## La page des erreurs {#sec:error_page}

Cette page ressemble à la page journal des alarmes et à la page historique des trajets, mais elle affiche les derniers codes d'erreur DTC survenus. Les commandes pour supprimer des enregistrements ou voir les plus anciens ont déjà été présentées dans la Section [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"}

### Accéder à la page des erreurs

Cette page n'est pas accessible depuis la page principale, mais vous pouvez l'atteindre en **appuyant longuement sur l'icône du journal des alarmes** (c'est-à-dire la quatrième) sur la ligne du bas de l'écran, jusqu'à ce qu'elle change. Comme nous l'avons vu, l'ordre des pages accessibles par un appui long sur l'icône du journal des alarmes est : page journal des alarmes (Section [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"}) $\rightarrow$ page des erreurs $\rightarrow$ page historique des trajets (Section [3.7](#sec:trip_history){reference-type="ref" reference="sec:trip_history"}) $\rightarrow$ retour à la page journal des alarmes, chacune avec son icône. Au prochain démarrage de ToM+, la page des erreurs sera la quatrième icône par défaut.\

<figure>
<figure>
<img src="figures/enter_error_page.jpg" style="width:100.0%" />
<figcaption>L’icône pour accéder à la page des erreurs.</figcaption>
</figure>
<figure>
<img src="figures/error_page.jpg" style="width:100.0%" />
<figcaption>Affichage de la page des erreurs.</figcaption>
</figure>
<figcaption>Affichage de la page des erreurs.</figcaption>
</figure>

### Commandes principales de la page des erreurs

Comme vous le voyez sur la deuxième image ci-dessus, la page des erreurs ressemble à la page journal des alarmes. Elle affiche la liste des 14 dernières erreurs survenues, avec le kilométrage (ODO), le numéro DTC, le numéro DF s'il est disponible et une icône représentative. Consultez la page correspondante du serveur web pour plus d'informations, comme le SOC, la vitesse et une brève description (Section [4.4.15](#sec:web_diagnostic){reference-type="ref" reference="sec:web_diagnostic"}).\
En appuyant sur l'icône d'erreur (entourée en jaune sur l'image), vous faites défiler les pages des erreurs enregistrées, 14 au total. La première page affiche les 7 dernières erreurs, la seconde les plus anciennes. Pour **supprimer les erreurs enregistrées**, à la fois sur cette page et dans la voiture, appuyez simplement sur l'icône de corbeille.\
Pour activer les numéros DF et les descriptions, reportez-vous à la Section [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"}. Si les numéros DF sont affichés (au lieu de *???*), vous pouvez appuyer sur ce numéro pour obtenir une **description supplémentaire** de l'erreur choisie. La septième ligne est remplacée par cette information supplémentaire ; appuyez dessus pour la masquer de nouveau.\
Comme sur d'autres pages, la place manquait pour les boutons de changement de page : appuyez donc sur le bouton de sortie dans le coin inférieur droit pour revenir à la page précédente, puis changez la page active si vous le souhaitez.

## La page de charge {#sec:charging_page}

Cette page ne s'affiche pas pendant la conduite et aucun bouton ne permet de l'ouvrir. Cela s'explique surtout par le fait que cet écran de charge apparaît automatiquement lorsque le Twizy est en charge.

Comme vous le voyez sur l'image, la disposition est la même que celle de la page tableau de bord. Le SOC actuel est affiché au centre, à la place de la vitesse.\
Une animation démarre aussi, plus ou moins rapide selon la puissance de charge. Sur la photo ci-dessous figurent aussi quelques données propres à la charge, que vous pouvez modifier dans les réglages, comme expliqué plus loin. Sur cette page, il n'y a pas de barre d'icônes d'état, mais vous avez toujours les icônes d'état du réseau dans le coin inférieur droit, car vous pouvez suivre les valeurs de charge même lorsque la voiture est éteinte. En effet, ToM+ s'allume automatiquement lorsque vous branchez votre Twizy sur une alimentation adaptée.

<figure>
<img src="figures/charging_page.jpg" style="width:80.0%" />
<figcaption>La page de charge.</figcaption>
</figure>

**1**

:   Énergie actuellement stockée dans la batterie, exprimée en $kWh$.

**2**

:   Une valeur au choix parmi le couple, la puissance consommée et le courant consommé, qui sert à remplir la partie bleue de la barre de puissance. Touchez la valeur pour passer d'une option à l'autre.

**3**

:   Puissance de charge actuelle, exprimée en $kW$, qui remplit le côté droit de la barre de puissance.

**4**

:   Affiche l'ETA, c'est-à-dire le temps estimé avant la fin de la charge.

**5**

:   Le SOC actuel, c'est-à-dire l'état de charge de la batterie, exprimé en %.

**6**

:   Valeurs supplémentaires affichées : touchez l'icône pour passer de l'une à l'autre.

**7**

:   Icônes MQTT et WiFi. Grisées lorsqu'elles sont déconnectées, en couleur lorsqu'elles sont connectées. Touchez les icônes pour lancer une nouvelle recherche WiFi ou une reconnexion MQTT.

**8**

:   Raccourci vers la page des réglages, pour accéder aux réglages avancés.

## La page des réglages {#sec:settings_page}

Pour rendre ToM encore plus personnalisable, voici la page des réglages, accessible en appuyant sur les trois points en haut à droite de n'importe quelle page principale. Vous pouvez y modifier facilement l'apparence de base de votre ToM.

<figure id="fig:settings_page">
<img src="figures/settings_page1.jpg" style="width:80.0%" />
<figcaption>La première page des réglages.</figcaption>
</figure>

La dernière ligne donne des informations sur votre ToM et affiche :

-   Le **numéro de série** de votre ToM dans le premier champ (masqué sur la figure ci-dessus)

-   La version du firmware du boîtier noir (ESP) (actuellement 2.4 sur la figure)

-   La version du firmware de l'écran tactile LCD (actuellement 2.4 sur la figure)

Vous pouvez passer à la dernière version du firmware comme expliqué dans la Section [5](#sec:update_procedure){reference-type="ref" reference="sec:update_procedure"}.

### Première page des réglages

Comme vous le voyez sur l'image ci-dessus, le bouton entouré en haut à droite indique sur quelle page de réglages vous vous trouvez. Ici, c'est la première, mais vous pouvez appuyer dessus pour passer à la deuxième. La première page concerne surtout l'apparence du ToM+, la seconde son comportement et quelques autres réglages avancés.

#### Personnaliser les valeurs des pages

Si vous voulez changer l'ordre des données affichées sur une page, ou même combiner des données de pages différentes, vous pouvez le faire dans la page des réglages, en suivant ces étapes.

<figure>
<img src="figures/settings_page1_values.jpg" style="width:80.0%" />
<figcaption>Personnaliser les valeurs des pages.</figcaption>
</figure>

En appuyant sur la première icône, vous faites défiler toutes les pages disponibles, dont les icônes ont été présentées dans la Section [3.1.1](#sec:page_icon_list){reference-type="ref" reference="sec:page_icon_list"}, et vous pouvez personnaliser les valeurs de la page choisie. Sur l'image ci-dessus, l'utilisateur a choisi la page gyroscope : les valeurs affichées à droite sont donc celles actuellement définies pour cette page.\
Chacune des cinq icônes sous l'en-tête **Displayed Data** peut être personnalisée simplement en la touchant, pour faire défiler toutes les données jusqu'à trouver celle voulue (signification des icônes expliquée dans la Section [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"}). Vous pouvez par exemple mettre aussi des données du moteur sur la page batterie, pour combiner les deux.\

<figure id="fig:icon_arrangement">
<img src="figures/settings_page1_matching.jpg" style="width:80.0%" />
<figcaption>Disposition des valeurs obtenue.</figcaption>
</figure>

Après avoir personnalisé les valeurs affichées, **n'oubliez pas d'enregistrer en appuyant sur le bouton de sortie**. La nouvelle configuration se présente comme sur la figure : la première donnée est celle affichée au premier plan au centre de la page, tandis que toutes les autres sont listées dans le tableau de gauche, dans l'ordre défini dans la page des réglages.

#### Choisir la page de démarrage

Vous pouvez choisir quelle page s'affiche en premier quand vous quittez la page tableau de bord. Pour cela, appuyez sur l'icône pour faire défiler toutes les pages disponibles jusqu'à trouver celle voulue. Notez que ce réglage est ignoré sur ToM+, car c'est toujours la page tableau de bord qui s'affiche au démarrage. Il ne fonctionne donc que pour le ToM standard.\
Sur l'image ci-dessous, l'utilisateur a choisi la page batterie : en quittant la page tableau de bord, ToM+ l'affichera donc en premier.\

<figure>
<img src="figures/settings_page1_bright.jpg" style="width:70.0%" />
<figcaption>Personnaliser la page de démarrage et la luminosité.</figcaption>
</figure>

#### Régler la luminosité de l'écran

Comme vous le voyez sur l'image ci-dessus, vous pouvez régler la luminosité de l'écran avec les boutons `-` et `+`. La luminosité va de 0 à 100% et le changement est appliqué immédiatement.\

#### Activer/désactiver la page de charge

ToM+ dispose d'une page dédiée qui affiche des données de charge plus détaillées (Section [3.9](#sec:charging_page){reference-type="ref" reference="sec:charging_page"}). Vous pouvez choisir de la garder activée (*croyez-moi, ça vaut le coup !*) ou de la désactiver.

Touchez ou faites glisser le bouton à gauche pour choisir entre ON et OFF. Lorsque le bouton coulissant est sur ON, ToM démarre et charge la page de charge quand votre Twizy est en charge ; sur OFF, il reste éteint pendant la charge. Pour enregistrer vos modifications, appuyez sur le bouton de sortie en bas à droite.\

<figure>
<img src="figures/settings_page1_charge.jpg" style="width:70.0%" />
<figcaption>Personnaliser la page de charge et les kWh de la batterie.</figcaption>
</figure>

#### Définir la capacité de votre batterie

Vous pouvez définir la capacité de votre batterie en kWh, ce qui est utile si votre Twizy a une batterie différente de celle d'origine. Cela aide ToM+ à calculer plus précisément l'autonomie restante. Vous pouvez ajuster la valeur par pas de 0,1 kWh avec les boutons `-` et `+`, et le changement est appliqué immédiatement. Veillez à **enregistrer votre nouvelle configuration** en appuyant sur le bouton de sortie en bas à droite.

#### Calibrer le module gyroscope

Si vous constatez que les données d'inclinaison du gyroscope semblent fausses, appuyez sur le bouton « CALIBRATE », qui lance un calibrage du gyroscope. Assurez-vous que votre Twizy est **sur une surface plane** avant cette opération, sinon vos données d'inclinaison seraient encore pires. La procédure est illustrée ci-dessous :

<figure>
<img src="figures/settings_page1_calibrate.jpg" style="width:70.0%" />
<figcaption>Calibrage du gyroscope.</figcaption>
</figure>

#### Changer le mode de la page batterie

Vous pouvez choisir d'afficher uniquement la page infos batterie condensée (Section [3.4.2](#sec:condensed_binfo){reference-type="ref" reference="sec:condensed_binfo"}) lorsque vous appuyez sur le bouton infos batterie, ou non.

Les deux options disponibles sont *'Condensed'* et *'Multiple'* ; vous passez de l'une à l'autre en appuyant sur le texte. Le changement est appliqué dès que vous appuyez sur le bouton de sortie en bas à droite. Le mode **Multiple** affiche les quatre pages batterie vues dans la Section [3.4.2](#sec:condensed_binfo){reference-type="ref" reference="sec:condensed_binfo"}, tandis que le mode **Condensed** n'affiche que la page condensée.\

### Deuxième page des réglages

Cette deuxième page des réglages regroupe des réglages avancés sur le processus de charge. Pour y accéder, appuyez sur le bouton entouré en haut à droite de la première page des réglages, et appuyez de nouveau dessus pour revenir à la première page des réglages.\

<figure>
<img src="figures/settings_page2.jpg" style="width:80.0%" />
<figcaption>Deuxième page des réglages.</figcaption>
</figure>

#### Changer le niveau de charge

Vous pouvez choisir le niveau de charge maximal de la batterie de votre Twizy, ce qui est utile si vous voulez limiter la puissance absorbée par la batterie pour prolonger sa durée de vie, ou pour d'autres raisons. Le niveau *'0'* signifie que le limiteur est désactivé, tandis que les niveaux *'1'* à *'7'* utilisent le niveau de charge correspondant, jusqu'au maximum disponible.

Pour augmenter ou diminuer le niveau, appuyez sur les boutons `-` et `+`. Le changement s'applique à la charge en cours si la voiture est déjà en charge, sinon à la prochaine charge.\

<figure>
<img src="figures/settings_page2_lvl.jpg" style="width:50.0%" />
<figcaption>Changer le niveau de charge.</figcaption>
</figure>

#### Commande manuelle de la broche PIN1 d'extension

Certains utilisateurs ont signalé qu'il serait utile de pouvoir commander manuellement la broche PIN1 d'extension, qui sert normalement à piloter un chargeur auxiliaire. Si nécessaire, vous pouvez donc commander manuellement la broche PIN1 avec le bouton ON/OFF. Le changement est appliqué dès que vous appuyez sur le bouton de sortie en bas à droite.\

<figure>
<img src="figures/settings_page2_stop.jpg" style="width:70.0%" />
<figcaption>Commande manuelle de la broche PIN1 et arrêt de la charge à un SOC donné.</figcaption>
</figure>

#### Arrêter la charge à un SOC donné

Vous pouvez choisir d'arrêter la charge à un SOC donné, ce qui est utile si vous voulez prolonger la durée de vie de la batterie. Vous pouvez régler la valeur de 0 à 100% avec les boutons `-` et `+`. Le changement s'applique à la charge en cours si la voiture est déjà en charge, sinon à la prochaine charge.\

#### Faire une charge aux paramètres maximaux

Vous pouvez lancer une charge sans limite de puissance ni de SOC, ce qui est utile de temps en temps pour équilibrer les cellules de la batterie. Appuyez sur le bouton pour lancer la charge aux paramètres maximaux ; elle s'applique à la charge en cours si la voiture est déjà en charge, sinon à la prochaine charge.\

<figure>
<img src="figures/settings_page2_max.jpg" style="width:70.0%" />
<figcaption>Charge aux paramètres maximaux et interruption de la charge.</figcaption>
</figure>

#### Interrompre la charge

Vous pouvez interrompre la charge, ce qui est utile si vous voulez l'arrêter immédiatement. Appuyez sur le bouton pour interrompre la charge ; l'arrêt est immédiat.\

### Le menu de droite

::: tcolorbox
![image](icons/SetupRed1.png){height="8mm"} **Page des réglages (1 ou 2)**\
Indique sur quelle page de réglages vous êtes. Touchez pour changer.
:::

::: tcolorbox
![image](icons/WifiBianco.PNG){height="8mm"} **Page des réglages WiFi**\
Passe à la page des réglages WiFi. (Section [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"})
:::

::: tcolorbox
![image](icons/MQTTbianco.PNG){height="8mm"} **Page des réglages MQTT**\
Passe à la page des réglages MQTT. (Section [4.2](#sec:MQTT){reference-type="ref" reference="sec:MQTT"})
:::

::: tcolorbox
![image](icons/ExitIcon2.png){height="8mm"} **Bouton enregistrer et quitter**\
Enregistre les modifications et revient à la dernière page.
:::

# Configurations avancées de ToM+

## La page des réglages WiFi {#sec:wifi_settings}

Depuis la deuxième version du firmware, votre ToM+ peut se connecter à Internet grâce à un module Wi-Fi intégré. Vous pouvez ainsi consulter les données de votre Twizy en temps réel, en combinaison avec le protocole MQTT, présenté dans la Section [4.2](#sec:MQTT){reference-type="ref" reference="sec:MQTT"}.\

<figure>
<img src="figures/wifi_settings_3d.png" style="width:80.0%" />
<figcaption>La page des réglages WiFi.</figcaption>
</figure>

La page mémorise jusqu'à quatre profils de connexion, pour que ToM+ soit connecté à Internet quand vous êtes chez vous, au travail ou dans un lieu public avec un Wi-Fi gratuit.\
De plus, ToM+ dispose d'une interface web sur laquelle vous pouvez suivre les données en temps réel ou personnaliser vos réglages beaucoup plus facilement. Voyons maintenant pourquoi cela vaut la peine...

### Les avantages du WiFi de ToM+

Depuis la deuxième version du firmware, votre ToM+ peut se connecter à Internet grâce à un module Wi-Fi intégré, ce qui débloque beaucoup plus de fonctions qu'avant. Vous pouvez désormais consulter les données de votre Twizy à distance sur votre smartphone !\
Vous n'aurez plus besoin de vérifier vous-même l'état de charge de votre Twizy, car cette nouvelle fonction publie les données de charge directement sur votre smartphone, et elles restent protégées et privées. Il suffit d'un peu de configuration MQTT.\

-   Fini les vérifications constantes de l'état de charge de votre Twizy !

-   De nombreuses possibilités pour intégrer votre Twizy dans un système IoT basé sur MQTT

-   Le Wi-Fi n'a que peu d'effet sur la consommation électrique et sur les performances de ToM

-   Une nouvelle page web avec les données du Twizy en temps réel et des réglages ToM faciles à utiliser

### Ajouter un profil de connexion WiFi {#sec:add_wifi_profile}

Sur cette nouvelle page de réglages se trouve un petit tableau de quatre lignes et deux colonnes. La première colonne contient le **SSID** (c.-à-d. le nom) du réseau auquel vous voulez vous connecter. Pour être clair, c'est celui que vous voyez sur votre téléphone ou votre ordinateur portable. Il peut être alphanumérique et il tient compte de la casse (les majuscules comptent, veillez donc à bien l'écrire !). La deuxième colonne, sous l'en-tête **« KEY »**, est destinée au mot de passe Wi-Fi.\
Quand vous touchez une cellule du tableau, SSID ou mot de passe, ToM+ ouvre une page clavier où vous pouvez saisir vos données. Appuyer sur OK confirme la saisie et vous ramène à la page des réglages Wi-Fi. Nous verrons la page clavier dans la Section [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"}.\
Vous pouvez désormais définir **quatre profils de connexion différents**, avec quatre couples SSID et mot de passe. Si vous ne définissez aucun profil mais que les curseurs Wi-Fi sont activés, ToM+ effectue quand même une recherche Wi-Fi toutes les deux minutes pour trouver des réseaux publics sans mot de passe, puis essaie de s'y connecter. Appuyez sur le **bouton flèche en bas à droite pour enregistrer**.\
Le quatrième profil de connexion WiFi est particulier, car le champ **« KEY 4 »** sert à la fois de champ de mot de passe normal pour le dernier SSID et à changer le mot de passe par défaut du serveur web, comme expliqué dans la Section [4.4.3](#sec:web_change_password){reference-type="ref" reference="sec:web_change_password"}.

De plus, vous pouvez saisir dans ce champ des codes spéciaux pour effectuer certains réglages secrets. Ces codes tiennent compte de la casse et, s'ils sont écrits correctement, ne modifient pas votre champ **« KEY 4 »**, car ToM+ les utilise uniquement comme commandes. Vous pouvez taper **GIVE_ME_DF!** (exactement comme écrit ici, avec les tirets bas et le point d'exclamation) pour *afficher la numérotation DF des erreurs et leur description*, à la fois sur l'écran et dans l'interface web.\
**ATTENTION !** Les commandes ne sont exécutées par ToM+ que si elles sont saisies sur cette page des réglages WiFi, et non dans l'interface web présentée plus loin. De plus, comme l'origine des numéros DF n'est pas claire, l'activation de cette fonction relève de votre choix et de votre responsabilité.

### Vérifier la connexion WiFi {#sec:check_wifi_connection}

Vérifier si votre ToM+ est connecté à Internet en Wi-Fi est très simple. Sur toutes les pages se trouve l'icône WiFi (présentée dans la Section [3.3.3](#sec:status_icon_bar){reference-type="ref" reference="sec:status_icon_bar"}), qui indique son état.

::: tcolorbox
![image](icons/Tray_WiFiOff.png){height="8mm"} **WiFi désactivé**\
ToM+ n'est pas connecté et ne publie aucune donnée.
:::

::: tcolorbox
![image](icons/Tray_WiFi.png){height="8mm"} **WiFi activé**\
ToM+ est connecté et publie les données si MQTT est connecté.
:::

::: tcolorbox
![image](icons/Tray_WiFi.png){height="8mm"} **Recherche WiFi en cours**\
Si l'icône clignote, ToM+ recherche les réseaux Wi-Fi disponibles.
:::

Pour savoir plus précisément si votre ToM+ est connecté à un réseau, vous pouvez consulter les champs supplémentaires en bas à droite de la page des réglages Wi-Fi, comme le montre l'image ci-dessous.

<figure id="fig:wifi_bottom_line">
<img src="figures/wifi_bottom_line.png" style="width:70.0%" />
<figcaption>Les informations en bas de la page WiFi.</figcaption>
</figure>

Comme on le voit, quand ToM+ est connecté à un réseau, une adresse IP est affichée (ici **10.24.126.204**). C'est l'adresse obtenue par ToM+ pour se connecter à Internet. Si ce champ contient une suite de quatre nombres (de 0 à 255) séparés par des points, le Wi-Fi est connecté ; sinon, il reste vide.

Touchez-le pour afficher l'adresse MAC de ToM+, et touchez-le de nouveau pour voir à quel SSID (nom du réseau) ToM+ est connecté. Nous verrons plus loin, dans la Section [4.4.2](#sec:web_server_access){reference-type="ref" reference="sec:web_server_access"}, d'autres fonctions intéressantes qui utilisent l'adresse IP de ToM+.

### Activer/désactiver les fonctions WiFi {#sec:enable_disable_wifi}

En bas de la page des réglages Wi-Fi se trouvent deux boutons coulissants. Pour passer de ON à OFF, il suffit de les toucher ou de les faire glisser. Voyons à quoi servent ces deux curseurs.\
Le premier sert à désactiver le **Wi-Fi pendant la charge**. Votre ToM+ est alors complètement hors ligne, et vous ne pourrez plus suivre les données de votre Twizy à distance tant que vous ne l'aurez pas réactivé. Dans cet état, l'icône d'état Wi-Fi est toujours grisée, comme indiqué dans la Section [4.1.3](#sec:check_wifi_connection){reference-type="ref" reference="sec:check_wifi_connection"}.\
Le second bouton coulissant active le **Wi-Fi pendant la conduite**. Votre ToM+ reste ainsi connecté à Internet même lorsque vous roulez avec votre Twizy. C'est utile si vous voulez publier des données en temps réel sur votre smartphone via MQTT. Cela permet aussi d'accéder à l'interface web en roulant, et votre ToM+ recherche également les réseaux Wi-Fi disponibles.\
Comme déjà indiqué, pour *enregistrer vos modifications*, vous devez appuyer sur le bouton flèche en bas à droite. Sinon, vos modifications seront perdues en quittant la page.

## La page des réglages MQTT {#sec:MQTT}

Si vous avez déjà lu la Section [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"} sur le Wi-Fi, vous savez sans doute maintenant que MQTT est nécessaire pour accéder à vos données à distance. Cette section vous montre comment le configurer correctement et comment l'interface de ToM+ gère ce protocole.

<figure>
<img src="figures/mqtt_settings_page.png" style="width:80.0%" />
<figcaption>La page des réglages MQTT.</figcaption>
</figure>

Quand ToM+ est connecté à Internet en Wi-Fi, MQTT peut être activé, et vous pouvez alors voir les données de votre Twizy en temps réel directement sur vos appareils. La page n'autorise qu'une seule configuration de serveur MQTT, pour garantir la **sécurité et la confidentialité des données**. Vous pouvez configurer ces paramètres à la fois sur ToM+ et sur sa page du serveur web (Section [4.4.6](#sec:web_network_settings){reference-type="ref" reference="sec:web_network_settings"}). Voyons maintenant ce qu'est MQTT et quels sont ses principaux avantages...

### MQTT en bref {#sec:brief_mqtt}

MQTT est l'un des protocoles les plus simples utilisés en informatique pour échanger de petites quantités de données, grâce à une **architecture client/serveur**. Cette méthode fait intervenir un ou plusieurs clients qui collectent généralement des données et veulent les stocker durablement et/ou faire des calculs.

Il faut donc un serveur qui traite les données de tous les clients en exécutant des tâches. Ce serveur s'appelle **broker MQTT**, ou simplement broker, et il est indispensable dans ce type d'architecture. Mais comment les clients et le serveur communiquent-ils entre eux ?\
La communication repose sur un principe de publication/abonnement (publish/subscribe). Certains clients collectent et publient des données : on les appelle **publishers**. Pendant ce temps, d'autres attendent que ces données soient envoyées : on les appelle **subscribers**. Le serveur broker se trouve au milieu : c'est l'intermédiaire sur lequel toutes les données des publishers sont stockées puis envoyées aux subscribers. Présentons maintenant les topics...\
Un **topic** est une suite de caractères alphanumériques, généralement liée à un sujet précis, qui sert à ranger (comme un conteneur) toutes les données relatives à ce sujet. Les topics permettent de garder et d'organiser de nombreuses données provenant de différents publishers sans mélanger ces informations. Alors, comment ToM+ utilise-t-il MQTT ?

### ToM+ et les communications MQTT

Maintenant que nous savons ce qu'est MQTT, voyons comment MQTT et le système ToM+ fonctionnent ensemble. ToM+ est un publisher, car il collecte et publie les données à jour du Twizy. L'application pour téléphone, elle, est le subscriber, car elle attend de recevoir les données que le Twizy vient de publier. Mais qui se trouve au milieu ? Le serveur broker.\
À moins d'avoir votre propre serveur broker (comme moi) ou d'en connaître déjà un, je vous explique comment configurer un serveur broker externe gratuit dans la Section [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}.

Combiner ToM+ avec le protocole MQTT peut donc être très puissant et, si vous aimez la domotique et les systèmes IoT, cela ouvre des possibilités infinies. Par exemple, vous pouvez créer votre propre subscriber qui réagira aux données publiées par ToM+.\

### Configurer un broker MQTT gratuit {#sec:free_broker}

*Avertissement* : prenez votre temps pour cette procédure, car les utilisateurs peu expérimentés peuvent avoir besoin de quelques minutes de plus, et pensez à **noter vos paramètres de configuration**.\
Choisissez d'abord votre fournisseur de broker MQTT. Je conseille personnellement Maqiatto, car il est gratuit, intuitif et facile à utiliser. Allons donc sur la page de tutoriel du site officiel : <https://www.maqiatto.com/examples>. Nous devrions voir une page comme celle-ci :

<figure>
<img src="figures/mqtt_step1.png" style="width:100.0%" />
<figcaption>Étape 1 : cliquer sur le bouton « CREATE ACCOUNT ».</figcaption>
</figure>

Comme l'indique le guide officiel, il faut un compte pour créer votre broker MQTT. Cliquons donc sur le bouton entouré **« Create Account »** en haut à droite et créons-en un. Vous serez redirigé vers cette page (<https://www.maqiatto.com/signup>), où vous devrez saisir vos données personnelles.

<figure>
<img src="figures/mqtt_step2.png" style="width:100.0%" />
<figcaption>Étape 2 : saisir vos données personnelles.</figcaption>
</figure>

Après avoir rempli tous les champs du formulaire, cliquez sur le bouton vert **« Signup »** et attendez que cette page s'affiche (<https://www.maqiatto.com/configure>), avec un message confirmant l'inscription, comme sur l'image ci-dessous :

<figure id="sec:free_broker_add_topics">
<img src="figures/mqtt_step3.png" style="width:100.0%" />
<figcaption>Étape 3 : ajouter les topics IN/OUT.</figcaption>
</figure>

Sur cette page, vous pouvez gérer vos topics disponibles (voir la Section [4.2.1](#sec:brief_mqtt){reference-type="ref" reference="sec:brief_mqtt"}) et en créer de nouveaux. Créons donc nos topics IN et OUT pour envoyer et recevoir les données de ToM. Comme on le voit, il y a un préfixe fixe (votre adresse e-mail), car les comptes gratuits ont cette limitation, mais ce n'est pas du tout un problème.\
Dans la zone de texte vide après le symbole « / », saisissons le nom que nous voulons donner à nos topics. Choisissez-le avec soin et veillez à ce qu'il soit clair et facile à retenir. Par exemple, j'appellerai le topic d'entrée **TOMin** et le topic de sortie **TOMout**, mais vous pouvez choisir le nom que vous préférez.\
Pour le premier topic, tapez **TOMin** et cliquez sur le bouton bleu **« + Add Topic »**, comme je l'ai fait ci-dessus. Si l'opération réussit, un message vert s'affiche : **« Topic was added for this user »**, et un nouvel élément apparaît dans la liste *« Available Topics »*, vide jusque-là. Répétez maintenant la procédure pour le topic **TOMout** et vérifiez de nouveau qu'il a bien été créé. Avant cette procédure, la liste *« Available Topics »* était vide ; maintenant, nous voyons nos deux topics dans la liste et pouvons les supprimer si nécessaire.

<figure>
<img src="figures/mqtt_step4.png" style="width:80.0%" />
<figcaption>Étape 4 : changer le mot de passe du broker.</figcaption>
</figure>

*Cette étape est conseillée mais facultative*. À ce stade, le mot de passe du broker est le même que celui de votre compte Maqiatto, ce qui n'est pas du tout sûr. Si vous ne voulez pas le changer ou si cela vous est égal, vous pouvez sauter cette étape et passer à la suivante.\
Prenons donc un peu de temps pour sécuriser le broker et le protéger des accès indésirables. La deuxième partie de cette page (<https://www.maqiatto.com/configure>) vous permet de changer le mot de passe de votre broker. Tapez simplement le nouveau dans le champ **« New MQTT Password »**, puis cliquez sur le bouton bleu **« Change Password »**.

Si tout se passe bien, un message vert s'affiche : **« Broker user password was updated »**. Le bouton de changement du nom d'utilisateur est grisé, car vous ne pouvez changer de nom d'utilisateur qu'avec un compte premium.

<figure>
<img src="figures/mqtt_step5.png" style="width:70.0%" />
<figcaption>Étape 5 : noter le numéro de port.</figcaption>
</figure>

Dans la dernière section de la page de configuration (<https://www.maqiatto.com/configure>) se trouvent les paramètres **« Port Management »**. Notez le port TCP MQTT, généralement **1883** (juste pour être sûr), car c'est le numéro de port standard bien connu du protocole MQTT sur Internet. Le broker MQTT est maintenant prêt à être utilisé et nous pouvons passer à l'étape suivante : configurer ToM+ avec les paramètres du broker.

### Connecter ToM+ au broker MQTT {#sec:mqtt_connection}

Maintenant que nous savons ce qu'est MQTT (Section [4.2.1](#sec:brief_mqtt){reference-type="ref" reference="sec:brief_mqtt"}) et que nous avons configuré notre broker personnel (Section [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}), voyons où, sur l'écran, nous pouvons connecter ToM+ à notre broker tout juste créé.

<figure>
<img src="figures/mqtt_connect1.png" style="width:80.0%" />
<figcaption>Paramètres de connexion au broker MQTT.</figcaption>
</figure>

Quand vous touchez un champ du tableau, ToM+ ouvre une page clavier où vous pouvez saisir vos données, comme pour les réglages Wi-Fi. Pour saisir des symboles ou des chiffres, appuyez sur le bouton **« 1/3 »** du clavier pour changer de jeu de caractères. En appuyant sur **OK**, vous confirmez la saisie et revenez à la page des réglages MQTT. Pour en savoir plus sur la page clavier, voir la Section [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"}. Si la valeur est trop longue pour le champ, le texte défile automatiquement.\
Il faut d'abord indiquer l'**adresse du broker**. Dans l'exemple, elle vaut *« maqiatto.com »*. C'est l'adresse du serveur broker que nous venons de créer dans la Section [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}.

Il faut ensuite indiquer le **numéro de port** sur lequel tourne le service MQTT. Sauf si vous l'avez modifié manuellement, le port MQTT est toujours *1883*.

Vient ensuite le champ **utilisateur** : c'est le nom d'utilisateur que ToM+ utilise pour s'authentifier lors de la connexion au broker. Comme le couple nom d'utilisateur/mot de passe vous est propre, il empêche les personnes non autorisées d'accéder à votre broker privé. Dans votre cas, l'utilisateur est l'adresse e-mail de votre compte Maqiatto, écrite sous la forme *youremail@example.com*.

Il faut ensuite indiquer le **mot de passe du broker**, qui peut être différent de celui de votre compte Maqiatto si vous avez choisi de le changer comme conseillé dans la Section [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}.

<figure>
<img src="figures/mqtt_connect2.png" style="width:80.0%" />
<figcaption>Paramètres de publication MQTT de ToM+.</figcaption>
</figure>

Configurons maintenant notre **topic OUT**, où ToM+ publiera les données du Twizy. Dans la Section [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}, nous avons créé un topic de sortie appelé TOMout, mais le nom complet du topic doit inclure aussi **votre adresse e-mail comme préfixe**, suivie du symbole « / » et du nom du topic « TOMout ». Dans l'exemple, il vaut *« youremail@gmail.com/TOMout »*.

Passons maintenant au **topic IN**, sur lequel ToM+ recevra les commandes MQTT. Comme pour le topic OUT, nous avons créé un topic d'entrée appelé TOMin, mais le nom complet du topic doit inclure aussi **votre adresse e-mail comme préfixe**, suivie du symbole « / » et du nom du topic « TOMin ». Dans l'exemple, il vaut *« youremail@gmail.com/TOMin »*.

Quand un publisher MQTT envoie un message au broker, sa connexion est authentifiée par le nom d'utilisateur et le mot de passe, mais il publie sous un alias que *vous pouvez choisir librement*. Il est important de ne pas mettre d'espaces dans le **Client ID** : seuls les caractères alphanumériques et les symboles sont autorisés. N'oubliez pas qu'il est conseillé de le garder simple et clair, comme dans l'exemple : *« TwizOMeter »*.

Le dernier paramètre est la **fréquence de publication**, c'est-à-dire le temps entre deux publications de ToM+. Elle s'exprime en millisecondes *(ms)* et peut être réglée sur n'importe quelle valeur supérieure à 1000ms (une seconde). La valeur par défaut est *5000 ms* (cinq secondes), un bon compromis entre fraîcheur des données et utilisation du réseau.\
Pour **enregistrer vos modifications**, appuyez sur le bouton flèche en bas à droite. Sinon, vos modifications seront perdues en quittant la page. ToM+ est maintenant prêt à publier et recevoir des données via le protocole MQTT.\

### Activer/désactiver les fonctions MQTT {#sec:enable_disable_mqtt}

Si vous voulez désactiver temporairement ou définitivement la publication des données via le protocole MQTT, touchez ou faites glisser le curseur de gauche appelé **« PUBLISH »** sur l'image ci-dessous. Dès lors, ToM+ ne publiera plus les données du Twizy via MQTT tant que vous ne l'aurez pas réactivé.

<figure>
<img src="figures/mqtt_connect3.png" style="width:80.0%" />
<figcaption>Les curseurs MQTT en bas de page.</figcaption>
</figure>

Le curseur de droite, sous **« SUBSCRIBE »**, permet à ToM+ de recevoir des commandes d'appareils externes publiées sur le topic IN indiqué. C'est utile si vous voulez commander via MQTT un appareil branché sur le connecteur d'extension de ToM+ (p. ex. une prise connectée pour démarrer/arrêter la charge à distance). Vous pouvez activer ou désactiver cette fonction à tout moment en touchant ou en faisant glisser le bouton.\

### Vérifier la connexion MQTT de ToM+

Près des deux boutons coulissants, une petite étiquette **« STATUS »** indique si la connexion MQTT fonctionne ou non. Quand ToM+ est connecté au broker MQTT indiqué, vous voyez le texte *« CONNECTED »*. En cas de problème avec la connexion au broker, ou si le Wi-Fi est désactivé comme nous l'avons vu dans la Section [4.1.4](#sec:enable_disable_wifi){reference-type="ref" reference="sec:enable_disable_wifi"}, MQTT ne fonctionne pas correctement et le message *« DISCONNECTED »* apparaît, comme sur l'image ci-dessous.

<figure>
<img src="figures/mqtt_status.png" style="width:80.0%" />
<figcaption>Le champ d’état MQTT.</figcaption>
</figure>

Vous pouvez d'ailleurs vérifier l'état de la connexion MQTT dans la barre d'icônes d'état (Section [3.3.3](#sec:status_icon_bar){reference-type="ref" reference="sec:status_icon_bar"}), où l'icône MQTT est violette si la connexion est établie, et grisée sinon.

Pour **enregistrer vos modifications**, appuyez sur le bouton flèche en bas à droite. Sinon, vos modifications seront perdues en quittant la page.\

## La page clavier {#sec:keyboard_page}

Quand vous touchez une cellule du tableau dans la page des réglages Wi-Fi ou MQTT, ToM+ ouvre une page clavier où vous pouvez saisir vos données. La page clavier est très intuitive et facile à utiliser. Vous pouvez passer d'un jeu de caractères à l'autre (il y en a trois) avec le bouton **« 1/3 »** en bas à gauche du clavier.

<figure>
<figure>
<img src="figures/keyboard_page1.jpg" style="width:100.0%" />
<figcaption>Premier jeu de caractères : lettres.</figcaption>
</figure>
<figure>
<img src="figures/keyboard_page1_caps.jpg" style="width:100.0%" />
<figcaption>Premier jeu de caractères : lettres majuscules.</figcaption>
</figure>
<figcaption>Premier jeu de caractères : lettres majuscules.</figcaption>
</figure>

Dans le **premier jeu de caractères**, vous pouvez taper des lettres minuscules ou majuscules en appuyant sur la touche majuscule entourée en jaune sur la première image. Ce que vous tapez apparaît dans le champ de texte au-dessus du clavier. Pour effacer un caractère, appuyez simplement sur la touche retour arrière.

<figure>
<figure>
<img src="figures/keyboard_page2.jpg" style="width:100.0%" />
<figcaption>Deuxième jeu de caractères : symboles.</figcaption>
</figure>
<figure>
<img src="figures/keyboard_page3.jpg" style="width:100.0%" />
<figcaption>Troisième jeu de caractères : chiffres et plus.</figcaption>
</figure>
<figcaption>Troisième jeu de caractères : chiffres et plus.</figcaption>
</figure>

Le **deuxième jeu de caractères** contient les symboles et le **troisième** les chiffres et d'autres caractères spéciaux. Pour passer au troisième jeu, appuyez simplement sur le bouton **« 2/3 »** en bas à gauche du clavier. Dans le troisième jeu, vous revenez au premier en appuyant sur le bouton **« 3/3 »**. Sur ces deux pages, la touche majuscule ne fait rien, car elle n'est pas nécessaire.\
Quand vous avez fini de taper, appuyez sur le bouton **OK** pour confirmer votre saisie et revenir à la page de réglages MQTT ou WiFi précédente, où le champ modifié sera mis à jour.

### Le clavier numérique seul

Dans certains champs, comme la fréquence de publication MQTT, seuls les chiffres sont autorisés. Dans ce cas, ToM+ ouvre une page de clavier numérique seul, comme le montre l'image ci-dessous.

<figure>
<img src="figures/keyboard_num_only.jpg" style="width:80.0%" />
<figcaption>Clavier numérique seul.</figcaption>
</figure>

Comme vous le voyez, la disposition est la même que celle du troisième jeu du clavier complet, mais limitée aux chiffres et à quelques caractères spéciaux. Vous remarquerez aussi que le bouton de changement de jeu n'est pas disponible, car il n'est pas utile ici. La touche retour arrière reste disponible pour effacer des caractères, et le **bouton OK** confirme votre saisie et revient à la page précédente.

## Le serveur web {#sec:web_server}

Le serveur web est une nouvelle fonction introduite avec la deuxième version du firmware. Il vous permet d'accéder à distance aux réglages et aux données de votre ToM+ depuis n'importe quel appareil doté d'un navigateur web, comme votre smartphone, votre tablette ou votre PC. C'est particulièrement utile pour gérer les réglages standard et **avancés** qui ne sont pas disponibles sur l'écran de ToM+.

De plus, le serveur web permet de configurer le **WiFi et MQTT** beaucoup plus facilement qu'avec l'écran de ToM+ et sa seule page clavier (Section [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"}).\

<figure>
<img src="figures/landing_page.png" style="width:46.0%" />
<figcaption>Page d’accueil du serveur web.</figcaption>
</figure>

### La page d'accueil

Sur la page d'accueil ci-dessus, vous voyez douze boutons qui donnent accès aux différentes pages du serveur web. Je vais donner ici un rapide aperçu des fonctions de chaque page, puis les paragraphes suivants les détailleront toutes. Dans cette section, les icônes ne servent que de repère visuel :\

::: tcolorbox
![image](icons/BatteryInfo2.png){height="8mm"} **Data monitor**\
Ici, vous suivez les données de votre Twizy en temps réel, organisées en tableaux comme sur les pages de l'écran ToM+ (Section [4.4.4](#sec:web_data_monitor){reference-type="ref" reference="sec:web_data_monitor"}).
:::

::: tcolorbox
![image](icons/Street0Ok_v2.png){height="8mm"} **Trip history**\
Ici, vous consultez les données de chaque trajet enregistré (1 à 5) et des vingt derniers trajets, comme sur l'écran ToM+ (Section [4.4.5](#sec:web_trip_history){reference-type="ref" reference="sec:web_trip_history"}).
:::

::: tcolorbox
![image](icons/Tray_WiFiOff.png){height="8mm"} **Network settings**\
Ici, vous configurez vos profils de connexion Wi-Fi et les paramètres du broker MQTT, comme sur l'écran ToM+ (Section [4.4.6](#sec:web_network_settings){reference-type="ref" reference="sec:web_network_settings"}).
:::

::: tcolorbox
![image](icons/Pin1.png){height="8mm"} **Expansion settings**\
Ici, vous configurez les broches du connecteur d'extension et choisissez le comportement du bouton de la commande d'essuie-glace droite (Section [4.4.7](#sec:web_expansion_settings){reference-type="ref" reference="sec:web_expansion_settings"}).
:::

::: tcolorbox
![image](icons/Alarm.PNG){height="8mm"} **Alarm Triggers**\
Ici, vous consultez ou définissez des alarmes basées sur les données de ToM+ et choisissez l'action à exécuter lorsqu'une alarme se déclenche (Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}).
:::

::: tcolorbox
![image](icons/Alarm.PNG){height="8mm"} **Alarms log**\
Ici, vous consultez et effacez l'historique des 21 dernières alarmes déclenchées, avec leurs détails comme la date et l'heure (Section [4.4.9](#sec:web_alarms_log){reference-type="ref" reference="sec:web_alarms_log"}).
:::

::: tcolorbox
![image](icons/Swap.png){height="8mm"} **OTA Update & Prefs**\
Ici, vous mettez à jour le firmware de ToM+ par OTA et sauvegardez/restaurez les préférences de votre ToM+ (Section [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"}).
:::

::: tcolorbox
![image](icons/Swap.png){height="8mm"} **Advanced Info & Sets**\
Ici, vous consultez des informations avancées sur la batterie de votre Twizy et configurez divers réglages (Section [4.4.11](#sec:web_advanced_info){reference-type="ref" reference="sec:web_advanced_info"}).
:::

::: tcolorbox
![image](icons/CEta.png){height="8mm"} **Charging Prefs & Log**\
Ici, vous définissez les préférences de charge, interrompez une charge en direct et consultez ou effacez les 15 derniers journaux de charge (Section [4.4.12](#sec:web_charging_prefs){reference-type="ref" reference="sec:web_charging_prefs"}).
:::

::: tcolorbox
![image](icons/Timer.PNG){height="8mm"} **Time & Date**\
Ici, vous réglez l'heure et la date de votre ToM+ et choisissez le fuseau horaire avec des chaînes POSIX TZ, ou synchronisez via le WiFi (Section [4.4.13](#sec:web_time_date){reference-type="ref" reference="sec:web_time_date"}).
:::

::: tcolorbox
![image](icons/Kmh.png){height="8mm"} **BigToM / ToM+ Sets**\
Ici, vous configurez certains paramètres du tableau de bord, comme l'échelle de la barre de puissance ou une limite de vitesse (Section [4.4.14](#sec:web_btom_tom_sets){reference-type="ref" reference="sec:web_btom_tom_sets"}).
:::

::: tcolorbox
![image](icons/Error.png){height="8mm"} **Diagnostic**\
Ici, vous consultez les numéros DTC/DF et les descriptions des erreurs de votre Twizy, et effacez les journaux si nécessaire (Section [4.4.15](#sec:web_diagnostic){reference-type="ref" reference="sec:web_diagnostic"}).
:::

### Accéder au serveur web {#sec:web_server_access}

ToM+ permet de se connecter à son serveur web de deux façons, toutes deux utiles dans des situations différentes. Avant de commencer, rappelons qu'une **adresse IP** est en fait le nom numérique de votre appareil sur un réseau (p. ex. *192.168.1.100*).

***Dans les deux cas, ToM+ doit être connecté à un réseau.*** Vérifiez donc que votre ToM+ a soit un profil Wi-Fi configuré comme expliqué dans la Section [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"}, soit qu'il est connecté à un réseau WiFi sans mot de passe. Pour vérifier si votre ToM+ est connecté, reportez-vous à la Section [4.1.3](#sec:check_wifi_connection){reference-type="ref" reference="sec:check_wifi_connection"}.\
**La première méthode, la plus simple**, consiste à utiliser le partage de connexion de votre téléphone sans mot de passe, pour que ToM+ s'y connecte sans configurer de profil WiFi. Ensuite, toujours sur votre téléphone, ouvrez Chrome ou Safari (ou n'importe quel navigateur) et tapez l'adresse IP de ToM+ (affichée comme sur la Figure [4.1](#fig:wifi_bottom_line){reference-type="ref" reference="fig:wifi_bottom_line"}).\
**La seconde méthode** ne fonctionne que si vous êtes assez près du Twizy, à portée du WiFi. Avec votre téléphone ou votre ordinateur portable, lancez une recherche WiFi puis cherchez le réseau *« ToM+ AP »*, *« Twiz o'Meter AP »* ou *« BigToM AP »*, selon votre modèle. Connectez-vous ensuite à ce réseau avec le **bon mot de passe**. Au départ, c'est le mot « pass » suivi du numéro de série de votre appareil (p. ex. *pass129777*). Le numéro de série se trouve dans la page des réglages, comme le montre la Figure [3.3](#fig:settings_page){reference-type="ref" reference="fig:settings_page"}. Vous pouvez ensuite le changer si vous le souhaitez, mais il n'existe aucun moyen de le récupérer (voir la Section [4.4.3](#sec:web_change_password){reference-type="ref" reference="sec:web_change_password"}). Une fois connecté au point d'accès de ToM+, tapez dans n'importe quel navigateur son adresse IP fixe : **192.188.1.188**.

### Changer le mot de passe du serveur web {#sec:web_change_password}

Pour changer le mot de passe du serveur web, allez sur la page des réglages WiFi de l'écran (Section [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"}) et touchez le champ **« KEY 4 »**. La page clavier s'ouvre (Section [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"}) et vous pouvez y taper votre nouveau mot de passe. Ce mot de passe sert alors à la fois pour le point d'accès et pour le quatrième profil de connexion WiFi.

### La page Data monitor {#sec:web_data_monitor}

Comme indiqué en introduction, cette page liste toutes les données disponibles de ToM+, réparties en sept tableaux, chacun ne contenant que les données indiquées dans son en-tête. La répartition des données est la même que dans la Section [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"} et ne peut pas être modifiée.

Ces valeurs sont **mises à jour toutes les 10 secondes** et accompagnées de leur unité de mesure. Ne vous inquiétez pas pour votre vie privée : vos données voyagent dans une structure de paquets particulière, difficile à intercepter ou à déchiffrer. De plus, le serveur web n'utilise aucun service externe ni MQTT pour l'affichage, afin que vos données restent privées et sûres. La page est entièrement générée directement par le boîtier noir et ne subit aucun traitement supplémentaire.

<figure>
<img src="figures/monitor_page1.png" style="width:100.0%" />
<figcaption>Page Data monitor — tableaux du haut.</figcaption>
</figure>

Dans la seconde partie de la page se trouvent les trois derniers tableaux, qui contiennent les données du tableau de bord, celles du connecteur d'extension et, pour le dernier, toutes les tensions et températures des infos batterie. Appuyez sur le bouton vert **« HOME »** indiqué par la flèche rouge pour revenir à la page d'accueil.

<figure>
<img src="figures/monitor_page2.png" style="width:100.0%" />
<figcaption>Page Data monitor — tableaux du bas.</figcaption>
</figure>

### La page Trip history {#sec:web_trip_history}

Elle contient les valeurs de la page trajet vue dans la Section [3.6](#sec:trip_page){reference-type="ref" reference="sec:trip_page"}. Elle peut stocker jusqu'à 5 ensembles de données différents et, même si l'écran n'affiche qu'une partie des données, la page du serveur web les affiche toutes. Le premier tableau présente les trajets, chacun sur cinq lignes ; les en-têtes de chaque enregistrement sont listés dans la Section [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"}.

<figure>
<img src="figures/trip_page1.png" style="width:100.0%" />
<figcaption>Page Trip history — données des trajets.</figcaption>
</figure>

Le second tableau présente les vingt derniers trajets (du plus récent au plus ancien), avec les mêmes en-têtes que le premier. Vous pouvez revenir à la page d'accueil avec le bouton vert **« HOME »** situé juste sous le second tableau.

<figure>
<img src="figures/trip_page2.png" style="width:100.0%" />
<figcaption>Page Trip history — historique des trajets.</figcaption>
</figure>

### La page Network settings {#sec:web_network_settings}

Cette page vous permet de configurer les profils Wi-Fi et le broker MQTT sans vous battre avec le clavier de l'écran ToM+. Elle est divisée en deux tableaux principaux, l'un pour le Wi-Fi (Section [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"}) et l'autre pour les réglages MQTT (Section [4.2](#sec:MQTT){reference-type="ref" reference="sec:MQTT"}).\
Comme on le voit sur l'image, le premier contient les quatre profils définis auparavant sur ToM+ ou, à défaut, leurs valeurs par défaut. Il en va de même pour les mots de passe, qui ne sont visibles que si vous appuyez sur le bouton « O » à côté de celui que vous voulez voir. Un nouvel appui masque le mot de passe. Vous pouvez aussi changer ici le mot de passe Wi-Fi du point d'accès (Section [4.4.3](#sec:web_change_password){reference-type="ref" reference="sec:web_change_password"}).

<figure>
<img src="figures/wifi_page1.png" style="width:100.0%" />
<figcaption>Page Network settings — tableau WiFi.</figcaption>
</figure>

Les deux cases à cocher ont la même fonction que les deux boutons coulissants de la page des réglages WiFi de ToM+. Pour savoir à quoi elles servent, reportez-vous à la Section [4.1.4](#sec:enable_disable_wifi){reference-type="ref" reference="sec:enable_disable_wifi"}. Après chaque modification, appuyez sur le bouton **« SAVE »** pour l'enregistrer, sinon elle sera perdue en quittant la page.

<figure>
<img src="figures/wifi_page3.png" style="width:100.0%" />
<figcaption>Page Network settings — tableau d’état WiFi.</figcaption>
</figure>

Si votre ToM+ est connecté à un réseau, un petit tableau apparaît sous celui que nous venons de voir, avec trois informations principales : le SSID, l'adresse IP de ToM+ et l'adresse MAC. Ces données figurent aussi sur l'écran ToM+, dans la page des réglages Wi-Fi, comme le montre la Figure [4.1](#fig:wifi_bottom_line){reference-type="ref" reference="fig:wifi_bottom_line"}.\
Le second tableau principal contient, lui, les réglages du broker MQTT, tels qu'ils ont été définis auparavant sur l'écran ToM+ ou, à défaut, les valeurs par défaut (*p. ex. « broker.address »*). Vous pouvez facilement les modifier à la main depuis cette page du serveur web, ce qui est bien plus confortable qu'avec le clavier de l'écran ToM+. Regardez sur l'image ci-dessous à quoi peut ressembler ce tableau une fois configuré.

<figure>
<img src="figures/wifi_page2.png" style="width:100.0%" />
<figcaption>Page Network settings — tableau MQTT.</figcaption>
</figure>

Les deux cases à cocher ont la même fonction que les deux boutons coulissants de la page des réglages MQTT de ToM+. Pour savoir à quoi elles servent, reportez-vous à la Section [4.2.5](#sec:enable_disable_mqtt){reference-type="ref" reference="sec:enable_disable_mqtt"}. Si votre ToM+ est connecté au broker MQTT, l'en-tête du tableau affiche le texte **« (CONNECTED!) »**.\
Après chaque modification, appuyez sur le bouton **« SAVE »** pour l'enregistrer, sinon elle sera perdue en quittant la page. En bas de cette page, indiqué par une flèche rouge sur l'image, se trouve le bouton vert **« HOME »** pour revenir à la page d'accueil.

### La page Expansion settings {#sec:web_expansion_settings}

Cette page contient la configuration des broches PIN1 et PIN2 du connecteur d'extension, ainsi que celle du bouton de la commande d'essuie-glace droite. Elle peut être très utile si vous aimez personnaliser et ajouter votre touche personnelle à votre ToM+. Le brochage du connecteur d'extension est illustré sur la Figure [1.2](#fig:expansion_pinout){reference-type="ref" reference="fig:expansion_pinout"}. Comme il s'agit de broches d'entrée/sortie à usage général, vous pouvez choisir le mode de chacune selon vos besoins.\
Si vous choisissez le mode **« INPUT »**, la ligne écoute le signal indiqué dans le champ suivant, ce qui peut être très utile pour définir une alarme très précise, mais nous en parlerons plus tard. Si au contraire vous choisissez le mode **« OUTPUT »**, ToM+ envoie le signal indiqué dans le champ suivant, HIGH (5V) ou LOW (0V), lorsqu'une alarme se déclenche. Comme dit plus haut, cela sera détaillé dans la Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}.\
Depuis les dernières versions du firmware, de nouveaux modes s'ajoutent à INPUT et OUTPUT pour les broches d'extension. Voyons-les :\

-   **IR CONTROLLER** : ce mode permet de commander ToM+ avec une télécommande infrarouge.

-   **KEY+ CONTROLLER** : ce mode permet de commander votre ToM+ avec une télécommande rotative sans fil. Pour ces deux premiers modes, un tableau de configuration supplémentaire apparaît.

-   **SERIAL TX** : permet de configurer une ligne série TX (pas encore implémenté).

-   **SERIAL RX** : permet de configurer une ligne série RX (pas encore implémenté).

-   **CTRL BUTTON** : ce mode permet d'utiliser le bouton de la commande d'essuie-glace droite comme bouton de commande par gestes de votre ToM+.

#### Mode OUTPUT standard

En mode **« OUTPUT »** comme en mode **« INPUT »**, il faut d'abord choisir entre *« Active High »* et *« Active Low »*. Quand une alarme se déclenche, un signal LOW/HIGH est envoyé sur la broche choisie comme sortie d'alarme (PIN1 ou PIN2).

Si vous choisissez *« Active High »*, le signal envoyé est HIGH (5V) ; au repos, la broche est maintenue à LOW (0V).

Si vous choisissez *« Active Low »*, le signal envoyé est LOW (0V) ; au repos, la broche est maintenue à HIGH (5V).

<figure>
<img src="figures/expansion_page1.png" style="width:100.0%" />
<figcaption>Page Expansion settings — tableau PIN1.</figcaption>
</figure>

Comme le montre l'image, en mode **« OUTPUT »**, vous pouvez aussi choisir le *« Output Type »*. C'est utile si vous avez un appareil de sortie très particulier qui demande une gestion allant au-delà du simple signal HIGH/LOW. Pour cela, vous choisissez dans une liste d'appareils de sortie déjà gérés, mise en évidence sur l'image ci-dessus.\
Après chaque modification, appuyez sur le bouton **« SAVE »** pour l'enregistrer, sinon elle sera perdue en quittant la page. Si vous avez une idée de nouvel appareil de sortie utile à la communauté, n'hésitez pas à me contacter.\

-   *« Normal »* : le mode OUTPUT standard, limité aux signaux HIGH/LOW.

-   *« Charger auxilliary fan »* : permet de commander un ventilateur auxiliaire. Il faut définir une alarme sur la température du chargeur avec un seuil. Ensuite, pendant la charge, si elle se déclenche, le ventilateur refroidit le chargeur et ne s'arrête que lorsque la température repasse sous le seuil choisi, avec une hystérésis fixe (même après la fin de la charge si nécessaire).

-   *« Reku break light »* : permet de brancher une carte relais qui commande le feu stop, pour l'allumer en mode régénération. C'est particulièrement utile si votre Twizy est modifié pour augmenter la puissance de régénération.

-   *« Auxilliary charger »* : permet de commander un chargeur auxiliaire avec une alarme sur le SOC ou sur la tension de la batterie. Vous pouvez brancher une carte relais qui active ou désactive un chargeur auxiliaire si nécessaire. Il ne s'allume qu'en mode charge, avec un petit délai fixe.

-   *« Motor fan »* : permet de commander un ventilateur moteur avec une alarme sur la température du moteur. Il fonctionne comme le ventilateur du chargeur, à la différence qu'il ne fonctionne qu'en roulant.

#### Mode INPUT standard

Comme le montre l'image ci-dessous, en mode **« INPUT »**, aucun tableau supplémentaire n'apparaît. Ce mode repose largement sur la configuration et le déclenchement des alarmes ; reportez-vous donc à la Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}. Nous avons choisi le mode **« INPUT »** dans le second tableau, qui fonctionne de la même façon mais concerne la broche PIN2 du connecteur d'extension.

Après chaque modification, appuyez sur le bouton **« SAVE »** pour l'enregistrer, sinon elle sera perdue en quittant la page.

<figure>
<img src="figures/expansion_page3.png" style="width:100.0%" />
<figcaption>Page Expansion settings — tableau PIN2.</figcaption>
</figure>

#### Mode IR CONTROLLER

Il vous faut d'abord un récepteur IR (un capteur ou un module comme celui de la première image), à brancher sur l'une des broches du connecteur d'extension. Ce mode est prévu pour une télécommande IR quelconque, mais celle que je conseille personnellement est celle de la deuxième image ci-dessous, conçue spécialement pour être fixée sur le volant.

<figure>
<figure>
<img src="figures/ir_receiver.jpg" style="width:100.0%" />
<figcaption>Module récepteur IR.</figcaption>
</figure>
<figure>
<img src="figures/ir_controller_photo.jpg" style="width:100.0%" />
<figcaption>Télécommande IR pour volant.</figcaption>
</figure>
<figcaption>Télécommande IR pour volant.</figcaption>
</figure>

Quand vous choisissez le mode **« IR CONTROLLER »** dans le tableau PIN1 ou PIN2, n'oubliez pas d'appuyer sur le bouton **« SAVE »** pour enregistrer. Une fois l'enregistrement fait, la page se recharge et un tableau supplémentaire apparaît en dessous, comme sur l'image ci-dessous.

<figure>
<img src="figures/ir_settings.png" style="width:80.0%" />
<figcaption>Page Expansion settings — tableau des réglages IR.</figcaption>
</figure>

Ce tableau vous aide à associer chaque bouton de la télécommande IR au code IR correspondant. En haut du tableau se trouve une petite zone de texte que vous pouvez utiliser comme **moniteur de réception des codes IR**, pour tester en temps réel les codes de votre télécommande après avoir branché le récepteur IR.\
Vous pouvez ainsi remplir les autres champs en conséquence. Le dernier est particulièrement important : c'est en fait le code que la télécommande envoie lorsque vous maintenez un bouton enfoncé. Ensuite, n'oubliez pas d'appuyer sur le bouton **« SAVE »** pour enregistrer, sinon vos modifications seront perdues en quittant la page. Enfin, un bouton pratique **« Default »** se trouve à côté, pour annuler facilement vos modifications si nécessaire.

#### Mode KEY+ CONTROLLER

Ce mode ressemble beaucoup à celui que nous venons de voir, mais il est prévu pour un autre type de télécommande (celle de l'image ci-dessous). C'est une commande rotative sans fil pour autoradio, qui effectue différentes actions selon la vitesse à laquelle vous tournez l'anneau extérieur. Et bien sûr, elle a aussi quelques boutons dans sa partie centrale.\

<figure>
<img src="figures/keyp_controller.jpg" style="width:40.0%" />
<figcaption>Commande rotative sans fil Bluetooth.</figcaption>
</figure>

Quand vous choisissez le mode **« KEY+ CONTROLLER »** dans le tableau PIN1 ou PIN2, n'oubliez pas d'appuyer sur le bouton **« SAVE »** pour enregistrer. Une fois l'enregistrement fait, la page se recharge et un tableau supplémentaire apparaît en dessous, comme sur l'image ci-dessous.

<figure>
<img src="figures/keyp_settings.png" style="width:80.0%" />
<figcaption>Page Expansion settings — tableau des réglages KEY+.</figcaption>
</figure>

Il fonctionne comme le tableau des réglages IR. La principale différence tient à ce que ToM+ lit sur le connecteur d'extension : ce n'est plus un code IR, mais une tension.

L'image ci-dessus montre les valeurs par défaut, de *0* à *3.3V*, écrites sans le point décimal. Par exemple, *018* signifie *0.18V* et *157* vaut *1.57V*, et ainsi de suite. ToM+ applique une tolérance de *0.05V* sur les valeurs d'entrée pour éviter les rebonds de tension.\
Ensuite, n'oubliez pas d'appuyer sur le bouton **« SAVE »** pour enregistrer, sinon vos modifications seront perdues en quittant la page. Enfin, un bouton pratique **« Default »** se trouve à côté, pour annuler facilement vos modifications si nécessaire.

#### Mode CTRL BUTTON {#sec:web_wiper_stalk}

Ce dernier tableau contient la configuration nécessaire au fonctionnement du **bouton de la commande d'essuie-glace** droite fourni (Figure [1.6](#fig:wiper_stalk_button){reference-type="ref" reference="fig:wiper_stalk_button"}). Ce bouton vous permet de naviguer dans toute l'interface de ToM+ sans utiliser l'écran tactile, avec ces trois **actions** principales : *« Browse items »*, *« Change page »*, *« Select-deselect »*. Pour cela, il existe trois types d'**appui sur le bouton** : *« Short »*, *« Medium »*, *« Long »*.\

<figure>
<img src="figures/expansion_page2.png" style="width:100.0%" />
<figcaption>Page Expansion settings — tableau du bouton d’essuie-glace.</figcaption>
</figure>

Dans la première partie de ce tableau, vous pouvez donc associer ces actions aux gestes que vous préférez.\

-   *« Browse items »* : déplace un petit repère blanc à côté de la donnée actuellement sélectionnée.

-   *« Change page »* : fait défiler les pages présentes dans la rotation.

-   *« Select-deselect »* : simule un appui sur la donnée sélectionnée (p. ex. la fait passer de l'arrière-plan au premier plan).\

Dans la seconde partie du tableau, vous pouvez choisir les **pages à ignorer** lorsque vous faites défiler les pages disponibles avec le geste *« Change page »*. Par exemple, si je ne veux pas voir la page infos batterie en faisant défiler avec le bouton, il me suffit de la décocher et elle est retirée de la rotation.\
Après chaque modification, appuyez sur le bouton **« SAVE »** pour l'enregistrer, sinon elle sera perdue en quittant la page. En bas de cette page, indiqué par une flèche rouge sur l'image, se trouve le bouton vert **« HOME »** pour revenir à la page d'accueil.

### La page Alarm triggers {#sec:web_alarm_triggers}

Quand il se passe quelque chose sur ToM+ et que vous voulez en être averti, vous pouvez choisir sur cette page comment et quand être notifié. Vous pouvez avoir jusqu'à **dix alarmes** actives en même temps, et TOM+ vérifie en permanence l'état de chaque condition. L'image montre le premier tableau, avec les alarmes actuellement actives.

<figure>
<img src="figures/alarm_page1.png" style="width:100.0%" />
<figcaption>Page des alarmes — tableau des alarmes existantes.</figcaption>
</figure>

Les en-têtes des colonnes sont en pratique les éléments de la condition que ToM+ surveille.\

-   **ITEM** : la donnée à vérifier, choisie dans la liste de la Section [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"}.

-   **CONDITION** : l'opérateur utilisé pour comparer les valeurs.

-   **VALUE** : un entier signé utilisé comme second terme de la comparaison.

-   **ACTION** : l'action exécutée quand l'alarme se déclenche. Voir le tableau suivant.

-   **SEND-MQTT** : un champ oui/non ; s'il est coché, un message est publié sur le topic MQTT.

-   **COMMAND** : une chaîne facultative envoyée comme commande supplémentaire.

 \
La première alarme vérifie la consommation de la batterie et active la broche PIN2 du connecteur d'extension si elle dépasse 35A. Dans cet exemple précis, elle sert à allumer le feu stop arrière quand la régénération suffit à ralentir le Twizy.\
La deuxième alarme vérifie le SOC de la batterie et affiche à l'écran une simple fenêtre pop-up signalant que le niveau de la batterie est inférieur à 30%. En cochant le champ *« Change page »*, j'ai ajouté une option qui demande à ToM+ d'envoyer un message MQTT quand cette alarme se déclenche.\
La troisième alarme vérifie le SOC de la batterie et, une fois la charge terminée, p. ex. à 97%, fait la même chose que la précédente, mais exécute en plus une commande. La commande *cmd/charge/Power 0* éteint une prise Wi-Fi Tasmota qui relie la prise du Twizy à la prise murale.

La colonne **« COMMAND »** est donc vraiment utile et vous permet d'intégrer votre ToM+ dans votre maison connectée. Reportez-vous à l'Annexe [7](#apx:tasmota){reference-type="ref" reference="apx:tasmota"} pour les configurations détaillées.\
Pour supprimer une alarme précise, il suffit d'appuyer sur le bouton **« Remove »** de sa dernière colonne.\

<figure>
<img src="figures/alarm_page2.png" style="width:100.0%" />
<figcaption>Page des alarmes — tableau d’ajout d’une alarme.</figcaption>
</figure>

Le second tableau vous permet d'ajouter une nouvelle alarme à la liste que nous venons de voir. Choisissez d'abord l'**ITEM** parmi toutes les données disponibles listées dans la Section [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"}. Dans cette liste déroulante, les éléments sont organisés comme dans la liste citée. Choisissez ensuite la **CONDITION**, c.-à-d. l'opérateur de comparaison, entre *« lower »*, *« greater »* ou *« equal »*. Vient ensuite la valeur de référence **VALUE**, un entier signé, terme de droite de la comparaison.\
Prenons le temps d'expliquer toutes les **ACTION**s possibles.\

-   *pop-up* : une fenêtre pop-up jaune indiquant la valeur de la donnée apparaît au centre de l'écran. Un appui suffit pour la masquer. Vous en voyez un exemple sur la première image ci-dessous.

-   *pop-up 10 sec* : une fenêtre pop-up jaune indiquant la valeur de la donnée reste à l'écran pendant dix secondes.

-   *silent* : aucune action visible : on l'utilise généralement pour publier uniquement des messages MQTT.

-   *icon x fix* : l'icône x (*où x peut valoir 2,3,4 ou 5*) s'allume. Voir la Figure [4.4](#fig:alarm_icons2){reference-type="ref" reference="fig:alarm_icons2"} pour les icônes d'alarme.

-   *icon x blink* : l'icône x (*où x peut valoir 2,3,4 ou 5*) se met à clignoter.

-   *pin1 active* : la broche PIN1 du connecteur d'extension est activée (LOW ou HIGH selon le niveau choisi dans la page Expansion settings, Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}).

-   *pin2 active* : la broche PIN2 du connecteur d'extension est activée. Dans cet exemple, PIN2 était en mode INPUT, elle est donc grisée, car elle ne peut pas exécuter une action OUTPUT.

 \

<figure id="fig:alarm_icons2">
<figure>
<img src="figures/pop-up.PNG" style="width:100.0%" />
<figcaption>Pop-up : température batterie &gt; 89°C.</figcaption>
</figure>
<figure id="fig:alarm_icons2">
<img src="figures/alarm_icons.png" style="width:100.0%" />
<figcaption>Icônes d’alarme (2,3,4 et 5).</figcaption>
</figure>
<figcaption>Icônes d’alarme (2,3,4 et 5).</figcaption>
</figure>

Le champ suivant est l'indicateur oui/non **SEND MQTT** : s'il est activé, ToM+ publie un message MQTT sur le topic de sortie MQTT configuré (p. ex. TOMout, voir Section [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"}) quand l'alarme se déclenche, comme notification supplémentaire. Enfin, il y a le champ texte **AUX CMD**, qui contient une commande supplémentaire à envoyer via MQTT à d'autres appareils connectés. À titre d'exemple, l'Annexe [7](#apx:tasmota){reference-type="ref" reference="apx:tasmota"} détaille la configuration d'une prise Tasmota.\
Enfin, ajoutez votre alarme en appuyant sur le bouton **« Add to list »**. La page se recharge automatiquement et l'alarme est ajoutée à la liste du premier tableau.

Appuyez sur le bouton vert **« HOME »** en bas de la page pour revenir à la page d'accueil.

### La page Alarms log {#sec:web_alarms_log}

Cette page conserve les 21 dernières alarmes déclenchées et remplit la même fonction que la page journal de ToM, présentée dans la Section [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"}. Vous pouvez aussi consulter et supprimer les enregistrements indésirables en appuyant sur le bouton **« Remove »** à côté de celui que vous voulez effacer définitivement (sur l'écran ToM+ aussi).\

<figure>
<img src="figures/alarm_log1.png" style="width:60.0%" />
<figcaption>Tableau de la page Alarms log.</figcaption>
</figure>

Le tableau contient bien sûr l'**ITEM** et la **VALUE** qui ont déclenché l'alarme. Il comporte aussi des champs avec la date et l'heure du déclenchement. Comme d'habitude, appuyez sur le bouton vert **« HOME »** en bas de la page pour revenir à la page d'accueil.

### La page OTA Update & Preferences {#sec:web_ota_update}

Cette page vous permet de **mettre à jour le firmware** à la volée depuis l'interface web, sans devoir vous battre avec l'outil de flashage comme dans les anciennes versions. Cette nouveauté fait gagner du temps et est bien plus conviviale : veillez donc à toujours avoir la dernière version du firmware installée, pour profiter des dernières fonctions et améliorations !

#### OTA Update

Le premier tableau donne quelques informations sur le firmware du boîtier noir : voyons ces valeurs. **ESP fw** est sans doute l'élément le plus important de la grille, car il indique la version actuellement installée et chargée sur la carte mère ESP.

Un autre champ utile est **S/N**, le numéro de série, que vous trouvez aussi sur ToM+, comme on l'a vu sur la Figure [3.3](#fig:settings_page){reference-type="ref" reference="fig:settings_page"}. La ligne suivante est un peu plus technique et concerne directement le mécanisme de mise à jour OTA (Over-The-Air). **Current ptn** et **Next ptn** désignent les adresses des partitions où le firmware est actuellement stocké et où il sera stocké pendant la mise à jour.\
Parfois, des correctifs du firmware, comme des corrections de bugs ou de petites choses, sont publiés sans changer le numéro de version (p. ex. 2.4). Dans ce cas, il peut être utile de savoir quel fichier binaire précis est installé ; les deux champs suivants contiennent donc son nom complet. Comme vous le voyez, il y a deux partitions principales de firmware, **Ota0** et **Ota1**, pour pouvoir installer deux versions différentes et passer de l'une à l'autre si nécessaire. Ici, le nom complet est *ESP32_Fw24_70_4error12* pour les deux.

Le dernier champ est le nom complet du firmware de la **Special partition**, un espace de stockage supplémentaire destiné aux logiciels tiers (p. ex. le logiciel de réglage Twizy-cfg). Pour en savoir plus sur le réglage de votre Twizy avec Twizy-cfg sur ToM+, reportez-vous à l'Annexe [6](#apx:tuning){reference-type="ref" reference="apx:tuning"}.

<figure>
<img src="figures/ota_page3.png" style="width:100.0%" />
<figcaption>Page OTA Update — tableau de mise à jour et d’infos.</figcaption>
</figure>

La seconde partie de ce tableau permet de mettre à jour le firmware ou de charger un logiciel tiers. Téléchargez d'abord le fichier binaire (extension .bin) que vous voulez installer sur ToM+. Appuyez ensuite sur le bouton **« Browse...»** et parcourez les dossiers de votre appareil jusqu'à trouver le fichier voulu.

S'il s'agit d'une *mise à jour standard de ToM+*, appuyez sur le bouton **« UPDATE »**. Pour suivre la mise à jour, une barre de progression orange apparaît en bas du tableau avec son pourcentage. À 100%, ToM+ redémarre pour appliquer les modifications.

S'il s'agit d'un *logiciel tiers*, cochez bien l'option *« Update to special partition »* et, seulement ensuite, appuyez sur le bouton **« UPDATE »**. Dès que la mise à jour est terminée, ToM+ redémarre et charge le firmware de la Special partition.\
Dans le tableau **« BOOT OPTIONS »**, en revanche, une fois les firmwares voulus chargés, vous pouvez passer de l'un à l'autre si nécessaire. Supposons que j'utilise le firmware ToM+ 2.4 et que je veuille faire un réglage avec le logiciel tiers Twizy-cfg ; les deux sont déjà chargés dans les bonnes partitions. Pour cela, j'appuie sur le bouton *« Reboot from special partition »* et j'attends que ToM+ redémarre, puis je suis l'Annexe [6](#apx:tuning){reference-type="ref" reference="apx:tuning"} pour la suite.\
Les boutons *« Reboot from Ota0 partition »* et *« Reboot from Ota1 partition »* servent à passer d'une version du firmware ToM+ à l'autre. Supposons que j'utilise le firmware ToM+ 2.4 mais que, pour une raison quelconque, je veuille revenir à la version 2.3 que j'avais avant. Pour cela, j'appuie sur le bouton correspondant pour redémarrer depuis Ota1 ou Ota0. ToM+ redémarre aussitôt et vous êtes déconnecté de l'interface web.

<figure>
<img src="figures/ota_boot.png" style="width:100.0%" />
<figcaption>Page OTA Update — tableau Boot options.</figcaption>
</figure>

Passons au suivant : le tableau **« LCD FIRMWARE UPDATE »** permet de faire aussi les mises à jour OTA de l'écran LCD. Fini les galères avec la carte microSD et le petit trou de l'écran.\
**ATTENTION :** comme indiqué dans le tableau, vous **NE DEVEZ PAS** fermer cette page web pendant la mise à jour : il est conseillé de désactiver votre économiseur d'écran pour éviter un échec. L'opération peut prendre plusieurs minutes selon la version du firmware, jusqu'à 10 minutes.\
C'est semblable à la mise à jour OTA du boîtier noir. Téléchargez donc d'abord le fichier (extension .tft) que vous voulez installer sur ToM+. Appuyez ensuite sur le bouton **« Browse...»** et parcourez les dossiers de votre appareil jusqu'à trouver le fichier voulu.

Si vous *mettez à jour l'écran principal*, appuyez sur le bouton **« UPDATE LCD »**. Pour suivre la mise à jour, la barre de progression bleue sous l'encadré d'avertissement indique les blocs copiés sur le LCD. À la fin, l'écran redémarre (pas le boîtier noir).

Si vous *mettez à jour l'écran jumeau*, cochez bien l'option *« Update AUX LCD »* et, seulement ensuite, appuyez sur le bouton **« UPDATE LCD »**. Dès que la mise à jour est terminée, l'écran LCD redémarre et charge le firmware voulu.

<figure>
<img src="figures/ota_lcd.png" style="width:100.0%" />
<figcaption>Page OTA Update — tableau de mise à jour du firmware LCD.</figcaption>
</figure>

#### Préférences et mise à niveau matérielle

La section suivante de la page web permet de gérer les préférences, qui comprennent les configurations WiFi et MQTT, la disposition des icônes des pages ToM+ et plus encore. Il est donc toujours conseillé de faire une **sauvegarde avant la mise à jour**, pour ne pas devoir saisir à nouveau vos mots de passe si une mise à jour échoue. Pour cela, appuyez sur le bouton **« BACKUP »** : un fichier nommé *prefs.ToM* est téléchargé sur votre appareil. Parfois, une fenêtre s'ouvre pour vous avertir que ce fichier a une extension inhabituelle ; appuyez sur *Keep* et téléchargez-le quand même.\
L'opération inverse est tout aussi simple. Appuyez sur le bouton **« Browse...»** et parcourez les dossiers de votre appareil jusqu'à trouver le fichier de préférences *prefs.ToM*. Pour appliquer les modifications, appuyez sur le bouton **« RESTORE »** : vous serez redirigé vers la page d'accueil en guise de confirmation.

<figure>
<img src="figures/prefs_page.png" style="width:100.0%" />
<figcaption>Page OTA Update — tableau de sauvegarde des préférences.</figcaption>
</figure>

Le tableau suivant concerne spécifiquement les utilisateurs d'anciennes versions de ToM qui ont reçu le mot de passe pour faire passer leur appareil à ToM+ sans changer le boîtier noir. Si c'est votre cas, saisissez le mot de passe dans le champ texte et appuyez sur le bouton **« UPGRADE »**. Désormais, votre ToM est enfin devenu un ToM+, profitez-en !

<figure>
<img src="figures/hw_upgrade.png" style="width:100.0%" />
<figcaption>Page OTA Update — tableau de mise à niveau matérielle.</figcaption>
</figure>

Appuyez sur le bouton vert **« HOME »** en bas du tableau pour revenir à la page d'accueil.

### La page Advanced Info & Settings {#sec:web_advanced_info}

Cette page regroupe divers réglages avancés qui, faute de place, ne sont pas disponibles dans les pages de réglages de l'écran ToM+ présentées dans la Section [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"}.\
Le premier indicateur, **« Disable Auto-dimming »**, peut être coché si vous ne voulez pas que l'écran LCD de ToM+ adapte sa luminosité à l'allumage des feux. Sinon, vous pouvez régler **« Dimming brightness (%) »**, exprimée en pourcentage (jusqu'à 100%), et choisir vous-même de combien la luminosité est réduite quand les feux sont allumés.

<figure>
<img src="figures/adv_sett_page1.png" style="width:100.0%" />
<figcaption>Page Advanced Info — tableau des réglages avancés.</figcaption>
</figure>

Vient ensuite la sous-section **Messages d'avertissement à l'extinction**, où vous pouvez choisir les rappels (*feux* et *frein à main*) et les informations (*erreurs système* et *limites de charge*) affichés dans la fenêtre d'extinction de ToM+. Elle ressemble à celle de l'image ci-dessous et vous signale, par exemple, que vous avez oublié de serrer le frein à main. Les deux dernières cases sont prévues pour un usage futur et ne sont pas encore implémentées.

<figure>
<img src="figures/pop-up_finale.png" style="width:50.0%" />
<figcaption>Message d’avertissement à l’extinction.</figcaption>
</figure>

Ensuite, il y a **« Secondary font colour »** avec un sélecteur de couleur, qui permet de changer la couleur de police secondaire sur l'écran ToM+.

Un autre indicateur disponible est **« Invert current value sign »**. S'il est coché, il affiche la consommation de courant sous forme d'entier signé au lieu de sa valeur absolue.\
Le petit groupe ci-dessous concerne la compatibilité de ToM+ avec le **Cheatzy**. Vous pouvez saisir votre **« Cheating factor »** multiplié par 10 : par exemple, 2.0 devient 20. Avec l'indicateur **« Cheat also Charge/Reku »**, vous pouvez aussi choisir si le Cheatzy est actif pendant la charge ou pendant le freinage régénératif. Ces réglages n'ont de sens que si le Cheatzy est branché et allumé ; sinon, ils risquent de fausser vos valeurs de courant.\
Il y a ensuite un autre indicateur : **« Increase thermal protection threshold »**, qui sert à relever de 15°C le seuil de sécurité de surchauffe de ToM+ pendant les saisons chaudes.

Les deux valeurs suivantes sont des réglages supplémentaires pour les **KM restants** calculés par ToM+, basés sur l'échantillonnage de la consommation récente. Vous pouvez régler ici la fréquence d'échantillonnage (par défaut : une fois par minute) dans **« Remaining KM sampling time (min) »** et le poids du dernier échantillon dans le calcul total (par défaut : 10%) dans **« Remaining KM sample weight (%) »**.\
Enfin, il y a l'indicateur **« Miles to Kilometers »**, utile quand votre BigToM a été fabriqué à partir d'un tableau de bord en miles, mais que vous voulez des km/h comme unité. S'il est activé, ToM+ fait la conversion pour vous.

N'oubliez pas d'**enregistrer vos modifications** en appuyant sur le bouton **« SAVE »** en bas de ce tableau. Sinon, vos modifications seront perdues en quittant la page.

<figure>
<img src="figures/adv_info.png" style="width:90.0%" />
<figcaption>Page Advanced Info — tableau des infos avancées.</figcaption>
</figure>

Le tableau ci-dessus contient des données sur votre batterie, comme la capacité stockée, le **SOH**, le **kilométrage de la batterie** et le total des kWh consommés, ainsi que sur les charges, comme le nombre de charges *totales*, *complètes* et *partielles* et la **puissance de charge maximale acceptée**.\

<figure>
<img src="figures/item_scroll.png" style="width:100.0%" />
<figcaption>Page Advanced Info — tableau de défilement des données.</figcaption>
</figure>

Ce dernier tableau est une fonction très particulière, introduite il y a quelques mises à jour, qui permet d'avoir des données qui changent dynamiquement dans les pages de votre choix. Elle s'applique aux pages *batterie*, *moteur*, *gyroscope*, *trajet* et *charge*, et vous choisissez laquelle avec le champ **« Page »**.

Vous pouvez ensuite choisir à quelle position les données de votre choix doivent défiler. Pour cela, utilisez le champ **« Position »** et choisissez dans la liste celle que vous préférez, en vous référant à la Figure [3.4](#fig:icon_arrangement){reference-type="ref" reference="fig:icon_arrangement"} pour la disposition.\
Le champ **« Freq »** est la fréquence de défilement, c'est-à-dire combien de temps chaque donnée reste à cette position avant de passer à la suivante. Comme vous pouvez le voir, il est précisé entre parenthèses que la valeur est multipliée par *5 secondes*. Cela signifie que la valeur *1* donne une fréquence de *5 secondes*, la valeur *2* une fréquence de *10 secondes*, et ainsi de suite.

Le plus important est de choisir les données à faire défiler : vous pouvez en sélectionner jusqu'à dix. Dans les zones de texte **« Scrolling items »**, saisissez les numéros des données voulues (p. ex. 59 ou 48), un par zone, en vous référant aux numéros entre parenthèses de la liste de la Section [3.1.2](#sec:item_numbers){reference-type="ref" reference="sec:item_numbers"}.\
N'oubliez jamais d'enregistrer vos modifications en appuyant sur le bouton **« SAVE »** en bas de ce tableau. Sinon, vos modifications seront perdues en quittant la page.

Si vous voulez **désactiver** le défilement pour une page et une position précises, sélectionnez ces champs puis saisissez *0* dans la zone **« Freq »**. Juste après, appuyez sur **« SAVE »** : le défilement est désactivé et les valeurs par défaut reviennent.

Appuyez sur le bouton vert **« HOME »** en bas du tableau pour revenir à la page d'accueil.

### Charging Preferences & Log {#sec:web_charging_prefs}

Cette page est divisée en deux tableaux principaux : le premier sert à piloter le processus de charge, le second contient la liste des 15 dernières charges avec quelques données supplémentaires.

#### Préférences de charge

En commençant par les plus utiles, le champ **« Charging status »** contient des informations sur l'état actuel de la voiture, dont le *secteur 220V* et le *processus de charge*, avec leurs indicateurs ON et OFF.

Juste en dessous se trouve le champ **« Charge power limit »**, où vous choisissez quelle puissance votre Twizy peut utiliser pendant la charge, de $0.4 kW$ à $2.3 kW$ avec 7 niveaux au choix (choisissez *0 pour désactiver la limite de puissance*).

En haut à droite se trouve le bouton **« ABORT CHARGING »**, qui arrête aussitôt et proprement la charge, comme celui de la page des réglages de l'écran ToM+ vue dans la Section [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"}.

<figure>
<img src="figures/charging_process.png" style="width:100.0%" />
<figcaption>Page Charging Preferences — tableau de pilotage de la charge.</figcaption>
</figure>

Juste après vient le champ **« Stop charge at SOC % »**, c'est-à-dire le pourcentage de charge auquel ToM+ envoie automatiquement le signal d'arrêt de la charge. Bon à savoir : limiter la charge maximale (95% ou moins) ralentit la baisse du SOH de la batterie.

Passons au champ suivant, **« Full charge after »**, étroitement lié au précédent. En pratique, la charge n'est pas arrêtée au SOC choisi une fois toutes les *X* charges (*par exemple 10*, comme sur l'image). N'oubliez pas qu'une charge à 100% de temps en temps aide à rééquilibrer les tensions des cellules de la batterie.

Un autre champ lié est l'indicateur **« Max charge once (next/current) »**, qui fonctionne comme un bouton et demande à ToM+ d'effectuer une charge complète, sans arrêt au SOC choisi. Il l'emporte sur le champ précédent et s'applique, **après avoir appuyé sur « SAVE »**, à la charge en cours s'il y en a une, sinon à la suivante.\
Vient maintenant un champ de sécurité, **« Charger max temperature »**, où vous pouvez définir un seuil (entier exprimé en °C) ; s'il est dépassé d'une marge d'hystérésis définie par l'utilisateur, ToM+ réduit progressivement le niveau de limite de puissance vu plus haut. Il continue de le réduire, de deux niveaux si nécessaire, jusqu'à ce que la température redevienne normale, et la limite de puissance aussi.

Cette marge se règle dans le champ **« Temp margin »**, où vous saisissez un entier (exprimé en °C) qui s'ajoute à la température maximale du chargeur pour assouplir le seuil avant la réduction de la puissance de charge.

Un autre champ lié est **« Abort temperature »**, le dernier seuil de sécurité pour la température du chargeur ; s'il est dépassé, ToM+ interrompt immédiatement la charge.\
Viennent ensuite trois champs de commande MQTT, distingués par leur numéro. Cocher l'un de ces indicateurs permet de régler à distance le paramètre situé à sa gauche via le protocole MQTT. Pour cela, après avoir activé le champ voulu et **appuyé sur « SAVE »**, il suffit de publier un message MQTT sur le topic indiqué entre parenthèses (p. ex. *001* ou *002*) de votre broker (configuré dans la Section [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"}).

Si vous activez **MQTT control (001)**, vous pouvez démarrer et arrêter la charge en publiant *0* ou *1* sur le topic MQTT *001*. Il en va de même pour **MQTT control (002)**, en publiant sur *002* une valeur entre *0* et *7*, et pour **MQTT control (003)** sur *003* avec une valeur entre *0* et *100*.\
Enfin, il y a le champ **« Aux Cmd »**, pour commande auxiliaire, qui se comporte comme celui déjà vu dans la page Alarm triggers, à la Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}. Il est envoyé quand la charge est terminée ou quand elle s'arrête au SOC indiqué.\
Après chaque modification, appuyez sur le bouton **« SAVE »** pour *enregistrer vos modifications*, sinon elles seront perdues en quittant la page.

#### Historique des charges

Le tableau de l'historique contient les quinze dernières charges avec quelques valeurs utiles. Comme vous le voyez, il y a la date et l'heure, ainsi que le kilométrage **ODO Kilometers** au début de la charge. À côté, on trouve la durée de la charge et la **puissance moyenne**, ainsi que les **kWh chargés**. Enfin, il y a *init SOC* et *end SOC*, les pourcentages de départ et d'arrivée.\
La dernière colonne contient des **Notes** supplémentaires sur l'état de la charge, comme la façon dont elle s'est arrêtée (SOC d'arrêt atteint ou interruption manuelle) ou si elle est encore en cours.

Si vous le souhaitez, vous pouvez aussi supprimer des enregistrements à la main en appuyant sur le bouton *X* à la fin de l'enregistrement voulu. Vous pouvez tous les supprimer d'un coup avec le bouton **« CLEAR HISTORY »** situé en bas du tableau.

<figure>
<img src="figures/charging_history.png" style="width:95.0%" />
<figcaption>Page Charging Preferences — tableau de l’historique des charges.</figcaption>
</figure>

Appuyez sur le bouton vert **« HOME »** sous le dernier tableau pour revenir à la page d'accueil.

### La page Time & Date {#sec:web_time_date}

Votre ToM+ vous permet de voir la date et l'heure actuelles, mais comment les régler ? Cette page a été conçue exactement pour cela ; elle contient un seul tableau, visible sur l'image ci-dessous.

<figure>
<img src="figures/time_page.png" style="width:100.0%" />
<figcaption>Tableau Current Time &amp; Date.</figcaption>
</figure>

Les cinq premiers champs sont intuitifs : réglez simplement la date et l'heure selon votre fuseau horaire. La case **« DST »**, pour Daylight Saving Time (heure d'été), permet d'activer ou de désactiver le décalage d'1 heure selon la saison.

Pour confirmer vos modifications et les appliquer à ToM+, appuyez simplement sur le bouton **« SET »** et elles seront mises à jour.\
Vient ensuite un champ très utile, l'indicateur **« Synchronize clock with WiFi »**, pratique si vous avez déjà configuré une connexion Wi-Fi comme décrit dans la Section [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"}. Activez-le et laissez ToM+ faire le travail.

Juste en dessous se trouve une valeur plus technique qui indique à ToM+ votre fuseau horaire actuel (**TZ**) à l'aide d'une chaîne appelée **« POSIX »**. Elle précise aussi quand le décalage d'1 heure de l'heure d'été s'applique. Dans la plupart des pays d'Europe centrale, la chaîne est la suivante : *CET-1CEST,M3.5.0/2,M10.5.0/3* ; en cas de doute, cherchez en ligne la chaîne POSIX TZ de votre pays.\
Comme toujours, n'oubliez pas d'enregistrer vos modifications en appuyant sur le bouton **« SAVE »** en bas du tableau, sinon elles seront perdues en quittant la page.

Appuyez sur le bouton vert **« HOME »** sous le tableau pour revenir à la page d'accueil.

### La page BigToM / ToM+ Settings {#sec:web_btom_tom_sets}

Cette page vous permet de personnaliser certains paramètres de votre BigToM ou ToM+, car elle contient surtout des réglages de la **page tableau de bord**, disponible uniquement sur ces deux appareils.

<figure>
<img src="figures/btom_page.png" style="width:100.0%" />
<figcaption>Tableau BigToM \ToM+ Settings.</figcaption>
</figure>

Quand vous remplacez votre tableau de bord par un BigToM, vous devrez peut-être ajouter ou soustraire quelques kilomètres à l'ODO du nouveau tableau de bord pour retrouver votre kilométrage d'origine. En effet, ils sont stockés dans la carte mère du tableau de bord. Le premier paramètre est donc le champ **« ODO kms offset »**, qui sert à corriger cette différence de kilomètres.

Comme vous le savez peut-être, les compteurs de vitesse affichent volontairement $3 km/h$ de plus pour des raisons de sécurité. Si vous voulez voir votre vitesse réelle, activez simplement l'indicateur **« Real speed (not ODO) »** à la deuxième ligne du tableau.\
Voyons maintenant l'indicateur **« Lock touch while driving »**. S'il est actif, l'écran tactile est désactivé en roulant (c.-à-d. vitesse $>0$) pour des raisons de sécurité.

Vient ensuite l'indicateur **Skip welcome animation**, à activer si vous en avez assez de voir l'animation d'accueil en passant du tableau de bord à une autre page.\
Il y a ensuite une section consacrée à la barre de puissance montrée sur la Figure [3.1](#fig:dashboard_layout){reference-type="ref" reference="fig:dashboard_layout"}, en haut de la disposition du tableau de bord. Ici, la liste déroulante **« Power bar item »** vous permet de choisir quelle valeur afficher et utiliser pour remplir la barre de puissance. Trois données sont disponibles : *couple moteur*, *ampères batterie* ou *kW batterie*.

Les deux champs **« Up/Down section scale % »** ci-dessous servent à régler la plage de la barre de puissance et représentent le pourcentage de la valeur maximale/minimale de la donnée choisie. Sur l'image d'exemple, pour la plage maximale, j'ai mis *30%*.\
Dans la section suivante, vous pouvez activer une autre fonction sympa, visible elle aussi sur la Figure [3.1](#fig:dashboard_layout){reference-type="ref" reference="fig:dashboard_layout"}, juste sous l'indicateur de vitesse. Pour cela, activez l'indicateur **« Enable alert speed bar »**, qui a trois seuils personnalisables, chacun correspondant à une couleur, du *vert* au *jaune* et au *rouge*.

Les trois champs suivants, **« Speed alert low/medium/high limit »**, sont à remplir avec la vitesse seuil correspondante en $km/h$ à partir de laquelle la barre de vitesse s'allume dans la couleur voulue. Dans l'exemple, la barre devient jaune au-delà de $50 km/h$, puis rouge au-delà de $70 km/h$. Comme vous le voyez, je ne voulais pas afficher la barre verte, j'ai donc mis le seuil *low* égal au seuil *medium*.\
Avant-dernier, l'indicateur **« 3D layout for charging page »**, activé par défaut, affiche des détails en 3D au lieu de la page de charge ToM standard.

Enfin, il y a la fonction la plus récente, appelée **Twin ToM** et conçue pour les propriétaires du ToM d'origine, avant l'arrivée de ToM+. Elle vous permet d'utiliser le petit écran avec la nouvelle version à clipser, afin de surveiller deux pages en même temps. Mais pour que cela fonctionne, il faut activer l'indicateur de la dernière ligne, **« Enable auxiliary display »**.

Vous pouvez ensuite choisir, avec la liste déroulante **« Start page »**, une page précise à afficher sur l'écran auxiliaire à la mise sous tension, ou simplement choisir *Last shown*.\
Comme toujours, n'oubliez pas d'enregistrer vos modifications en appuyant sur le bouton **« SAVE »** en bas du tableau, sinon elles seront perdues en quittant la page.

Appuyez sur le bouton vert **« HOME »** sous le tableau pour revenir à la page d'accueil.

### La page Diagnostic {#sec:web_diagnostic}

Cette page ne comporte qu'un seul tableau et vous permet de voir plus d'informations sur les 10 dernières erreurs survenues sur votre Twizy, comme la page de l'écran ToM+ présentée dans la Section [3.8](#sec:error_page){reference-type="ref" reference="sec:error_page"}.

Les valeurs affichées sont le **« DTC Number »** et, si disponible, le **« DF Number »**, des identifiants uniques des erreurs du Twizy, que vous pouvez rechercher en ligne. Vient ensuite le **« Status »** de l'erreur, comme *SAVED* si elle s'est déjà produite ou *PRESENT* si elle vient de se produire.

Pour *activer les numéros DF*, reportez-vous à la Section [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"}.

<figure>
<img src="figures/error_page.png" style="width:100.0%" />
<figcaption>Page Diagnostic — tableau de la liste des erreurs.</figcaption>
</figure>

En plus de ces valeurs, les quatre suivantes sont les valeurs de référence **« ODO »**, **« SOC »**, **« speed »** et **« 12V Battery voltage »** au moment où l'erreur correspondante s'est produite.

Pour chaque erreur, si disponible, il y a un champ **« Description »** de l'erreur.\
Si vous voulez effacer les erreurs du Twizy, même les erreurs graves, appuyez sur le bouton **« DELETE ERRORS »** ci-dessous, qui les efface toutes d'un coup.

Appuyez sur le bouton vert **« HOME »** sous le tableau pour revenir à la page d'accueil.

# Comment mettre à jour le firmware de votre ToM+ {#sec:update_procedure}

## Prérequis avant la mise à jour

ToM+ évolue constamment, car je reçois presque chaque jour des suggestions pour améliorer certaines fonctions, voire en ajouter de nouvelles très sympas. J'essaie de prendre en compte tous les conseils de chaque propriétaire, et ces astuces et idées donnent lieu à des mises à jour du firmware. Si, en testant l'appareil sur la route, vous remarquez des bugs ou des choses bizarres, signalez-les-moi et ils donneront lieu à des correctifs du firmware. Comme je l'ai dit au début, ToM+ s'améliore sans cesse, alors restez à l'écoute...

### Pourquoi mettre à jour ?

Une nouvelle mise à jour, ce sont de nouvelles fonctions et des corrections de bugs : pourquoi garder l'ancienne version du firmware quand vous pouvez facilement installer la dernière version stable ? Il n'y a donc aucune raison de laisser votre ToM+ dépassé, car la mise à niveau de son logiciel est **gratuite pour toujours** et procure beaucoup de satisfaction et de plaisir à essayer les nouvelles fonctions. Bref, je vous conseille personnellement de garder votre ToM+ à jour et donc plus sûr.\
Toutes les anciennes versions du firmware restent disponibles sur le forum Twizy, dans la section ToM (<https://www.twizy-forum.de/twiz-o-meter>), dans les sujets *« \[Twiz o'meter\] Update to firmware x.x »*. ToM+ permet en effet aussi de revenir à une version antérieure si nécessaire.

### De quoi ai-je besoin pour la mise à jour ?

Les sections suivantes présentent une autre méthode de mise à jour, bien plus longue que la méthode OTA déjà décrite dans la Section [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"}. Je **conseille personnellement la méthode OTA**, plus sûre et plus simple si vous n'êtes pas vraiment à l'aise avec l'informatique et les systèmes embarqués.\
Si vous tenez malgré tout à mettre à jour le firmware de ToM+ avec la seconde méthode, il vous faut quelques éléments pour mener la mise à jour à bien. Tout d'abord, il vous faut un ordinateur : un ordinateur de bureau comme un portable fera très bien l'affaire.

Nous verrons plus loin comment brancher ToM+ à l'ordinateur pour y transférer les nouveaux fichiers de mise à jour. Deuxièmement, il vous faut un câble micro USB, c'est-à-dire celui qu'on utilise généralement pour les appareils rechargeables et les anciens smartphones. Il vous faut aussi une carte microSD d'une capacité comprise entre 8 et 32 GB. Vous trouverez des exemples sur les photos ci-dessous. Et bien sûr, il vous faut votre ToM+ !

<figure>
<img src="figures/cables_sd_update.png" style="width:80.0%" />
<figcaption>Câbles micro USB et exemple de carte microSD.</figcaption>
</figure>

### À quoi ressemblent les fichiers de mise à jour ? {#sec:update_files}

Avant de mettre à jour le firmware, vous devez évidemment télécharger depuis le forum Twizy (toujours <https://www.twizy-forum.de/twiz-o-meter>) le ZIP de la version souhaitée. Vous devrez probablement vous inscrire sur le forum pour voir et télécharger les fichiers du firmware et les images. C'est une communauté vraiment sympa et active, je vous conseille donc d'en devenir membre de toute façon. Après avoir extrait les fichiers dans le dossier, voici ce que vous devriez obtenir :

<figure>
<img src="figures/firmware_release_folder.png" style="width:100.0%" />
<figcaption>Liste des fichiers du dossier de la version du firmware.</figcaption>
</figure>

On remarque d'abord un fichier texte, *changeLog23.txt*, qui recense les fonctions ajoutées et les bugs corrigés dans la dernière version du firmware. Lisez-le si vous êtes curieux de savoir ce qui est nouveau ou si vous avez besoin d'aide supplémentaire pour la mise à jour.\
Viennent ensuite deux dossiers contenant la mise à jour du **firmware de l'écran LCD** au format *.tft*. **Choisissez la version** prévue pour votre appareil : le premier dossier si vous avez un ToM+ ou un BigToM (c'est-à-dire un écran plus grand), l'autre si vous avez un ToM classique ou si vous voulez mettre à jour le Twin ToM (écran plus petit). Cette étape est cruciale, sinon les nouvelles icônes et graphismes ne seront pas adaptés à la taille de votre écran.\
Le dernier est le fichier binaire *ESP32_Fw23.bin* pour la **mise à jour du boîtier noir**. Assurez-vous d'avoir tous ces fichiers, car vous en aurez besoin dans les étapes suivantes.

### Que dois-je savoir avant la mise à jour ?

Préparons maintenant notre ToM+ à la mise à jour en **mettant l'interrupteur sur OFF** sur le boîtier noir. Veillez bien à l'éteindre (*c.-à-d. symbole 0 sur l'interrupteur*), sinon vous causerez à coup sûr de graves problèmes à ToM+.

Donc, si votre Twizy est encore allumé avec la clé sur le contact, éteignez-le complètement et retirez la clé de contact. Après ces étapes simples, vous êtes prêt pour la procédure de mise à jour, mais n'oubliez pas de suivre strictement les étapes décrites dans le guide. N'improvisez pas, sinon vous risquez de rendre votre appareil définitivement inutilisable.\
La mise à niveau est assez simple : vous devez mettre à jour à la fois le firmware LCD et celui du boîtier noir, dans cet ordre précis. Nous verrons comment dans la section suivante.

## Mise à jour du firmware LCD

L'écran LCD est l'un des éléments essentiels de ToM+, comme on l'a vu dans les deux premiers chapitres ; c'est pourquoi il doit lui aussi être mis à jour. Un nouveau firmware, ce sont de nouvelles icônes et d'autres dispositions, et pour les charger, il est indispensable d'utiliser une petite **carte microSD**. Le logement de carte SD de ToM+ se trouve sous l'écran : vous devrez peut-être le retirer temporairement de votre boîte à gants pour mieux travailler dessus, ou simplement l'incliner vers l'arrière pour voir l'ouverture.

### Préparer la carte microSD

Malheureusement, toutes les cartes microSD ne fonctionnent pas avec l'écran, surtout les plus récentes conçues pour les appareils photo ; pour l'instant, j'ai essayé des cartes classe 10 HC de 8 à 32 GB et elles semblent bien fonctionner. Mais n'hésitez pas à essayer votre propre carte mémoire.\
Maintenant que nous avons choisi une carte microSD, qui doit avoir une capacité **comprise entre 8 et 32 GB**, nous devons y copier le firmware LCD. Avant de copier le fichier, il faut s'assurer qu'il n'y a aucun autre fichier dessus, sinon la mise à niveau ne fonctionnera pas.

Déplacez donc tous les fichiers sur votre ordinateur et formatez la carte microSD au **format FAT32**, comme je l'ai fait sur la capture d'écran ici. Pour cela, faites un clic droit sur l'icône de la carte dans votre explorateur de fichiers et choisissez l'option **« Format »** dans le menu déroulant.

<figure>
<img src="figures/forma_sd_steps.png" style="width:70.0%" />
<figcaption>Étapes du formatage FAT32 de la microSD.</figcaption>
</figure>

Comme le montre l'image, choisissez le système de fichiers **FAT32**, cochez l'option **« Quick Format »** et appuyez sur le bouton **« Start »** pour lancer l'opération. Attendez qu'elle soit terminée, puis copiez le fichier *.tft* de la version du firmware que vous voulez installer, contenu dans le dossier ZIP de mise à jour.

### Insérer la carte microSD

Nous sommes maintenant prêts à insérer la carte microSD dans le logement de l'écran LCD. Une pince à bec effilé peut aider à insérer délicatement la carte microSD. Cela vous permet de bien viser le logement SD interne.\
**ATTENTION !** La carte microSD n'entre dans le logement que dans un seul sens, avec les contacts tournés vers la surface de l'écran, comme le montre l'image. Si elle n'entre pas, ne forcez pas ! Essayez de la retourner.

Une fois la carte microSD dans le logement interne, poussez-la doucement dans le boîtier jusqu'à entendre un « clic ». Vous pouvez alors retirer la pince sans risquer de perdre la carte dans le boîtier.

<figure>
<img src="figures/sd_insert.jpg" style="width:60.0%" />
<figcaption>Insérer la microSD dans l’ouverture de l’écran.</figcaption>
</figure>

### Déroulement de la mise à jour

Une fois la microSD insérée, nous pouvons poursuivre la mise à jour. Retournons à notre Twizy et rebranchons l'écran au boîtier noir. Allumez ensuite l'écran avec l'interrupteur du boîtier noir (*c.-à-d. symbole 1 sur l'interrupteur*) et, seulement après, allumez votre Twizy avec la clé de contact.

Attendez que l'écran LCD lance la mise à jour et affiche le pourcentage de progression, comme sur la figure ci-dessous (pour l'écran ToM+ comme pour l'écran ToM). La copie depuis la microSD prend en général jusqu'à une minute et demie.

<figure>
<figure>
<img src="figures/update_screen_lcd.jpg" style="width:100.0%" />
<figcaption>Mise à jour de l’écran ToM+.</figcaption>
</figure>
<figure>
<img src="figures/copy_sd_card.png" style="width:100.0%" />
<figcaption>Mise à jour de l’écran ToM.</figcaption>
</figure>
<figcaption>Mise à jour de l’écran ToM.</figcaption>
</figure>

Une fois la mise à jour du firmware LCD réussie, vous verrez cet écran indiquant **« Update Succeeded! »**. Après la mise à jour, **N'ALLUMEZ PAS** avec la microSD insérée ! Nous pouvons maintenant éteindre la voiture, puis remettre ToM+ sur OFF avec l'interrupteur du boîtier noir.

Retirez ensuite la carte microSD, tout le système étant éteint et la mise à jour LCD terminée. **ATTENTION !** Si vous retirez la carte avec ToM+ allumé, vous rendrez l'appareil définitivement inutilisable ! Ensuite, sans changer l'état de l'ensemble du système, passons à la mise à jour du boîtier noir, comme expliqué dans la section suivante.

## Mise à jour du firmware du boîtier noir (Windows)

Le boîtier noir est le second composant essentiel de ToM+ et le cerveau de tout le système. Si nous ne mettons à jour que l'écran, le boîtier noir ne saura pas à quoi servent ces nouvelles icônes, ce qui provoquera des incohérences dans la communication.

Il est donc crucial d'installer aussi le nouveau firmware sur la carte mère de ToM+. Pour cela, nous n'aurons plus besoin de la carte microSD, mais du câble micro USB préparé plus tôt et de l'ordinateur. Nous allons en effet flasher le firmware directement sur la carte ESP32 pour installer le nouveau logiciel.

### Préparer l'ordinateur

Avant de brancher le câble à l'ordinateur, il faut installer quelques programmes pour que tout fonctionne correctement. La **carte ESP32** a besoin de pilotes pour être reconnue par le système d'exploitation ; nous allons les télécharger directement depuis le site officiel.

Sur la page de téléchargement du [site de Silicon Labs](https://www.silabs.com/software-and-tools/usb-to-uart-bridge-vcp-drivers?tab=downloads), il faut choisir la version de notre système d'exploitation, comme on le voit sur la capture d'écran ci-dessous.

<figure>
<img src="figures/driver_download.png" style="width:100.0%" />
<figcaption>Page de téléchargement des pilotes sur Silicon Labs.</figcaption>
</figure>

Comme cette section du guide concerne tous les systèmes Windows, nous allons télécharger le paquet *« CP210x Windows Drivers »* en cliquant sur le lien signalé en jaune sur l'image ci-dessus.

Le fichier téléchargé est un dossier ZIP, généralement nommé *« CP210x_Windows_Drivers.zip »*, qui contient quelques dossiers et fichiers. La capture d'écran ci-dessous liste tous les fichiers habituellement contenus dans le dossier ZIP.

<figure>
<img src="figures/driver_folder.png" style="width:70.0%" />
<figcaption>Contenu du dossier ZIP des pilotes.</figcaption>
</figure>

Extrayez tous les fichiers dans un dossier quelconque sur votre Bureau. Il est maintenant important de choisir le bon fichier *« .exe »* à exécuter pour installer les pilotes. Si votre système d'exploitation est en 64 bits (la plupart des ordinateurs), exécutez le fichier *CP210xVCPInstaller_x64.exe*, sinon c'est le second fichier *« .exe »* qui convient, comme le montre l'image.

Veillez à exécuter le fichier avec les droits administrateur : clic droit dessus puis option **« Run as Administrator »**. Si on vous le demande, autorisez le programme à effectuer des opérations d'administration sur votre ordinateur, sinon l'installation des pilotes ne démarrera pas.

<figure>
<figure>
<img src="figures/wizard_step1.png" style="width:100.0%" />
<figcaption>Première étape : appuyer sur « Next ».</figcaption>
</figure>
<figure>
<img src="figures/wizard_step2.png" style="width:100.0%" />
<figcaption>Deuxième étape : « Accept » puis « Next ».</figcaption>
</figure>
<figcaption>Deuxième étape : « Accept » puis « Next ».</figcaption>
</figure>

Au lancement du programme d'installation, une fenêtre comme celle de gauche s'affiche. C'est un assistant qui installe les pilotes nécessaires pour que votre ordinateur reconnaisse le boîtier noir. Appuyez maintenant sur le bouton **« Next »**, comme indiqué ici, pour lancer l'opération.\
La fenêtre suivante sera probablement celle de droite. Ici, vous devez accepter la licence en cochant la première option **« Accept the license »**. Ensuite, appuyez sur le bouton **« Next »**, comme indiqué ici, pour lancer la copie des pilotes dans le bon dossier système : attendez la fin de la copie.

Une fois la copie terminée, l'installation des pilotes CP210X est achevée et vous pouvez brancher sans crainte le boîtier noir à votre ordinateur. Appuyez maintenant sur le bouton **« Finish »** pour fermer la fenêtre.\
Avant toute chose, vérifiez que l'interrupteur du boîtier noir de ToM+ est sur OFF (*c.-à-d. symbole 0 sur l'interrupteur*). Le Twizy doit lui aussi être éteint, car si vous branchez le câble à votre PC alors que ToM+ est encore alimenté par la voiture, vous mélangerez les alimentations (5V et 12V) et ToM+ sera définitivement hors service.

<figure id="fig:black_box_labels">
<img src="figures/black_box.jpg" style="width:60.0%" />
<figcaption>Les composants du boîtier noir.</figcaption>
</figure>

Le boîtier noir a un petit connecteur micro USB à l'arrière, comme on le voit sur l'image ci-dessus. Branchez donc l'extrémité micro USB du câble au boîtier noir. Branchez ensuite l'extrémité USB du câble à un port USB libre de votre ordinateur.

**ATTENTION !** Les deux extrémités du câble n'entrent que dans un seul sens dans leurs prises : ne forcez donc pas, sinon vous risquez d'abîmer le port de ToM+ ou celui de votre ordinateur. Essayez de le retourner et voyez si cela fonctionne dans l'autre sens.\
L'ordinateur devrait maintenant reconnaître la carte ESP32 du boîtier noir, si vous avez installé les pilotes correctement. Pour le vérifier, cherchez l'application **« Device Manager »** (Gestionnaire de périphériques) sur votre PC et lancez-la.

Une fenêtre semblable à celle de la figure ci-dessous devrait s'ouvrir. Repérez la ligne **« Ports »** avec une icône de connecteur et double-cliquez dessus pour ouvrir la liste de tous vos périphériques série. Comme sur la capture d'écran, cherchez *« Silicon Labs CP210x to UART Bridge (COMx) »* et notez le numéro COM, qui est **COM8** dans l'exemple. Ce numéro servira à l'étape suivante pour indiquer au PC où charger la nouvelle version du firmware. Poursuivons...

<figure>
<img src="figures/device_manager.png" style="width:80.0%" />
<figcaption>Port série UART dans le Gestionnaire de périphériques (COM8).</figcaption>
</figure>

Rendez-vous sur le [site officiel ESP32](https://www.espressif.com/en/support/download/other-tools) pour télécharger un outil dont nous aurons besoin pour flasher le firmware sur la carte du boîtier noir. Cherchez **« Flash Download Tools »** et appuyez sur le bouton comme le montre l'image. Cherchez ensuite sur la page les *« Flash Download Tools »* avec l'icône d'enregistrement et cliquez dessus.

Un dossier ZIP nommé *« flash_download_tool_x.x.x.zip »* sera téléchargé, où les « x » sont remplacés par le nom de la version, ici **V3.9.11**. En ouvrant le dossier ZIP téléchargé, vous remarquerez qu'il contient un autre dossier. Extrayez celui-ci sur votre Bureau ou où vous voulez, puis ouvrez-le. Les fichiers qu'il contient sont généralement ceux listés dans la capture d'écran ci-dessous.

<figure>
<img src="figures/esptool_folder.png" style="width:70.0%" />
<figcaption>Contenu du dossier ZIP de Flash Tools.</figcaption>
</figure>

Sélectionnez le fichier *« flash_download_tool_3.9.11.exe »* ou la version que vous avez téléchargée et exécutez-le avec les droits administrateur : clic droit sur le fichier puis option **« Run as Administrator »**. Si on vous le demande, autorisez le fichier exécutable à effectuer des opérations sur votre ordinateur.\
Une fois le programme lancé, une fenêtre de terminal devrait s'ouvrir, qui lancera l'interface utilisateur au bout de quelques secondes. Elle devrait ressembler à la première de l'exemple ici. Vous devez changer **« ChypType »** en *« ESP32 »*, comme le montre la deuxième étape ci-dessous. Laissez le reste tel quel et appuyez sur le bouton **« OK »**.

<figure>
<img src="figures/launching_flashtool.png" style="width:85.0%" />
<figcaption>Choisir la carte mère ESP32 dans la liste déroulante.</figcaption>
</figure>

### Déroulement de la mise à jour

Dès que vous appuyez sur le bouton **« OK »**, une fenêtre *« ESP32 DOWNLOAD TOOL »* s'ouvre. Extrayez maintenant le fichier binaire (extension *.bin*) du ZIP de la version du firmware ToM+, comme vu dans la Section [5.1.3](#sec:update_files){reference-type="ref" reference="sec:update_files"}.

Appuyez ensuite sur le bouton **« ...»** montré sur la première image et sélectionnez le chemin du fichier *« .bin »*. Cela fait, appuyez sur le bouton **« Open »** : une ligne verte apparaît dans la première rangée avec le chemin que vous venez de confirmer.

Poursuivez en **cochant la case** à côté de la première ligne, pour choisir le firmware à charger. Saisissez ensuite dans la zone de texte montrée sur la deuxième image cette suite de caractères : **0$\times$`<!-- -->`{=html}10000** (avec quatre zéros). C'est l'adresse mémoire de départ où seront stockés les fichiers du firmware.

Vient maintenant la dernière étape de la configuration : choisissez le numéro COM dans la liste en bas à droite. Veillez à choisir le bon COM, celui que nous avons noté plus tôt dans le **Device Manager**.

<figure>
<img src="figures/flashtool_page.png" style="width:100.0%" />
<figcaption>Étapes de configuration d’ESP32 Download Tool.</figcaption>
</figure>

Lançons maintenant la mise à jour en appuyant sur le bouton **« START »**, comme le montre la première image. Une barre de progression verte apparaît en bas de la fenêtre ; l'opération complète prend en général quelques minutes.

Une fois le chargement terminé, le message **« FINISH »** s'affiche dans la case verte en bas à gauche, comme le montre l'image. En guise de confirmation supplémentaire, la barre de progression est pleine : la mise à jour est terminée.

<figure>
<img src="figures/flashtool_page2.png" style="width:100.0%" />
<figcaption>ESP32 Download Tool finalise la mise à jour.</figcaption>
</figure>

Fermez maintenant cette fenêtre ; vous pouvez alors débrancher sans crainte le câble de votre PC et de ToM+. Seulement après ces opérations, vous pouvez rétablir l'alimentation normale de ToM+, en mettant l'interrupteur sur 1 et en allumant votre Twizy avec la clé de contact.

Pour retrouver vos réglages précédents, ouvrez la page des réglages de ToM+ en appuyant sur les trois points en haut à droite, puis appuyez sur le bouton de sortie sans rien modifier. Ainsi, la structure de données enregistrée dans la mémoire du boîtier noir est mise à jour et vos réglages sont de retour.\
**Félicitations !** Vous avez terminé toute la mise à jour : profitez du nouveau firmware et n'oubliez pas de me signaler bugs ou problèmes par message privé, en joignant si possible une image.

## Mise à jour du boîtier noir (Unix)

Le boîtier noir est le second composant essentiel de ToM+ et le cerveau de tout le système. Si nous ne mettons à jour que l'écran, le boîtier noir ne saura pas à quoi servent ces nouvelles icônes, ce qui provoquera des incohérences dans la communication.

Il est donc crucial d'installer aussi le nouveau firmware sur la carte mère de ToM+. Pour cela, nous n'aurons plus besoin de la carte microSD, mais du câble micro USB préparé plus tôt et de l'ordinateur. Nous allons en effet flasher le firmware directement sur la carte ESP32 pour installer le nouveau logiciel.

Avant toute chose, mettez l'interrupteur du boîtier noir de ToM+ sur OFF (*c.-à-d. symbole 0 dessus*) et éteignez aussi votre Twizy. C'est une étape importante à suivre strictement pour éviter d'endommager l'appareil.

### Préparer l'ordinateur

Téléchargez le dossier de mise à jour du firmware ToM+ joint au message de la version. Extrayez ensuite le fichier binaire (extension *.bin*) du ZIP de la version du firmware ToM+, comme vu dans la Section [5.1.3](#sec:update_files){reference-type="ref" reference="sec:update_files"}. Le fichier s'appelle généralement *« FwXX_ESP32.bin »*, où *« XX »* est remplacé par le numéro de version, par exemple *« 23 »*.\
**Avertissement :** *cette procédure pour le boîtier noir a été testée avec Ubuntu 20.04 (elle devrait fonctionner aussi avec d'autres distributions Unix). Ne branchez le boîtier noir que lorsque cela vous est explicitement demandé*.\
Il faut maintenant installer le paquet esptool pour flasher le nouveau firmware sur le boîtier noir. Faites-le soit avec l'interface de gestion des paquets de votre distribution Unix, soit avec la commande adéquate dans un terminal, par exemple *« sudo apt-get esptool »*, comme le montre l'image. Si on vous le demande, saisissez le mot de passe de l'utilisateur sudo, appuyez sur ENTRÉE et attendez.

<figure>
<img src="figures/apt_get_esptool.png" style="width:100.0%" />
<figcaption>Installation du paquet esptool sous Ubuntu.</figcaption>
</figure>

Il faut ensuite installer python, si vous ne l'avez pas, car esptool est écrit en python. Tapez donc la commande *« sudo apt-get python »*, comme le montre l'image. Là encore, si on vous le demande, saisissez le mot de passe de l'utilisateur sudo, appuyez sur ENTRÉE et attendez.

<figure>
<img src="figures/apt_get_python.png" style="width:100.0%" />
<figcaption>Installation du paquet python sous Ubuntu.</figcaption>
</figure>

Une fois les deux paquets installés, tapez *« sudo tail -f /var/log/messages »* dans le terminal, comme le montre l'image, pour suivre en temps réel le fichier journal, qui nous indiquera à quel COM le système d'exploitation (OS) associe le boîtier noir. Si on vous le demande, saisissez le mot de passe de l'utilisateur sudo, puis appuyez sur ENTRÉE. **Nous pouvons maintenant brancher le boîtier noir**.

<figure>
<img src="figures/tail_com.png" style="width:100.0%" />
<figcaption>Suivi en temps réel des connexions COM.</figcaption>
</figure>

Le boîtier noir a un petit connecteur micro USB à l'arrière, comme on le voit sur la Figure [5.1](#fig:black_box_labels){reference-type="ref" reference="fig:black_box_labels"}. Branchez donc l'extrémité micro USB du câble au boîtier noir. Branchez ensuite l'extrémité USB du câble à un port USB libre de votre ordinateur.

**ATTENTION !** Les deux extrémités du câble n'entrent que dans un seul sens dans leurs prises : ne forcez donc pas, sinon vous risquez d'abîmer le port de ToM+ ou celui de votre ordinateur. Essayez de le retourner et voyez si cela fonctionne dans l'autre sens.\
Dès que vous branchez le boîtier noir à l'ordinateur, vous devriez obtenir une sortie semblable à celle du bloc de code ci-dessous.

``` {.bash language="bash"}
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.232228] usb 1-3: new full-speed USB
device number 3 using xhci_hcd
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.423441] usb 1-3: New USB device found,
idVendor=10c4, idProduct=ea60, bcdDevice= 1.00
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.423453] usb 1-3: New USB device
strings: Mfr=1, Product=2, SerialNumber=3
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.423457] usb 1-3: Product: CP2102 USB
to UART Bridge Controller
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.423461] usb 1-3: Manufacturer: Silicon
Labs
85
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.423464] usb 1-3: SerialNumber: 0001
Oct 15 11:05:14 Kubuntu2004 mtp-probe: checking bus 1, device 3:
"/sys/devices/pci0000:00/0000:00:08.1/0000:03:00.3/usb1/1-3"
Oct 15 11:05:14 Kubuntu2004 mtp-probe: bus: 1, device: 3 was not an MTP device
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.457397] usbcore: registered new
interface driver usbserial_generic
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.457415] usbserial: USB Serial support
registered for generic
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.460166] usbcore: registered new
interface driver cp210x
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.460185] usbserial: USB Serial support
registered for cp210x
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.460236] cp210x 1-3:1.0: cp210x
converter detected
Oct 15 11:05:14 Kubuntu2004 kernel: [ 172.464538] usb 1-3: cp210x converter now
attached to ttyUSB0
Oct 15 11:05:14 Kubuntu2004 mtp-probe: checking bus 1, device 3:
"/sys/devices/pci0000:00/0000:00:08.1/0000:03:00.3/usb1/1-3"
Oct 15 11:05:14 Kubuntu2004 mtp-probe: bus: 1, device: 3 was not an MTP device
```

La ligne qui nous intéresse est celle-ci : *« cp210x converter now attached to ttyUSB0 »*, où le mot **« ttyUSB0 »** est le port série auquel le boîtier noir est relié. Notez donc ce port, qui peut être différent du mien, car nous en aurons besoin pour charger le nouveau firmware.

### Déroulement de la mise à jour

Avec votre gestionnaire de fichiers, allez dans le dossier où se trouve le fichier *.bin* du firmware et ouvrez-y un terminal : clic droit sur le dossier puis option **« Open Terminal »** dans le menu déroulant. Ou, si vous préférez, parcourez vos dossiers à la main avec la commande « cd » jusqu'à trouver le bon.

Une fois dans le bon répertoire, exécutez cette commande longue et fastidieuse, en remplaçant *« ttyUSBx »* par le nom du port série noté à l'étape précédente (p. ex. *« ttyUSB0 »*) et *« ESP32_FwXX.bin »* par le nom du fichier *« .bin »* qui contient la version du firmware à charger sur ToM+ (p. ex. *« ESP32_Fw23.bin »*).

        python /usr/share/esptool/esptool.py --chip auto --port /dev/ttyUSBx --baud
    921600 --before default_reset --after hard_reset write_flash -z --flash_mode dio
    --flash_freq 40m --flash_size 4MB 0x10000 ESP32_FwXX.bin

Vous devriez obtenir une sortie semblable à celle-ci :

``` {.bash language="bash"}
Serial port /dev/ttyUSB0
Connecting........_____.....____
Detecting chip type... ESP32
Chip is ESP32D0WDQ5 (revision 3)
Features: WiFi, BT, Dual Core, 240MHz, VRef calibration in efuse, Coding Scheme
None
Crystal is 40MHz
MAC: xx:xx:xx:xx:xx:xx
Changing baud rate to 921600
Changed.
Enabling default SPI flash mode...
Configuring flash size...
Erasing flash...
Compressed 716176 bytes to 461048...
Took 2.90s to erase flash block
Wrote 716176 bytes (461048 compressed) at 0x00010000 in 9.1 seconds (effective
630.3 kbit/s)...
Hash of data verified.
Leaving...
Hard resetting via RTS pin...
```

Fermez maintenant cette fenêtre et toutes les autres ; vous pouvez alors débrancher sans crainte le câble de votre PC et de ToM+. Seulement après ces opérations, vous pouvez rétablir l'alimentation normale de ToM+, en mettant l'interrupteur sur 1 et en allumant votre Twizy avec la clé de contact.

Pour retrouver vos réglages précédents, ouvrez la page des réglages de ToM+ en appuyant sur les trois points en haut à droite, puis appuyez sur le bouton de sortie sans rien modifier. Ainsi, la structure de données enregistrée dans la mémoire du boîtier noir est mise à jour et vos réglages sont de retour.\
**Félicitations !** Vous avez terminé toute la mise à jour : profitez du nouveau firmware et n'oubliez pas de me signaler bugs ou problèmes par message privé, en joignant si possible une image.

# Réglage (tuning) avec votre ToM+ (Twizy-cfg) {#apx:tuning}

## Qu'est-ce que Twizy-cfg ?

[Twizy-Cfg](http://github.com/dexterbg/Twizy-Cfg) est un shell de configuration léger et **open source**, conçu pour le contrôleur moteur SEVCON Gen4 intégré au Renault Twizy, développé par [dexterbg](https://github.com/dexterbg). Conçu pour fonctionner sur des microcontrôleurs Arduino équipés d'un module CAN-bus SPI MCP2515, cet outil offre aux bidouilleurs, techniciens et passionnés de véhicules électriques une interface en ligne de commande directe avec la chaîne de traction du véhicule, via le port standard **de diagnostic OBD-II**.\
Fondamentalement, Twizy-Cfg fait le pont entre des macro-commandes de *haut niveau* et des opérations de *bas niveau* sur les registres CANopen SDO (Service Data Object). Il permet un réglage et une surveillance précis du groupe motopropulseur, avec des fonctions comme :\

-   Personnalisation du profil de conduite : réglage des principaux paramètres de performance, dont la puissance maximale, les limites de couple, la vitesse maximale et les rampes d'accélération.

-   Gestion de l'énergie : réglage fin de la récupération d'énergie en roue libre et au freinage, pour équilibrer autonomie et force de freinage.

-   Gestion des profils : enregistrement, chargement et restauration de profils de performance personnalisés directement dans l'EEPROM de l'Arduino.

-   Diagnostic & accès bas niveau : envoi de commandes CANopen brutes et de requêtes de diagnostic OBD-II simples pour examiner l'état et les versions du firmware du contrôleur.

 \
Cette annexe explique comment ToM+ peut gérer une partition spéciale avec le logiciel mentionné ci-dessus, adapté pour fonctionner sur sa carte ESP32 (la puce de ToM+).

## Prérequis

**AVERTISSEMENT !** Le but de cette annexe est d'installer et d'exécuter dans le boîtier noir un firmware alternatif, que je n'ai pas écrit, en utilisant le matériel dans un autre but que celui pour lequel il a été conçu. En suivant ce guide, vous aurez un **boîtier noir en double démarrage**, où le firmware ToM+ et le firmware Twizy-cfg cohabitent, chacun pouvant être démarré selon vos besoins.\
Pour cela, il vous faut un boîtier noir équipé d'un firmware en version **1.45** ou supérieure. C'est une condition indispensable, car cette procédure a besoin de la fonction de mise à jour OTA, introduite dans cette version. Voir la Section [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"} pour vérifier la version de votre firmware ESP et la Section [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"} pour mettre à jour votre firmware via OTA si nécessaire.\
Il vous faut ensuite la version compilée de Twizy-cfg compatible ESP32, que vous pouvez télécharger via [ce lien](https://www.mediafire.com/file/n5waunl2w19cpl6/TwizyCfg_ok.ino.bin.zip/file). Extrayez son contenu et gardez le fichier *« .bin »*, dont nous aurons besoin plus tard.

## Déroulement de la mise à jour

Connectez-vous maintenant au serveur web selon l'une des méthodes expliquées dans la Section [4.4.2](#sec:web_server_access){reference-type="ref" reference="sec:web_server_access"}, puis allez sur la page **« OTA Update and Prefs »** (Section [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"}) et utilisez le fichier *« .bin »* extrait plus tôt pour faire la mise à jour, en cochant l'indicateur **« Update to special partition »** (sinon vous remplacerez le firmware ToM+ d'origine).\

<figure>
<img src="figures/ota_page3.png" style="width:100.0%" />
<figcaption>Page OTA Update — tableau de mise à jour et d’infos.</figcaption>
</figure>

Quand la barre de progression atteint 100%, l'écran LCD de ToM+ devient noir : c'est le signe que ToM+ redémarre correctement en chargeant le logiciel *Twizy-cfg*. Vous devez maintenant connecter votre appareil au point d'accès **« Twizy-cfg »** pour accéder à son serveur web et, si on vous le demande, accepter de garder la connexion active même si elle ne donne pas accès à Internet.

Le **mot de passe** est le mot de passe par défaut de ToM+, c'est-à-dire le mot « pass » suivi du numéro de série de votre appareil (p. ex. *pass129777*). Le numéro de série se trouve dans la page des réglages, comme expliqué sur la Figure [3.3](#fig:settings_page){reference-type="ref" reference="fig:settings_page"}.\
Ouvrez maintenant un navigateur web et tapez **192.168.4.1/webserial** pour accéder à l'interface du serveur web, d'où vous pouvez envoyer des commandes de réglage. Le terminal de commandes ressemble à celui de l'image ici. Comme déjà dit, le réglage n'est pas une fonction officielle de ToM+ et *Twizy-cfg* n'a pas été écrit par moi : reportez-vous donc au [sujet Twizy-cfg](https://www.twizy-forum.de/projekte-twizy/83451-twizy-cfg-sevcon-shell-fuer-arduino?start=0) ou à son [dépôt GitHub](https://github.com/dexterbg/Twizy-Cfg) pour connaître les commandes et configurations de réglage.\

<figure>
<img src="figures/TuningMonitor.PNG" style="width:70.0%" />
<figcaption>Moniteur de réglage pour envoyer les commandes.</figcaption>
</figure>

Tant que vous utilisez Twizy-cfg, le firmware ToM+ n'est pas chargé et l'écran ne s'allume donc pas. Pour revenir au firmware officiel de ToM+, il suffit de taper dans le moniteur de réglage cette commande explicite : **reboot**.\
Et voilà : ToM+ redémarre sur l'autre partition et retrouve son fonctionnement normal, et la configuration de réglage reste enregistrée dans votre Twizy. La prochaine fois que vous aurez besoin du shell Twizy-cfg, allez simplement sur la page **« OTA Update and Prefs »** du serveur web de ToM+ et choisissez l'option *« REBOOT FROM SPECIAL PARTITION »* dans le tableau de l'image suivante. Inutile de charger à nouveau le fichier *« .bin »*.

<figure>
<img src="figures/ota_boot.png" style="width:100.0%" />
<figcaption>Page OTA Update — tableau Boot options.</figcaption>
</figure>

# Piloter une prise Wi-Fi Tasmota {#apx:tasmota}

## Que sont les interrupteurs/prises Wi-Fi ?

Dans cette annexe, j'explique comment configurer votre ToM+ pour interagir avec un interrupteur ou une prise Wi-Fi, ou tout autre appareil équipé d'un **firmware Tasmota**.

En gros, ce sont des *modules relais* pilotables à distance par une connexion sans fil. On trouve facilement ce genre d'appareils sur de nombreux sites de vente en ligne (comme Amazon), pour quelques dizaines d'euros.\
Ils existent sous de nombreux formats, mais on les trouve souvent sous les deux formes montrées sur l'image. La seconde est plus compacte et plus simple à utiliser, tandis que la première demande un peu de câblage pour fonctionner avec vos équipements électriques.

<figure>
<figure>
<img src="figures/Sonoff.PNG" style="width:100.0%" />
<figcaption>Interrupteur connecté Wi-Fi Sonoff.</figcaption>
</figure>
<figure>
<img src="figures/TasmotaPlug.PNG" style="width:100.0%" />
<figcaption>Prise connectée Wi-Fi Tasmota.</figcaption>
</figure>
<figcaption>Prise connectée Wi-Fi Tasmota.</figcaption>
</figure>

*Mais à quoi cela sert-il ?* Il y a bien des raisons de relier ToM+ à ces appareils. Par exemple : vous voulez arrêter la charge de la batterie de traction si le chargeur surchauffe et la reprendre quand la température baisse ; ou bien vous voulez **arrêter la charge** quand un SOC donné est atteint.

Ou encore, comme je l'ai fait dans cette annexe à titre expérimental, allumer une lampe dans ma chambre quand le Twizy (garé au garage) a presque fini de charger. Bref, les idées utiles ne manquent pas, où un interrupteur ou une prise Wi-Fi associé à ToM+ peut aider à créer de beaux projets.

## Prérequis

Pour cela, il vous faut un boîtier noir équipé d'un firmware en version **1.4** ou supérieure. C'est une condition indispensable, car cette procédure a besoin de fonctions introduites dans cette version. Voir la Section [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"} pour vérifier la version de votre firmware ESP et la Section [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"} pour mettre à jour votre firmware via OTA si nécessaire.

Il faut en outre que le **Wi-Fi et MQTT soient configurés** pour que l'ensemble fonctionne. Sinon, reportez-vous à la Section [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"} pour configurer le Wi-Fi et à la Section [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"} pour la configuration MQTT. Tous deux doivent être activés et connectés.\
Il vous faut ensuite, bien sûr, un interrupteur ou une prise sans fil, selon vos besoins, et il doit être équipé d'un **firmware Tasmota** (*version 7* ou supérieure).

Sachez que les appareils de type *« Sonoff »* sortent d'usine avec un firmware propriétaire qui ne prend pas en charge nativement le protocole MQTT.\
Pour les utiliser, comme je l'ai fait dans cette annexe, vous devez les passer au firmware Tasmota. Le web regorge de guides d'installation du firmware Tasmota : cherchez celui qui correspond à votre appareil et suivez-le. Si vous ne voulez pas vous lancer dans la mise à jour du firmware, je vous conseille personnellement d'acheter un appareil déjà équipé du firmware Tasmota.

## Configuration MQTT de Tasmota

Ouvrez l'**interface web de Tasmota** : vous verrez une page d'accueil semblable à celle ci-dessous. En cas de doute, reportez-vous à tout moment à la [documentation officielle](https://tasmota.github.io/docs/).

<figure>
<img src="figures/Mqtt1.PNG" style="width:45.0%" />
<figcaption>Interface web Tasmota — page d’accueil.</figcaption>
</figure>

Appuyez d'abord sur le bouton **« Configuration »**, qui vous mène à la page montrée sur la première image ci-dessous. Configurez ensuite la *connexion Wi-Fi* en saisissant vos paramètres (SSID et mot de passe) dans la page **« Configure WiFi »** de Tasmota. Suivez ensuite les instructions pour configurer les *réglages MQTT*, dans la page **« Configure MQTT »** de l'interface web.\

<figure>
<figure>
<img src="figures/Mqtt2.PNG" style="width:100.0%" />
<figcaption>Page de configuration.</figcaption>
</figure>
<figure>
<img src="figures/Mqtt4.PNG" style="width:100.0%" />
<figcaption>Page de configuration MQTT.</figcaption>
</figure>
<figcaption>Page de configuration MQTT.</figcaption>
</figure>

Saisissez maintenant l'adresse du broker, l'identifiant, le mot de passe et le port. Ils doivent être identiques à ceux de ToM+ ! L'explication de chaque champ se trouve dans la Section [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"}.\
Les paramètres les plus difficiles à comprendre sont **« Topic »** et **« Full Topic »**. Ils ne doivent pas être identiques aux topics MQTT de ToM+, car ils sont propres à l'appareil utilisé. Si vous mettez les mêmes topics *TOMin* et *TOMout*, les communications risquent de se perturber mutuellement.\
Dans le premier champ, saisissez ce que vous voulez. Je conseille un nom qui rappelle la fonction de l'appareil. Mais utilisez une chaîne courte (5/6 caractères suffisent), car ce champ sera une petite partie de la chaîne complète du topic, et ToM+ limite à 50 caractères le champ **« Auxilliary MQTT command »** (vu dans la Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}).

Pour le second champ, il faut distinguer deux cas, selon le broker utilisé. Si vous avez votre propre broker (c.-à-d. *pas Maqiatto*), laissez la chaîne par défaut **%prefix%/%topic%/**.\
Si vous utilisez au contraire Maqiatto, configuré selon la Section [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}, ou tout autre broker qui ajoute *votre e-mail en préfixe* du nom du topic, alors modifiez le champ **« Full Topic »** en conséquence. Les champs seront ceux montrés sur la deuxième image ci-dessus ; la valeur devient donc **myemail@gmail.com/%prefix%/%topic%/**, avec votre identifiant (e-mail) en préfixe.

Enfin, appuyez sur le bouton vert **« Save »** et attendez que l'appareil redémarre.\
**ATTENTION !** Si vous utilisez le broker Maqiatto, vous devrez peut-être ajouter le nouveau topic à votre compte, comme expliqué sur la Figure [4.2](#sec:free_broker_add_topics){reference-type="ref" reference="sec:free_broker_add_topics"}.

Dans ce cas, il faut ajouter **cmnd/\<your_Tasmota_topic_name\>/Power** comme nom du nouveau topic, ce qui donne *cmnd/charge/Power* si vous avez suivi l'image.

## Configuration Tasmota sur ToM+

Ouvrez le serveur web de ToM+ comme expliqué dans la Section [4.4.2](#sec:web_server_access){reference-type="ref" reference="sec:web_server_access"} et allez sur la page **« Alarm triggers »**. Ajoutez maintenant à la liste une nouvelle alarme portant sur la donnée qui pilotera votre appareil Tasmota, comme expliqué dans la Section [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}.

Dans mon cas, j'ai choisi la donnée **« Battery SOC »**, qui déclenche l'alarme quand sa valeur est *égale à 97%*, pour signaler que la charge est presque terminée.

<figure>
<img src="figures/Tom01.PNG" style="width:70.0%" />
<figcaption>Ajout de l’alarme Tasmota sur ToM+.</figcaption>
</figure>

Comme vous le voyez, le plus important est de bien configurer le champ **« Aux Cmd »**, car il contient la commande MQTT de pilotage que ToM+ enverra à l'appareil Tasmota.

Si vous avez votre propre broker MQTT (c.-à-d. *pas Maqiatto*), **Aux Cmd** aura cette syntaxe :

-   *cmnd/\<your_Tasmota_topic_name\>/Power 1* pour allumer l'appareil.

-   *cmnd/\<your_Tasmota_topic_name\>/Power 0* pour l'éteindre.

Là encore, dans notre exemple, la commande pour allumer la lampe devient **cmnd/charge/Power 1**.\
Sinon, si vous utilisez le broker Maqiatto ou un autre qui utilise votre identifiant (e-mail) comme préfixe des noms de topic, la syntaxe d'**Aux Cmd** sera la suivante :

-   *myemail@gmail.com/cmnd/\<your_Tasmota_topic_name\>/Power 1* pour l'allumer.

-   *myemail@gmail.com/cmnd/\<your_Tasmota_topic_name\>/Power 0* pour l'éteindre.

Dans notre cas, la commande devient **myemail@gmail.com/cmnd/charge/Power 1**.\
Si vous voulez arrêter la charge puis la relancer quand certaines conditions sont réunies, il faut ajouter deux alarmes, une pour la mise en marche et une pour l'arrêt, avec la syntaxe expliquée ci-dessus.\
Notez que, si votre appareil a plusieurs relais, vous devez préciser dans la syntaxe ci-dessus quel relais piloter : **« Power1 »** pour le premier relais, **« Power2 »** pour le deuxième, et ainsi de suite. Cela donne :

-   *cmnd/\<your_Tasmota_topic_name\>/Power1 1* pour allumer le premier relais.

-   *cmnd/\<your_Tasmota_topic_name\>/Power1 0* pour l'éteindre.

La même distinction entre Maqiatto et un broker personnel s'applique ici aussi.

## Problèmes courants et solutions

Certains firmwares Tasmota n'acceptent pas le format de topic de *Maqiatto* : si vous voulez piloter un appareil Tasmota avec ToM+, vous devez donc utiliser un autre broker MQTT. Après quelques tests, j'ai constaté qu'on peut utiliser avec succès [mqtt.dealgate.ru](https://dealgate.ru/), gratuit et plus riche en fonctions.

L'inconvénient, c'est qu'il faut affronter quelques textes en russe pour créer le compte. Mais rien qu'un traducteur en ligne ne puisse résoudre.
