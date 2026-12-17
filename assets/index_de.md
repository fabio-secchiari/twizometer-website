::: titlepage
**TOM+ User Manual**

Version 2.0

![image](figures/tom_plus.png){width="85%"}

Fabio Java

01/09/2026
:::

# Vorwort {#vorwort .unnumbered}

*Dies ist das offizielle Benutzerhandbuch von ToM+, von mir (Fabio Java) selbst auf Englisch geschrieben, ohne irgendein KI-Werkzeug, weder für dieses Handbuch noch für den Code, mit dem ToM+ arbeitet. Die anderen Sprachen wurden automatisch übersetzt, entweder mit einem KI-Sprachmodell (LLM) oder mit* [DeepL](https://www.deepl.com/en/translator).\
*In einer Zeit automatisch erzeugter Inhalte hebt sich dieses Handbuch ab, und Sie können sicher sein, dass alle beschriebenen Funktionen und die Benutzeroberfläche von einem Menschen geschrieben wurden. Genau das macht dieses Projekt unter allen Alternativen einzigartig: Wer genau weiß, was der Code tut, kann bewusst neue Funktionen entwickeln, Fehler beheben und anderen ToM+-Besitzern bei Bedarf Unterstützung garantieren.*\
*ToM+ entwickelt sich ständig weiter, mit Hilfe seiner großen Community, die im* [deutschen Twizy-Forum](https://www.twizy-forum.de/twiz-o-meter) *entstanden ist. Wenn Sie ein ToM+ haben möchten, schreiben Sie mir eine E-Mail an* **info.twizometer@gmail.com**. *Wenn Sie eine neue Funktion vorschlagen, einen Fehler oder auch nur einen Tippfehler in diesem Handbuch melden möchten, schreiben Sie mir bitte eine E-Mail oder öffnen Sie einen Pull Request auf* [Codeberg](https://codeberg.org/fabio-java/ToM-Wizard).\
*Wenn Sie einen Standard-ToM oder einen BigToM besitzen, können Sie dieses Handbuch ebenfalls verwenden, da die Funktionen im Wesentlichen gleich sind; beim Standard-ToM fehlen lediglich die Dashboard-Seite und die 3D-Ladeseiten.*\
*ToM ist kein kommerzielles Produkt, sondern wird von einem Hobbybastler wie mir von Hand gefertigt. Jedes Gerät ist ein Einzelstück und muss als Prototyp betrachtet werden, ohne CE-Kennzeichen oder andere offizielle Prüfungen. Twiz O'meter liest Daten vom CAN-Bus, ohne Änderungen am Fahrzeug vorzunehmen, ich übernehme jedoch keine Verantwortung für Einbau und Nutzung.*\
*Dieses Benutzerhandbuch entspricht der ESP-Firmware-Version 2.4, Stand 03/09/2026.*

# Beschreibung und Funktionsliste

## Die wichtigsten Funktionen von ToM+

ToM+ bietet viele Funktionen und kann mit der Weiterentwicklung der Firmware ständig aktualisiert werden. In den nächsten Abschnitten gebe ich Ihnen eine kurze Einführung in seine Funktionen, damit Sie eine Vorstellung von dem Produkt bekommen, das ich später im Handbuch erkläre.

### Ein neues Twizy-Dashboard

Da das Dashboard unseres Twizy nur wenige Werte anzeigt, wie die Geschwindigkeit und die verbleibenden Kilometer, habe ich dieses tolle Display entwickelt, das viel mehr Daten anzeigt. Es liest sie direkt vom CAN-Bus des Twizy über den OBD-Anschluss im linken Handschuhfach. ToM „hört" einfach die Werte mit, die der Twizy sendet, und zeigt sie auf dem LCD-Display an, was viele weitere Funktionen ermöglicht. ToM hat einen kleinen, aber leistungsfähigen Speicher, der einige dieser Werte während der Fahrt speichern kann, um Ihnen einen Fahrtverlauf zu liefern. Dank dieser Speicherfähigkeit können auch Ihre Einstellungen und Anpassungen auf dem ToM gespeichert werden, sogar über ein Firmware-Update hinweg.

<figure>
<img src="figures/dashboard.jpg" style="width:80.0%" />
<figcaption>Dashboard des ToM+</figcaption>
</figure>

Es versucht, den Stil des originalen Twizy-Dashboards beizubehalten, jedoch mit einem moderneren 3D-Look. Wie beim Original sehen Sie die Batterie, den Gang, die verbleibenden Kilometer, die Geschwindigkeit und die Uhrzeit. Hinzugekommen sind aber der genaue **Batterieladestand in Prozent**, das Motordrehmoment, einige Statussymbole, Fahrtinformationen und vieles mehr, das Sie nach Belieben konfigurieren können und das wir später im Detail ansehen.

Die Hauptseite ist anpassbar: Sie können wählen, was darauf angezeigt wird, ebenso wie auf den anderen Seiten, durch die Sie mit dem Taster blättern können, den Sie am Scheibenwischerhebel anbringen können. Das allgemeine Aussehen der anderen Seiten zeigt das Bild: ein Wert im Vordergrund und die übrigen auf der linken Seite. Unten können Sie die angezeigte Seite wechseln, indem Sie auf ihr Symbol tippen.

<figure>
<img src="figures/engine_page.jpg" style="width:80.0%" />
<figcaption>Motorseite des ToM+</figcaption>
</figure>

### WLAN-Verbindung

Die ESP32-Platine in der Black Box kann sich mit einem WLAN-Zugangspunkt verbinden. Sobald ToM+ verbunden ist, können Sie viele Dinge tun. Zum Beispiel kann das Gerät Daten von Ihrem Twizy an Ihren eigenen **MQTT**-Broker übertragen, wo Sie diese Werte nutzen können, um Ihr Fahrzeug in Ihr Smart-Home- bzw. IoT-System einzubinden.

Das ist nicht die einzige WLAN-Funktion von ToM+. Es kann auch selbst als Zugangspunkt mit eigener SSID und eigenem Passwort arbeiten und ein privates Netzwerk ohne Internetverbindung aufbauen. So können Sie sich sicher verbinden, **wobei Sie zustimmen, die Verbindung** beizubehalten, auch wenn sie keinen Internetzugang bietet (auf Android-Telefonen erscheint dazu meist eine Benachrichtigung 10 Sekunden nach dem ersten Verbinden), und anschließend weitere Einstellungen auf den Webserver-Seiten vornehmen, die ToM+ selbst bereitstellt. Geben Sie einfach in Ihrem bevorzugten Browser die feste private IPv4-Adresse von ToM ein (***192.188.1.188***) und los geht's!

<figure>
<img src="figures/landing_page.png" style="width:100.0%" />
<figcaption>Startseite des Webservers</figcaption>
</figure>

Wie Sie sehen, ist der Webserver in dieser neuen Version von ToM viel umfangreicher und benutzerfreundlicher. Sie können bequem durch die Seiten navigieren und Ihr Gerät nach Belieben konfigurieren. Der Webserver ist außerdem responsiv, sodass Sie ihn auch auf dem Smartphone oder Tablet nutzen können.

### Die ToM-App für das Telefon

Zusammen mit den Firmware-Updates für LCD und Black Box wird auch eine einfache Android-App gepflegt, mit der Sie die Echtzeitdaten Ihres Twizy auf Ihrem Smartphone verfolgen können.

Das Layout ahmt die originale Benutzeroberfläche von ToM nach und nutzt das **MQTT**-Protokoll, um die Werte von ToM+ an die App zu übertragen. Sie müssen MQTT daher sowohl in der App als auch auf der MQTT-Seite von ToM+ konfigurieren und dabei die IN- und OUT-Topics vertauschen. Die App wird als **APK**-Datei verteilt, ein Installationspaket für Android-Apps, mit dem Sie die App auch ohne Internetverbindung installieren können. Sie ist [hier erhältlich](https://www.mediafire.com/file/du7px1bzq0zzdxu/TwizOMeter_v3.1.2.apk/file).

Möglicherweise müssen Sie in den Einstellungen Ihres Telefons die Option „Apps aus unbekannten Quellen installieren" aktivieren, um eine Datei mit dieser Endung *(.apk)* öffnen zu können. Beim ersten Start erscheint auf neueren Telefonen eventuell ein Hinweis, dass diese App für eine ältere Android-Version entwickelt wurde: Bestätigen Sie einfach mit OK und ignorieren Sie ihn (die App funktioniert trotzdem). Eine Vorschau der Lade- und der Einstellungsseite der App:

<figure>
<img src="figures/tom_app_charging.png" style="width:80.0%" />
<figcaption>Ladeseite der ToM+-Android-App</figcaption>
</figure>

<figure>
<img src="figures/tom_app_settings.png" style="width:65.0%" />
<figcaption>Einstellungsseite der ToM+-Android-App</figcaption>
</figure>

### Kurzer Überblick über den Stromverbrauch

ToM wird von der 12-V-Batterie versorgt, direkt über den OBD-Anschluss, und verbraucht nur wenig, wie die Messungen unten zeigen.

<figure>
<img src="figures/consumption_off.png" style="width:65.0%" />
<figcaption>Verbrauch bei ausgeschaltetem Twizy</figcaption>
</figure>

Wenn die Hauptplatine aktiv und das Display eingeschaltet ist, verbraucht es etwa 90 mA. Ist zusätzlich das WLAN eingeschaltet, liegt der Verbrauch ungefähr beim unten gezeigten Wert (vielleicht etwas höher wegen der letzten Updates, die die 3D-Grafik eingeführt haben).

<figure>
<img src="figures/consumption_on_wifi.png" style="width:65.0%" />
<figcaption>Verbrauch von ToM+ im eingeschalteten Zustand mit WLAN</figcaption>
</figure>

Wenn der Twizy ausgeschaltet ist, geht die Black Box in den Ruhemodus und verbraucht 18 mA. Außerdem können Sie dank der Touch-Funktion viel einfacher mit dem Gerät und seinem LCD-Display arbeiten. Da es sich um einen resistiven Touchscreen handelt, können Sie die Tasten mit den Fingern oder einem kleinen Eingabestift aus hartem Kunststoff drücken. Er ist nicht so leistungsfähig wie kapazitive Touchscreen-Dashboards, aber wenn Sie ihn einmal ausprobiert haben, wollen Sie ihn nicht mehr missen, glauben Sie mir!

## Lieferumfang des ToM+

ToM+ wird in der Regel in einem braunen Karton verschickt, der die internen Platinen und Sensoren beim Transport vor Stößen schützt. In dieser neueren Version sind keine langen Kabel mehr nötig, nur noch ein kürzeres, das mit der internen ToM+-Hauptplatine verbunden ist. Diese steckt in einem kleinen schwarzen Kunststoffgehäuse, das ich meist „Black Box" nenne. Dazu gehört natürlich das resistive LCD-Touch-Display, auf dem Sie alles anzeigen und konfigurieren können. Keine Schrauben und kein Klebeband mehr! Das Display wird einfach aufgeclipst und sitzt direkt auf dem originalen Dashboard.

<figure>
<img src="figures/box.png" style="width:80.0%" />
<figcaption>Lieferumfang des ToM+</figcaption>
</figure>

### Die Black Box

Die Black Box ist die Hauptplatine von ToM+ und enthält die meisten Bauteile, die das System zum Betrieb braucht. Sie bietet:

-   Einen externen Anschluss für das LCD-Display;

-   Einen Erweiterungsanschluss mit Stromversorgung und GPIO-Pins;

-   Eine eingebaute OBD-Buchse für den CAN-Bus des Twizy;

-   Einen microUSB-Anschluss für Firmware-Updates;

-   Eine Buchse für den Taster am Scheibenwischerhebel.

-   EIN/AUS-Schalter von ToM+

<figure id="fig:blackbox_components">
<img src="figures/black_box.jpg" style="width:75.0%" />
<figcaption>Die Black Box</figcaption>
</figure>

### Der Erweiterungsanschluss

Wenn Sie Ihr ToM+ weiter anpassen möchten, geht das ganz einfach über den Anschluss im Bild. Er liefert eine zusätzliche 5-V-Versorgung über VCC (früher rotes Kabel) und GND (früher schwarzes Kabel), sodass Sie eine externe LED, einen kleinen Summer oder was immer Sie möchten versorgen können. Die beiden anderen Kabel sind universelle Ein-/Ausgangs-Pins (GPIO), PIN1 (früher gelb) und PIN2 (früher blau). Sie können als Eingang oder als Ausgang arbeiten, je nachdem, was Sie auf der *„Expansion"-Seite* des ToM-**Webservers** einstellen. In der neuesten Version des Geräts ist der Erweiterungsanschluss in die Black Box integriert (ohne farbige Kabel), die Pinbelegung bleibt aber gleich. Denken Sie daran, vor der Verwendung die Schutzabdeckung zu entfernen und eine Eingangsspannung von **höchstens 3,3V** zu verwenden. Bei höheren Spannungen sehen Sie einen passenden Spannungsteiler vor.

<figure id="fig:expansion_pinout">
<img src="figures/expansion_bb.jpg" style="width:70.0%" />
<figcaption>Erweiterungsanschluss</figcaption>
</figure>

### Das LCD-Display und die Halterung

Das resistive LCD-Touch-Display sitzt in einer 3D-gedruckten Halterung, die auf das originale Dashboard geclipst wird. Auf Wunsch können Sie auch eine freistehende 3D-Halterung bekommen, um das Display wie beim Standard-ToM auf dem Handschuhfach zu montieren. So haben Sie ein 2-in-1-Gerät, das sich nach Belieben aufclipsen oder freistehend verwenden lässt. Ein microSD-Steckplatz ist für Firmware-Updates zugänglich.

<figure>
<img src="figures/display.png" style="width:80.0%" />
<figcaption>LCD-Display zum Aufclipsen</figcaption>
</figure>

Das Display wird mit einer Schutzfolie geliefert, wie in den Bildern zu sehen, und kann in das 3D-Gehäuse eingesetzt werden. So erhalten Sie eine verstellbare Halterung, die Sie aufstellen können, wo Sie möchten.

<figure>
<img src="figures/3d_stand_wdisplay.png" style="width:80.0%" />
<figcaption>Freistehendes LCD-Display</figcaption>
</figure>

In der freistehenden Version können Sie es mit dem Deckel und den Schrauben befestigen, die zusammen mit der faltbaren 3D-Halterung im Paket liegen, wie in den Bildern unten gezeigt.

<figure id="fig:back_cover">
<img src="figures/back_cover.png" style="width:80.0%" />
<figcaption>Mitgelieferter LCD-Deckel</figcaption>
</figure>

Die 3D-Halterung hat außerdem Löcher im Boden, falls Sie sie auf dem Handschuhfach festschrauben möchten. Die übrigen Löcher im Rahmen dienen dazu, den hinteren Deckel festzuschrauben, damit das Display im Inneren an seinem Platz bleibt.

<figure id="fig:bottom_cover_screwholes">
<img src="figures/bottom_cover_screwholes.png" style="width:80.0%" />
<figcaption>Verschraubung des LCD-Deckels</figcaption>
</figure>

### Weiteres nützliches Zubehör

Im Paket liegt ein Kabelbinder, mit dem Sie die 3D-gedruckte Halterung des Tasters am rechten Scheibenwischerhebel befestigen (ebenfalls enthalten). Außerdem gibt es einen Bonus-Aufkleber, falls Sie das Projekt unterstützen und ihn irgendwo auf Ihren Twizy kleben möchten.

<figure id="fig:cable_tie">
<img src="figures/cable_tie.jpg" style="width:80.0%" />
<figcaption>Kabelbinder</figcaption>
</figure>

<figure id="fig:wiper_stalk_button">
<img src="figures/wiper_stalk_button.jpg" style="width:80.0%" />
<figcaption>3D-gedruckter Taster für den Scheibenwischerhebel</figcaption>
</figure>

<figure>
<img src="figures/sticker.png" style="width:80.0%" />
<figcaption>ToM-Aufkleber</figcaption>
</figure>

# Einbau des Twiz O' Meter in Ihr Fahrzeug

Der Einbau von ToM+ in Ihren Twizy ist wirklich einfach und erfordert keine besonderen Kenntnisse, denn wie ich immer sage: Es ist ein „Plug and Drive"-Gerät! Folgen Sie also diesen wenigen Schritten, um es richtig und schnell einzubauen, oder probieren Sie selbst eine andere Position aus.

## Position des LCD-Displays

Bei der Bestellung können Sie die 3D-Halterung zusätzlich zum aufclipsbaren Display wählen. Sie können das Display also auf zwei Arten einbauen: aufgeclipst oder mit der 3D-Halterung. Die Clip-Variante ist die gängigste und erlaubt es, das Display am Armaturenbrett zu befestigen, während Sie es mit der 3D-Halterung auf eine ebene Fläche im Fahrzeug stellen können (ich empfehle meist das rechte oder linke Handschuhfach).

### Clip-Variante

Wenn Sie diese Variante wählen, ist es wirklich einfach. Sie müssen das Display nur so auf das Armaturenbrett clipsen, dass Sie es während der Fahrt bequem sehen können. Setzen Sie den oberen Teil des Displays auf das Armaturenbrett und drücken Sie dann den unteren Teil an, bis er einrastet.

<figure>
<img src="figures/clip_on.jpg" style="width:80.0%" />
<figcaption>Einbau als Clip-Variante</figcaption>
</figure>

Achten Sie darauf, dass das Kabel im unteren Teil des Displays nicht eingeklemmt wird, sondern sich frei in der dafür vorgesehenen Öffnung bewegen kann, sonst könnten Sie das Kabel beschädigen. Entfernen Sie dann die Schutzfolie, wenn Sie möchten.

### Variante mit 3D-Halterung

Falls mitgeliefert, können Sie das Display mit der 3D-Halterung auf eine ebene Fläche im Fahrzeug stellen. Sie können doppelseitiges Klebeband auf die Unterseite kleben, um sie auf der Fläche zu befestigen. Oder Sie nutzen die Schraublöcher im Boden der Halterung, um sie mit zwei Schrauben zu fixieren.

Achten Sie wie bei der Clip-Variante beim Aufsetzen des Deckels darauf, dass das Kabel im hinteren Teil des Displays nicht eingeklemmt wird, sondern sich frei in der dafür vorgesehenen Öffnung bewegen kann, sonst könnten Sie das Kabel beschädigen. Die genannten Teile sehen Sie in Abbildung [1.3](#fig:back_cover){reference-type="ref" reference="fig:back_cover"} und Abbildung [1.4](#fig:bottom_cover_screwholes){reference-type="ref" reference="fig:bottom_cover_screwholes"} auf Seite . So sieht die 3D-Halterung ohne eingesetztes Display aus.

<figure>
<img src="figures/3d_stand.jpg" style="width:80.0%" />
<figcaption>Leere 3D-gedruckte Halterung</figcaption>
</figure>

### Kabelanschluss

Danach können Sie die Schutzfolie vom Display abziehen und das Kabel für die Stromversorgung einstecken. Das andere Ende des Kabels wird mit der Black Box verbunden, die im nächsten Schritt eingebaut wird. Der Stecker passt nur in einer Richtung, richten Sie ihn also vor dem Einstecken korrekt aus.

<figure>
<img src="figures/bb_connection.jpg" style="width:80.0%" />
<figcaption>Anschluss der Black Box</figcaption>
</figure>

## Position der Black Box

Nachdem Sie entschieden haben, wo das Display sitzen soll, müssen Sie die Black Box anschließen.

Die Black Box wird an die OBD2-Buchse des Fahrzeugs angeschlossen, die sich im linken Handschuhfach des Twizy befindet. Wenn Sie es noch nie geöffnet haben, finden Sie dort eine kleine Kunststoffabdeckung, die Sie entfernen müssen, um an die OBD2-Buchse zu gelangen. Stecken Sie dann einfach die Black Box ein und prüfen Sie, dass sie fest sitzt. Sie passt nur in einer Richtung, richten Sie den Stecker also vor dem Einstecken korrekt aus.

<figure>
<img src="figures/obd_connector.png" style="width:80.0%" />
<figcaption>Lage der OBD2-Buchse im Twizy</figcaption>
</figure>

**Erst nachdem das Display angeschlossen ist**, dürfen Sie den Schalter an der Black Box einschalten. Damit ist der Einbau abgeschlossen! Jetzt können Sie Ihren Twizy starten und die Funktionen von ToM+ genießen.

## Position des Tasters am Scheibenwischerhebel

Jetzt ist es Zeit, den Taster am Scheibenwischerhebel einzubauen (falls mitgeliefert), mit dem Sie ToM+ oder BigToM bedienen können, ohne den Touchscreen zu benutzen. Zur Klarstellung: Dieser Taster ist in Abbildung [1.6](#fig:wiper_stalk_button){reference-type="ref" reference="fig:wiper_stalk_button"} zu sehen und muss an die Buchse neben dem Schalter der Black Box angeschlossen werden, wie in Abbildung [1.1](#fig:blackbox_components){reference-type="ref" reference="fig:blackbox_components"} und unten hervorgehoben.\

<figure>
<img src="figures/ButtonConnector.JPG" style="width:70.0%" />
<figcaption>Anschluss des Scheibenwischer-Tasters an der Black Box.</figcaption>
</figure>

Um den Taster am Scheibenwischerhebel zu befestigen (ich persönlich empfehle den rechten), brauchen Sie einen Kabelbinder, der im Lieferumfang enthalten ist, wie in Abbildung [1.5](#fig:cable_tie){reference-type="ref" reference="fig:cable_tie"} gezeigt.

<figure>
<img src="figures/button_installed.jpg" style="width:80.0%" />
<figcaption>Position des Tasters am Scheibenwischerhebel.</figcaption>
</figure>

Wie der Taster am Scheibenwischerhebel benutzt wird, erfahren Sie in Abschnitt [4.4.7.5](#sec:web_wiper_stalk){reference-type="ref" reference="sec:web_wiper_stalk"}; dort wird auch erklärt, wie Sie die Tastendrücke und die ausgeführten Aktionen anpassen.

## Twin ToM --- Einbau eines zweiten Displays

Der Twin ToM wurde für Besitzer des ursprünglichen **Standard-ToM** entwickelt, um das kleinere LCD-Display als Zusatzbildschirm weiterzuverwenden. Beide Displays arbeiten gleichzeitig mit derselben Black Box, und Sie können verschiedene Seiten gleichzeitig anzeigen. Wenn Sie ein ToM+ besitzen, können Sie das kleinere Display anfragen und ebenfalls einen Zusatzbildschirm nutzen.\
Empfohlen wird, die Dashboard-Seite auf dem größeren Display anzuzeigen (denn diese Seite gibt es auf dem kleineren nicht) und eine beliebige andere Seite auf dem Standard-ToM-Display, zum Beispiel um die Motordaten zu verfolgen.\
Mit der ursprünglichen Black-Box-Version funktioniert das, sobald Sie auf die neueste Firmware-Version aktualisieren. Um beide Displays anzuschließen, brauchen Sie dagegen einen USB-Umschalt-Adapter wie den im Bild unten. Um den **Twin ToM** zu bekommen, schreiben Sie mir einfach eine E-Mail und fragen Sie nach dem Upgrade: Sie erhalten dann das größere ToM+-Display zusammen mit dem gezeigten Adapter.

<figure>
<img src="figures/twintom_adapter.jpg" style="width:70.0%" />
<figcaption>Mitgelieferter Doppel-USB-Adapter für den Twin ToM.</figcaption>
</figure>

Wie bereits erwähnt, ist der Twin ToM mit ToM+ kompatibel, benötigt aber einen anderen Adapter, den Sie zusammen mit dem kleineren Zusatzdisplay erhalten, wenn Sie mich per E-Mail unter **info.twizometer@gmail.com** kontaktieren.

# Erklärung der grundlegenden Benutzeroberfläche

## Liste der Symbole und ihrer Bedeutung {#sec:icon_list}

Die Benutzeroberfläche (UI) von ToM ist wirklich intuitiv und einfach zu bedienen. Jeder Wert wird durch ein eigenes Symbol dargestellt, das meist daran erinnert, wofür dieser Wert nützlich ist. Hier ist eine Liste aller Symbole, die Sie auf dem ToM finden können, mit ihrer Bedeutung.

### Seitensymbole {#sec:page_icon_list}

Seitensymbole sind die Symbole in der unteren Zeile des ToM+-Displays. Mit ihnen wechseln Sie zwischen den verschiedenen Seiten. Mit dem letzten Update haben sie einen neuen 3D-Metall-Look bekommen.

::: tcolorbox
![image](icons/BatteryV2.png){height="8mm"} **Batterieseite**\
Zeigt die wichtigsten Werte der Batterie.
:::

::: tcolorbox
![image](icons/Motor.png){height="8mm"} **Motorseite**\
Zeigt die wichtigsten Werte des Motors.
:::

::: tcolorbox
![image](icons/BatteryInfo2.png){height="8mm"} **Seite Batterie-Info**\
Zeigt detaillierte Informationen zu den Batteriezellen.
:::

::: tcolorbox
![image](icons/Alarm.PNG){height="8mm"} **Seite Alarmprotokoll**\
Zeigt die Liste der zuletzt ausgelösten Alarme mit ihren Details.
:::

::: tcolorbox
![image](icons/Error.png){height="8mm"} **Seite Fehlerprotokoll**\
Zeigt die Liste der letzten Fehler mit ihren Details.
:::

::: tcolorbox
![image](icons/TripLog.png){height="8mm"} **Seite Fahrtenprotokoll**\
Zeigt die Liste der letzten Fahrten mit ihren Details.
:::

::: tcolorbox
![image](icons/Gyroscope.PNG){height="8mm"} **Gyroskopseite**\
Zeigt die wichtigsten Werte des Gyroskops und Verschiedenes.
:::

::: tcolorbox
![image](icons/Street0Ok_v2.png){height="8mm"} **Fahrtseite**\
Zeigt die wichtigsten Werte der ausgewählten Fahrt.
:::

::: tcolorbox
![image](icons/3Dots.PNG){height="8mm"} **Einstellungsseite**\
Zeigt verschiedene Einstellungen und Optionen des ToM+.
:::

### Gruppe Batterie {#sec:item_numbers}

::: tcolorbox
![image](icons/BatterySoc.jpg){height="8mm"} **(1) Ladezustand, SOC (%)**\
Der aktuelle Ladezustand der Batterie.
:::

::: tcolorbox
![image](icons/BatterySoh.jpg){height="8mm"} **(2) Gesundheitszustand, SOH (%)**\
Der aktuelle Gesundheitszustand der Batterie.
:::

::: tcolorbox
![image](icons/BatteryKwh.jpg){height="8mm"} **(6) Verbleibende Batteriekapazität ($kWh$)**\
Die in der Batterie noch gespeicherte Energie.
:::

::: tcolorbox
![image](icons/BatteryA.jpg){height="8mm"} **(7) Momentaner Batteriestrom ($A$)**\
Der Strom, der durch die Batterie fließt.
:::

::: tcolorbox
![image](icons/BatteryA_red.png){height="8mm"} **(7) Batterie-Ladestrom bei Rekuperation ($A$)**\
Der Ladestrom durch regeneratives Bremsen.
:::

::: tcolorbox
![image](icons/BatteryKw.png){height="8mm"} **(54) Momentane Batterieleistung ($kW$)**\
Die Leistung, die durch die Batterie fließt.
:::

::: tcolorbox
![image](icons/Battery3_deg.jpg){height="8mm"} **(3) Batterietemperatur (°C)**\
Die aktuelle Temperatur der Batterie.
:::

::: tcolorbox
![image](icons/BatteryV2.jpg){height="8mm"} **(25) Batteriespannung ($V$)**\
Die aktuelle Spannung der Traktionsbatterie.
:::

::: tcolorbox
![image](icons/BatteryV.jpg){height="8mm"} **(39) Spannung der 12-V-Batterie ($V$)**\
Die aktuelle Spannung der 12-V-Batterie.
:::

::: tcolorbox
![image](icons/BatteryDiff.png){height="8mm"} **(5) Min-Max-Differenz der Batteriezellen ($V$)**\
Die Differenz zwischen der niedrigsten und der höchsten Zellspannung.
:::

### Gruppe Laden

::: tcolorbox
![image](icons/CEta.png){height="8mm"} **(55) Restladezeit ($min$)**\
Die geschätzte Zeit, bis die Batterie vollständig geladen ist.
:::

::: tcolorbox
![image](icons/Charge_deg.png){height="8mm"} **(57) Ladegerättemperatur (°C)**\
Die aktuelle Temperatur des Ladegeräts.
:::

::: tcolorbox
![image](icons/ChargedKwh.png){height="8mm"} **(56) Geladene Energie ($kWh$)**\
Die Energiemenge, die in die Batterie geladen wurde.
:::

::: tcolorbox
![image](icons/ChargeKwh.png){height="8mm"} **(58) Momentane Ladeleistung ($kW$)**\
Die Leistung, die gerade an die Batterie geliefert wird.
:::

### Gruppe Motor

::: tcolorbox
![image](icons/MotoRPM2.jpg){height="8mm"} **(8) Motordrehzahl ($rpm$)**\
Die aktuellen Umdrehungen pro Minute des Motors.
:::

::: tcolorbox
![image](icons/MotorNm.jpg){height="8mm"} **(9) Motordrehmoment ($Nm$)**\
Das aktuell vom Motor erzeugte Drehmoment.
:::

::: tcolorbox
![image](icons/Motor_deg2.jpg){height="8mm"} **(4) Motortemperatur (°C)**\
Die aktuelle Temperatur des Motors.
:::

::: tcolorbox
![image](icons/Sev_deg.png){height="8mm"} **(45) Sevcon-Temperatur (°C)**\
Die aktuelle Temperatur des Sevcon-Motorcontrollers.
:::

### Gruppe Erweiterungsanschluss

::: tcolorbox
![image](icons/Pin1.png){height="8mm"} **(40) Erweiterungsanschluss PIN1 ($0/1$)**\
Der binäre Zustand von PIN1 des Erweiterungsanschlusses.
:::

::: tcolorbox
![image](icons/Pin2.png){height="8mm"} **(41) Erweiterungsanschluss PIN2 ($0/1$)**\
Der binäre Zustand von PIN2 des Erweiterungsanschlusses.
:::

### Gruppe Gyroskop

::: tcolorbox
![image](icons/InclDx.PNG){height="8mm"} **(62) Gyroskop X-Achse rechts (°)**\
Der aktuelle Neigungswinkel nach rechts entlang der X-Achse.
:::

::: tcolorbox
![image](icons/InclSx.PNG){height="8mm"} **(62) Gyroskop X-Achse links (°)**\
Der aktuelle Neigungswinkel nach links entlang der X-Achse.
:::

::: tcolorbox
![image](icons/UphillTwizy.png){height="8mm"} **(63) Steigung nach vorn (°)**\
Der aktuelle Steigungswinkel in Fahrtrichtung.
:::

::: tcolorbox
![image](icons/DownhillTwizy.png){height="8mm"} **(63) Gefälle nach vorn (°)**\
Der aktuelle Gefällewinkel in Fahrtrichtung.
:::

::: tcolorbox
![image](icons/GyroAcc.JPG){height="8mm"} **(61) Beschleunigung laut Gyroskop ($m/s^2$)**\
Die aktuelle Beschleunigung des Fahrzeugs, gemessen vom Gyroskop.
:::

::: tcolorbox
![image](icons/Gtemp.PNG){height="8mm"} **(60) Temperatur der ToM+-Black-Box (°C)**\
Die aktuelle Temperatur der ToM+-Black-Box.
:::

::: tcolorbox
![image](icons/Timer.PNG){height="8mm"} **(59) Verstrichene Zeit ($min$)**\
Die seit dem Einschalten verstrichene Zeit.
:::

### Gruppe Fahrt

::: tcolorbox
![image](icons/tKm.png){height="8mm"} **(46) Fahrtstrecke ($km$)**\
Die in der aktuellen Fahrt zurückgelegte Strecke.
:::

::: tcolorbox
![image](icons/tKmh.png){height="8mm"} **(53) Durchschnittsgeschwindigkeit der Fahrt ($km/h$)**\
Die aktuelle Durchschnittsgeschwindigkeit der laufenden Fahrt.
:::

::: tcolorbox
![image](icons/tKmR.png){height="8mm"} **(47) Restreichweite der Fahrt ($km$)**\
Die verbleibende Reichweite beim aktuellen Verbrauch der Fahrt.
:::

::: tcolorbox
![image](icons/tkWh.png){height="8mm"} **(49) Gesamtenergieverbrauch der Fahrt ($kWh$)**\
Der gesamte Energieverbrauch der laufenden Fahrt.
:::

::: tcolorbox
![image](icons/tkWh100.png){height="8mm"} **(50) Energieverbrauch der Fahrt pro 100 Kilometer ($kWh/100km$)**\
Der aktuelle Energieverbrauch pro 100 Kilometer in der laufenden Fahrt.
:::

::: tcolorbox
![image](icons/tkWh1min.png){height="8mm"} **(52) Energieverbrauch der Fahrt pro Minute ($kWh/min$)**\
Der aktuelle Energieverbrauch pro Minute in der laufenden Fahrt.
:::

::: tcolorbox
![image](icons/tTimer.png){height="8mm"} **(48) Fahrtzeit ($min$)**\
Die in der laufenden Fahrt verstrichene Zeit.
:::

::: tcolorbox
![image](icons/tUphill.png){height="8mm"} **(38) Durchschnittliche Steigung der Fahrt (°)**\
Die durchschnittliche Steigung in der laufenden Fahrt.
:::

::: tcolorbox
![image](icons/tDownhill.png){height="8mm"} **(38) Durchschnittliches Gefälle der Fahrt (°)**\
Das durchschnittliche Gefälle in der laufenden Fahrt.
:::

### Gruppe Dashboard

::: tcolorbox
![image](icons/ODO.png){height="8mm"} **(42) Kilometerzähler ($km$)**\
Die gesamte vom Fahrzeug zurückgelegte Strecke.
:::

::: tcolorbox
![image](icons/Kmh.png){height="8mm"} **Aktuelle Geschwindigkeit ($km/h$)**\
(44) Die aktuelle Geschwindigkeit des Fahrzeugs.
:::

::: tcolorbox
![image](icons/KmhR.png){height="8mm"} **(43) Restreichweite ($km$)**\
Die vom originalen Dashboard berechnete Restreichweite.
:::

::: tcolorbox
![image](icons/KmRCalc.PNG){height="8mm"} **(51) Berechnete Restreichweite ($km$)**\
Die von ToM+ mit einem einstellbaren gewichteten Mittelwert berechnete Restreichweite.
:::

[]{#fig:calculated_kilometers_left label="fig:calculated_kilometers_left"}

## Dashboard-Seite

Dieser Abschnitt erklärt die Dashboard-Seite, die Hauptseite von ToM+ und damit wahrscheinlich die, die Sie am häufigsten nutzen werden. Im Bild unten habe ich die wichtigsten Bereiche nummeriert und erkläre sie in den folgenden Absätzen.

<figure id="fig:dashboard_layout">
<img src="figures/dashboard_numbers.PNG" style="width:80.0%" />
<figcaption>Dashboard-Seite mit nummerierten Bereichen.</figcaption>
</figure>

**1**

:   Aktueller Gang des Fahrzeugs, der normalerweise auch auf dem originalen Dashboard angezeigt wird.

**2**

:   Ein Wert, wahlweise Drehmoment, Leistungsaufnahme oder Stromaufnahme, mit dem der in Punkt 6 beschriebene Leistungsbalken gefüllt wird. Tippen Sie auf den Wert, um zwischen den drei Optionen zu wechseln.

**3**

:   Fehlersymbol, das angezeigt wird, wenn ein Fehler vorliegt.

**4**

:   Zeigt die aktive Fahrt. Tippen Sie auf das Symbol, um die Fahrtseite zu öffnen.

**5**

:   Symbole für MQTT und WLAN. Grau, wenn keine Verbindung besteht, farbig, wenn verbunden. Tippen Sie auf die Symbole, um eine neue WLAN-Suche oder eine erneute MQTT-Verbindung zu starten.

**6**

:   Leistungsbalken mit dem in Punkt 2 gewählten Wert. Ausgehend von der Mittellinie wird der Balken beim Beschleunigen von links nach rechts gefüllt und beim regenerativen Bremsen von rechts nach links. Der Balken wird in jeder Richtung mit einem Farbverlauf gefüllt, und die **Höchst- und Mindestwerte sind einstellbar**, auf der Seite BigToM des Webservers.

**7**

:   Zeigt die momentane Geschwindigkeit des Fahrzeugs. Auf der Webserver-Seite „Advanced Info and Settings" können Sie zwischen km/h und mph wählen.

**8**

:   Motorsymbol: Tippen Sie darauf, um die Motorseite zu öffnen.

**9**

:   Batteriesymbol mit Farbverlauf: Tippen Sie darauf, um die Seite Batterie-Info zu öffnen.

**10**

:   Weitere angezeigte Werte: Durch Tippen auf das Symbol wechseln Sie zwischen ihnen.

**11**

:   Zeigt Uhrzeit und Datum; durch Tippen wechseln Sie zwischen beiden.

**12**

:   Einstellbare Geschwindigkeitswarnung (grün, gelb oder rot); zum Aktivieren siehe Abschnitt [4.4.14](#sec:web_btom_tom_sets){reference-type="ref" reference="sec:web_btom_tom_sets"}.

## Aufbau der Seiten {#sec:main-layout}

Der Aufbau lässt sich in zwei Hauptbereiche gliedern, die wir in den nächsten beiden Absätzen im Detail ansehen. Der erste ist die Datenanzeige, in der Sie den im Vordergrund gezeigten Wert aus den Werten der Seitenleiste wählen können. Der zweite ist die Statusleiste mit Symbolen, meist unten auf der Seite. Die Seiten Batterie, Motor, Gyroskop und Fahrt haben denselben Aufbau, wie im Bild gezeigt.

<figure>
<img src="figures/engine_page.jpg" style="width:80.0%" />
<figcaption>Beispiel für den gemeinsamen Aufbau (die Motorseite).</figcaption>
</figure>

Auf der linken Seite des Bildschirms befindet sich, wie im Foto zu sehen, eine Liste mit vier Werten, die in einem schlichten Raster angeordnet sind. Zu jedem Wert gehören seine Maßeinheit und ein kleines Symbol, das für jeden Wert eindeutig ist; alle wurden in Abschnitt [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"} aufgelistet. Über dem Wert befindet sich ein orangefarbener Fortschrittsbalken, der zeigt, wie groß (oder klein) der Wert im Vergleich zu seinem Höchstwert (oder Mindestwert) ist.\
Der rechte Bereich des Bildschirms wird hauptsächlich vom Vordergrundwert (oder einfach dem ausgewählten Wert) eingenommen. Er zeigt ein großes Twizy-Symbol, umgeben von einem bogenförmigen Fortschrittsbalken, der dieselbe Aufgabe hat wie der zuvor beschriebene kleinere, mit dem einzigen Unterschied, dass er 32 statt nur 16 Stufen hat. An den Enden des Fortschrittsbalkens steht der Bereich oder der Multiplikator des Wertes in der Mitte der Seite, also des Wertes, der zu dem Symbol direkt darüber gehört.\
Unten befindet sich eine Reihe von Symbolen, mit denen Sie zwischen den verschiedenen Seiten von ToM+ wechseln. Die Symbole sind auf allen Seiten gleich und wurden alle in Abschnitt [3.1.1](#sec:page_icon_list){reference-type="ref" reference="sec:page_icon_list"} aufgelistet. In der oberen linken Ecke zeigt ein kleines Symbol den aktuellen Gang des Fahrzeugs. Wenn Sie darauf tippen, **gelangen Sie zurück zur Dashboard-Seite**, die wir gerade besprochen haben. In der oberen rechten Ecke befinden sich drei kleine Punkte, die die Einstellungsseite öffnen. Auf der langen weißen Linie am unteren Bildschirmrand befindet sich schließlich die Statusleiste mit einigen Symbolen, die wir später besprechen.

### Den Vordergrundwert ändern

Den im Vordergrund angezeigten Wert zu ändern ist wirklich einfach und intuitiv. Tippen Sie einfach auf das Symbol des Wertes, den Sie im Vordergrund sehen möchten, und die Werte werden getauscht. So können Sie auch die Werte auf der linken Seite des Bildschirms neu anordnen, was sehr praktisch ist, wenn Sie bestimmte Werte in einer beliebigen Reihenfolge haben möchten.

<figure>
<img src="figures/change_foreground.jpg" style="width:70.0%" />
<figcaption>Beispiel für das Ändern des Vordergrundwertes (auf der Motorseite).</figcaption>
</figure>

Im Bild oben hat der Benutzer zum Beispiel auf das Symbol der Motordrehzahl getippt, die zuvor auf der linken Seite des Bildschirms angezeigt wurde. Die beiden Werte wurden getauscht: Jetzt wird die Motordrehzahl im Vordergrund angezeigt und der Batterie-SOC im linken Raster.

### Die aktive Seite wechseln

Um die aktive Seite zu wechseln, tippen Sie auf das Symbol der gewünschten Seite in der unteren Zeile des Bildschirms. Das Symbol wird orange und die neue Seite wird angezeigt. Im Bild ist die Motorseite aktiv.

<figure>
<img src="figures/changing_page.jpg" style="width:70.0%" />
<figcaption>Beispiel für das Wechseln der aktiven Seite (auf der Motorseite).</figcaption>
</figure>

Alle diese Aktionen lassen sich auch mit dem Taster am rechten Scheibenwischerhebel ausführen, was während der Fahrt sehr praktisch ist, da Sie die Augen auf der Straße und die Hände am Lenkrad behalten können. Mit dem Taster können Sie zwischen den Seiten wechseln, den Vordergrundwert ändern und mehr. Er wird in Abschnitt [4.4.7.5](#sec:web_wiper_stalk){reference-type="ref" reference="sec:web_wiper_stalk"} ausführlich beschrieben.

### Die Statusleiste {#sec:status_icon_bar}

Unter den im vorigen Absatz besprochenen Tasten zum Seitenwechsel befindet sich eine lange weiße Linie, die Ihnen den Status der Netzwerkverbindung anzeigt und auch, wann Alarme oder Fehler ausgelöst werden. Am Anfang der Linie befindet sich, wie im Bild zu sehen, ein kleines Twizy-Symbol mit einer Zahl: Das ist eine Taste, die Sie zur Fahrtseite bringt, die später in Abschnitt [3.6](#sec:trip_page){reference-type="ref" reference="sec:trip_page"} besprochen wird. Sehen wir uns nun die Statusleiste an.

<figure>
<img src="figures/status_icon_bar.jpg" style="width:70.0%" />
<figcaption>Die Statusleiste.</figcaption>
</figure>

Ganz rechts im Bild sehen Sie ein blaues Wellensymbol, das für den Status der **WLAN**-Verbindung steht. Leuchtet es dauerhaft, wie oben, ist ToM mit einem WLAN verbunden, entweder mit einem öffentlichen Netzwerk oder mit einem aus der von Ihnen festgelegten Liste. Ist das Symbol grau, ist ToM mit keinem Netzwerk verbunden und sucht nach einer Wartezeit von fünf Minuten erneut nach WLAN-Netzwerken. Sie können aber auch sofort eine neue Suche erzwingen, indem Sie auf das Symbol tippen. Und schließlich: Blinkt das Symbol, hat ToM bei einer WLAN-Suche ein oder mehrere Netzwerke gefunden und versucht, sich mit einem davon zu verbinden.\
Das nächste Symbol ist eine violette Wolke mit dem Text **„MQTT"** und steht, wie Sie sich denken können, für den Status der **MQTT**-Verbindung. Die Position dieses Symbols ist fest und kann nicht geändert werden, genau wie beim WLAN-Symbol. Eine weitere Gemeinsamkeit mit dem vorigen Symbol: Es kann dauerhaft leuchten oder grau sein, mit derselben Farbbedeutung wie zuvor.\
Dann folgt das Fehlersymbol, ein rotes Rechteck mit dem Text **„ERR"**. Es wird angezeigt, wenn ein Fehler vorliegt, und ausgeblendet, wenn es keine Fehler gibt.\
Zum Schluss gibt es die Alarmsymbole, dargestellt als farbige Sterne. Verfügbar sind die im Bild gezeigten Sterne; welcher Stern für welchen Alarm verwendet wird, wählen Sie auf der Webserver-Seite „Alarm triggers". Dort können Sie auch festlegen, ob sie blinken sollen oder nicht.

<figure id="fig:alarm_icons">
<img src="figures/alarm_icons.png" style="width:70.0%" />
<figcaption>Die Alarmsymbole.</figcaption>
</figure>

### Pop-ups

Auf diesen Seiten erscheinen Pop-ups, je nachdem, was Sie auf der Webserver-Seite „Alarm triggers" eingestellt haben. Es gibt zwei Hauptarten von Pop-ups: Die erste verschwindet erst, wenn Sie sie bemerken und antippen (diese Art blockiert das ganze System und hält die Werte im linken Raster sowie den Vordergrundwert an). Wenn Sie während der Fahrt nicht gestört werden möchten, können Sie stattdessen die zweite Art verwenden, die eigens so entwickelt wurde, dass sie nach 10 Sekunden automatisch verschwindet.\
Hier sehen Sie ein Beispiel für die einfachste Art von Pop-up, bei der das eingekreiste Warnsymbol ständig blinkt. Wie Sie sehen, besteht es aus einem gelben Kasten mit gepunktetem Rand, der das Symbol des Wertes und den Wert selbst enthält, der den zuvor auf der Webserver-Seite eingestellten Alarm ausgelöst hat (Motortemperatur = 35°C).

<figure>
<img src="figures/pop-up.PNG" style="width:70.0%" />
<figcaption>Ein Beispiel für ein Pop-up.</figcaption>
</figure>

## Die Seite Batterie-Info

Die Seite Batterie-Info liefert Ihnen genauere Informationen zu jeder einzelnen Zelle der Batterie. Wie Sie vielleicht wissen, haben die Standardbatterien des Twizy 14 Zellen und einen gemeinsamen Temperatursensor für jeweils zwei Zellen. Auf dieser Seite können Sie die Spannung und die Temperatur jeder Zelle verfolgen und erhalten außerdem einen Überblick über die Gesamtspannung der Batterie. Das Bild zeigt, wie sie normalerweise aussieht.

<figure>
<img src="figures/binfo_page.jpg" style="width:80.0%" />
<figcaption>Die Seite Batterie-Info.</figcaption>
</figure>

### Spannung und Temperatur prüfen

Wie im Bild oben zu sehen, befindet sich auf der linken Seite eine weiße Linie in Form einer Batterie, die eine kleine Tabelle mit den Spannungen der ersten sieben Zellen enthält. Um die Spannungen der übrigen Zellen zu sehen, tippen Sie auf das orange-weiße Pfeilsymbol (das im nächsten Foto eingekreiste), und das Raster zeigt die nächsten Werte.

Wenn Sie erneut auf dieselbe Pfeiltaste tippen, ändern sich die angezeigten Daten noch einmal und zeigen die Zelltemperaturen in Grad Celsius. Auch der Vordergrundwert ändert sich, wie Sie am Symbol darüber erkennen: Er zeigt die Temperatur der gesamten Batterie, die in diesem Beispiel der jeder Zelle entspricht. Die Änderung sehen Sie im Bild unten.

<figure>
<figure>
<img src="figures/binfo_page2.jpg" style="width:100.0%" />
<figcaption>Spannungen der übrigen Zellen.</figcaption>
</figure>
<figure>
<img src="figures/binfo_page3.jpg" style="width:100.0%" />
<figcaption>Zelltemperaturen.</figcaption>
</figure>
<figcaption>Zelltemperaturen.</figcaption>
</figure>

### Die kompakte Seite Batterie-Info {#sec:condensed_binfo}

Wenn Sie noch einmal auf dieselbe Taste tippen, gelangen Sie zu einer besonderen Seite, die alle im vorigen Absatz besprochenen Daten auf einmal enthält.

<figure>
<img src="figures/binfo_page_condensed.png" style="width:80.0%" />
<figcaption>Die kompakte Seite Batterie-Info.</figcaption>
</figure>

Im Foto oben sehen Sie, dass der Bildschirm in zwei Teile geteilt ist. Der erste ist dieselbe weiße Linie in Batterieform, nur etwas größer, damit alle Spannungs- und Temperaturwerte hineinpassen. Die Temperatur steht jeweils zwischen den beiden Zellen, die sich diesen Temperatursensor teilen. Auf der rechten Seite sehen Sie die Werte, die zuvor im Vordergrund angezeigt wurden, d. h. die Gesamtspannung und die Gesamttemperatur der Batterie. An erster Stelle steht außerdem der SOC-Wert, weil er immer nützlich ist.\
Auf dieser Seite war nicht genug Platz für die Tasten zum Seitenwechsel, weil die zuvor besprochenen Statussymbole wichtiger sind. Wenn Sie die Seite wechseln möchten, tippen Sie auf die Exit-Taste in der unteren rechten Ecke; Sie gelangen dann zu einer Seite mit den Bedienelementen zum Wechseln der aktiven Seite.\
Ein wichtiger Hinweis zum letzten Update ist die Differenz zwischen der Zelle mit der niedrigsten und der mit der höchsten Spannung, dargestellt durch einen blauen bzw. roten Punkt. Dieser Wert ist wirklich wichtig, weil er Ihnen zeigt, ob die Batterie gesund ist oder nicht. Ist die Differenz zu hoch, bedeutet das, dass die Batterie unausgeglichen ist, was auf ein Problem hindeuten kann. ToM+ zeigt Ihnen diesen Wert auf der kompakten Seite Batterie-Info an, und Sie können im Webserver auch einen Alarm einstellen, der Sie benachrichtigt, wenn die Differenz zu hoch ist.\
In den Einstellungen können Sie festlegen, ob diese kompakte Batterieseite standardmäßig angezeigt wird, wenn Sie auf die Taste Batterie-Info tippen, oder nicht. Wie das geht, zeigt Abschnitt [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"}. Wenn Sie die Option mit allen vier Seiten aus diesem Absatz wählen, können Sie auf der kompakten Seite auch die Pfeiltaste antippen, um wieder zu den anderen Batterie-Info-Seiten zu wechseln.

## Die Seite Alarmprotokoll {#sec:alarm_log}

Auf dieser Seite sehen Sie alle ausgelösten Alarme, falls Sie einen verpasst oder sie stummgeschaltet haben, um während der Fahrt nicht gestört zu werden. Sehen wir uns an, wie sie aussieht.

<figure>
<img src="figures/alarm_page.jpg" style="width:80.0%" />
<figcaption>Die Seite Alarmprotokoll im 3D-Design.</figcaption>
</figure>

Das Bild zeigt eine kleine Tabelle mit dem Wert, der den Alarm ausgelöst hat, zusammen mit seinem Symbol und seinem Wert. Außerdem habe ich Datum und Uhrzeit hinzugefügt (verfügbar, wenn ToM beim ersten Mal mit einem Netzwerk verbunden war), damit Sie wissen, wann der Eintrag in die Liste aufgenommen wurde.\
In den nächsten Bildern (noch im alten Design) betreffen die meisten Einträge den Batterie-SOC, genauer gesagt, wenn er unter 30% fällt. Wie Sie Ihre eigenen Alarme im Webserver einstellen, erfahren Sie in Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}.

<figure>
<img src="figures/alarm_log_old1.png" style="width:70.0%" />
<figcaption>Die Seite Alarmprotokoll im 3D-Design.</figcaption>
</figure>

### Ältere Alarme ansehen

Wenn Sie ältere Alarme sehen möchten, die nicht unter den ersten sieben in der Liste erscheinen, tippen Sie auf das gelbe Warnsymbol oben in der Tabelle; dann werden die angezeigten Werte durch ältere ersetzt. Das können Sie zweimal tun, denn ToM kann bis zu 21 Alarme speichern und vergisst die älteren.

<figure>
<img src="figures/alarm_log_old2.png" style="width:100.0%" />
<figcaption>Wechseln der angezeigten Alarme.</figcaption>
</figure>

Wie Sie in diesen beiden Fotos der Seite Alarmprotokoll sehen, wurden nach dem Antippen der eingekreisten gelben Warntaste ältere Daten angezeigt, wie Sie beim Vergleich der Daten feststellen können. Auch der Eintragszähler links hat sich geändert (8--14).

### Einen Alarmeintrag löschen {#sec:delete_log_record}

Wenn Sie einen oder mehrere Einträge nicht mehr brauchen, können Sie sie löschen. Wählen Sie die Einträge, die endgültig entfernt werden sollen, durch Antippen ihres Datums oder ihrer Uhrzeit aus (neben den gewählten Einträgen erscheint ein kleines rotes Häkchen). Tippen Sie dann auf das im zweiten Foto gelb eingekreiste Papierkorbsymbol, um die ausgewählten Einträge zu löschen. Diese Einträge verschwinden und werden durch die folgenden ersetzt, sodass sich die ganze Liste verschiebt, wie Sie im zweiten Bild sehen.

<figure>
<img src="figures/alarm_log_old3.jpg" style="width:100.0%" />
<figcaption>Löschen ausgewählter Alarmeinträge.</figcaption>
</figure>

Auf dieser Seite gibt es weder eine Statusleiste noch Tasten zum Seitenwechsel, da es eher eine Einstellungsseite ist, die solche Bedienelemente nicht braucht. Zum Verlassen tippen Sie auf die Pfeiltaste in der unteren rechten Ecke: ToM bringt Sie zurück zu der Seite, die Sie vor dem Alarmprotokoll angesehen haben, und von dort können Sie die aktive Seite wieder wechseln.

## Die Fahrtseite {#sec:trip_page}

Diese Seite speichert die Daten einer Fahrt *(eine Fahrt ist die Zeit vom Losfahren bis zum Ausschalten Ihres Twizy)*; beim nächsten Losfahren können Sie dann entscheiden, ob Sie diese Werte behalten oder verwerfen. Sie können gleichzeitig bis zu fünf Fahrten speichern. Der Aufbau entspricht dem der Hauptseite; wie Sie die Reihenfolge der Werte oder den Vordergrundwert ändern, wurde bereits in Abschnitt [3.3](#sec:main-layout){reference-type="ref" reference="sec:main-layout"} erklärt. In den nächsten Absätzen geht es darum, wie Sie eine Fahrt zurücksetzen und die aktuelle Fahrt wechseln.

<figure>
<img src="figures/trip_page_full.jpg" style="width:80.0%" />
<figcaption>Die Fahrtseite.</figcaption>
</figure>

### Die aktuelle Fahrt wechseln

Wenn Sie die Daten in einer bestimmten Fahrt von 1 bis 5 aufzeichnen möchten, tippen Sie auf das im vorigen Bild gelb eingekreiste Fahrtsymbol. Beim ersten Antippen gelangen Sie zu Fahrt Nr. 1; durch wiederholtes Antippen wechseln Sie durch alle verfügbaren Fahrten, sodass Sie die auswählen können, die Sie beginnen oder fortsetzen möchten.\
In welcher Fahrt ToM gerade aufzeichnet, sehen Sie an der orangefarbenen Zahl im Fahrtsymbol. Nachdem Sie die gewünschte Fahrt gewählt haben, können Sie auch die aktive Seite wechseln, ohne die gewählte Fahrt zu verlieren, denn ToM zeichnet die Werte weiter auf, auch wenn die Fahrtseite nicht angezeigt wird.

### Fahrtaufzeichnung deaktivieren

In diesem Beispiel befinde ich mich auf der Motorseite und zeichne Daten in der fünften Fahrt auf, wie die kleine orangefarbene Zahl neben dem Fahrtsymbol zeigt. Wenn Sie die Fahrtaufzeichnung pausieren möchten, **halten Sie auf dem ToM+ die Fahrttaste drei Sekunden lang gedrückt**, während eine andere Seite aktiv ist (in diesem Beispiel die Batterieseite).\

<figure>
<figure>
<img src="figures/trip_page_on.jpg" style="width:100.0%" />
<figcaption>Fahrtaufzeichnung aktiv in Fahrt 5.</figcaption>
</figure>
<figure>
<img src="figures/trip_page_off.jpg" style="width:100.0%" />
<figcaption>Fahrtaufzeichnung pausiert.</figcaption>
</figure>
<figcaption>Fahrtaufzeichnung pausiert.</figcaption>
</figure>

Sobald Sie loslassen, zeigt ToM+ im kleinen Fahrtsymbol ein Kartensymbol statt der Fahrtnummer, um Ihnen zu zeigen, dass keine Daten mehr aufgezeichnet werden (zweites Bild). Wenn Sie die Aufzeichnung wieder starten möchten, tippen Sie auf die Fahrttaste, bis Sie beim Durchblättern der verfügbaren Fahrten die gewünschte gefunden haben.

### Eine Fahrt zurücksetzen

Wenn Sie die Daten einer bestimmten Fahrt löschen möchten, wählen Sie sie aus und **halten die Fahrttaste drei Sekunden lang gedrückt**. Sobald Sie loslassen, sollten alle Fahrtwerte auf der Seite zurückgesetzt sein (normalerweise auf null). Der Unterschied zur vorigen Aktion: Hier werden die Fahrtdaten gelöscht, dort werden sie nur pausiert. Außerdem müssen Sie hier auf der Fahrtseite sein, während Sie dort auf einer beliebigen anderen Seite sein müssen.

## Die Seite Fahrtenverlauf {#sec:trip_history}

Diese Seite speichert die Daten der letzten zwanzig Fahrten und ist wie die Seite Alarmprotokoll aufgebaut. Die Werte werden nur aktualisiert und gespeichert, wenn die gewählte Fahrt die **Nummer 5** ist.

### So öffnen Sie die Seite Fahrtenverlauf

Diese Seite ist nicht direkt von der Hauptseite aus erreichbar: Sie öffnen sie, indem Sie **das Symbol des Alarmprotokolls lange gedrückt halten** (also das vierte) in der unteren Zeile des Bildschirms, bis es sich ändert. Der Grund: Die Seite Fahrtenverlauf werden Sie nicht oft brauchen, deshalb wurde sie, wie auch die Fehlerseite, von der Hauptseite ausgeblendet, um Platz zu sparen. Die Reihenfolge der Seiten beim **langen Drücken des Alarmprotokoll-Symbols** ist also: Seite Alarmprotokoll (Abschnitt [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"}) $\rightarrow$ Fehlerseite (Abschnitt [3.8](#sec:error_page){reference-type="ref" reference="sec:error_page"}) $\rightarrow$ Seite Fahrtenverlauf $\rightarrow$ zurück zur Seite Alarmprotokoll, jeweils mit dem passenden Symbol. Beim nächsten Einschalten von ToM+ ist die Seite Fahrtenverlauf das vierte Standardsymbol.\

<figure>
<img src="figures/enter_trip_log_page.jpg" style="width:80.0%" />
<figcaption>Das Symbol zum Öffnen der Seite Fahrtenverlauf.</figcaption>
</figure>

### Die wichtigsten Bedienelemente der Seite Fahrtenverlauf

<figure>
<img src="figures/trip_history_page.jpg" style="width:80.0%" />
<figcaption>Die Seite Fahrtenverlauf.</figcaption>
</figure>

In diesem Bild sehen Sie die ersten sieben gespeicherten Fahrten mit Datum, Uhrzeit und zurückgelegter Strecke. Sie können die in jeder Zeile angezeigten Daten ganz einfach ändern, indem Sie auf das Symbol des Wertes tippen, wie unten gezeigt. Die Anzeige wechselt durch die meisten verfügbaren Fahrtdaten, sodass Sie wählen können, welche angezeigt werden. In den nächsten Bildern sehen Sie dieselbe Seite mit dem Energieverbrauch und der Durchschnittsgeschwindigkeit der Fahrt.

<figure>
<figure>
<img src="figures/trip_log_kwh.jpg" style="width:100.0%" />
<figcaption>Anzeige des Energieverbrauchs der Fahrt.</figcaption>
</figure>
<figure>
<img src="figures/trip_log_kmh.jpg" style="width:100.0%" />
<figcaption>Anzeige der Durchschnittsgeschwindigkeit der Fahrt.</figcaption>
</figure>
<figcaption>Anzeige der Durchschnittsgeschwindigkeit der Fahrt.</figcaption>
</figure>

Im Webserver sehen Sie alle Werte auf einmal; das wird in Abschnitt [4.4.5](#sec:web_trip_history){reference-type="ref" reference="sec:web_trip_history"} erklärt.

## Die Fehlerseite {#sec:error_page}

Diese Seite ähnelt der Seite Alarmprotokoll und der Seite Fahrtenverlauf, zeigt aber die zuletzt aufgetretenen DTC-Fehler. Wie Sie Einträge löschen oder ältere ansehen, wurde bereits in Abschnitt [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"} erklärt.

### So öffnen Sie die Fehlerseite

Diese Seite ist nicht direkt von der Hauptseite aus erreichbar: Sie öffnen sie, indem Sie **das Symbol des Alarmprotokolls lange gedrückt halten** (also das vierte) in der unteren Zeile des Bildschirms, bis es sich ändert. Wie bereits besprochen, ist die Reihenfolge der Seiten beim langen Drücken des Alarmprotokoll-Symbols: Seite Alarmprotokoll (Abschnitt [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"}) $\rightarrow$ Fehlerseite $\rightarrow$ Seite Fahrtenverlauf (Abschnitt [3.7](#sec:trip_history){reference-type="ref" reference="sec:trip_history"}) $\rightarrow$ zurück zur Seite Alarmprotokoll, jeweils mit dem passenden Symbol. Beim nächsten Einschalten von ToM+ ist die Fehlerseite das vierte Standardsymbol.\

<figure>
<figure>
<img src="figures/enter_error_page.jpg" style="width:100.0%" />
<figcaption>Das Symbol zum Öffnen der Fehlerseite.</figcaption>
</figure>
<figure>
<img src="figures/error_page.jpg" style="width:100.0%" />
<figcaption>Anzeige der Fehlerseite.</figcaption>
</figure>
<figcaption>Anzeige der Fehlerseite.</figcaption>
</figure>

### Die wichtigsten Bedienelemente der Fehlerseite

Wie Sie im zweiten Bild oben sehen, ähnelt die Fehlerseite der Seite Alarmprotokoll. Sie zeigt eine Liste der letzten 14 aufgetretenen Fehler mit Kilometerstand (ODO), DTC-Nummer, DF-Nummer (falls verfügbar) und einem passenden Symbol. Weitere Informationen wie SOC, Geschwindigkeit und eine Kurzbeschreibung finden Sie auf der entsprechenden Seite des Webservers (Abschnitt [4.4.15](#sec:web_diagnostic){reference-type="ref" reference="sec:web_diagnostic"}).\
Durch Antippen des Fehlersymbols (im Bild gelb eingekreist) wechseln Sie zwischen den Seiten der gespeicherten Fehler, insgesamt 14. Die erste Seite zeigt die letzten 7 Fehler, die zweite die älteren. Um **Fehlereinträge zu löschen**, sowohl auf dieser Seite als auch im Fahrzeug, tippen Sie einfach auf das Papierkorbsymbol.\
Wie Sie DF-Nummern und Beschreibungen aktivieren, lesen Sie in Abschnitt [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"}. Werden DF-Nummern angezeigt (statt *???*), können Sie auf die Nummer tippen, um eine **zusätzliche Beschreibung** des gewählten Fehlers zu erhalten. Die siebte Zeile wird durch diese Zusatzinformation ersetzt; durch Antippen blenden Sie sie wieder aus.\
Wie auf anderen Seiten war nicht genug Platz für die Tasten zum Seitenwechsel. Tippen Sie daher auf die Exit-Taste in der unteren rechten Ecke, um zur vorigen Seite zurückzukehren, und wechseln Sie dann bei Bedarf die aktive Seite.

## Die Ladeseite {#sec:charging_page}

Diese Seite wird während der Fahrt nicht angezeigt, und es gibt keine eigene Taste dafür. Das liegt vor allem daran, dass diese Ladeanzeige automatisch erscheint, wenn der Twizy gerade geladen wird.

Wie Sie im Bild sehen, ist der Aufbau derselbe wie bei der Dashboard-Seite. Der aktuelle SOC wird in der Mitte anstelle der Geschwindigkeit angezeigt.\
Außerdem startet eine Animation, deren Geschwindigkeit von der Ladeleistung abhängt. Im Foto unten sehen Sie auch einige ladespezifische Werte, die Sie in den Einstellungen ändern können, wie später erklärt wird. Auf dieser Seite gibt es keine Statusleiste, aber Sie haben weiterhin die Netzwerkstatus-Symbole in der unteren rechten Ecke, da Sie die Ladewerte Ihres Fahrzeugs auch bei ausgeschaltetem Fahrzeug verfolgen können. ToM+ schaltet sich nämlich automatisch ein, wenn Sie Ihren Twizy an eine geeignete Stromquelle anschließen.

<figure>
<img src="figures/charging_page.jpg" style="width:80.0%" />
<figcaption>Die Ladeseite.</figcaption>
</figure>

**1**

:   In der Batterie gespeicherte Energie, angegeben in $kWh$.

**2**

:   Ein Wert, wahlweise Drehmoment, Leistungsaufnahme oder Stromaufnahme, mit dem der blaue Teil des Leistungsbalkens gefüllt wird. Tippen Sie auf den Wert, um zwischen den drei Optionen zu wechseln.

**3**

:   Aktuelle Ladeleistung, angegeben in $kW$, mit der die rechte Seite des Leistungsbalkens gefüllt wird.

**4**

:   Zeigt die ETA, d. h. die geschätzte Zeit bis zum Ende des Ladevorgangs.

**5**

:   Der aktuelle SOC, d. h. der Ladezustand der Batterie, angegeben in %.

**6**

:   Weitere angezeigte Werte: Durch Tippen auf das Symbol wechseln Sie zwischen ihnen.

**7**

:   Symbole für MQTT und WLAN. Grau, wenn keine Verbindung besteht, farbig, wenn verbunden. Tippen Sie auf die Symbole, um eine neue WLAN-Suche oder eine erneute MQTT-Verbindung zu starten.

**8**

:   Direkttaste zur Einstellungsseite, um auf erweiterte Einstellungen zuzugreifen.

## Die Einstellungsseite {#sec:settings_page}

Damit sich ToM noch besser anpassen lässt, gibt es die Einstellungsseite, die Sie durch Antippen der drei Punkte in der oberen rechten Ecke jeder Hauptseite öffnen. Hier können Sie das grundlegende Aussehen Ihres persönlichen ToM ganz einfach ändern.

<figure id="fig:settings_page">
<img src="figures/settings_page1.jpg" style="width:80.0%" />
<figcaption>Die erste Einstellungsseite.</figcaption>
</figure>

Die letzte Zeile liefert Informationen zu Ihrem persönlichen ToM und zeigt:

-   Die **Seriennummer** Ihres ToM im ersten Feld (in der Abbildung oben unkenntlich gemacht)

-   Die Firmware-Version der Black Box (ESP) (in der Abbildung derzeit 2.4)

-   Die Firmware-Version des LCD-Touch-Displays (in der Abbildung derzeit 2.4)

Wie Sie auf die neueste Firmware-Version aktualisieren, wird in Abschnitt [5](#sec:update_procedure){reference-type="ref" reference="sec:update_procedure"} erklärt.

### Erste Einstellungsseite

Wie Sie im Bild oben sehen, zeigt die eingekreiste Taste in der oberen rechten Ecke an, auf welcher Einstellungsseite Sie sich gerade befinden. Hier ist es die erste, aber Sie können sie antippen, um zur zweiten zu wechseln. Die erste Seite betrifft hauptsächlich das Aussehen von ToM+, die zweite das Verhalten von ToM+ und einige weitere erweiterte Einstellungen.

#### Werte der Seiten anpassen

Wenn Sie die Reihenfolge der auf einer Seite angezeigten Daten ändern oder sogar Daten verschiedener Seiten kombinieren möchten, geht das auf der Einstellungsseite mit den folgenden Schritten.

<figure>
<img src="figures/settings_page1_values.jpg" style="width:80.0%" />
<figcaption>Werte der Seiten anpassen.</figcaption>
</figure>

Durch Antippen des ersten Symbols wechseln Sie durch alle verfügbaren Seiten, deren Symbole in Abschnitt [3.1.1](#sec:page_icon_list){reference-type="ref" reference="sec:page_icon_list"} erklärt wurden, und können die Werte für die jeweilige Seite anpassen. Im Bild oben hat der Benutzer die Gyroskopseite gewählt; rechts sehen Sie also die Werte, die derzeit für diese Seite eingestellt sind.\
Jedes der fünf Symbole unter der Überschrift **Displayed Data** lässt sich durch einfaches Antippen ändern: Sie wechseln durch alle Werte, bis Sie den gewünschten gefunden haben (die Bedeutung der Symbole wird in Abschnitt [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"} erklärt). Sie können zum Beispiel auch Motordaten auf die Batterieseite legen und so beide kombinieren.\

<figure id="fig:icon_arrangement">
<img src="figures/settings_page1_matching.jpg" style="width:80.0%" />
<figcaption>Resultierende Anordnung der Werte.</figcaption>
</figure>

Nachdem Sie die angezeigten Werte angepasst haben, **denken Sie daran, mit der Exit-Taste zu speichern**. Die neue Konfiguration sieht dann wie in der Abbildung aus: Der erste Wert wird im Vordergrund in der Mitte der Seite angezeigt, alle anderen werden in der Tabelle links in der Reihenfolge aufgeführt, die Sie auf der Einstellungsseite festgelegt haben.

#### Die Startseite wählen

Sie können wählen, welche Seite als erste angezeigt wird, wenn Sie die Dashboard-Seite verlassen. Tippen Sie dazu auf das Symbol und wechseln Sie durch alle verfügbaren Seiten, bis Sie die gewünschte gefunden haben. Beachten Sie, dass diese Einstellung bei ToM+ ignoriert wird, weil dort immer die Dashboard-Seite als Startseite angezeigt wird. Sie gilt also nur für den Standard-ToM.\
Im Bild unten hat der Benutzer die Batterieseite gewählt; beim Verlassen der Dashboard-Seite zeigt ToM+ also zuerst diese an.\

<figure>
<img src="figures/settings_page1_bright.jpg" style="width:70.0%" />
<figcaption>Startseite und Helligkeit anpassen.</figcaption>
</figure>

#### Display-Helligkeit einstellen

Wie Sie im Bild oben sehen, können Sie die Display-Helligkeit mit den Tasten `-` und `+` einstellen. Die Helligkeit lässt sich von 0 bis 100% einstellen, und die Änderung wird sofort übernommen.\

#### Ladeseite aktivieren/deaktivieren

ToM+ hat eine eigene Seite, die genauere Ladedaten anzeigt (Abschnitt [3.9](#sec:charging_page){reference-type="ref" reference="sec:charging_page"}). Sie können wählen, ob sie aktiviert bleibt (*glauben Sie mir, es lohnt sich!*) oder deaktiviert wird.

Tippen Sie auf den Schiebeschalter links oder schieben Sie ihn, um zwischen ON und OFF zu wählen. Steht der Schiebeschalter auf ON, startet ToM und lädt die Ladeseite, wenn Ihr Twizy geladen wird; im Zustand OFF bleibt es während des Ladens ausgeschaltet. Um Ihre Änderungen zu speichern, tippen Sie auf die Exit-Taste in der unteren rechten Ecke.\

<figure>
<img src="figures/settings_page1_charge.jpg" style="width:70.0%" />
<figcaption>Ladeseite und Batterie-kWh anpassen.</figcaption>
</figure>

#### Die Batteriekapazität einstellen

Sie können die Kapazität Ihrer Batterie in kWh einstellen, was nützlich ist, wenn Ihr Twizy eine andere als die Standardbatterie hat. So kann ToM+ die Restreichweite genauer berechnen. Mit den Tasten `-` und `+` ändern Sie den Wert in Schritten von 0,1 kWh, und die Änderung wird sofort übernommen. **Speichern Sie die neue Konfiguration** unbedingt mit der Exit-Taste in der unteren rechten Ecke.

#### Das Gyroskopmodul kalibrieren

Wenn Sie den Eindruck haben, dass die Neigungswerte des Gyroskops falsch sein könnten, tippen Sie auf die Taste „CALIBRATE", die das Gyroskop kalibriert. Stellen Sie sicher, dass Ihr Twizy dabei **auf einer ebenen Fläche** steht, sonst werden Ihre Neigungswerte noch schlechter. Der Ablauf ist hier unten gezeigt:

<figure>
<img src="figures/settings_page1_calibrate.jpg" style="width:70.0%" />
<figcaption>Kalibrierung des Gyroskops.</figcaption>
</figure>

#### Den Modus der Batterieseite ändern

Sie können wählen, ob beim Antippen der Taste Batterie-Info nur die kompakte Seite Batterie-Info (Abschnitt [3.4.2](#sec:condensed_binfo){reference-type="ref" reference="sec:condensed_binfo"}) angezeigt wird oder nicht.

Die beiden verfügbaren Optionen sind *'Condensed'* und *'Multiple'*; Sie wechseln zwischen ihnen durch Antippen des Textes. Die Änderung wird übernommen, sobald Sie auf die Exit-Taste in der unteren rechten Ecke tippen. Der Modus **Multiple** zeigt alle vier in Abschnitt [3.4.2](#sec:condensed_binfo){reference-type="ref" reference="sec:condensed_binfo"} besprochenen Batterieseiten, der Modus **Condensed** nur die kompakte Seite.\

### Zweite Einstellungsseite

Diese zweite Einstellungsseite enthält einige erweiterte Einstellungen zum Ladevorgang. Sie öffnen sie mit der eingekreisten Taste in der oberen rechten Ecke der ersten Einstellungsseite; durch erneutes Antippen kehren Sie zur ersten Einstellungsseite zurück.\

<figure>
<img src="figures/settings_page2.jpg" style="width:80.0%" />
<figcaption>Zweite Einstellungsseite.</figcaption>
</figure>

#### Die Ladestufe ändern

Sie können die maximale Ladestufe der Batterie Ihres Twizy wählen, was nützlich ist, wenn Sie die von der Batterie aufgenommene Leistung begrenzen möchten, um ihre Lebensdauer zu verlängern, oder aus anderen Gründen. Die Stufe *'0'* bedeutet, dass der Begrenzer deaktiviert ist; die Stufen *'1'* bis *'7'* verwenden die jeweilige Ladestufe bis zum verfügbaren Maximum.

Mit den Tasten `-` und `+` erhöhen oder verringern Sie die Stufe. Die Änderung gilt für den laufenden Ladevorgang, falls bereits geladen wird, sonst für den nächsten.\

<figure>
<img src="figures/settings_page2_lvl.jpg" style="width:50.0%" />
<figcaption>Ladestufe ändern.</figcaption>
</figure>

#### Manuelle Steuerung von PIN1 des Erweiterungsanschlusses

Einige Benutzer haben gemeldet, dass eine manuelle Steuerung von PIN1 des Erweiterungsanschlusses nützlich wäre; dieser Pin steuert normalerweise ein zusätzliches Ladegerät. Bei Bedarf können Sie PIN1 daher mit der Taste ON/OFF manuell steuern. Die Änderung wird übernommen, sobald Sie auf die Exit-Taste in der unteren rechten Ecke tippen.\

<figure>
<img src="figures/settings_page2_stop.jpg" style="width:70.0%" />
<figcaption>Manuelle Steuerung von PIN1 und Lade-Stopp beim gewählten SOC.</figcaption>
</figure>

#### Den Ladevorgang bei einem bestimmten SOC beenden

Sie können den Ladevorgang bei einem bestimmten SOC beenden lassen, was nützlich ist, wenn Sie die Lebensdauer der Batterie verlängern möchten. Sie können den Wert von 0 bis 100% mit den Tasten `-` und `+` einstellen. Die Änderung gilt für den laufenden Ladevorgang, falls bereits geladen wird, sonst für den nächsten.\

#### Eine Ladung mit maximalen Parametern durchführen

Sie können eine Ladung ohne Leistungs- und SOC-Grenzen durchführen, was nützlich ist, wenn Sie ab und zu die Batteriezellen ausgleichen möchten. Mit der Taste starten Sie die Ladung mit maximalen Parametern; sie gilt für den laufenden Ladevorgang, falls bereits geladen wird, sonst für den nächsten.\

<figure>
<img src="figures/settings_page2_max.jpg" style="width:70.0%" />
<figcaption>Ladung mit maximalen Parametern und Abbruch des Ladevorgangs.</figcaption>
</figure>

#### Den Ladevorgang abbrechen

Sie können den Ladevorgang abbrechen, was nützlich ist, wenn Sie das Laden sofort beenden möchten. Mit der Taste brechen Sie den Ladevorgang ab; das geschieht sofort.\

### Das Menü auf der rechten Seite

::: tcolorbox
![image](icons/SetupRed1.png){height="8mm"} **Einstellungsseite (1 oder 2)**\
Zeigt, auf welcher Einstellungsseite Sie sich befinden. Antippen zum Wechseln.
:::

::: tcolorbox
![image](icons/WifiBianco.PNG){height="8mm"} **Seite WLAN-Einstellungen**\
Wechselt zu den WLAN-Einstellungen. (Abschnitt [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"})
:::

::: tcolorbox
![image](icons/MQTTbianco.PNG){height="8mm"} **Seite MQTT-Einstellungen**\
Wechselt zu den MQTT-Einstellungen. (Abschnitt [4.2](#sec:MQTT){reference-type="ref" reference="sec:MQTT"})
:::

::: tcolorbox
![image](icons/ExitIcon2.png){height="8mm"} **Taste Speichern und Beenden**\
Speichert die Änderungen und kehrt zur letzten Seite zurück.
:::

# Erweiterte Konfiguration von ToM+

## Die Seite WLAN-Einstellungen {#sec:wifi_settings}

Seit der zweiten Firmware-Version kann Ihr ToM+ über ein eingebautes WLAN-Modul eine Verbindung zum Internet herstellen. So können Sie die Echtzeitdaten Ihres Twizy ansehen, in Kombination mit dem MQTT-Protokoll, das in Abschnitt [4.2](#sec:MQTT){reference-type="ref" reference="sec:MQTT"} behandelt wird.\

<figure>
<img src="figures/wifi_settings_3d.png" style="width:80.0%" />
<figcaption>Die Seite WLAN-Einstellungen.</figcaption>
</figure>

Die Seite speichert bis zu vier Verbindungsprofile, damit ToM+ mit dem Internet verbunden ist, wenn Sie zu Hause, bei der Arbeit oder an einem öffentlichen Ort mit kostenlosem WLAN sind.\
Außerdem hat ToM+ eine Weboberfläche, auf der Sie Daten in Echtzeit verfolgen oder Ihre Einstellungen viel bequemer anpassen können. Sehen wir uns nun an, warum sich das lohnt...

### Vorteile des WLAN von ToM+

Seit der zweiten Firmware-Version kann Ihr ToM+ über ein eingebautes WLAN-Modul eine Verbindung zum Internet herstellen, und damit schalten Sie viele weitere Funktionen frei. Jetzt können Sie die Daten Ihres Twizy aus der Ferne auf Ihrem Smartphone abrufen!\
Sie müssen den Ladezustand Ihres Twizy nicht mehr selbst kontrollieren, denn diese neue Funktion sendet die Ladedaten direkt auf Ihr Smartphone, und sie bleiben dabei geschützt und privat. Dazu ist nur etwas MQTT-Konfiguration nötig.\

-   Kein ständiges Nachsehen mehr, wie weit Ihr Twizy geladen ist!

-   Viele Möglichkeiten, Ihren Twizy über MQTT in ein IoT-System einzubinden

-   WLAN beeinflusst weder den Stromverbrauch noch die Leistung von ToM nennenswert

-   Eine neue Webseite mit Echtzeitdaten des Twizy und benutzerfreundlichen ToM-Einstellungen

### Ein WLAN-Verbindungsprofil hinzufügen {#sec:add_wifi_profile}

Auf dieser neuen Einstellungsseite gibt es eine kleine Tabelle mit vier Zeilen und zwei Spalten. Die erste Spalte enthält die **SSID** (d. h. den Namen) des Netzwerks, mit dem Sie sich verbinden möchten. Gemeint ist der Name, den Sie auf Ihrem Telefon oder Laptop sehen. Er kann alphanumerisch sein, und Groß- und Kleinschreibung wird unterschieden (achten Sie also auf die richtige Schreibweise!). Die zweite Spalte unter der Überschrift **„KEY"** ist für das WLAN-Passwort.\
Wenn Sie auf eine Tabellenzelle tippen, egal ob SSID oder Passwort, öffnet ToM+ eine Tastaturseite, auf der Sie Ihre Daten eingeben können. Mit OK bestätigen Sie die Eingabe und gelangen zurück zur Seite WLAN-Einstellungen. Die Tastaturseite wird in Abschnitt [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"} besprochen.\
Derzeit können Sie **vier verschiedene Verbindungsprofile** mit vier Paaren aus SSID und Passwort einrichten. Wenn Sie kein Profil einrichten, die WLAN-Schalter aber aktiviert sind, führt ToM+ trotzdem alle zwei Minuten eine WLAN-Suche durch, um offene Netzwerke ohne Passwortschutz zu finden, und versucht dann, sich zu verbinden. Tippen Sie unten auf die **Pfeiltaste rechts, um zu speichern**.\
Das vierte WLAN-Verbindungsprofil ist besonders, denn das Feld **„KEY 4"** dient sowohl als normales Passwortfeld für die letzte SSID als auch zum Ändern des Standard-Passworts des Webservers, wie in Abschnitt [4.4.3](#sec:web_change_password){reference-type="ref" reference="sec:web_change_password"} erklärt.

Außerdem gibt es einige Spezialcodes, die Sie in dieses Feld eingeben können, um geheime Einstellungen vorzunehmen. Bei diesen Codes wird Groß- und Kleinschreibung unterschieden; richtig geschrieben verändern sie Ihr Feld **„KEY 4"** nicht, da ToM+ sie nur als Befehle verwendet. Sie können **GIVE_ME_DF!** eingeben (genau wie hier geschrieben, auch mit Unterstrichen und Ausrufezeichen), um *die DF-Fehlernummern und Fehlerbeschreibungen anzuzeigen*, sowohl auf dem Display als auch in der Weboberfläche.\
**ACHTUNG!** Die Befehle werden von ToM+ nur ausgeführt, wenn sie auf dieser Seite WLAN-Einstellungen eingegeben werden, nicht in der später besprochenen Weboberfläche. Da außerdem die Herkunft der DF-Nummern nicht geklärt ist, entscheiden Sie selbst, ob Sie diese Funktion aktivieren, und tun dies auf eigene Verantwortung.

### WLAN-Verbindung prüfen {#sec:check_wifi_connection}

Ob Ihr ToM+ über WLAN mit dem Internet verbunden ist, lässt sich ganz einfach prüfen. Auf allen Seiten gibt es das WLAN-Symbol (behandelt in Abschnitt [3.3.3](#sec:status_icon_bar){reference-type="ref" reference="sec:status_icon_bar"}), das den Status anzeigt.

::: tcolorbox
![image](icons/Tray_WiFiOff.png){height="8mm"} **WLAN ist aus**\
ToM+ ist nicht verbunden und sendet keine Daten.
:::

::: tcolorbox
![image](icons/Tray_WiFi.png){height="8mm"} **WLAN ist an**\
ToM+ ist verbunden und sendet Daten, wenn MQTT verbunden ist.
:::

::: tcolorbox
![image](icons/Tray_WiFi.png){height="8mm"} **WLAN-Suche läuft**\
Wenn es blinkt, sucht ToM+ gerade nach verfügbaren WLAN-Netzwerken.
:::

Wenn Sie genauer wissen möchten, ob Ihr ToM+ mit einem Netzwerk verbunden ist, sehen Sie sich die zusätzlichen Felder unten rechts auf der Seite WLAN-Einstellungen an, wie im Bild unten gezeigt.

<figure id="fig:wifi_bottom_line">
<img src="figures/wifi_bottom_line.png" style="width:70.0%" />
<figcaption>Die Infofelder unten auf der WLAN-Seite.</figcaption>
</figure>

Wie Sie sehen, wird eine IP-Adresse angezeigt, wenn ToM+ mit einem Netzwerk verbunden ist (hier **10.24.126.204**). Das ist die Adresse, die ToM+ für die Verbindung zum Internet erhalten hat. Steht in diesem Feld eine Folge von vier Zahlen (von 0 bis 255), getrennt durch Punkte, ist das WLAN verbunden; andernfalls bleibt es leer.

Tippen Sie darauf, um die MAC-Adresse von ToM+ zu sehen, und noch einmal, um zu sehen, mit welcher SSID (Netzwerkname) ToM+ verbunden ist. Weitere interessante Funktionen, bei denen die IP-Adresse von ToM+ eine Rolle spielt, sehen wir später in Abschnitt [4.4.2](#sec:web_server_access){reference-type="ref" reference="sec:web_server_access"}.

### WLAN-Funktionen aktivieren/deaktivieren {#sec:enable_disable_wifi}

In der Fußzeile der Seite WLAN-Einstellungen gibt es zwei Schiebeschalter. Um zwischen ON und OFF zu wechseln, tippen Sie einfach darauf oder schieben Sie ihn. Sehen wir uns an, was die beiden Schalter bewirken.\
Mit dem ersten deaktivieren Sie das **WLAN beim Laden**. Ihr ToM+ ist dann vollständig offline, und Sie können die Daten Ihres Twizy nicht aus der Ferne verfolgen, bis Sie es wieder aktivieren. In diesem Zustand ist das WLAN-Statussymbol immer grau, wie in Abschnitt [4.1.3](#sec:check_wifi_connection){reference-type="ref" reference="sec:check_wifi_connection"} gezeigt.\
Mit dem zweiten Schiebeschalter aktivieren Sie das **WLAN während der Fahrt**. So bleibt Ihr ToM+ auch während der Fahrt mit dem Internet verbunden. Das ist nützlich, wenn Sie Echtzeitdaten per MQTT auf Ihr Smartphone senden möchten. Damit ist auch die Weboberfläche während der Fahrt erreichbar, und Ihr ToM+ sucht ebenfalls nach verfügbaren WLAN-Netzwerken.\
Wie bereits erwähnt, müssen Sie zum *Speichern Ihrer Änderungen* auf die Pfeiltaste unten rechts tippen. Tun Sie das nicht, gehen Ihre Änderungen beim Verlassen der Seite verloren.

## Die Seite MQTT-Einstellungen {#sec:MQTT}

Wenn Sie sich den WLAN-Abschnitt [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"} schon angesehen haben, wissen Sie jetzt wahrscheinlich, dass MQTT nötig ist, um aus der Ferne auf Ihre Daten zuzugreifen. Dieser Abschnitt zeigt Ihnen, wie Sie es richtig einrichten und wie die Oberfläche von ToM+ mit diesem Protokoll umgeht.

<figure>
<img src="figures/mqtt_settings_page.png" style="width:80.0%" />
<figcaption>Die Seite MQTT-Einstellungen.</figcaption>
</figure>

Wenn ToM+ über WLAN mit dem Internet verbunden ist, kann MQTT aktiviert werden, und dann können Sie die Echtzeitdaten Ihres Twizy direkt auf Ihren Geräten ansehen. Die Seite erlaubt nur eine einzige MQTT-Serverkonfiguration, um **Datensicherheit und Privatsphäre** zu gewährleisten. Sie können diese Parameter sowohl auf dem ToM+ als auch auf seiner Webserver-Seite einstellen (Abschnitt [4.4.6](#sec:web_network_settings){reference-type="ref" reference="sec:web_network_settings"}). Sehen wir uns nun an, was MQTT ist und welche Vorteile es bietet...

### MQTT kurz erklärt {#sec:brief_mqtt}

MQTT ist eines der einfachsten Protokolle in der IT, um kleine Datenmengen zu übertragen, und nutzt eine **Client/Server-Architektur**. Dabei gibt es einen oder mehrere Clients, die meist Daten sammeln und sie dauerhaft speichern und/oder Berechnungen damit durchführen wollen.

Deshalb braucht es einen Server, der die Daten aller Clients verarbeitet und Aufgaben ausführt. Dieser Server heißt **MQTT-Broker** oder einfach Broker und ist bei dieser Art von Architektur unverzichtbar. Aber wie kommunizieren Clients und Server miteinander?\
Die Kommunikation beruht auf einem Publish/Subscribe-Prinzip. Einige Clients sammeln und veröffentlichen Daten und heißen deshalb **Publisher**, während andere darauf warten, dass diese Daten gesendet werden; sie heißen **Subscriber**. Der Broker-Server steht dazwischen: Er ist die Vermittlungsstelle, auf der alle Daten der Publisher gespeichert und an die Subscriber weitergeleitet werden. Jetzt kommen die Topics ins Spiel...\
Ein **Topic** ist eine Folge alphanumerischer Zeichen, die meist zu einem bestimmten Thema gehört, und dient dazu, alle Daten zu diesem Thema (wie in einem Behälter) abzulegen. Topics helfen, viele Daten von verschiedenen Publishern geordnet zu halten, damit diese Informationen nicht durcheinandergeraten. Wie nutzt ToM+ also MQTT?

### ToM+ und die MQTT-Kommunikation

Da wir nun wissen, was MQTT ist, sehen wir uns an, wie MQTT und das ToM+-System tatsächlich zusammenarbeiten. ToM+ gilt als Publisher, weil es aktuelle Daten des Twizy sammelt und veröffentlicht. Die Telefon-App ist dagegen der Subscriber, weil sie darauf wartet, die Daten zu empfangen, die der Twizy gerade veröffentlicht hat. Und wer steht dazwischen? Der Broker-Server.\
Sofern Sie keinen eigenen Broker-Server betreiben (wie ich) oder bereits einen kennen, erkläre ich in Abschnitt [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}, wie Sie einen kostenlosen externen Broker-Server einrichten.

Die Kombination von ToM+ mit dem MQTT-Protokoll kann also sehr leistungsfähig sein, und wenn Sie Hausautomation und IoT-Systeme mögen, eröffnet sie unzählige Möglichkeiten. Sie können zum Beispiel Ihren eigenen Subscriber erstellen, der auf die von ToM+ veröffentlichten Daten reagiert.\

### Einen kostenlosen MQTT-Broker einrichten {#sec:free_broker}

*Hinweis*: Nehmen Sie sich für diesen Vorgang Zeit, denn ungeübte Benutzer brauchen dafür eventuell ein paar Minuten länger, und **notieren Sie sich unbedingt Ihre Konfigurationsparameter**.\
Wählen Sie zuerst Ihren MQTT-Broker-Anbieter. Ich persönlich empfehle Maqiatto, da er kostenlos, intuitiv und einfach zu bedienen ist. Öffnen wir also die Anleitungsseite der offiziellen Website: <https://www.maqiatto.com/examples>. Wir sollten jetzt eine Seite wie diese sehen:

<figure>
<img src="figures/mqtt_step1.png" style="width:100.0%" />
<figcaption>Schritt 1: Auf die Schaltfläche „CREATE ACCOUNT“ klicken.</figcaption>
</figure>

Wie die offizielle Anleitung sagt, brauchen Sie ein Konto, um Ihren MQTT-Broker anzulegen. Klicken wir also oben rechts auf die eingekreiste Schaltfläche **„Create Account"** und legen eines an. Sie werden zu dieser Seite weitergeleitet (<https://www.maqiatto.com/signup>), auf der Sie Ihre persönlichen Daten eingeben müssen.

<figure>
<img src="figures/mqtt_step2.png" style="width:100.0%" />
<figcaption>Schritt 2: Persönliche Daten eingeben.</figcaption>
</figure>

Nachdem Sie alle Formularfelder ausgefüllt haben, klicken Sie auf die grüne Schaltfläche **„Signup"** und warten, bis diese Seite erscheint (<https://www.maqiatto.com/configure>), mit einer Meldung über die erfolgreiche Registrierung, wie im Bild hier unten:

<figure id="sec:free_broker_add_topics">
<img src="figures/mqtt_step3.png" style="width:100.0%" />
<figcaption>Schritt 3: IN/OUT-Topics hinzufügen.</figcaption>
</figure>

Auf dieser Seite können Sie Ihre verfügbaren Topics verwalten (siehe Abschnitt [4.2.1](#sec:brief_mqtt){reference-type="ref" reference="sec:brief_mqtt"}) und auch neue anlegen. Legen wir also unser IN- und OUT-Topic zum Senden und Empfangen der ToM-Daten an. Wie Sie sehen, gibt es ein festes Präfix (Ihre E-Mail-Adresse), da kostenlose Konten diese Einschränkung haben, aber das ist überhaupt kein Problem.\
In das leere Textfeld nach dem Zeichen „/" tragen wir den Namen ein, den wir unseren Topics geben möchten. Wählen Sie ihn sorgfältig und achten Sie darauf, dass er eindeutig ist und Sie ihn sich leicht merken können. Ich nenne zum Beispiel das Eingangs-Topic **TOMin** und das Ausgangs-Topic **TOMout**, Sie können aber die Namen wählen, die Ihnen gefallen.\
Geben Sie für das erste Topic **TOMin** ein und klicken Sie wie oben auf die blaue Schaltfläche **„+ Add Topic"**. Wenn alles geklappt hat, erscheint eine grüne Meldung **„Topic was added for this user"**, und in der zuvor leeren Liste *„Available Topics"* erscheint ein neuer Eintrag. Wiederholen Sie den Vorgang nun für das Topic **TOMout** und prüfen Sie erneut, ob es erfolgreich angelegt wurde. Vorher war die Liste *„Available Topics"* leer, jetzt sehen wir unsere beiden Topics in der Liste und können sie bei Bedarf löschen.

<figure>
<img src="figures/mqtt_step4.png" style="width:80.0%" />
<figcaption>Schritt 4: Broker-Passwort ändern.</figcaption>
</figure>

*Dieser Schritt wird empfohlen, ist aber optional*. Im Moment ist das Broker-Passwort dasselbe wie das Ihres Maqiatto-Kontos und damit überhaupt nicht sicher. Wenn Sie es aber nicht ändern möchten oder es Ihnen egal ist, können Sie diesen Schritt überspringen und zum nächsten gehen.\
Nehmen wir uns also etwas Zeit, um den Broker sicher und vor unerwünschtem Zugriff geschützt zu machen. Im zweiten Teil dieser Seite (<https://www.maqiatto.com/configure>) können Sie Ihr Broker-Passwort ändern. Geben Sie einfach das neue Passwort in das Textfeld **„New MQTT Password"** ein und klicken Sie dann auf die blaue Schaltfläche **„Change Password"**.

Wenn alles klappt, erscheint eine grüne Meldung **„Broker user password was updated"**. Die Schaltfläche zum Ändern des Benutzernamens ist ausgegraut, weil Sie den Benutzernamen nur als Premium-Benutzer ändern können.

<figure>
<img src="figures/mqtt_step5.png" style="width:70.0%" />
<figcaption>Schritt 5: Portnummer notieren.</figcaption>
</figure>

Im letzten Abschnitt der Konfigurationsseite (<https://www.maqiatto.com/configure>) finden Sie die Parameter unter **„Port Management"**. Notieren Sie sich den MQTT-TCP-Port, der normalerweise **1883** ist (nur zur Sicherheit), denn das ist die bekannte Standard-Portnummer für das MQTT-Protokoll im Internet. Jetzt ist der MQTT-Broker einsatzbereit, und wir können zum nächsten Schritt übergehen: ToM+ mit den Broker-Parametern konfigurieren.

### ToM+ mit dem MQTT-Broker verbinden {#sec:mqtt_connection}

Da nun klar ist, was MQTT ist (Abschnitt [4.2.1](#sec:brief_mqtt){reference-type="ref" reference="sec:brief_mqtt"}), und wir unseren eigenen Broker eingerichtet haben (Abschnitt [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}), sehen wir uns an, wo wir auf dem Display ToM+ mit unserem frisch erstellten Broker verbinden können.

<figure>
<img src="figures/mqtt_connect1.png" style="width:80.0%" />
<figcaption>Verbindungsparameter des MQTT-Brokers.</figcaption>
</figure>

Wenn Sie auf das jeweilige Tabellenfeld tippen, öffnet ToM+ wie bei den WLAN-Einstellungen eine Tastaturseite, auf der Sie Ihre Daten eingeben können. Um Symbole oder Zahlen einzugeben, tippen Sie auf der Tastatur auf die Taste **„1/3"**, um den Zeichensatz zu wechseln. Mit **OK** bestätigen Sie die Eingabe und gelangen zurück zur Seite MQTT-Einstellungen. Mehr über die Tastaturseite erfahren Sie in Abschnitt [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"}. Ist der Wert zu lang für das Feld, läuft der Text automatisch durch.\
Als Erstes geben Sie die **Broker-Adresse** an. Im gezeigten Beispiel ist sie *„maqiatto.com"*. Das ist die Adresse des Broker-Servers, den wir gerade in Abschnitt [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"} eingerichtet haben.

Dann geben Sie die **Portnummer** an, auf der der MQTT-Dienst läuft. Sofern Sie ihn nicht von Hand geändert haben, ist der MQTT-Port immer *1883*.

Als Nächstes folgt das Feld **Benutzer**: Das ist der Benutzername, mit dem sich ToM+ beim Verbinden mit dem Broker anmeldet. Da das Paar aus Benutzername und Passwort nur Ihnen gehört, verhindert es, dass Unbefugte auf Ihren privaten Broker zugreifen. In Ihrem Fall ist der Benutzer die E-Mail-Adresse Ihres Maqiatto-Kontos, geschrieben wie *youremail@example.com*.

Danach geben wir das **Passwort des Brokers** an, das sich von dem Ihres Maqiatto-Kontos unterscheiden kann, wenn Sie es wie in Abschnitt [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"} empfohlen geändert haben.

<figure>
<img src="figures/mqtt_connect2.png" style="width:80.0%" />
<figcaption>MQTT-Veröffentlichungsparameter von ToM+.</figcaption>
</figure>

Konfigurieren wir nun unser **OUT-Topic**, in dem ToM+ die Daten des Twizy veröffentlicht. In Abschnitt [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"} haben wir ein OUT-Topic namens TOMout angelegt, aber der vollständige Name des Topics muss auch **Ihre E-Mail-Adresse als Präfix** enthalten, gefolgt vom Zeichen „/" und dem Topic-Namen „TOMout". Im Beispiel lautet er *„youremail@gmail.com/TOMout"*.

Jetzt ist das **IN-Topic** an der Reihe, über das ToM+ MQTT-Befehle empfängt. Wie beim OUT-Topic haben wir ein IN-Topic namens TOMin angelegt, aber der vollständige Name des Topics muss auch **Ihre E-Mail-Adresse als Präfix** enthalten, gefolgt vom Zeichen „/" und dem Topic-Namen „TOMin". Im Beispiel lautet er *„youremail@gmail.com/TOMin"*.

Wenn ein MQTT-Publisher eine Nachricht an den Broker sendet, wird seine Verbindung über Benutzername und Passwort authentifiziert, er veröffentlicht aber unter einem Alias, den *Sie frei wählen können*. Wichtig: Die **Client ID** darf keine Leerzeichen enthalten, nur alphanumerische Zeichen und Symbole sind erlaubt. Denken Sie daran, dass es sinnvoll ist, sie einfach und eindeutig zu halten, wie im Beispiel: *„TwizOMeter"*.

Der letzte Parameter ist die **Sendefrequenz**, also die Zeit zwischen zwei Veröffentlichungen von ToM+. Sie wird in Millisekunden *(ms)* angegeben und kann auf einen beliebigen Wert über 1000ms (eine Sekunde) gesetzt werden. Der Standardwert ist *5000 ms* (fünf Sekunden), ein guter Kompromiss zwischen aktuellen Daten und Netzwerkauslastung.\
Um **Ihre Änderungen zu speichern**, tippen Sie auf die Pfeiltaste unten rechts. Tun Sie das nicht, gehen Ihre Änderungen beim Verlassen der Seite verloren. Jetzt ist ToM+ bereit, Daten über das MQTT-Protokoll zu senden und zu empfangen.\

### MQTT-Funktionen aktivieren/deaktivieren {#sec:enable_disable_mqtt}

Wenn Sie das Senden von Daten über MQTT vorübergehend oder dauerhaft deaktivieren möchten, tippen Sie auf den linken Schiebeschalter **„PUBLISH"** im Bild unten oder schieben Sie ihn. Ab dann sendet ToM+ keine Twizy-Daten mehr über MQTT, bis Sie es wieder aktivieren.

<figure>
<img src="figures/mqtt_connect3.png" style="width:80.0%" />
<figcaption>Die MQTT-Schiebeschalter unten.</figcaption>
</figure>

Mit dem rechten Schiebeschalter unter **„SUBSCRIBE"** kann ToM+ Befehle von externen Geräten empfangen, die im angegebenen IN-Topic veröffentlicht werden. Das ist nützlich, wenn Sie über MQTT ein Gerät steuern möchten, das am Erweiterungsanschluss von ToM+ hängt (z. B. eine smarte Steckdose, um das Laden aus der Ferne ein- oder auszuschalten). Sie können diese Funktion jederzeit durch Antippen oder Schieben des Schalters aktivieren oder deaktivieren.\

### Die MQTT-Verbindung von ToM+ prüfen

Neben den beiden Schiebeschaltern zeigt ein kleines Feld **„STATUS"** an, ob die MQTT-Verbindung funktioniert oder nicht. Ist ToM+ mit dem angegebenen MQTT-Broker verbunden, sehen Sie den Text *„CONNECTED"*. Gibt es ein Problem mit der Broker-Verbindung oder ist das WLAN deaktiviert, wie in Abschnitt [4.1.4](#sec:enable_disable_wifi){reference-type="ref" reference="sec:enable_disable_wifi"} gezeigt, funktioniert MQTT nicht richtig, und es erscheint die Meldung *„DISCONNECTED"* wie im Bild unten.

<figure>
<img src="figures/mqtt_status.png" style="width:80.0%" />
<figcaption>Das MQTT-Statusfeld.</figcaption>
</figure>

Den Status der MQTT-Verbindung sehen Sie übrigens auch in der Statusleiste (Abschnitt [3.3.3](#sec:status_icon_bar){reference-type="ref" reference="sec:status_icon_bar"}): Das MQTT-Symbol ist violett, wenn die Verbindung steht, andernfalls grau.

Um **Ihre Änderungen zu speichern**, tippen Sie auf die Pfeiltaste unten rechts. Tun Sie das nicht, gehen Ihre Änderungen beim Verlassen der Seite verloren.\

## Die Tastaturseite {#sec:keyboard_page}

Wenn Sie auf der Seite WLAN- oder MQTT-Einstellungen auf eine Tabellenzelle tippen, öffnet ToM+ eine Tastaturseite, auf der Sie Ihre Daten eingeben können. Die Tastaturseite ist sehr intuitiv und einfach zu bedienen. Mit der Taste **„1/3"** unten links auf der Tastatur wechseln Sie zwischen drei verschiedenen Zeichensätzen.

<figure>
<figure>
<img src="figures/keyboard_page1.jpg" style="width:100.0%" />
<figcaption>Erster Zeichensatz: Buchstaben.</figcaption>
</figure>
<figure>
<img src="figures/keyboard_page1_caps.jpg" style="width:100.0%" />
<figcaption>Erster Zeichensatz: Großbuchstaben.</figcaption>
</figure>
<figcaption>Erster Zeichensatz: Großbuchstaben.</figcaption>
</figure>

Im **ersten Zeichensatz** können Sie Klein- oder Großbuchstaben eingeben, indem Sie die im ersten Bild gelb eingekreiste Umschalttaste drücken. Was Sie eingeben, erscheint im Textfeld oberhalb der Tastatur. Um ein Zeichen zu löschen, drücken Sie einfach die Rücktaste.

<figure>
<figure>
<img src="figures/keyboard_page2.jpg" style="width:100.0%" />
<figcaption>Zweiter Zeichensatz: Symbole.</figcaption>
</figure>
<figure>
<img src="figures/keyboard_page3.jpg" style="width:100.0%" />
<figcaption>Dritter Zeichensatz: Zahlen und mehr.</figcaption>
</figure>
<figcaption>Dritter Zeichensatz: Zahlen und mehr.</figcaption>
</figure>

Der **zweite Zeichensatz** enthält Symbole, der **dritte** Zahlen und weitere Sonderzeichen. Um zum dritten Zeichensatz zu wechseln, drücken Sie einfach die Taste **„2/3"** unten links auf der Tastatur. Im dritten Zeichensatz gelangen Sie mit der Taste **„3/3"** zurück zum ersten. Auf diesen beiden Seiten hat die Umschalttaste keine Funktion, weil sie dort nicht gebraucht wird.\
Wenn Sie mit der Eingabe fertig sind, bestätigen Sie mit der Taste **OK** und kehren zur vorigen Seite MQTT- oder WLAN-Einstellungen zurück, wo das bearbeitete Feld aktualisiert wird.

### Die reine Zifferntastatur

In manchen Feldern, etwa bei der MQTT-Sendefrequenz, sind nur Zahlen erlaubt. In diesem Fall öffnet ToM+ eine reine Zifferntastatur, wie im Bild unten gezeigt.

<figure>
<img src="figures/keyboard_num_only.jpg" style="width:80.0%" />
<figcaption>Reine Zifferntastatur.</figcaption>
</figure>

Wie Sie sehen, entspricht der Aufbau dem dritten Zeichensatz der vollständigen Tastatur, ist aber auf Zahlen und einige Sonderzeichen beschränkt. Sie sehen auch, dass die Taste zum Wechseln des Zeichensatzes nicht verfügbar ist, da sie hier nicht gebraucht wird. Die Rücktaste zum Löschen von Zeichen ist weiterhin vorhanden, und die **Taste OK** bestätigt Ihre Eingabe und kehrt zur vorigen Seite zurück.

## Der Webserver {#sec:web_server}

Der Webserver ist eine neue Funktion, die mit der zweiten Firmware-Version eingeführt wurde. Mit ihm können Sie von jedem Gerät mit Webbrowser, etwa Smartphone, Tablet oder PC, aus der Ferne auf die Einstellungen und Daten Ihres ToM+ zugreifen. Das ist besonders praktisch, um normale und **erweiterte Einstellungen** vorzunehmen, die auf dem ToM+-Display nicht verfügbar sind.

Außerdem können Sie **WLAN und MQTT** über den Webserver viel bequemer einrichten als auf dem ToM+-Display, wo nur die Tastaturseite zur Verfügung steht (Abschnitt [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"}).\

<figure>
<img src="figures/landing_page.png" style="width:46.0%" />
<figcaption>Startseite des Webservers.</figcaption>
</figure>

### Die Startseite

Auf der oben gezeigten Startseite sehen Sie zwölf Schaltflächen, die zu verschiedenen Seiten des Webservers führen. Hier gebe ich einen kurzen Überblick über die Funktionen jeder Seite; in den nächsten Absätzen werden sie dann alle genauer erklärt. In diesem Abschnitt dienen die Symbole nur zur Veranschaulichung:\

::: tcolorbox
![image](icons/BatteryInfo2.png){height="8mm"} **Data monitor**\
Hier verfolgen Sie die Daten Ihres Twizy in Echtzeit, in Tabellen geordnet wie auf den Seiten des ToM+-Displays (Abschnitt [4.4.4](#sec:web_data_monitor){reference-type="ref" reference="sec:web_data_monitor"}).
:::

::: tcolorbox
![image](icons/Street0Ok_v2.png){height="8mm"} **Trip history**\
Hier sehen Sie die Daten jeder aufgezeichneten Fahrt (1 bis 5) und die letzten zwanzig Fahrten, wie auf dem ToM+-Display (Abschnitt [4.4.5](#sec:web_trip_history){reference-type="ref" reference="sec:web_trip_history"}).
:::

::: tcolorbox
![image](icons/Tray_WiFiOff.png){height="8mm"} **Network settings**\
Hier richten Sie Ihre WLAN-Verbindungsprofile und die Parameter des MQTT-Brokers ein, wie auf dem ToM+-Display (Abschnitt [4.4.6](#sec:web_network_settings){reference-type="ref" reference="sec:web_network_settings"}).
:::

::: tcolorbox
![image](icons/Pin1.png){height="8mm"} **Expansion settings**\
Hier konfigurieren Sie die Pins des Erweiterungsanschlusses und wählen das Verhalten des Tasters am rechten Scheibenwischerhebel (Abschnitt [4.4.7](#sec:web_expansion_settings){reference-type="ref" reference="sec:web_expansion_settings"}).
:::

::: tcolorbox
![image](icons/Alarm.PNG){height="8mm"} **Alarm Triggers**\
Hier sehen oder richten Sie Alarme auf Basis der ToM+-Daten ein und wählen die Aktion, die beim Auslösen eines Alarms ausgeführt wird (Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}).
:::

::: tcolorbox
![image](icons/Alarm.PNG){height="8mm"} **Alarms log**\
Hier sehen und löschen Sie den Verlauf der letzten 21 ausgelösten Alarme mit ihren Details wie Datum und Uhrzeit (Abschnitt [4.4.9](#sec:web_alarms_log){reference-type="ref" reference="sec:web_alarms_log"}).
:::

::: tcolorbox
![image](icons/Swap.png){height="8mm"} **OTA Update & Prefs**\
Hier aktualisieren Sie die ToM+-Firmware per OTA und sichern bzw. stellen Ihre ToM+-Einstellungen wieder her (Abschnitt [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"}).
:::

::: tcolorbox
![image](icons/Swap.png){height="8mm"} **Advanced Info & Sets**\
Hier sehen Sie erweiterte Informationen zur Batterie Ihres Twizy und konfigurieren verschiedene Einstellungen (Abschnitt [4.4.11](#sec:web_advanced_info){reference-type="ref" reference="sec:web_advanced_info"}).
:::

::: tcolorbox
![image](icons/CEta.png){height="8mm"} **Charging Prefs & Log**\
Hier legen Sie Ladeeinstellungen fest, brechen einen Ladevorgang direkt ab und sehen oder löschen die letzten 15 Ladeprotokolle (Abschnitt [4.4.12](#sec:web_charging_prefs){reference-type="ref" reference="sec:web_charging_prefs"}).
:::

::: tcolorbox
![image](icons/Timer.PNG){height="8mm"} **Time & Date**\
Hier stellen Sie Uhrzeit und Datum Ihres ToM+ ein und wählen die Zeitzone per POSIX-TZ-String oder synchronisieren über WLAN (Abschnitt [4.4.13](#sec:web_time_date){reference-type="ref" reference="sec:web_time_date"}).
:::

::: tcolorbox
![image](icons/Kmh.png){height="8mm"} **BigToM / ToM+ Sets**\
Hier konfigurieren Sie einige Dashboard-Parameter, etwa die Skala des Leistungsbalkens oder eine Geschwindigkeitsgrenze (Abschnitt [4.4.14](#sec:web_btom_tom_sets){reference-type="ref" reference="sec:web_btom_tom_sets"}).
:::

::: tcolorbox
![image](icons/Error.png){height="8mm"} **Diagnostic**\
Hier sehen Sie DTC/DF-Nummern und die Beschreibungen der Fehler Ihres Twizy und können die Protokolle bei Bedarf löschen (Abschnitt [4.4.15](#sec:web_diagnostic){reference-type="ref" reference="sec:web_diagnostic"}).
:::

### Zugriff auf den Webserver {#sec:web_server_access}

ToM+ bietet zwei Wege, sich mit seinem Webserver zu verbinden, und beide sind in unterschiedlichen Situationen nützlich. Vorab zur Erinnerung: Eine **IP-Adresse** ist im Grunde der numerische Name Ihres Geräts in einem Netzwerk (z. B. *192.168.1.100*).

***Für beide Wege muss ToM+ mit einem Netzwerk verbunden sein.*** Prüfen Sie also, ob Ihr ToM+ entweder ein WLAN-Profil hat, das wie in Abschnitt [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"} beschrieben eingerichtet ist, oder mit einem WLAN ohne Passwort verbunden ist. Wie Sie prüfen, ob Ihr ToM+ verbunden ist, lesen Sie in Abschnitt [4.1.3](#sec:check_wifi_connection){reference-type="ref" reference="sec:check_wifi_connection"}.\
**Der erste und einfachere Weg** ist der Hotspot Ihres Telefons ohne Passwort, sodass sich ToM+ verbindet, ohne dass Sie ein WLAN-Profil einrichten müssen. Öffnen Sie dann, ebenfalls auf dem Telefon, Chrome oder Safari (oder einen anderen Browser) und geben Sie die IP-Adresse von ToM+ ein (angezeigt wie in Abbildung [4.1](#fig:wifi_bottom_line){reference-type="ref" reference="fig:wifi_bottom_line"}).\
**Der zweite Weg** funktioniert nur, wenn Sie sich in WLAN-Reichweite des Twizy befinden. Lassen Sie Ihr Telefon oder Ihren Laptop nach WLAN-Netzwerken suchen und suchen Sie je nach Modell das Netzwerk *„ToM+ AP"*, *„Twiz o'Meter AP"* oder *„BigToM AP"*. Verbinden Sie sich dann mit dem **richtigen Passwort** mit diesem Netzwerk. Anfangs ist es das Wort „pass", gefolgt von der Seriennummer Ihres Geräts (z. B. *pass129777*). Die Seriennummer finden Sie auf der Einstellungsseite, wie in Abbildung [3.3](#fig:settings_page){reference-type="ref" reference="fig:settings_page"} gezeigt. Sie können das Passwort danach ändern, es gibt aber keine Möglichkeit, es wiederherzustellen (siehe Abschnitt [4.4.3](#sec:web_change_password){reference-type="ref" reference="sec:web_change_password"}). Sobald Sie mit dem Zugangspunkt von ToM+ verbunden sind, geben Sie in einem beliebigen Browser seine feste IP-Adresse ein: **192.188.1.188**.

### Das Webserver-Passwort ändern {#sec:web_change_password}

Um das Passwort des Webservers zu ändern, öffnen Sie auf dem Display die Seite WLAN-Einstellungen (Abschnitt [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"}) und tippen auf das Feld **„KEY 4"**. Es öffnet sich die Tastaturseite (Abschnitt [4.3](#sec:keyboard_page){reference-type="ref" reference="sec:keyboard_page"}), auf der Sie Ihr neues Passwort eingeben können. Dieses Passwort gilt dann sowohl für den Zugangspunkt als auch für das vierte WLAN-Verbindungsprofil.

### Die Seite Data monitor {#sec:web_data_monitor}

Wie in der Einleitung gesagt, listet diese Seite alle verfügbaren ToM+-Daten auf, verteilt auf sieben Tabellen, von denen jede nur die in ihrer Überschrift genannten Daten enthält. Die Aufteilung der Daten entspricht der in Abschnitt [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"} und kann nicht geändert werden.

Diese Werte werden **alle 10 Sekunden aktualisiert** und mit ihrer Maßeinheit angezeigt. Um Ihre Privatsphäre müssen Sie sich keine Sorgen machen, denn Ihre Daten werden in einer besonderen Paketstruktur übertragen, die schwer abzufangen oder zu knacken ist. Außerdem nutzt der Webserver für die Anzeige keine externen Dienste und kein MQTT, sodass Ihre Daten privat und sicher bleiben. Die Seite wird vollständig direkt von der Black Box erzeugt und nicht weiterverarbeitet.

<figure>
<img src="figures/monitor_page1.png" style="width:100.0%" />
<figcaption>Seite Data monitor — obere Tabellen.</figcaption>
</figure>

Im zweiten Teil der Seite befinden sich die letzten drei Tabellen mit den Dashboard-Daten, den Daten des Erweiterungsanschlusses und schließlich allen Spannungen und Temperaturen der Batterie-Info. Mit der grünen Schaltfläche **„HOME"**, auf die der rote Pfeil zeigt, kehren Sie zur Startseite zurück.

<figure>
<img src="figures/monitor_page2.png" style="width:100.0%" />
<figcaption>Seite Data monitor — untere Tabellen.</figcaption>
</figure>

### Die Seite Trip history {#sec:web_trip_history}

Diese Seite enthält die Werte der zuvor in Abschnitt [3.6](#sec:trip_page){reference-type="ref" reference="sec:trip_page"} besprochenen Fahrtseite. Sie kann bis zu 5 verschiedene Datensätze speichern, und auch wenn das Display nur einen Teil der Daten zeigt, zeigt die Webserver-Seite sie alle. Die erste Tabelle zeigt die Fahrten in jeweils fünf Zeilen; die Überschriften der einzelnen Einträge sind in Abschnitt [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"} aufgeführt.

<figure>
<img src="figures/trip_page1.png" style="width:100.0%" />
<figcaption>Seite Trip history — Fahrtdaten.</figcaption>
</figure>

Die zweite Tabelle zeigt die letzten zwanzig Fahrten (die neueste zuerst) mit denselben Überschriften wie die erste Tabelle. Mit der grünen Schaltfläche **„HOME"** direkt unter der zweiten Tabelle kehren Sie zur Startseite zurück.

<figure>
<img src="figures/trip_page2.png" style="width:100.0%" />
<figcaption>Seite Trip history — Fahrtenverlauf.</figcaption>
</figure>

### Die Seite Network settings {#sec:web_network_settings}

Auf dieser Seite konfigurieren Sie WLAN-Profile und MQTT-Broker, ohne sich mit der Tastatur des ToM+-Displays abmühen zu müssen. Die Seite ist in zwei Haupttabellen gegliedert, eine für WLAN (Abschnitt [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"}) und eine für die MQTT-Einstellungen (Abschnitt [4.2](#sec:MQTT){reference-type="ref" reference="sec:MQTT"}).\
Wie Sie im Bild sehen, enthält die erste alle vier Profile, die zuvor auf dem ToM+ eingerichtet wurden, oder andernfalls ihre Standardwerte. Dasselbe gilt für die Passwörter, die erst sichtbar werden, wenn Sie auf die Schaltfläche „O" neben dem gewünschten Passwort klicken. Ein erneuter Klick verbirgt das Passwort wieder. Hier können Sie auch das WLAN-Passwort des Zugangspunkts ändern (Abschnitt [4.4.3](#sec:web_change_password){reference-type="ref" reference="sec:web_change_password"}).

<figure>
<img src="figures/wifi_page1.png" style="width:100.0%" />
<figcaption>Seite Network settings — WLAN-Tabelle.</figcaption>
</figure>

Die beiden Kontrollkästchen haben dieselbe Funktion wie die beiden Schiebeschalter auf der Seite WLAN-Einstellungen von ToM+. Wofür sie dienen, lesen Sie in Abschnitt [4.1.4](#sec:enable_disable_wifi){reference-type="ref" reference="sec:enable_disable_wifi"}. Klicken Sie nach jeder Änderung auf die Schaltfläche **„SAVE"**, um zu speichern, sonst gehen die Änderungen beim Verlassen der Seite verloren.

<figure>
<img src="figures/wifi_page3.png" style="width:100.0%" />
<figcaption>Seite Network settings — Tabelle WLAN-Status.</figcaption>
</figure>

Ist Ihr ToM+ mit einem Netzwerk verbunden, erscheint unter der eben besprochenen Tabelle eine kleine Tabelle mit drei Hauptangaben: der SSID, der IP-Adresse von ToM+ und der MAC-Adresse. Diese Daten finden Sie auch auf dem ToM+-Display, auf der Seite WLAN-Einstellungen, wie zuvor in Abbildung [4.1](#fig:wifi_bottom_line){reference-type="ref" reference="fig:wifi_bottom_line"} gezeigt.\
Die zweite Haupttabelle enthält dagegen die Einstellungen des MQTT-Brokers, so wie sie zuvor auf dem ToM+-Display eingerichtet wurden, oder andernfalls die Standardwerte (*z. B. „broker.address"*). Sie können sie auf dieser Webserver-Seite ganz einfach von Hand ändern, was viel bequemer ist als mit der Tastatur des ToM+-Displays. Im Bild unten sehen Sie, wie diese Tabelle nach der Einrichtung aussehen kann.

<figure>
<img src="figures/wifi_page2.png" style="width:100.0%" />
<figcaption>Seite Network settings — MQTT-Tabelle.</figcaption>
</figure>

Die beiden Kontrollkästchen haben dieselbe Funktion wie die beiden Schiebeschalter auf der Seite MQTT-Einstellungen von ToM+. Wofür sie dienen, lesen Sie in Abschnitt [4.2.5](#sec:enable_disable_mqtt){reference-type="ref" reference="sec:enable_disable_mqtt"}. Ist Ihr ToM+ mit dem MQTT-Broker verbunden, steht in der Tabellenüberschrift der Text **„(CONNECTED!)"**.\
Klicken Sie nach jeder Änderung auf die Schaltfläche **„SAVE"**, um zu speichern, sonst gehen die Änderungen beim Verlassen der Seite verloren. Am Ende der Seite, im Bild mit einem roten Pfeil markiert, befindet sich die grüne Schaltfläche **„HOME"**, mit der Sie zur Startseite zurückkehren.

### Die Seite Expansion settings {#sec:web_expansion_settings}

Diese Seite enthält die Konfiguration von PIN1 und PIN2 des Erweiterungsanschlusses sowie die Konfiguration des Tasters am rechten Scheibenwischerhebel. Sie ist sehr nützlich, wenn Sie gern Dinge anpassen und Ihrem ToM+ eine persönliche Note geben. Die Pinbelegung des Erweiterungsanschlusses zeigt Abbildung [1.2](#fig:expansion_pinout){reference-type="ref" reference="fig:expansion_pinout"}. Da es sich um universelle Ein-/Ausgangs-Pins handelt, können Sie den Modus jedes Pins nach Bedarf wählen.\
Wählen Sie den Modus **„INPUT"**, lauscht die Leitung auf das im nächsten Feld angegebene Signal; das ist sehr nützlich, um einen ganz bestimmten Alarm einzurichten, aber dazu später mehr. Wählen Sie dagegen den Modus **„OUTPUT"**, sendet ToM+ beim Auslösen eines Alarms das im nächsten Feld angegebene Signal, HIGH (5V) oder LOW (0V). Wie gesagt, wird das in Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"} genauer erklärt.\
Seit den neuesten Firmware-Versionen gibt es für die Erweiterungs-Pins neben INPUT und OUTPUT weitere Modi. Sehen wir sie uns an:\

-   **IR CONTROLLER**: In diesem Modus lässt sich ToM+ mit einer Infrarot-Fernbedienung steuern.

-   **KEY+ CONTROLLER**: In diesem Modus steuern Sie ToM+ mit einer kabellosen Dreh-Fernbedienung. Bei diesen beiden Modi erscheint eine zusätzliche Konfigurationstabelle.

-   **SERIAL TX**: Konfiguriert eine serielle TX-Leitung (noch nicht umgesetzt).

-   **SERIAL RX**: Konfiguriert eine serielle RX-Leitung (noch nicht umgesetzt).

-   **CTRL BUTTON**: In diesem Modus nutzen Sie den Taster am rechten Scheibenwischerhebel zur Gestensteuerung von ToM+.

#### Standardmodus OUTPUT

Sowohl im Modus **„OUTPUT"** als auch im Modus **„INPUT"** wählen Sie zuerst zwischen *„Active High"* und *„Active Low"*. Wenn ein Alarm ausgelöst wird, wird ein LOW/HIGH-Signal an den als Alarmausgang gewählten PIN (PIN1 oder PIN2) gesendet.

Wählen Sie *„Active High"*, wird ein HIGH-Signal (5V) gesendet; normalerweise liegt der Pin auf LOW (0V).

Wählen Sie *„Active Low"*, wird ein LOW-Signal (0V) gesendet; normalerweise liegt der Pin auf HIGH (5V).

<figure>
<img src="figures/expansion_page1.png" style="width:100.0%" />
<figcaption>Seite Expansion settings — Tabelle PIN1.</figcaption>
</figure>

Wie Sie im Bild sehen, können Sie beim Modus **„OUTPUT"** auch den *„Output Type"* wählen. Das ist nützlich, wenn Sie ein ganz spezielles Ausgabegerät haben, das mehr als das normale HIGH/LOW-Signal braucht. Dazu wählen Sie aus einer Liste bereits unterstützter Ausgabegeräte, im Bild oben hervorgehoben.\
Klicken Sie nach jeder Änderung auf die Schaltfläche **„SAVE"**, um zu speichern, sonst gehen die Änderungen beim Verlassen der Seite verloren. Wenn Sie eine Idee für ein neues Ausgabegerät haben, das für die Community nützlich sein kann, melden Sie sich gern bei mir.\

-   *„Normal"*: Der normale OUTPUT-Modus, beschränkt auf HIGH/LOW-Signale.

-   *„Charger auxilliary fan"*: Damit steuern Sie einen Zusatzlüfter. Sie müssen einen Alarm für die Ladegerättemperatur mit einem Schwellwert einrichten. Wird er dann beim Laden ausgelöst, kühlt der Lüfter das Ladegerät und schaltet erst ab, wenn die Temperatur mit einer festen Hysterese unter den gewählten Schwellwert gefallen ist (bei Bedarf auch nach Ende des Ladevorgangs).

-   *„Reku break light"*: Damit können Sie eine Relaisplatine anschließen, die das Bremslicht steuert, um es bei Rekuperation einzuschalten. Das ist besonders nützlich, wenn Ihr Twizy auf eine höhere Rekuperationsleistung getunt ist.

-   *„Auxilliary charger"*: Damit steuern Sie ein zusätzliches Ladegerät über einen Alarm auf SOC oder Batteriespannung. Sie können eine Relaisplatine anschließen, die ein zusätzliches Ladegerät bei Bedarf ein- oder ausschaltet. Es schaltet sich nur im Lademodus ein, mit einer kleinen festen Verzögerung.

-   *„Motor fan"*: Damit steuern Sie einen Motorlüfter über einen Alarm auf die Motortemperatur. Er funktioniert wie der Ladegerätlüfter, mit dem Unterschied, dass er nur während der Fahrt arbeitet.

#### Standardmodus INPUT

Wie Sie im Bild unten sehen, erscheinen beim Modus **„INPUT"** keine zusätzlichen Tabellen. Dieser Modus beruht stark auf der Konfiguration und dem Auslösen von Alarmen; lesen Sie dazu bitte Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}. In der zweiten Tabelle haben wir den Modus **„INPUT"** gewählt; sie funktioniert genauso, gilt aber für PIN2 des Erweiterungsanschlusses.

Klicken Sie nach jeder Änderung auf die Schaltfläche **„SAVE"**, um zu speichern, sonst gehen die Änderungen beim Verlassen der Seite verloren.

<figure>
<img src="figures/expansion_page3.png" style="width:100.0%" />
<figcaption>Seite Expansion settings — Tabelle PIN2.</figcaption>
</figure>

#### Modus IR CONTROLLER

Zuerst brauchen Sie einen IR-Empfänger (einen Sensor oder ein Modul wie im ersten Bild), der an einen der Pins des Erweiterungsanschlusses angeschlossen wird. Dieser Modus ist für eine beliebige IR-Fernbedienung gedacht; ich persönlich empfehle die im zweiten Bild unten, die eigens für die Montage am Lenkrad entwickelt wurde.

<figure>
<figure>
<img src="figures/ir_receiver.jpg" style="width:100.0%" />
<figcaption>IR-Empfängermodul.</figcaption>
</figure>
<figure>
<img src="figures/ir_controller_photo.jpg" style="width:100.0%" />
<figcaption>IR-Fernbedienung für das Lenkrad.</figcaption>
</figure>
<figcaption>IR-Fernbedienung für das Lenkrad.</figcaption>
</figure>

Wenn Sie in der Tabelle PIN1 oder PIN2 den Modus **„IR CONTROLLER"** wählen, denken Sie daran, mit der Schaltfläche **„SAVE"** zu speichern. Nach dem Speichern wird die Seite neu geladen, und darunter erscheint eine zusätzliche Tabelle, wie im Bild unten.

<figure>
<img src="figures/ir_settings.png" style="width:80.0%" />
<figcaption>Seite Expansion settings — Tabelle IR-Einstellungen.</figcaption>
</figure>

Mit dieser Tabelle ordnen Sie jeder Taste der IR-Fernbedienung den passenden IR-Code zu. Oben in der Tabelle gibt es ein kleines Textfeld, das Sie als **Monitor für empfangene IR-Codes** nutzen können, um nach dem Anschließen des IR-Empfängers die Codes Ihrer Fernbedienung in Echtzeit zu testen.\
So können Sie die übrigen Felder entsprechend ausfüllen. Das letzte ist besonders wichtig: Es ist im Grunde der Code, den die Fernbedienung sendet, solange Sie eine Taste gedrückt halten. Denken Sie danach daran, mit der Schaltfläche **„SAVE"** zu speichern, sonst gehen die Änderungen beim Verlassen der Seite verloren. Daneben gibt es außerdem eine praktische Schaltfläche **„Default"**, mit der Sie Ihre Änderungen bei Bedarf einfach rückgängig machen.

#### Modus KEY+ CONTROLLER

Dieser Modus ähnelt dem eben besprochenen sehr, ist aber für einen anderen Fernbedienungstyp gedacht (den im Bild unten). Es ist ein kabelloser Drehregler für Autoradios, der je nachdem, wie schnell oder langsam Sie den äußeren Ring drehen, unterschiedliche Aktionen ausführt. Und natürlich hat er im inneren Teil noch einige weitere Tasten.\

<figure>
<img src="figures/keyp_controller.jpg" style="width:40.0%" />
<figcaption>Kabelloser Bluetooth-Drehregler.</figcaption>
</figure>

Wenn Sie in der Tabelle PIN1 oder PIN2 den Modus **„KEY+ CONTROLLER"** wählen, denken Sie daran, mit der Schaltfläche **„SAVE"** zu speichern. Nach dem Speichern wird die Seite neu geladen, und darunter erscheint eine zusätzliche Tabelle, wie im Bild unten.

<figure>
<img src="figures/keyp_settings.png" style="width:80.0%" />
<figcaption>Seite Expansion settings — Tabelle KEY+-Einstellungen.</figcaption>
</figure>

Sie funktioniert wie die Tabelle der IR-Einstellungen. Der Hauptunterschied ist, was ToM+ am Erweiterungsanschluss liest: kein IR-Code mehr, sondern eine Spannung.

Im Bild oben sind die Standardwerte zu sehen, von *0* bis *3.3V*, geschrieben ohne Dezimalpunkt. Zum Beispiel bedeutet *018* *0.18V* und *157* *1.57V* und so weiter. ToM+ hat bei den Eingangswerten eine Toleranz von *0.05V*, um Spannungsschwankungen auszugleichen.\
Denken Sie danach daran, mit der Schaltfläche **„SAVE"** zu speichern, sonst gehen die Änderungen beim Verlassen der Seite verloren. Daneben gibt es außerdem eine praktische Schaltfläche **„Default"**, mit der Sie Ihre Änderungen bei Bedarf einfach rückgängig machen.

#### Modus CTRL BUTTON {#sec:web_wiper_stalk}

Diese letzte Tabelle enthält die Konfiguration, die der mitgelieferte **Taster am rechten Scheibenwischerhebel** (Abbildung [1.6](#fig:wiper_stalk_button){reference-type="ref" reference="fig:wiper_stalk_button"}) braucht. Mit diesem Taster können Sie durch die gesamte Oberfläche von ToM+ navigieren, ohne den Touchscreen zu benutzen, mit diesen drei Haupt**aktionen**: *„Browse items"*, *„Change page"*, *„Select-deselect"*. Dafür gibt es drei Arten von **Tastendruck**: *„Short"*, *„Medium"*, *„Long"*.\

<figure>
<img src="figures/expansion_page2.png" style="width:100.0%" />
<figcaption>Seite Expansion settings — Tabelle Scheibenwischer-Taster.</figcaption>
</figure>

Im ersten Teil dieser Tabelle können Sie diese Aktionen also den Gesten zuordnen, die Ihnen am liebsten sind.\

-   *„Browse items"*: Bewegt eine kleine weiße Markierung neben den aktuell gewählten Wert.

-   *„Change page"*: Wechselt durch die Seiten, die in der Rotation enthalten sind.

-   *„Select-deselect"*: Simuliert ein Antippen des gewählten Wertes (z. B. Wechsel vom Hintergrund in den Vordergrund).\

Im zweiten Teil der Tabelle wählen Sie die **Seiten, die übersprungen werden sollen**, wenn Sie mit der Geste *„Change page"* durch die verfügbaren Seiten blättern. Wenn ich zum Beispiel die Seite Batterie-Info beim Blättern mit dem Taster nicht sehen möchte, wähle ich sie einfach ab, und sie wird aus der Rotation entfernt.\
Klicken Sie nach jeder Änderung auf die Schaltfläche **„SAVE"**, um zu speichern, sonst gehen die Änderungen beim Verlassen der Seite verloren. Am Ende der Seite, im Bild mit einem roten Pfeil markiert, befindet sich die grüne Schaltfläche **„HOME"**, mit der Sie zur Startseite zurückkehren.

### Die Seite Alarm triggers {#sec:web_alarm_triggers}

Wenn auf ToM+ etwas passiert und Sie darüber informiert werden möchten, können Sie auf dieser Seite festlegen, wie und wann Sie benachrichtigt werden. Es können bis zu **zehn Alarme** gleichzeitig aktiv sein, und TOM+ prüft ständig den Zustand jeder Bedingung. Das Bild zeigt die erste Tabelle mit den derzeit aktiven Alarmen.

<figure>
<img src="figures/alarm_page1.png" style="width:100.0%" />
<figcaption>Alarmseite — Tabelle der vorhandenen Alarme.</figcaption>
</figure>

Die Spaltenüberschriften sind praktisch die Bestandteile der Bedingung, auf die ToM+ achtet.\

-   **ITEM**: Der zu prüfende Wert, ausgewählt aus der Liste in Abschnitt [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"}.

-   **CONDITION**: Der Vergleichsoperator, mit dem die Werte verglichen werden.

-   **VALUE**: Eine vorzeichenbehaftete Ganzzahl, die als zweiter Term des Vergleichs dient.

-   **ACTION**: Die Aktion, die beim Auslösen des Alarms ausgeführt wird. Siehe nächste Tabelle.

-   **SEND-MQTT**: Ein Ja/Nein-Feld; ist es angekreuzt, wird eine Nachricht auf dem MQTT-Topic veröffentlicht.

-   **COMMAND**: Eine optionale Zeichenkette, die als zusätzlicher Befehl gesendet wird.

 \
Der erste Alarm prüft die Stromaufnahme der Batterie und aktiviert PIN2 des Erweiterungsanschlusses, wenn sie über 35A liegt. In diesem Beispiel wird damit das hintere Bremslicht eingeschaltet, wenn die Rekuperation stark genug ist, um den Twizy abzubremsen.\
Der zweite Alarm prüft den SOC der Batterie und zeigt auf dem Display ein einfaches Pop-up, das meldet, dass der Ladestand unter 30% liegt. Durch Ankreuzen des Feldes *„Change page"* habe ich eine weitere Option hinzugefügt, die ToM+ beim Auslösen dieses Alarms eine MQTT-Nachricht senden lässt.\
Der dritte Alarm prüft den SOC der Batterie und macht, sobald die Ladung abgeschlossen ist, z. B. bei 97%, dasselbe wie zuvor, führt aber zusätzlich einen Befehl aus. Der Befehl *cmd/charge/Power 0* schaltet eine Tasmota-WLAN-Steckdose aus, die den Stecker des Twizy mit der Wandsteckdose verbindet.

Die Spalte **„COMMAND"** ist also wirklich nützlich und ermöglicht es, Ihren ToM+ in Ihr IoT-Zuhause einzubinden. Ausführliche Konfigurationen finden Sie im Anhang [7](#apx:tasmota){reference-type="ref" reference="apx:tasmota"}.\
Wenn Sie einen bestimmten Alarm entfernen möchten, klicken Sie einfach auf die Schaltfläche **„Remove"** in seiner letzten Spalte.\

<figure>
<img src="figures/alarm_page2.png" style="width:100.0%" />
<figcaption>Alarmseite — Tabelle zum Hinzufügen eines Alarms.</figcaption>
</figure>

In der zweiten Tabelle können Sie der eben besprochenen Liste einen neuen Alarm hinzufügen. Zuerst wählen Sie das **ITEM** aus allen verfügbaren Daten, die in Abschnitt [3.1](#sec:icon_list){reference-type="ref" reference="sec:icon_list"} aufgeführt sind. In diesem Auswahlfeld sind die Einträge wie in der genannten Liste geordnet. Dann wählen Sie die **CONDITION**, d. h. den Vergleichsoperator, zwischen *„lower"*, *„greater"* oder *„equal"*. Als Nächstes folgt der Referenzwert **VALUE**, eine vorzeichenbehaftete Ganzzahl als rechter Term des Vergleichs.\
Nehmen wir uns etwas Zeit, um alle möglichen **ACTION**s zu erklären.\

-   *pop-up*: In der Bildschirmmitte erscheint ein gelbes Pop-up mit dem Wert des Eintrags. Ein Antippen blendet es aus. Ein Beispiel sehen Sie im ersten Bild unten.

-   *pop-up 10 sec*: Ein gelbes Pop-up mit dem Wert des Eintrags bleibt zehn Sekunden lang auf dem Bildschirm.

-   *silent*: Es passiert nichts Sichtbares: Wird meist verwendet, um nur MQTT-Nachrichten zu senden.

-   *icon x fix*: Symbol x (*wobei x 2,3,4 oder 5 sein kann*) leuchtet auf. Die Alarmsymbole sehen Sie in Abbildung [4.4](#fig:alarm_icons2){reference-type="ref" reference="fig:alarm_icons2"}.

-   *icon x blink*: Symbol x (*wobei x 2,3,4 oder 5 sein kann*) beginnt zu blinken.

-   *pin1 active*: PIN1 des Erweiterungsanschlusses wird aktiviert (LOW oder HIGH, je nach dem auf der Seite Expansion settings gewählten Pegel, siehe Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}).

-   *pin2 active*: PIN2 des Erweiterungsanschlusses wird aktiviert. In diesem Beispiel war PIN2 auf INPUT gestellt und ist deshalb ausgegraut, da er keine OUTPUT-Aktion ausführen kann.

 \

<figure id="fig:alarm_icons2">
<figure>
<img src="figures/pop-up.PNG" style="width:100.0%" />
<figcaption>Pop-up: Batterietemperatur &gt; 89°C.</figcaption>
</figure>
<figure id="fig:alarm_icons2">
<img src="figures/alarm_icons.png" style="width:100.0%" />
<figcaption>Alarmsymbole (2,3,4 und 5).</figcaption>
</figure>
<figcaption>Alarmsymbole (2,3,4 und 5).</figcaption>
</figure>

Das nächste Feld ist das Ja/Nein-Flag **SEND MQTT**: Ist es aktiviert, veröffentlicht ToM+ beim Auslösen des Alarms als zusätzliche Benachrichtigung eine MQTT-Nachricht auf dem konfigurierten MQTT-Out-Topic (z. B. TOMout, siehe Abschnitt [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"}). Zu guter Letzt gibt es das Textfeld **AUX CMD** für einen zusätzlichen Befehl, der per MQTT an andere IoT-Geräte gesendet wird. Als Beispiel finden Sie im Anhang [7](#apx:tasmota){reference-type="ref" reference="apx:tasmota"} die ausführliche Konfiguration einer Tasmota-Steckdose.\
Schließlich fügen Sie Ihren Alarm mit der Schaltfläche **„Add to list"** hinzu. Die Seite wird automatisch neu geladen und der Alarm an die Liste in der ersten Tabelle angehängt.

Mit der grünen Schaltfläche **„HOME"** am Ende der Seite kehren Sie zur Startseite zurück.

### Die Seite Alarms log {#sec:web_alarms_log}

Diese Seite speichert die letzten 21 ausgelösten Alarme und erfüllt dieselbe Funktion wie die Protokollseite von ToM, siehe Abschnitt [3.5](#sec:alarm_log){reference-type="ref" reference="sec:alarm_log"}. Sie können unerwünschte Einträge auch einsehen und entfernen, indem Sie auf die Schaltfläche **„Remove"** neben dem Eintrag klicken, den Sie dauerhaft löschen möchten (auch auf dem ToM+-Display).\

<figure>
<img src="figures/alarm_log1.png" style="width:60.0%" />
<figcaption>Tabelle der Seite Alarms log.</figcaption>
</figure>

Die Tabelle enthält natürlich das **ITEM** und den **VALUE**, die den Alarm ausgelöst haben. Dazu kommen Felder mit Datum und Uhrzeit der Auslösung. Wie üblich kehren Sie mit der grünen Schaltfläche **„HOME"** am Ende der Seite zur Startseite zurück.

### Die Seite OTA Update & Preferences {#sec:web_ota_update}

Auf dieser Seite können Sie direkt über die Weboberfläche **die Firmware aktualisieren**, ohne sich wie bei älteren Versionen mit dem Flash-Tool abmühen zu müssen. Diese neue Funktion spart Zeit und ist viel benutzerfreundlicher. Achten Sie also darauf, immer die neueste Firmware-Version installiert zu haben, um Zugang zu den neuesten Funktionen und Verbesserungen zu haben!

#### OTA Update

Die erste Tabelle gibt Ihnen einige Informationen über die Firmware der Black Box; sehen wir uns diese Werte an. **ESP fw** ist wohl der wichtigste Eintrag der Tabelle, denn er gibt die Version an, die derzeit auf der ESP-Hauptplatine installiert und geladen ist.

Ein weiteres nützliches Feld ist **S/N**, die Seriennummer, die Sie auch auf ToM+ finden, wie in Abbildung [3.3](#fig:settings_page){reference-type="ref" reference="fig:settings_page"} gezeigt. Die nächste Zeile ist etwas technischer und hängt eng mit dem OTA-Update-Mechanismus (Over-The-Air) zusammen. **Current ptn** und **Next ptn** bezeichnen die Partitionsadressen, unter denen die Firmware derzeit gespeichert ist und unter denen sie während des Updates gespeichert wird.\
Manchmal werden Firmware-Patches, etwa Fehlerbehebungen oder Kleinigkeiten, veröffentlicht, ohne die Versionsnummer zu ändern (z. B. 2.4). In diesen Fällen ist es nützlich zu wissen, welche Binärdatei genau installiert ist; die nächsten zwei Felder enthalten daher ihren vollständigen Namen. Wie Sie sehen, gibt es zwei Haupt-Firmware-Partitionen, **Ota0** und **Ota1**, sodass Sie zwei verschiedene Versionen installiert haben und bei Bedarf zwischen ihnen wechseln können. Hier lautet der vollständige Name bei beiden *ESP32_Fw24_70_4error12*.

Das letzte Feld ist der vollständige Name der Firmware in der **Special partition**, einem zusätzlichen Speicher für Software von Drittanbietern (z. B. die Tuning-Software Twizy-cfg). Mehr zum Tuning Ihres Twizy mit Twizy-cfg auf ToM+ finden Sie im Anhang [6](#apx:tuning){reference-type="ref" reference="apx:tuning"}.

<figure>
<img src="figures/ota_page3.png" style="width:100.0%" />
<figcaption>Seite OTA Update — Tabelle Update und Info.</figcaption>
</figure>

Mit dem zweiten Teil dieser Tabelle können Sie die Firmware aktualisieren oder Software von Drittanbietern laden. Laden Sie zuerst die Binärdatei (mit der Endung .bin) herunter, die Sie auf ToM+ installieren möchten. Klicken Sie dann auf die Schaltfläche **„Browse..."** und navigieren Sie durch die Ordner Ihres Geräts, bis Sie die gewünschte Datei finden.

Handelt es sich um ein *normales ToM+-Update*, klicken Sie auf die Schaltfläche **„UPDATE"**. Den Fortschritt zeigt ein orangefarbener Balken am unteren Rand der Tabelle mit Prozentangabe. Bei 100% startet ToM+ schließlich neu, um die Änderungen zu übernehmen.

Handelt es sich um *Software von Drittanbietern*, kreuzen Sie unbedingt die Option *„Update to special partition"* an und klicken Sie erst danach auf die Schaltfläche **„UPDATE"**. Sobald das Update abgeschlossen ist, startet ToM+ neu und lädt die Firmware der Special partition.\
In der Tabelle **„BOOT OPTIONS"** können Sie dagegen, sobald die gewünschten Firmwares geladen sind, bei Bedarf zwischen ihnen wechseln. Angenommen, ich nutze die ToM+-Firmware 2.4 und möchte etwas mit der Drittanbieter-Software Twizy-cfg tunen; beide sind bereits in den richtigen Partitionen geladen. Dazu klicke ich auf die Schaltfläche *„Reboot from special partition"* und warte, bis ToM+ neu gestartet ist; mehr dazu im Anhang [6](#apx:tuning){reference-type="ref" reference="apx:tuning"}.\
Mit den Schaltflächen *„Reboot from Ota0 partition"* und *„Reboot from Ota1 partition"* wechseln Sie zwischen ToM+-Firmware-Versionen. Angenommen, ich nutze die ToM+-Firmware 2.4, möchte aber aus irgendeinem Grund zur vorherigen Version 2.3 zurück. Dazu klicke ich auf die entsprechende Schaltfläche, um von Ota1 oder Ota0 zu starten. ToM+ startet sofort neu, und die Verbindung zur Weboberfläche wird getrennt.

<figure>
<img src="figures/ota_boot.png" style="width:100.0%" />
<figcaption>Seite OTA Update — Tabelle Boot options.</figcaption>
</figure>

Weiter geht es mit der Tabelle **„LCD FIRMWARE UPDATE"**, mit der Sie auch für das LCD-Display OTA-Updates durchführen können. Kein Hantieren mehr mit der microSD-Karte und dem kleinen Loch im Display.\
**ACHTUNG:** Wie in der Tabelle steht, dürfen Sie diese Webseite während des Updates **NICHT** schließen: Deaktivieren Sie am besten Ihren Bildschirmschoner, damit das Update nicht fehlschlägt. Der Vorgang kann je nach Firmware-Version einige Minuten dauern, bis zu 10 Minuten.\
Das ähnelt dem OTA-Update der Black Box. Laden Sie also zuerst die Datei (mit der Endung .tft) herunter, die Sie auf ToM+ installieren möchten. Klicken Sie dann auf die Schaltfläche **„Browse..."** und navigieren Sie durch die Ordner Ihres Geräts, bis Sie die gewünschte Datei finden.

Wenn Sie *das Hauptdisplay aktualisieren*, klicken Sie auf die Schaltfläche **„UPDATE LCD"**. Den Fortschritt zeigt der blaue Balken unter dem Hinweiskasten anhand der auf das LCD kopierten Blöcke. Am Ende startet das Display neu (nicht die Black Box).

Wenn Sie *das Zweitdisplay aktualisieren*, kreuzen Sie unbedingt die Option *„Update AUX LCD"* an und klicken Sie erst danach auf die Schaltfläche **„UPDATE LCD"**. Sobald das Update abgeschlossen ist, startet das LCD-Display neu und lädt die gewünschte Firmware.

<figure>
<img src="figures/ota_lcd.png" style="width:100.0%" />
<figcaption>Seite OTA Update — Tabelle LCD-Firmware-Update.</figcaption>
</figure>

#### Einstellungen und HW-Upgrade

Im nächsten Abschnitt der Webseite verwalten Sie die Einstellungen, darunter die WLAN- und MQTT-Konfiguration, die Anordnung der Symbole auf den ToM+-Seiten und mehr. Es ist daher immer ratsam, **vor einem Update eine Sicherung** anzulegen, damit Sie Ihre Passwörter nicht erneut eingeben müssen, wenn ein Update schiefgeht. Klicken Sie dazu auf die Schaltfläche **„BACKUP"**; eine Datei namens *prefs.ToM* wird auf Ihr Gerät heruntergeladen. Manchmal öffnet sich ein Pop-up, das warnt, dass diese Datei eine ungewöhnliche Endung hat; klicken Sie auf *Keep* und laden Sie sie trotzdem herunter.\
Der umgekehrte Vorgang ist ebenso einfach. Klicken Sie auf die Schaltfläche **„Browse..."** und navigieren Sie durch die Ordner Ihres Geräts, bis Sie die Einstellungsdatei *prefs.ToM* finden. Um die Änderungen zu übernehmen, klicken Sie auf die Schaltfläche **„RESTORE"**; zur Bestätigung werden Sie auf die Startseite weitergeleitet.

<figure>
<img src="figures/prefs_page.png" style="width:100.0%" />
<figcaption>Seite OTA Update — Tabelle Einstellungssicherung.</figcaption>
</figure>

Die nächste Tabelle ist speziell für Nutzer älterer ToM-Versionen gedacht, die das Passwort erhalten haben, um ihr Gerät ohne Austausch der Black Box auf ToM+ aufzurüsten. Wenn das bei Ihnen der Fall ist, geben Sie das Passwort in das Textfeld ein und klicken Sie auf die Schaltfläche **„UPGRADE"**. Ab jetzt ist Ihr ToM endlich ein ToM+, viel Spaß!

<figure>
<img src="figures/hw_upgrade.png" style="width:100.0%" />
<figcaption>Seite OTA Update — Tabelle Hardware-Upgrade.</figcaption>
</figure>

Mit der grünen Schaltfläche **„HOME"** am Ende der Tabelle kehren Sie zur Startseite zurück.

### Die Seite Advanced Info & Settings {#sec:web_advanced_info}

Diese Seite ist für verschiedene erweiterte Einstellungen gedacht, die aus Platzgründen nicht auf den Einstellungsseiten des ToM+-Displays (Abschnitt [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"}) verfügbar sind.\
Das erste Flag, **„Disable Auto-dimming"**, können Sie ankreuzen, wenn Sie nicht möchten, dass das LCD-Display von ToM+ beim Einschalten des Lichts die Helligkeit anpasst. Andernfalls können Sie mit **„Dimming brightness (%)"** in Prozent (bis 100%) selbst festlegen, wie stark die Helligkeit bei eingeschaltetem Licht reduziert wird.

<figure>
<img src="figures/adv_sett_page1.png" style="width:100.0%" />
<figcaption>Seite Advanced Info — Tabelle erweiterte Einstellungen.</figcaption>
</figure>

Als Nächstes folgt der Unterabschnitt **Warnmeldungen beim Ausschalten**, in dem Sie die Erinnerungen (*Licht* und *Handbremse*) und Informationen (*Systemfehler* und *Ladegrenzen*) auswählen, die im Abschalt-Pop-up von ToM+ erscheinen. Es sieht aus wie im Bild unten und weist Sie zum Beispiel darauf hin, wenn Sie vergessen haben, die Handbremse anzuziehen. Die letzten beiden Kontrollkästchen sind für künftige Funktionen vorgesehen und noch nicht umgesetzt.

<figure>
<img src="figures/pop-up_finale.png" style="width:50.0%" />
<figcaption>Warnmeldung beim Ausschalten.</figcaption>
</figure>

Dann gibt es **„Secondary font colour"** mit einer Farbauswahl, mit der Sie die sekundäre Schriftfarbe auf dem ToM+-Display ändern.

Ein weiteres Flag ist **„Invert current value sign"**. Ist es angekreuzt, zeigt es die Stromaufnahme als vorzeichenbehaftete Ganzzahl statt als Absolutwert an.\
Die kleine Gruppe darunter betrifft die Kompatibilität von ToM+ mit dem **Cheatzy**. Sie können Ihren **„Cheating factor"** mal 10 eingeben: Aus 2.0 wird zum Beispiel 20. Mit dem Flag **„Cheat also Charge/Reku"** legen Sie außerdem fest, ob der Cheatzy auch beim Laden oder bei der Rekuperation aktiv ist. Diese Einstellungen sind nur sinnvoll, wenn der Cheatzy angeschlossen und eingeschaltet ist, sonst können sie Ihre Stromwerte verfälschen.\
Dann gibt es ein weiteres Flag: **„Increase thermal protection threshold"**, mit dem Sie die Überhitzungsschwelle von ToM+ in warmen Jahreszeiten um 15°C anheben.

Die nächsten zwei Werte sind zusätzliche Einstellungen für die von ToM+ berechneten **Rest-KM**, die auf der Abtastung des jüngsten Verbrauchs beruhen. Hier stellen Sie ein, wie oft abgetastet wird (Standard: einmal pro Minute), nämlich unter **„Remaining KM sampling time (min)"**, und wie stark der letzte Messwert in die Gesamtberechnung eingeht (Standard: 10%), nämlich unter **„Remaining KM sample weight (%)"**.\
Zuletzt gibt es das Flag **„Miles to Kilometers"**, das hilft, wenn Ihr BigToM aus einem Meilen-Tacho gebaut wurde, Sie aber km/h als Maßeinheit wünschen. Ist es aktiviert, übernimmt ToM+ die Umrechnung für Sie.

Denken Sie daran, **Ihre Änderungen zu speichern**, indem Sie auf die Schaltfläche **„SAVE"** am Ende dieser Tabelle klicken. Andernfalls gehen Ihre Änderungen beim Verlassen der Seite verloren.

<figure>
<img src="figures/adv_info.png" style="width:90.0%" />
<figcaption>Seite Advanced Info — Tabelle erweiterte Informationen.</figcaption>
</figure>

Die Tabelle oben enthält Daten über Ihre Batterie, etwa die gespeicherte Kapazität, den **SOH**, die **Laufleistung der Batterie** und die insgesamt verbrauchten kWh, sowie über die Ladungen, etwa die Anzahl der *gesamten*, *vollen* und *teilweisen* Ladungen und die **maximal akzeptierte Ladeleistung**.\

<figure>
<img src="figures/item_scroll.png" style="width:100.0%" />
<figcaption>Seite Advanced Info — Tabelle Werte-Rotation.</figcaption>
</figure>

Diese letzte Tabelle ist eine ganz besondere Funktion, die vor einigen Updates eingeführt wurde und dynamisch wechselnde Werte auf Seiten Ihrer Wahl ermöglicht. Sie lässt sich auf die Seiten *Batterie*, *Motor*, *Gyroskop*, *Fahrt* und *Laden* anwenden; welche, wählen Sie im Feld **„Page"**.

Dann wählen Sie, an welcher Position die Werte Ihrer Wahl wechseln sollen. Nutzen Sie dazu das Feld **„Position"** und wählen Sie aus der Liste die gewünschte; die Anordnung entnehmen Sie Abbildung [3.4](#fig:icon_arrangement){reference-type="ref" reference="fig:icon_arrangement"}.\
Das Feld **„Freq"** ist die Wechselfrequenz, also wie lange jeder Wert an dieser Position bleibt, bevor zum nächsten gewechselt wird. Wie Sie sehen, steht in Klammern, dass der Wert mit *5 Sekunden* multipliziert wird. Das heißt, der Wert *1* ergibt eine Frequenz von *5 Sekunden*, der Wert *2* eine von *10 Sekunden* und so weiter.

Am wichtigsten ist die Auswahl der Werte, die wechseln sollen; Sie können bis zu zehn Werte wählen. Tragen Sie in die Textfelder **„Scrolling items"** die Nummern der gewünschten Werte ein (z. B. 59 oder 48), je eine pro Feld, gemäß den Nummern in Klammern in der Liste von Abschnitt [3.1.2](#sec:item_numbers){reference-type="ref" reference="sec:item_numbers"}.\
Denken Sie immer daran, Ihre Änderungen mit der Schaltfläche **„SAVE"** am Ende dieser Tabelle zu speichern. Andernfalls gehen Ihre Änderungen beim Verlassen der Seite verloren.

Wenn Sie die Rotation für eine bestimmte Seite und Position **deaktivieren** möchten, wählen Sie diese Felder aus und geben Sie dann *0* in das Textfeld **„Freq"** ein. Klicken Sie gleich danach auf **„SAVE"**; die Rotation wird deaktiviert und die Standardwerte kehren zurück.

Mit der grünen Schaltfläche **„HOME"** am Ende der Tabelle kehren Sie zur Startseite zurück.

### Charging Preferences & Log {#sec:web_charging_prefs}

Diese Seite ist in zwei Haupttabellen gegliedert: Mit der ersten steuern Sie den Ladevorgang, die zweite enthält eine Liste der letzten 15 Ladevorgänge mit einigen zusätzlichen Daten.

#### Ladeeinstellungen

Beginnen wir mit den nützlichsten: Das Feld **„Charging status"** enthält Informationen über den aktuellen Zustand des Fahrzeugs, darunter *220V-Netz* und *Ladevorgang* mit ihren ON- und OFF-Anzeigen.

Direkt darunter befindet sich das Feld **„Charge power limit"**, in dem Sie wählen, wie viel Leistung Ihr Twizy beim Laden nutzen darf, von $0.4 kW$ bis $2.3 kW$ in 7 Stufen (wählen Sie *0, um die Leistungsbegrenzung zu deaktivieren*).

Oben rechts befindet sich die Schaltfläche **„ABORT CHARGING"**, die den Ladevorgang sofort sauber beendet, genau wie die auf der Einstellungsseite des ToM+-Displays, die wir in Abschnitt [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"} besprochen haben.

<figure>
<img src="figures/charging_process.png" style="width:100.0%" />
<figcaption>Seite Charging Preferences — Tabelle Ladesteuerung.</figcaption>
</figure>

Gleich danach folgt das Feld **„Stop charge at SOC %"**, also der Ladestand in Prozent, bei dem ToM+ automatisch das Signal zum Abbruch des Ladevorgangs sendet. Gut zu wissen: Eine Begrenzung der maximalen Ladung (95% oder weniger) verlangsamt den Rückgang des SOH der Batterie.

Weiter geht es mit dem Feld **„Full charge after"**, das eng mit dem vorigen zusammenhängt. Im Grunde wird damit einmal alle *X* Ladungen nicht beim gewählten SOC gestoppt (*zum Beispiel 10* wie im Bild). Denken Sie daran, dass eine 100%-Ladung ab und zu hilft, die Zellspannungen der Batterie auszugleichen.

Ein weiteres verwandtes Feld ist das Flag **„Max charge once (next/current)"**, das wie eine Taste funktioniert und ToM+ anweist, voll zu laden, ohne beim gewählten SOC zu stoppen. Es hat Vorrang vor dem vorigen Feld und gilt **nach dem Klick auf „SAVE"** für den laufenden Ladevorgang, falls einer läuft, sonst für den nächsten.\
Nun folgt ein Sicherheitsfeld, **„Charger max temperature"**, in dem Sie einen Schwellwert (Ganzzahl in °C) festlegen. Wird er um eine vom Benutzer festgelegte Hysterese überschritten, senkt ToM+ schrittweise die zuvor gesehene Stufe der Leistungsbegrenzung. Es senkt sie weiter, bei Bedarf um zwei Stufen, bis die Temperatur wieder normal ist; dann normalisiert sich auch die Leistungsbegrenzung.

Diese Marge stellen Sie im Feld **„Temp margin"** ein, in das Sie eine Ganzzahl (in °C) eingeben, die zur maximalen Ladegerättemperatur addiert wird, um die Schwelle vor der Leistungsreduzierung zu lockern.

Ein weiteres verwandtes Feld ist **„Abort temperature"**, die letzte Sicherheitsschwelle für die Ladegerättemperatur; wird sie überschritten, bricht ToM+ den Ladevorgang sofort ab.\
Dann folgen drei MQTT-Steuerfelder, unterschieden durch ihre fortlaufende Nummer. Durch Ankreuzen eines dieser Flags können Sie den Parameter links davon per MQTT-Protokoll fernsteuern. Dazu müssen Sie nach dem Aktivieren des entsprechenden Feldes und **dem Klick auf „SAVE"** nur eine MQTT-Nachricht auf dem in Klammern angegebenen Topic (z. B. *001* oder *002*) an Ihren Broker senden (konfiguriert in Abschnitt [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"}).

Wenn Sie **MQTT control (001)** aktivieren, können Sie den Ladevorgang starten und stoppen, indem Sie *0* oder *1* auf dem MQTT-Topic *001* veröffentlichen. Genauso funktioniert **MQTT control (002)** mit einem Wert zwischen *0* und *7* auf *002* und **MQTT control (003)** auf *003* mit einem Wert zwischen *0* und *100*.\
Zu guter Letzt gibt es das Feld **„Aux Cmd"**, kurz für zusätzlichen Befehl, das sich wie das auf der Seite Alarm triggers in Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"} besprochene verhält. Es wird gesendet, wenn der Ladevorgang abgeschlossen ist oder wenn die Ladung beim festgelegten SOC stoppt.\
Klicken Sie nach jeder Änderung auf die Schaltfläche **„SAVE"**, um *Ihre Änderungen zu speichern*, sonst gehen sie beim Verlassen der Seite verloren.

#### Ladeverlauf

Die Tabelle des Ladeverlaufs enthält die letzten fünfzehn Ladevorgänge mit einigen nützlichen Zusatzwerten. Wie Sie sehen, gibt es Datum und Uhrzeit sowie den Kilometerstand **ODO Kilometers** zu Beginn des Ladevorgangs. Daneben steht, wie lange das Laden gedauert hat, die **durchschnittliche Leistung** und die **geladenen kWh**. Schließlich gibt es *init SOC* und *end SOC*, also den Anfangs- und End-Ladestand in Prozent.\
Die letzte Spalte enthält zusätzliche **Notizen** zum Ladestatus, etwa wie der Vorgang beendet wurde (Stopp-SOC erreicht oder manuell abgebrochen) oder ob er noch läuft.

Bei Bedarf können Sie Einträge auch von Hand löschen, indem Sie auf die Schaltfläche *X* am Ende des gewünschten Eintrags klicken. Alle auf einmal löschen Sie mit der Schaltfläche **„CLEAR HISTORY"** im unteren Teil der Tabelle.

<figure>
<img src="figures/charging_history.png" style="width:95.0%" />
<figcaption>Seite Charging Preferences — Tabelle Ladeverlauf.</figcaption>
</figure>

Mit der grünen Schaltfläche **„HOME"** unter der letzten Tabelle kehren Sie zur Startseite zurück.

### Die Seite Time & Date {#sec:web_time_date}

Auf Ihrem ToM+ können Sie das aktuelle Datum und die Uhrzeit sehen, aber wie stellt man sie ein? Genau dafür ist diese Seite da; sie enthält eine einzige Tabelle, die im Bild unten zu sehen ist.

<figure>
<img src="figures/time_page.png" style="width:100.0%" />
<figcaption>Tabelle Current Time &amp; Date.</figcaption>
</figure>

Die ersten fünf Felder sind selbsterklärend: Stellen Sie einfach Datum und Uhrzeit Ihrer Zeitzone ein. Mit dem Kontrollkästchen **„DST"** (Daylight Saving Time, Sommerzeit) schalten Sie je nach Jahreszeit die Verschiebung um 1 Stunde ein oder aus.

Um Ihre Änderungen zu bestätigen und auf ToM+ zu übernehmen, klicken Sie einfach auf die Schaltfläche **„SET"**, und sie werden aktualisiert.\
Als Nächstes gibt es ein sehr nützliches Feld, das Flag **„Synchronize clock with WiFi"**, praktisch, wenn Sie bereits eine WLAN-Verbindung eingerichtet haben, wie in Abschnitt [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"} beschrieben. Schalten Sie es einfach ein und überlassen Sie ToM+ die Arbeit.

Direkt darunter steht ein eher technischer Wert, der ToM+ Ihre aktuelle Zeitzone (**TZ**) über eine sogenannte **„POSIX"**-Zeichenkette mitteilt. Sie legt auch fest, wann die Sommerzeitverschiebung von 1 Stunde gilt. In den meisten mitteleuropäischen Ländern lautet die Zeichenkette *CET-1CEST,M3.5.0/2,M10.5.0/3*; suchen Sie im Zweifel online nach der POSIX-TZ-Zeichenkette Ihres Landes.\
Denken Sie wie immer daran, Ihre Änderungen mit der Schaltfläche **„SAVE"** am Ende der Tabelle zu speichern, sonst gehen sie beim Verlassen der Seite verloren.

Mit der grünen Schaltfläche **„HOME"** unter der Tabelle kehren Sie zur Startseite zurück.

### Die Seite BigToM / ToM+ Settings {#sec:web_btom_tom_sets}

Auf dieser Seite können Sie einige Parameter Ihres BigToM oder ToM+ anpassen, denn diese Seite enthält hauptsächlich Einstellungen für die **Tachoseite**, die nur auf diesen beiden Geräten verfügbar ist.

<figure>
<img src="figures/btom_page.png" style="width:100.0%" />
<figcaption>Tabelle BigToM \ToM+ Settings.</figcaption>
</figure>

Wenn Sie Ihren Tacho durch einen BigToM ersetzen, müssen Sie eventuell einige Kilometer zum ODO des neuen Tachos addieren oder davon abziehen, um Ihren ursprünglichen Stand zu erhalten. Denn diese werden in der Platine des Tachos gespeichert. Der erste Parameter ist daher das Feld **„ODO kms offset"**, mit dem Sie diese Kilometerdifferenz ausgleichen.

Wie Sie vielleicht wissen, zeigen Tachos aus Sicherheitsgründen absichtlich $3 km/h$ mehr an. Wenn Sie Ihre tatsächliche Geschwindigkeit sehen möchten, aktivieren Sie einfach das Flag **„Real speed (not ODO)"** in der zweiten Zeile der Tabelle.\
Sehen wir uns nun das Flag **„Lock touch while driving"** an. Ist es aktiv, wird der Touchscreen aus Sicherheitsgründen während der Fahrt (d. h. Geschwindigkeit $>0$) deaktiviert.

Als Nächstes gibt es das Flag **Skip welcome animation**, das Sie aktivieren können, wenn Sie die Begrüßungsanimation beim Wechsel vom Tacho zu einer anderen Seite leid sind.\
Dann gibt es einen Abschnitt für den Leistungsbalken, der in Abbildung [3.1](#fig:dashboard_layout){reference-type="ref" reference="fig:dashboard_layout"} oben im Tacho-Layout zu sehen ist. Hier wählen Sie im Auswahlfeld **„Power bar item"**, welcher Wert angezeigt und zum Füllen des Leistungsbalkens verwendet wird. Es stehen drei Werte zur Verfügung: *Motordrehmoment*, *Batteriestrom* oder *Batterie-kW*.

Mit den beiden Feldern **„Up/Down section scale %"** darunter stellen Sie den Bereich des Leistungsbalkens ein; sie stehen für den Prozentsatz des Höchst-/Mindestwerts des gewählten Wertes. Im Beispielbild habe ich für den Höchstbereich *30%* eingetragen.\
Im nächsten Abschnitt können Sie eine weitere coole Funktion aktivieren, die ebenfalls in Abbildung [3.1](#fig:dashboard_layout){reference-type="ref" reference="fig:dashboard_layout"} zu sehen ist, direkt unter der Geschwindigkeitsanzeige. Dazu aktivieren Sie das Flag **„Enable alert speed bar"**, das drei einstellbare Schwellen hat, jede mit einer Farbe von *Grün* über *Gelb* bis *Rot*.

In die folgenden drei Felder, **„Speed alert low/medium/high limit"**, tragen Sie die jeweilige Schwellgeschwindigkeit in $km/h$ ein, ab der der Geschwindigkeitsbalken in der entsprechenden Farbe leuchtet. Im Beispiel wird der Balken gelb, wenn $50 km/h$ überschritten werden, und rot ab $70 km/h$. Wie Sie sehen, wollte ich den grünen Balken nicht anzeigen, daher habe ich die Schwelle *low* gleich der Schwelle *medium* gesetzt.\
Als Vorletztes gibt es das standardmäßig aktivierte Flag **„3D layout for charging page"**, das 3D-Details statt der normalen ToM-Ladeseite zeigt.

Und schließlich gibt es die neueste Funktion, den **Twin ToM**, gedacht für Besitzer des ursprünglichen ToM, bevor es ToM+ gab. Damit können Sie das kleinere Display zusammen mit der neuen Clip-on-Version verwenden, um zwei Seiten gleichzeitig zu überwachen. Damit das funktioniert, müssen Sie aber das Flag in der letzten Zeile aktivieren, nämlich **„Enable auxiliary display"**.

Dann können Sie im Auswahlfeld **„Start page"** eine bestimmte Seite wählen, die beim Einschalten auf dem Zusatzdisplay erscheint, oder einfach *Last shown* wählen.\
Denken Sie wie immer daran, Ihre Änderungen mit der Schaltfläche **„SAVE"** am Ende der Tabelle zu speichern, sonst gehen sie beim Verlassen der Seite verloren.

Mit der grünen Schaltfläche **„HOME"** unter der Tabelle kehren Sie zur Startseite zurück.

### Die Seite Diagnostic {#sec:web_diagnostic}

Diese Seite besteht aus einer einzigen Tabelle und zeigt Ihnen weitere Informationen über die letzten 10 Fehler Ihres Twizy, ähnlich der Seite des ToM+-Displays, die in Abschnitt [3.8](#sec:error_page){reference-type="ref" reference="sec:error_page"} besprochen wurde.

Angezeigt werden die **„DTC Number"** und, falls verfügbar, die **„DF Number"**, eindeutige Kennungen für Twizy-Fehler, nach denen Sie online suchen können. Als Nächstes folgt der **„Status"** des Fehlers, etwa *SAVED*, wenn er bereits aufgetreten ist, oder *PRESENT*, wenn er gerade auftritt.

Wie Sie die *DF-Nummern aktivieren*, lesen Sie in Abschnitt [4.1.2](#sec:add_wifi_profile){reference-type="ref" reference="sec:add_wifi_profile"}.

<figure>
<img src="figures/error_page.png" style="width:100.0%" />
<figcaption>Seite Diagnostic — Tabelle Fehlerliste.</figcaption>
</figure>

Neben diesen Werten zeigen die nächsten vier Werte **„ODO"**, **„SOC"**, **„speed"** und **„12V Battery voltage"** zum Zeitpunkt, als der jeweilige Fehler auftrat.

Zu jedem Fehlereintrag gibt es, falls verfügbar, ein Feld **„Description"** mit einer Fehlerbeschreibung.\
Wenn Sie die Fehler des Twizy löschen möchten, auch schwerwiegende, klicken Sie auf die Schaltfläche **„DELETE ERRORS"** darunter, die alle auf einmal löscht.

Mit der grünen Schaltfläche **„HOME"** unter der Tabelle kehren Sie zur Startseite zurück.

# So aktualisieren Sie die Firmware Ihres ToM+ {#sec:update_procedure}

## Voraussetzungen vor dem Update

ToM+ entwickelt sich ständig weiter, denn fast jeden Tag bekomme ich Vorschläge, um Funktionen zu verbessern oder sogar coole neue hinzuzufügen. Ich versuche, alle Ratschläge jedes Besitzers zu berücksichtigen, und diese Tipps und Ideen fließen in Firmware-Updates ein. Wenn Sie beim Testen des Geräts während der Fahrt Fehler oder Seltsames bemerken, melden Sie es mir bitte; daraus entstehen Firmware-Patches. Wie anfangs gesagt, wird ToM+ ständig verbessert, also bleiben Sie dran...

### Warum sollte ich aktualisieren?

Nun, ein neues Update bedeutet neue Funktionen und Fehlerbehebungen. Warum sollten Sie also die alte Firmware-Version behalten, wenn Sie ganz einfach die neueste stabile installieren können? Es gibt also keinen Grund, Ihren ToM+ veraltet zu lassen, denn das Software-Upgrade ist **für immer kostenlos** und bereitet viel Freude und Spaß beim Ausprobieren neuer Funktionen. Kurz gesagt: Ich persönlich rate Ihnen, Ihren ToM+ aktuell und damit sicherer zu halten.\
Alle älteren Firmware-Versionen sind weiterhin im Twizy-Forum im ToM-Bereich verfügbar (<https://www.twizy-forum.de/twiz-o-meter>), in den Themen *„\[Twiz o'meter\] Update to firmware x.x"*. ToM+ erlaubt nämlich bei Bedarf auch Downgrades.

### Was brauche ich für das Update?

In den nächsten Abschnitten wird eine alternative Update-Methode beschrieben, die viel zeitaufwendiger ist als die bereits in Abschnitt [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"} besprochene OTA-Methode. Ich persönlich **empfehle die OTA-Methode**, weil sie sicherer und einfacher ist, wenn Sie sich nicht wirklich mit IT und eingebetteten Systemen auskennen.\
Wenn Sie die Firmware von ToM+ trotzdem mit der zweiten Methode aktualisieren möchten, brauchen Sie ein paar Dinge, damit das Update gelingt. Zuallererst brauchen Sie einen Computer; sowohl Desktop-PCs als auch Laptops eignen sich gut dafür.

Später sehen wir, wie man ToM+ mit dem Computer verbindet, um die neuen Update-Dateien zu übertragen. Als Zweites brauchen Sie ein Micro-USB-Kabel, also das Kabel, das meist für aufladbare Geräte und ältere Smartphones verwendet wird. Außerdem brauchen Sie eine microSD-Karte mit einer Speicherkapazität zwischen 8 und 32 GB. Beispiele sehen Sie auf den Fotos unten. Und natürlich brauchen Sie Ihren ToM+!

<figure>
<img src="figures/cables_sd_update.png" style="width:80.0%" />
<figcaption>Micro-USB-Kabel und Beispiel einer microSD-Karte.</figcaption>
</figure>

### Wie sehen die Update-Dateien aus? {#sec:update_files}

Vor dem Firmware-Update müssen Sie natürlich aus dem Twizy-Forum (wieder <https://www.twizy-forum.de/twiz-o-meter>) das ZIP der gewünschten Version herunterladen. Sie müssen sich wahrscheinlich im Forum registrieren, um Firmware-Dateien und Bilder sehen und herunterladen zu können. Es ist eine wirklich tolle und aktive Community, ich empfehle also ohnehin, Mitglied zu werden. Nach dem Entpacken der Dateien in den Ordner sollten Sie Folgendes erhalten:

<figure>
<img src="figures/firmware_release_folder.png" style="width:100.0%" />
<figcaption>Dateiliste des Firmware-Release-Ordners.</figcaption>
</figure>

Zuerst sehen wir eine Textdatei, *changeLog23.txt*, in der die neuen Funktionen und behobenen Fehler der neuesten Firmware-Version festgehalten sind. Lesen Sie sie, wenn Sie wissen möchten, was neu ist, oder wenn Sie zusätzliche Hilfe beim Update brauchen.\
Als Nächstes gibt es zwei Ordner mit dem Update der **LCD-Display-Firmware** im Format *.tft*. **Wählen Sie die Version** für Ihr Gerät: den ersten Ordner, wenn Sie einen ToM+ oder einen BigToM haben (also ein größeres Display), den anderen, wenn Sie einen klassischen ToM haben oder den Twin ToM (kleineres Display) aktualisieren möchten. Dieser Schritt ist entscheidend, sonst passen die neuen Symbole und Grafiken nicht zur Größe Ihres Displays.\
Die letzte ist die Binärdatei *ESP32_Fw23.bin* für das **Update der Black Box**. Achten Sie darauf, alle diese Dateien zu haben, denn Sie brauchen sie in den nächsten Schritten.

### Was sollte ich vor dem Update wissen?

Bereiten wir nun unseren ToM+ auf das Update vor, indem wir an der Black Box **den Schalter auf OFF stellen**. Achten Sie darauf, ihn auszuschalten (*d. h. Symbol 0 am Schalter*), sonst verursachen Sie mit Sicherheit ernste Probleme an ToM+.

Wenn Ihr Twizy also noch mit steckendem Schlüssel eingeschaltet ist, schalten Sie ihn einfach ganz aus und ziehen Sie den Zündschlüssel ab. Nach diesen einfachen Schritten sind Sie bereit für den Update-Vorgang, aber denken Sie daran, die in der Anleitung beschriebenen Schritte genau zu befolgen. Gehen Sie nicht nach Gefühl vor, sonst riskieren Sie, Ihr Gerät dauerhaft unbrauchbar zu machen.\
Das Upgrade ist recht einfach: Sie müssen sowohl die LCD-Firmware als auch die der Black Box aktualisieren, und zwar in genau dieser Reihenfolge. Wie das geht, sehen wir im nächsten Abschnitt.

## Update der LCD-Firmware

Das LCD-Display ist einer der wesentlichen Teile von ToM+, wie in den ersten beiden Kapiteln besprochen, und muss daher ebenfalls aktualisiert werden. Neue Firmware bedeutet neue Symbole und andere Layouts, und um diese aufzuspielen, ist eine kleine **microSD-Karte** unverzichtbar. Der SD-Kartensteckplatz von ToM+ befindet sich unter dem Display; Sie müssen es daher eventuell vorübergehend aus dem Handschuhfach nehmen, um besser daran arbeiten zu können, oder es einfach nach hinten kippen, dann sehen Sie die Öffnung.

### Vorbereiten der microSD-Karte

Leider funktionieren nicht alle microSD-Karten mit dem Display, vor allem neuere für Kameras, aber bisher habe ich Karten der Klasse 10 HC mit 8 bis 32 GB getestet, und sie scheinen gut zu funktionieren. Probieren Sie aber ruhig Ihre eigene Speicherkarte aus.\
Nachdem wir eine microSD-Karte gewählt haben, die eine Speicherkapazität **zwischen 8 und 32 GB** haben muss, müssen wir die LCD-Firmware darauf kopieren. Bevor wir die Datei kopieren, müssen wir sicherstellen, dass keine anderen Dateien darauf sind, sonst funktioniert das Upgrade nicht.

Verschieben Sie also alle Dateien auf Ihren Computer und formatieren Sie die microSD-Karte im **FAT32-Format**, wie ich es im Screenshot hier getan habe. Klicken Sie dazu im Datei-Explorer auf das Kartensymbol und wählen Sie im Kontextmenü die Option **„Format"**.

<figure>
<img src="figures/forma_sd_steps.png" style="width:70.0%" />
<figcaption>Schritte zum Formatieren der microSD in FAT32.</figcaption>
</figure>

Wählen Sie wie im Bild gezeigt das Dateisystem **FAT32**, kreuzen Sie dann die Option **„Quick Format"** an und klicken Sie auf die Schaltfläche **„Start"**, um den Vorgang zu starten. Warten Sie, bis er abgeschlossen ist, und kopieren Sie dann die *.tft*-Datei der Firmware-Version, die Sie installieren möchten, aus dem Update-ZIP-Ordner.

### Einsetzen der microSD-Karte

Jetzt können wir die microSD-Karte in den Steckplatz des LCD-Displays einsetzen. Dabei kann eine Spitzzange helfen, um die microSD-Karte vorsichtig einzuführen. So treffen Sie sicher den inneren SD-Kartensteckplatz.\
**DENKEN SIE DARAN!** Die microSD-Karte passt nur in einer Richtung in den Steckplatz, mit der Kontaktseite zur Displayoberfläche, wie im Bild gezeigt. Passt sie nicht, wenden Sie keine Gewalt an! Versuchen Sie es mit der anderen Seite.

Ist die microSD-Karte im inneren Steckplatz, schieben Sie sie langsam in das Gehäuse, bis Sie ein „Klick" hören. Dann können Sie die Zange sicher entfernen, ohne die Karte im Gehäuse zu verlieren.

<figure>
<img src="figures/sd_insert.jpg" style="width:60.0%" />
<figcaption>microSD in die Öffnung des Displays einsetzen.</figcaption>
</figure>

### Der Update-Ablauf

Sobald die microSD eingesetzt ist, können wir mit dem Update fortfahren. Gehen wir nun zurück zu unserem Twizy und schließen das Display wieder an die Black Box an. Schalten Sie dann das Display mit dem Schalter an der Black Box ein (*d. h. Symbol 1 am Schalter*) und erst danach Ihren Twizy mit dem Zündschlüssel.

Warten Sie, bis das LCD-Display den Update-Vorgang startet und Sie die Fortschrittsanzeige in Prozent sehen, wie in der Abbildung unten (sowohl beim ToM+- als auch beim ToM-Display). Das Kopieren von der microSD dauert in der Regel bis zu anderthalb Minuten.

<figure>
<figure>
<img src="figures/update_screen_lcd.jpg" style="width:100.0%" />
<figcaption>Update des ToM+-Displays.</figcaption>
</figure>
<figure>
<img src="figures/copy_sd_card.png" style="width:100.0%" />
<figcaption>Update des ToM-Displays.</figcaption>
</figure>
<figcaption>Update des ToM-Displays.</figcaption>
</figure>

Ist das Update der LCD-Firmware erfolgreich abgeschlossen, sehen Sie diesen Bildschirm mit der Meldung **„Update Succeeded!"**. Schalten Sie nach dem Update **NICHT** mit eingesetzter microSD ein! Jetzt können wir das Fahrzeug ausschalten und ToM+ mit dem Schalter an der Black Box wieder auf OFF stellen.

Entfernen Sie dann die microSD-Karte, während das ganze System ausgeschaltet und das LCD-Update abgeschlossen ist. **DENKEN SIE DARAN!** Wenn Sie die Karte bei eingeschaltetem ToM+ entfernen, machen Sie das Gerät dauerhaft unbrauchbar! Fahren Sie danach, ohne den Zustand des Gesamtsystems zu ändern, mit dem Update der Black Box fort, wie im nächsten Abschnitt gezeigt.

## Update der Black-Box-Firmware (Windows)

Die Black Box ist die zweite wesentliche Komponente von ToM+ und das Gehirn des ganzen Systems. Wenn wir nur das Display aktualisieren, weiß die Black Box nicht, wofür die neuen Symbole gedacht sind, und es kommt zu Unstimmigkeiten in der Kommunikation.

Deshalb ist es entscheidend, die neue Firmware auch auf die Hauptplatine von ToM+ zu bringen. Dafür brauchen wir die microSD-Karte nicht mehr, sondern das zuvor bereitgelegte Micro-USB-Kabel und den Computer. Wir flashen die Firmware nämlich direkt auf die ESP32-Platine, um die neue Software aufzuspielen.

### Vorbereiten des Computers

Bevor wir das Kabel an den Computer anschließen, müssen wir einige Programme installieren, damit alles richtig funktioniert. Die **ESP32-Platine** braucht Treiber, damit sie vom Betriebssystem erkannt wird; wir laden sie direkt von der offiziellen Website herunter.

Auf der Download-Seite der [Silicon-Labs-Website](https://www.silabs.com/software-and-tools/usb-to-uart-bridge-vcp-drivers?tab=downloads) wählen wir unsere Betriebssystemversion, wie im Screenshot unten zu sehen.

<figure>
<img src="figures/driver_download.png" style="width:100.0%" />
<figcaption>Treiber-Download-Seite bei Silicon Labs.</figcaption>
</figure>

Da dieser Abschnitt der Anleitung für alle Windows-Betriebssysteme gilt, laden wir das Paket *„CP210x Windows Drivers"* über den im Bild oben gelb markierten Link herunter.

Die heruntergeladene Datei ist ein ZIP-Ordner, meist *„CP210x_Windows_Drivers.zip"* genannt, in dem sich einige Ordner und Dateien befinden. Im Screenshot unten sind alle üblicherweise im ZIP-Ordner enthaltenen Dateien aufgeführt.

<figure>
<img src="figures/driver_folder.png" style="width:70.0%" />
<figcaption>Inhalt des Treiber-ZIP-Ordners.</figcaption>
</figure>

Entpacken Sie alle Dateien in einen beliebigen Ordner auf Ihrem Desktop. Jetzt ist es wichtig, die richtige *„.exe"*-Datei zu starten, um die Treiber zu installieren. Ist Ihr Betriebssystem 64-Bit (bei den meisten Computern), starten Sie die Datei *CP210xVCPInstaller_x64.exe*, andernfalls ist die zweite *„.exe"*-Datei die richtige, wie im Bild gezeigt.

Starten Sie die ausführbare Datei unbedingt mit Administratorrechten: Rechtsklick darauf und Option **„Run as Administrator"** wählen. Erlauben Sie dem Programm bei Nachfrage, Administratorvorgänge auf Ihrem Computer auszuführen, sonst startet die Treiberinstallation nicht.

<figure>
<figure>
<img src="figures/wizard_step1.png" style="width:100.0%" />
<figcaption>Erster Schritt: „Next“ klicken.</figcaption>
</figure>
<figure>
<img src="figures/wizard_step2.png" style="width:100.0%" />
<figcaption>Zweiter Schritt: „Accept“ und „Next“.</figcaption>
</figure>
<figcaption>Zweiter Schritt: „Accept“ und „Next“.</figcaption>
</figure>

Sobald das Installationsprogramm startet, sehen Sie ein Fenster wie links abgebildet. Das ist ein Assistent zur Installation der Treiber, die Sie brauchen, damit Ihr Computer die Black Box erkennt. Klicken Sie nun wie gezeigt auf die Schaltfläche **„Next"**, um den Vorgang zu starten.\
Das nächste Fenster sieht vermutlich aus wie rechts abgebildet. Hier müssen Sie die Lizenz akzeptieren, indem Sie die erste Option **„Accept the license"** wählen. Dann können Sie wie gezeigt auf die Schaltfläche **„Next"** klicken; das Kopieren der Treiber in den richtigen Systemordner beginnt: Warten Sie, bis es abgeschlossen ist.

Nach dem Kopieren ist die Installation der CP210X-Treiber abgeschlossen, und Sie können die Black Box gefahrlos an Ihren Computer anschließen. Klicken Sie nun auf die Schaltfläche **„Finish"**, um das Fenster zu schließen.\
Bevor Sie irgendetwas tun, vergewissern Sie sich, dass der Schalter an der Black Box von ToM+ auf OFF steht (*d. h. Symbol 0 am Schalter*). Auch der Twizy muss ausgeschaltet sein, denn wenn Sie das Kabel an Ihren PC anschließen, während ToM+ noch vom Fahrzeug versorgt wird, mischen Sie Stromversorgungen (5V und 12V), und ToM+ ist definitiv hinüber.

<figure id="fig:black_box_labels">
<img src="figures/black_box.jpg" style="width:60.0%" />
<figcaption>Die Komponenten der Black Box.</figcaption>
</figure>

Die Black Box hat auf der Rückseite einen kleinen Micro-USB-Anschluss, wie im Bild oben zu sehen. Verbinden Sie also die Micro-USB-Seite des Kabels mit der Black Box. Stecken Sie danach die USB-Seite des Kabels in einen freien USB-Anschluss Ihres Computers.

**DENKEN SIE DARAN!** Beide Kabelenden passen nur in einer Richtung in die jeweiligen Buchsen; wenden Sie also keine Gewalt an, sonst riskieren Sie, die Buchse von ToM+ oder die Ihres Computers zu beschädigen. Versuchen Sie es mit der anderen Seite.\
Jetzt sollte der Computer die ESP32-Platine der Black Box erkennen, sofern Sie die Treiber richtig installiert haben. Um das zu prüfen, suchen Sie auf Ihrem PC die App **„Device Manager"** (Geräte-Manager) und starten Sie sie.

Es sollte sich ein Fenster öffnen, das aussieht wie in der Abbildung unten. Suchen Sie die Zeile **„Ports"** mit einem Steckersymbol und doppelklicken Sie darauf, um die Liste aller seriellen Geräte zu öffnen. Suchen Sie wie im Screenshot nach *„Silicon Labs CP210x to UART Bridge (COMx)"* und notieren Sie die COM-Nummer, im Beispiel **COM8**. Diese Nummer brauchen wir im nächsten Schritt, um dem PC mitzuteilen, wohin die neue Firmware-Version geladen werden soll. Machen wir weiter...

<figure>
<img src="figures/device_manager.png" style="width:80.0%" />
<figcaption>Serieller UART-Port im Geräte-Manager (COM8).</figcaption>
</figure>

Besuchen Sie die [offizielle ESP32-Website](https://www.espressif.com/en/support/download/other-tools), um ein Tool herunterzuladen, mit dem wir die Firmware auf die Platine der Black Box flashen. Suchen Sie **„Flash Download Tools"** und klicken Sie wie im Bild gezeigt auf die Schaltfläche. Suchen Sie dann auf der Seite die *„Flash Download Tools"* mit dem Speichersymbol und klicken Sie darauf.

Es wird ein ZIP-Ordner namens *„flash_download_tool_x.x.x.zip"* heruntergeladen, wobei die „x" durch die Versionsbezeichnung ersetzt sind, in diesem Beispiel **V3.9.11**. Wenn Sie den heruntergeladenen ZIP-Ordner öffnen, sehen Sie darin einen weiteren Ordner. Entpacken Sie diesen auf Ihren Desktop oder an einen beliebigen Ort und öffnen Sie ihn. Die darin enthaltenen Dateien sind üblicherweise die im Screenshot unten aufgeführten.

<figure>
<img src="figures/esptool_folder.png" style="width:70.0%" />
<figcaption>Inhalt des Flash-Tools-ZIP-Ordners.</figcaption>
</figure>

Wählen Sie die Datei *„flash_download_tool_3.9.11.exe"* oder die von Ihnen heruntergeladene Version und starten Sie sie mit Administratorrechten: Rechtsklick auf die Datei und Option **„Run as Administrator"** wählen. Erlauben Sie der ausführbaren Datei bei Nachfrage, Vorgänge auf Ihrem Computer auszuführen.\
Nach dem Start des Programms sollte sich ein Terminalfenster öffnen, das nach einigen Sekunden die Benutzeroberfläche startet. Sie sollte aussehen wie die erste im Beispiel hier. Sie müssen **„ChypType"** auf *„ESP32"* ändern, wie im zweiten Schritt unten gezeigt. Lassen Sie den Rest unverändert und klicken Sie auf **„OK"**.

<figure>
<img src="figures/launching_flashtool.png" style="width:85.0%" />
<figcaption>ESP32-Hauptplatine im Auswahlfeld wählen.</figcaption>
</figure>

### Der Update-Ablauf

Sobald Sie auf **„OK"** klicken, öffnet sich ein Fenster *„ESP32 DOWNLOAD TOOL"*. Entpacken Sie nun die Binärdatei (Endung *.bin*) aus dem ZIP der ToM+-Firmware-Version, wie in Abschnitt [5.1.3](#sec:update_files){reference-type="ref" reference="sec:update_files"} besprochen.

Klicken Sie dann auf die im ersten Bild gezeigte Schaltfläche **„..."** und wählen Sie den Pfad der *„.bin"*-Datei. Klicken Sie danach auf **„Open"**; in der ersten Zeile erscheint ein grüner Eintrag mit dem eben bestätigten Pfad.

Fahren Sie fort, indem Sie **das Kontrollkästchen ankreuzen** neben der ersten Zeile und so die Firmware wählen, die Sie hochladen möchten. Geben Sie dann in das im zweiten Bild gezeigte Textfeld diese Zeichenfolge ein: **0$\times$`<!-- -->`{=html}10000** (mit vier Nullen). Das ist die Startadresse im Speicher, ab der die Firmware-Dateien gespeichert werden.

Nun folgt der letzte Konfigurationsschritt: Wählen Sie die COM-Nummer in der Liste unten rechts. Achten Sie darauf, den richtigen COM-Port zu wählen, nämlich den, den wir zuvor im **Device Manager** notiert haben.

<figure>
<img src="figures/flashtool_page.png" style="width:100.0%" />
<figcaption>Konfigurationsschritte im ESP32 Download Tool.</figcaption>
</figure>

Starten wir nun das Update mit der Schaltfläche **„START"**, wie im ersten Bild gezeigt. Unten im Fenster erscheint ein grüner Fortschrittsbalken; der ganze Vorgang dauert in der Regel ein paar Minuten.

Nach Abschluss des Uploads sehen Sie die Meldung **„FINISH"** im grünen Feld unten links, wie im Bild gezeigt. Zur zusätzlichen Bestätigung ist der Fortschrittsbalken voll, und das Update ist fertig.

<figure>
<img src="figures/flashtool_page2.png" style="width:100.0%" />
<figcaption>ESP32 Download Tool schließt das Update ab.</figcaption>
</figure>

Schließen Sie nun dieses Fenster; dann können Sie das Kabel gefahrlos von PC und ToM+ trennen. Erst danach dürfen Sie die normale Stromversorgung von ToM+ wiederherstellen, indem Sie den Schalter auf 1 stellen und Ihren Twizy mit dem Zündschlüssel einschalten.

Um Ihre bisherigen Einstellungen wiederherzustellen, öffnen Sie die Einstellungsseite von ToM+ über die drei Punkte oben rechts und klicken Sie dann auf die Schaltfläche zum Verlassen, ohne etwas zu ändern. So wird die im Speicher der Black Box gespeicherte Datenstruktur aktualisiert, und Ihre Einstellungen sind wieder da.\
**Herzlichen Glückwunsch!** Sie haben das ganze Update abgeschlossen. Viel Spaß mit der neuen Firmware, und denken Sie daran, mir Fehler oder Probleme per Privatnachricht zu melden, am besten mit einem Bild.

## Update der Black Box (Unix)

Die Black Box ist die zweite wesentliche Komponente von ToM+ und das Gehirn des ganzen Systems. Wenn wir nur das Display aktualisieren, weiß die Black Box nicht, wofür die neuen Symbole gedacht sind, und es kommt zu Unstimmigkeiten in der Kommunikation.

Deshalb ist es entscheidend, die neue Firmware auch auf die Hauptplatine von ToM+ zu bringen. Dafür brauchen wir die microSD-Karte nicht mehr, sondern das zuvor bereitgelegte Micro-USB-Kabel und den Computer. Wir flashen die Firmware nämlich direkt auf die ESP32-Platine, um die neue Software aufzuspielen.

Bevor Sie irgendetwas tun, stellen Sie den Schalter der Black Box von ToM+ auf OFF (*d. h. Symbol 0 darauf*) und schalten Sie auch Ihren Twizy aus. Diesen wichtigen Schritt müssen Sie genau befolgen, um Schäden am Gerät zu vermeiden.

### Vorbereiten des Computers

Laden Sie den Ordner mit dem ToM+-Firmware-Update aus dem Beitrag zur Firmware-Version herunter. Entpacken Sie nun die Binärdatei (Endung *.bin*) aus dem ZIP der ToM+-Firmware-Version, wie in Abschnitt [5.1.3](#sec:update_files){reference-type="ref" reference="sec:update_files"} besprochen. Die Datei darin heißt üblicherweise *„FwXX_ESP32.bin"*, wobei *„XX"* durch die Versionsnummer ersetzt ist, zum Beispiel *„23"*.\
**Hinweis:** *Dieser Vorgang für die Black Box wurde mit Ubuntu 20.04 getestet (hoffentlich funktioniert er auch mit anderen Unix-Distributionen). Schließen Sie die Black Box erst an, wenn ausdrücklich dazu aufgefordert wird*.\
Nun müssen wir das Paket esptool installieren, um die neue Firmware auf die Black Box zu flashen. Das geht entweder mit der grafischen Paketverwaltung Ihrer Unix-Distribution oder mit dem passenden Befehl im Terminal, zum Beispiel *„sudo apt-get esptool"*, wie im Bild gezeigt. Geben Sie bei Nachfrage das Passwort des sudo-Benutzers ein, drücken Sie ENTER und warten Sie.

<figure>
<img src="figures/apt_get_esptool.png" style="width:100.0%" />
<figcaption>Installation des Pakets esptool unter Ubuntu.</figcaption>
</figure>

Als Nächstes müssen Sie Python installieren, falls nicht vorhanden, da esptool in Python geschrieben ist. Geben Sie also den Befehl *„sudo apt-get python"* ein, wie im Bild gezeigt. Geben Sie auch hier bei Nachfrage das Passwort des sudo-Benutzers ein, drücken Sie ENTER und warten Sie.

<figure>
<img src="figures/apt_get_python.png" style="width:100.0%" />
<figcaption>Installation des Pakets python unter Ubuntu.</figcaption>
</figure>

Sind beide Pakete installiert, geben Sie *„sudo tail -f /var/log/messages"* im Terminal ein, wie im Bild gezeigt, um die Protokolldatei in Echtzeit zu verfolgen. Sie zeigt uns, welchem COM-Port die Black Box vom Betriebssystem (OS) zugeordnet wird. Geben Sie bei Nachfrage das Passwort des sudo-Benutzers ein und drücken Sie ENTER. **Jetzt können wir die Black Box anschließen**.

<figure>
<img src="figures/tail_com.png" style="width:100.0%" />
<figcaption>COM-Verbindungen in Echtzeit überwachen.</figcaption>
</figure>

Die Black Box hat auf der Rückseite einen kleinen Micro-USB-Anschluss, wie in Abbildung [5.1](#fig:black_box_labels){reference-type="ref" reference="fig:black_box_labels"} zu sehen. Verbinden Sie also die Micro-USB-Seite des Kabels mit der Black Box. Stecken Sie danach die USB-Seite des Kabels in einen freien USB-Anschluss Ihres Computers.

**DENKEN SIE DARAN!** Beide Kabelenden passen nur in einer Richtung in die jeweiligen Buchsen; wenden Sie also keine Gewalt an, sonst riskieren Sie, die Buchse von ToM+ oder die Ihres Computers zu beschädigen. Versuchen Sie es mit der anderen Seite.\
Sobald Sie die Black Box an den Computer anschließen, sollten Sie eine Ausgabe ähnlich der im Codeblock unten erhalten.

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

Uns interessiert diese Zeile: *„cp210x converter now attached to ttyUSB0"*, wobei **„ttyUSB0"** der serielle Port ist, an dem die Black Box hängt. Notieren Sie diesen Port, der sich von meinem unterscheiden kann, denn wir brauchen ihn beim Hochladen der neuen Firmware.

### Der Update-Ablauf

Navigieren Sie mit Ihrem Dateimanager in den Ordner, in dem die *.bin*-Datei der Firmware liegt, und öffnen Sie dort ein Terminal: Rechtsklick auf den Ordner und Option **„Open Terminal"** im Kontextmenü wählen. Oder Sie navigieren, wenn Sie möchten, mit dem Befehl „cd" von Hand durch Ihre Ordner, bis Sie den richtigen gefunden haben.

Sobald Sie im richtigen Verzeichnis sind, führen Sie diesen langen und langweiligen Befehl aus. Ersetzen Sie dabei *„ttyUSBx"* durch den im vorigen Schritt notierten Namen des seriellen Ports (z. B. *„ttyUSB0"*) und *„ESP32_FwXX.bin"* durch den Namen der *„.bin"*-Datei mit der Firmware-Version, die auf ToM+ geladen werden soll (z. B. *„ESP32_Fw23.bin"*).

        python /usr/share/esptool/esptool.py --chip auto --port /dev/ttyUSBx --baud
    921600 --before default_reset --after hard_reset write_flash -z --flash_mode dio
    --flash_freq 40m --flash_size 4MB 0x10000 ESP32_FwXX.bin

Sie sollten eine Ausgabe ähnlich der folgenden erhalten:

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

Schließen Sie nun dieses und alle anderen Fenster; dann können Sie das Kabel gefahrlos von PC und ToM+ trennen. Erst danach dürfen Sie die normale Stromversorgung von ToM+ wiederherstellen, indem Sie den Schalter auf 1 stellen und Ihren Twizy mit dem Zündschlüssel einschalten.

Um Ihre bisherigen Einstellungen wiederherzustellen, öffnen Sie die Einstellungsseite von ToM+ über die drei Punkte oben rechts und klicken Sie dann auf die Schaltfläche zum Verlassen, ohne etwas zu ändern. So wird die im Speicher der Black Box gespeicherte Datenstruktur aktualisiert, und Ihre Einstellungen sind wieder da.\
**Herzlichen Glückwunsch!** Sie haben das ganze Update abgeschlossen. Viel Spaß mit der neuen Firmware, und denken Sie daran, mir Fehler oder Probleme per Privatnachricht zu melden, am besten mit einem Bild.

# Tuning mit Ihrem ToM+ (Twizy-cfg) {#apx:tuning}

## Was ist Twizy-cfg?

[Twizy-Cfg](http://github.com/dexterbg/Twizy-Cfg) ist eine **quelloffene**, schlanke Konfigurations-Shell für den SEVCON-Motorcontroller Gen4 im Renault Twizy, entwickelt von [dexterbg](https://github.com/dexterbg). Das Tool läuft auf Arduino-Mikrocontrollern mit einem MCP2515-SPI-CAN-Bus-Modul und bietet Hardware-Bastlern, Technikern und E-Auto-Fans eine direkte Kommandozeilen-Schnittstelle zum Antriebssystem des Fahrzeugs über den normalen **OBD-II-Diagnoseanschluss**.\
Im Kern ist Twizy-Cfg eine Brücke zwischen Makrobefehlen auf *hoher Ebene* und Registeroperationen auf *niedriger Ebene* über CANopen-SDO (Service Data Object). Es ermöglicht präzises Tuning und Überwachen des Antriebsstrangs, mit Funktionen wie:\

-   Anpassen des Fahrprofils: Einstellen wichtiger Leistungsparameter wie maximale Leistung, Drehmomentgrenzen, Höchstgeschwindigkeit und Beschleunigungsrampen.

-   Energiemanagement: Feineinstellung der Rekuperation beim Rollen und Bremsen, um Reichweite und Bremskraft abzuwägen.

-   Profilverwaltung: Speichern, Laden und Wiederherstellen eigener Leistungsprofile direkt im EEPROM des Arduino.

-   Diagnose & Zugriff auf niedriger Ebene: Senden roher CANopen-Befehle und einfacher OBD-II-Diagnoseanfragen, um Zustände und Firmware-Versionen des Controllers abzufragen.

 \
Dieser Anhang zeigt, wie ToM+ eine Spezialpartition mit der oben genannten Software verwalten kann, die für die ESP32-Platine (den Chip von ToM+) angepasst wurde.

## Voraussetzungen

**HAFTUNGSAUSSCHLUSS!** Ziel dieses Anhangs ist es, auf der Black Box eine alternative, nicht von mir programmierte Firmware zu installieren und auszuführen, die die Hardware für einen anderen Zweck nutzt als den, für den sie gebaut wurde. Mit dieser Anleitung erhalten Sie eine **Dual-Boot-Black-Box**, auf der die ToM+-Firmware und die Twizy-cfg-Firmware nebeneinander existieren und je nach Bedarf gestartet werden können.\
Dafür brauchen Sie eine Black Box mit Firmware-Version **1.45** oder höher. Diese Voraussetzung ist entscheidend, denn der Vorgang braucht die OTA-Update-Funktion, die in dieser Version eingeführt wurde. In Abschnitt [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"} prüfen Sie Ihre ESP-Firmware-Version, und in Abschnitt [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"} aktualisieren Sie Ihre Firmware bei Bedarf per OTA.\
Dann brauchen Sie die kompilierte, ESP32-kompatible Version von Twizy-cfg, die Sie über [diesen Link](https://www.mediafire.com/file/n5waunl2w19cpl6/TwizyCfg_ok.ino.bin.zip/file) herunterladen können. Entpacken Sie den Inhalt und behalten Sie die *„.bin"*-Datei, die wir später brauchen.

## Der Update-Ablauf

Verbinden Sie sich nun mit dem Webserver auf eine der in Abschnitt [4.4.2](#sec:web_server_access){reference-type="ref" reference="sec:web_server_access"} erklärten Arten, öffnen Sie die Seite **„OTA Update and Prefs"** (Abschnitt [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"}) und führen Sie mit der zuvor entpackten *„.bin"*-Datei das Update aus. Kreuzen Sie dabei das Flag **„Update to special partition"** an (sonst ersetzen Sie die ursprüngliche ToM+-Firmware).\

<figure>
<img src="figures/ota_page3.png" style="width:100.0%" />
<figcaption>Seite OTA Update — Tabelle Update und Info.</figcaption>
</figure>

Wenn der Fortschrittsbalken 100% erreicht, wird das LCD-Display von ToM+ schwarz; das ist das Zeichen, dass ToM+ erfolgreich neu startet und die Software *Twizy-cfg* lädt. Verbinden Sie Ihr Gerät nun mit dem Zugangspunkt **„Twizy-cfg"**, um auf dessen Webserver zuzugreifen, und akzeptieren Sie bei Nachfrage, die Verbindung aufrechtzuerhalten, auch wenn sie keinen Internetzugang bietet.

Das **Passwort** ist das Standard-Passwort von ToM+, also das Wort „pass" gefolgt von der Seriennummer Ihres Geräts (z. B. *pass129777*). Die Seriennummer finden Sie auf der Einstellungsseite, wie in Abbildung [3.3](#fig:settings_page){reference-type="ref" reference="fig:settings_page"} erklärt.\
Öffnen Sie nun einen Webbrowser und geben Sie **192.168.4.1/webserial** ein, um zur Webserver-Oberfläche zu gelangen, über die Sie Tuning-Befehle senden können. Das Befehlsterminal sieht aus wie im Bild hier. Wie gesagt ist Tuning keine offizielle Funktion von ToM+, und *Twizy-cfg* stammt nicht von mir. Die Tuning-Befehle und Konfigurationen finden Sie daher im [Twizy-cfg-Thema](https://www.twizy-forum.de/projekte-twizy/83451-twizy-cfg-sevcon-shell-fuer-arduino?start=0) oder im [GitHub-Repository](https://github.com/dexterbg/Twizy-Cfg) des Projekts.\

<figure>
<img src="figures/TuningMonitor.PNG" style="width:70.0%" />
<figcaption>Tuning-Monitor zum Ausführen von Tuning-Befehlen.</figcaption>
</figure>

Solange Sie Twizy-cfg verwenden, wird die ToM+-Firmware nicht geladen, und das Display bleibt aus. Wenn Sie zur offiziellen ToM+-Firmware zurückkehren möchten, geben Sie im Tuning-Monitor einfach diesen selbsterklärenden Befehl ein: **reboot**.\
Das war's: ToM+ startet von der anderen Partition und verhält sich wieder normal, und die Tuning-Konfiguration bleibt in Ihrem Twizy erhalten. Wenn Sie die Twizy-cfg-Shell das nächste Mal brauchen, öffnen Sie einfach die Seite **„OTA Update and Prefs"** auf dem Webserver von ToM+ und wählen Sie die Option *„REBOOT FROM SPECIAL PARTITION"* in der Tabelle im nächsten Bild. Die *„.bin"*-Datei muss nicht erneut hochgeladen werden.

<figure>
<img src="figures/ota_boot.png" style="width:100.0%" />
<figcaption>Seite OTA Update — Tabelle Boot options.</figcaption>
</figure>

# Steuern einer Tasmota-WLAN-Steckdose {#apx:tasmota}

## Was sind WLAN-Schalter/-Steckdosen?

In diesem Anhang erkläre ich, wie Sie Ihren ToM+ so einrichten, dass er mit einem WLAN- Schalter oder einer WLAN-Steckdose oder jedem anderen Gerät mit **Tasmota-Firmware** zusammenarbeitet.

Im Grunde sind das *Relaismodule*, die sich per Funk fernsteuern lassen. Solche Geräte finden Sie leicht in vielen Online-Shops (etwa Amazon) für ein paar Dutzend Euro.\
Es gibt sie in vielen Bauformen, häufig aber in den beiden im Bild gezeigten. Die zweite ist kompakter und benutzerfreundlicher, während die erste etwas Verkabelung braucht, um mit Ihren Elektrogeräten zu funktionieren.

<figure>
<figure>
<img src="figures/Sonoff.PNG" style="width:100.0%" />
<figcaption>Sonoff-WLAN-Smart-Schalter.</figcaption>
</figure>
<figure>
<img src="figures/TasmotaPlug.PNG" style="width:100.0%" />
<figcaption>Tasmota-WLAN-Smart-Steckdose.</figcaption>
</figure>
<figcaption>Tasmota-WLAN-Smart-Steckdose.</figcaption>
</figure>

*Aber wozu ist das gut?* Es gibt viele Gründe, ToM+ mit diesen Geräten zu verbinden. Zum Beispiel: Sie möchten das Laden der Antriebsbatterie stoppen, wenn das Ladegerät überhitzt, und wieder aufnehmen, wenn die Temperatur sinkt; oder Sie möchten **das Laden stoppen**, wenn ein gewünschter SOC erreicht ist.

Oder, wie ich es in diesem Anhang zu Versuchszwecken gemacht habe, eine Lampe in meinem Zimmer einschalten, wenn der Twizy (in der Garage geparkt) fast fertig geladen ist. Kurz: Es gibt jede Menge nützliche Ideen, bei denen ein WLAN-Schalter oder eine WLAN-Steckdose zusammen mit ToM+ helfen kann, schöne Projekte umzusetzen.

## Voraussetzungen

Dafür brauchen Sie eine Black Box mit Firmware-Version **1.4** oder höher. Diese Voraussetzung ist entscheidend, denn der Vorgang braucht Funktionen, die in dieser Version eingeführt wurden. In Abschnitt [3.10](#sec:settings_page){reference-type="ref" reference="sec:settings_page"} prüfen Sie Ihre ESP-Firmware-Version, und in Abschnitt [4.4.10](#sec:web_ota_update){reference-type="ref" reference="sec:web_ota_update"} aktualisieren Sie Ihre Firmware bei Bedarf per OTA.

Außerdem müssen **WLAN und MQTT eingerichtet** sein, damit das ganze System funktioniert. Falls nicht, lesen Sie Abschnitt [4.1](#sec:wifi_settings){reference-type="ref" reference="sec:wifi_settings"} zur Einrichtung des WLAN und Abschnitt [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"} zur MQTT-Konfiguration. Beide müssen aktiviert und verbunden sein.\
Dann brauchen Sie natürlich einen WLAN-Schalter oder eine WLAN-Steckdose, je nach Bedarf, und darauf muss eine **Tasmota-Firmware** laufen (*Version 7* oder höher).

Beachten Sie, dass Geräte wie *„Sonoff"* ab Werk mit einer proprietären Firmware geliefert werden, die das MQTT-Protokoll nicht nativ unterstützt.\
Um sie zu nutzen, wie ich es in diesem Anhang getan habe, müssen Sie sie auf Tasmota-Firmware umrüsten. Im Web gibt es zahllose Anleitungen zur Installation der Tasmota-Firmware; suchen Sie die passende für Ihr Gerät und folgen Sie ihr. Wer sich nicht mit dem Firmware-Update befassen möchte, dem empfehle ich persönlich, ein Gerät zu kaufen, auf dem bereits Tasmota-Firmware läuft.

## MQTT-Konfiguration in Tasmota

Öffnen Sie die **Tasmota-Weboberfläche**; Sie sehen eine Startseite ähnlich der unten gezeigten. Im Zweifel können Sie jederzeit die [offizielle Dokumentation](https://tasmota.github.io/docs/) zu Rate ziehen.

<figure>
<img src="figures/Mqtt1.PNG" style="width:45.0%" />
<figcaption>Tasmota-Weboberfläche — Startseite.</figcaption>
</figure>

Klicken Sie zuerst auf die Schaltfläche **„Configuration"**, die Sie zur Seite im ersten Bild unten führt. Richten Sie danach die *WLAN-Verbindung* ein, indem Sie Ihre Daten (SSID und Passwort) auf der Tasmota-Seite **„Configure WiFi"** eingeben. Folgen Sie dann der Anleitung zur Konfiguration der *MQTT-Einstellungen* auf der Seite **„Configure MQTT"** der Weboberfläche.\

<figure>
<figure>
<img src="figures/Mqtt2.PNG" style="width:100.0%" />
<figcaption>Konfigurationsseite.</figcaption>
</figure>
<figure>
<img src="figures/Mqtt4.PNG" style="width:100.0%" />
<figcaption>Seite der MQTT-Konfiguration.</figcaption>
</figure>
<figcaption>Seite der MQTT-Konfiguration.</figcaption>
</figure>

Geben Sie nun Broker-Adresse, Benutzer-ID, Passwort und Port ein. Sie müssen mit denen auf ToM+ übereinstimmen! Die Erklärung der einzelnen Felder finden Sie in Abschnitt [4.2.4](#sec:mqtt_connection){reference-type="ref" reference="sec:mqtt_connection"}.\
Am schwierigsten zu verstehen sind die Parameter **„Topic"** und **„Full Topic"**. Sie dürfen nicht mit den MQTT-Topics von ToM+ übereinstimmen, denn sie gehören zum verwendeten Gerät. Wenn Sie dieselben Topics *TOMin* und *TOMout* eintragen, können sich die Kommunikationen gegenseitig stören.\
Im ersten Feld können Sie eingeben, was Sie möchten. Ich empfehle etwas, das an die Funktion des Geräts erinnert. Verwenden Sie aber eine kurze Zeichenkette (5/6 Zeichen genügen), denn dieses Feld ist ein kleiner Teil der vollständigen Topic-Zeichenkette, und ToM+ erlaubt höchstens 50 Zeichen im Feld **„Auxilliary MQTT command"** (besprochen in Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"}).

Beim zweiten Feld muss man zwei Fälle unterscheiden, je nachdem, welchen Broker Sie verwenden. Haben Sie einen eigenen Broker (d. h. *nicht Maqiatto*), lassen Sie die Standard-Zeichenkette **%prefix%/%topic%/** stehen.\
Verwenden Sie dagegen Maqiatto, eingerichtet nach Abschnitt [4.2.3](#sec:free_broker){reference-type="ref" reference="sec:free_broker"}, oder einen anderen Broker, der *Ihre E-Mail als Präfix* vor den Topic-Namen setzt, dann passen Sie das Feld **„Full Topic"** entsprechend an. Die Felder sehen dann aus wie im zweiten Bild oben, der Wert wird also zu **myemail@gmail.com/%prefix%/%topic%/**, mit Ihrer Benutzer-ID (E-Mail) als Präfix.

Klicken Sie schließlich auf die grüne Schaltfläche **„Save"** und warten Sie, bis das Gerät neu startet.\
**DENKEN SIE DARAN!** Wenn Sie den Broker Maqiatto verwenden, müssen Sie das neue Topic eventuell Ihrem Konto hinzufügen, wie in Abbildung [4.2](#sec:free_broker_add_topics){reference-type="ref" reference="sec:free_broker_add_topics"} erklärt.

In diesem Fall fügen Sie als neuen Topic-Namen **cmnd/\<your_Tasmota_topic_name\>/Power** hinzu, also *cmnd/charge/Power*, wenn Sie dem Bild gefolgt sind.

## Tasmota-Konfiguration in ToM+

Öffnen Sie den Webserver von ToM+ wie in Abschnitt [4.4.2](#sec:web_server_access){reference-type="ref" reference="sec:web_server_access"} erklärt und gehen Sie zur Seite **„Alarm triggers"**. Fügen Sie nun der Liste einen neuen Alarm hinzu, passend zu dem Wert, der Ihr Tasmota-Gerät steuern soll, wie in Abschnitt [4.4.8](#sec:web_alarm_triggers){reference-type="ref" reference="sec:web_alarm_triggers"} erklärt.

In meinem Fall habe ich den Wert **„Battery SOC"** gewählt, der den Alarm auslöst, wenn sein Wert *gleich 97%* ist, um die fast abgeschlossene Ladung zu melden.

<figure>
<img src="figures/Tom01.PNG" style="width:70.0%" />
<figcaption>Hinzufügen des Tasmota-Alarms auf ToM+.</figcaption>
</figure>

Wie Sie sehen, ist es am wichtigsten, das Feld **„Aux Cmd"** richtig einzustellen, denn es enthält den MQTT-Steuerbefehl, den ToM+ an das Tasmota-Gerät sendet.

Haben Sie einen eigenen MQTT-Broker (d. h. *nicht Maqiatto*), hat **Aux Cmd** diese Syntax:

-   *cmnd/\<your_Tasmota_topic_name\>/Power 1*, um das Gerät einzuschalten.

-   *cmnd/\<your_Tasmota_topic_name\>/Power 0*, um es auszuschalten.

In unserem Beispiel lautet der Befehl zum Einschalten der Lampe also **cmnd/charge/Power 1**.\
Verwenden Sie dagegen den Broker Maqiatto oder einen anderen, der Ihre Benutzer-ID (E-Mail) als Präfix in den Topic-Namen verwendet, sieht die Syntax von **Aux Cmd** so aus:

-   *myemail@gmail.com/cmnd/\<your_Tasmota_topic_name\>/Power 1* zum Einschalten.

-   *myemail@gmail.com/cmnd/\<your_Tasmota_topic_name\>/Power 0* zum Ausschalten.

In unserem Fall lautet der Befehl **myemail@gmail.com/cmnd/charge/Power 1**.\
Wenn Sie das Laden stoppen und bei bestimmten Bedingungen wieder starten möchten, brauchen Sie zwei Alarme, je einen für Ein und Aus, mit der oben erklärten Syntax.\
Beachten Sie: Wenn Ihr Gerät mehrere Relais hat, müssen Sie in der obigen Syntax angeben, welches Relais Sie steuern möchten: **„Power1"** für das erste Relais, **„Power2"** für das zweite und so weiter. Das ergibt:

-   *cmnd/\<your_Tasmota_topic_name\>/Power1 1*, um das erste Relais einzuschalten.

-   *cmnd/\<your_Tasmota_topic_name\>/Power1 0*, um es auszuschalten.

Die Unterscheidung zwischen Maqiatto und eigenen Brokern gilt hier genauso.

## Häufige Probleme und Lösungen

Manche Tasmota-Firmwares kommen mit dem Topic-Format von *Maqiatto* nicht zurecht. Wenn Sie also ein Tasmota-Gerät mit ToM+ steuern möchten, müssen Sie einen anderen MQTT-Broker verwenden. Nach einigen Tests habe ich festgestellt, dass sich [mqtt.dealgate.ru](https://dealgate.ru/) gut eignet, kostenlos und mit mehr Funktionen.

Der Nachteil: Beim Anlegen des Kontos müssen Sie sich mit einigen russischen Texten herumschlagen. Aber nichts, was ein Online-Übersetzer nicht schafft.
