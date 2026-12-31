<p align="center">
  <img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-system-monitor-card/main/images/system-monitor-card-logo-160.png?v=2" alt="System Monitor Card" width="160">
</p>

# System Monitor Card

**English** | [Deutsch](https://github.com/BeGiBue/home-assistant-system-monitor-card#deutsch)

## English

Compact card for monitoring the host Home Assistant runs on. It is preconfigured for a Raspberry Pi 5 with the System Monitor integration.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-system-monitor-card/main/screenshots/system-monitor-normal-350-light.png?v=2" width="350" alt="System Monitor Card in normal operation">

### Features

- Tiles for CPU usage, CPU temperature and power supply status
- Memory and storage bars with percentage, used and free
- Warning colors by threshold. The CPU temperature thresholds are adjustable in the editor. Defaults for a Raspberry Pi 5 without cooling: orange from 75 °C and red from 80 °C
- Last boot in your Home Assistant format
- Tapping a value opens the entity's details
- Follows your theme. Visual editor with native entity pickers

The card follows the language of Home Assistant: English, French, German, Italian, Portuguese, Spanish and Ukrainian. All other languages show English.

### Requirements

- System Monitor integration (processor, memory, disk, last boot). Home Assistant creates the sensors of this integration disabled. Enable the ones you want before you add the card.
- Optional: Raspberry Pi Power Supply Checker integration for the power supply status (`binary_sensor.rpi_power_status`).

### Installation

1. Open the card in the Marketplace and install it:

   [![Open in the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-system-monitor-card&category=plugin)

   Without the button: go to Settings → Marketplace and search for "System Monitor Card". Before Home Assistant 2026.11 the same button opens HACS.
2. Reload the browser. The Marketplace adds the dashboard resource itself. If you manage resources in YAML, add the line shown in the install dialog.
3. Edit the dashboard, select "Add card" and choose "System Monitor".

Independent community project. Raspberry Pi Ltd and Home Assistant are not affiliated with it and have neither endorsed nor published it. Raspberry Pi is a trademark of Raspberry Pi Ltd. License: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-system-monitor-card/blob/main/LICENSE).

## Deutsch

[English](https://github.com/BeGiBue/home-assistant-system-monitor-card#english) | **Deutsch**

Kompakte Karte zur Überwachung des Hosts, auf dem Home Assistant läuft. Sie ist für einen Raspberry Pi 5 mit der Integration System Monitor vorkonfiguriert.

<img src="https://raw.githubusercontent.com/BeGiBue/home-assistant-system-monitor-card/main/screenshots/system-monitor-normal-350-light.png?v=2" width="350" alt="System Monitor Card im Normalbetrieb">

### Funktionen

- Kacheln für CPU-Auslastung, CPU-Temperatur und Netzteilstatus
- Balken für Arbeitsspeicher und Speicher mit Prozent, Belegt und Frei
- Warnfarben nach Schwellwerten. Die Schwellen der CPU-Temperatur sind im Editor einstellbar. Standard für einen Raspberry Pi 5 ohne Kühlung: orange ab 75 °C und rot ab 80 °C
- Letzter Start im Format von Home Assistant
- Tippen auf einen Wert öffnet die Details der Entität
- Folgt dem Theme. Grafischer Editor mit nativen Entity-Pickern

Die Karte folgt der Sprache von Home Assistant: Deutsch, Englisch, Französisch, Italienisch, Portugiesisch, Spanisch und Ukrainisch. Bei allen anderen Sprachen erscheint sie auf Englisch.

### Voraussetzungen

- Integration System Monitor (Prozessor, Speicher, Festplatte, letzter Start). Home Assistant legt die Sensoren dieser Integration deaktiviert an. Aktiviere die gewünschten, bevor du die Karte hinzufügst.
- Optional: Integration Raspberry Pi Power Supply Checker für den Netzteilstatus (`binary_sensor.rpi_power_status`).

### Installation

1. Karte im Marketplace öffnen und installieren:

   [![Im Marketplace öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=BeGiBue&repository=home-assistant-system-monitor-card&category=plugin)

   Ohne Button: Einstellungen → Marketplace, nach „System Monitor Card“ suchen. Vor Home Assistant 2026.11 führt derselbe Button zu HACS.
2. Browser neu laden. Die Dashboard-Ressource trägt der Marketplace selbst ein. Wer Ressourcen in YAML pflegt, ergänzt die Zeile aus dem Installationsdialog.
3. Dashboard bearbeiten, „Karte hinzufügen“ und „System Monitor“ wählen.

Unabhängiges Community-Projekt ohne Verbindung zu Raspberry Pi Ltd oder Home Assistant. Beide haben es weder unterstützt noch herausgegeben. Raspberry Pi ist eine Marke der Raspberry Pi Ltd. Lizenz: [AGPL-3.0-only](https://github.com/BeGiBue/home-assistant-system-monitor-card/blob/main/LICENSE).
