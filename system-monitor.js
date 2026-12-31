/*
 * System Monitor Card — kompakte Home Assistant Custom Card zur Überwachung
 * eines Hosts (vorkonfiguriert für Raspberry Pi 5 mit der Integration "System Monitor").
 * Version 2.4.0 — AGPL-3.0-only — BeGiBue
 * https://github.com/BeGiBue/home-assistant-system-monitor-card
 *
 * Installation: siehe README.md (HACS) oder manuell:
 *   1. Datei nach /config/www/system-monitor.js kopieren
 *   2. Einstellungen > Dashboards > Ressourcen > "+":
 *        URL: /local/system-monitor.js      Typ: JavaScript-Modul
 *   3. Karte hinzufügen:  type: custom:system-monitor
 */

const SYSTEM_MONITOR_CARD_VERSION = "2.4.0";

// Eingebettete Platinen-Illustration (eigene Zeichnung, ohne Logo); optional per image_url ersetzbar
const BOARD_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 118"><defs><linearGradient id="pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f9a52"/><stop offset="1" stop-color="#1b6d38"/></linearGradient><linearGradient id="met" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f3f6"/><stop offset="1" stop-color="#aeb4be"/></linearGradient><linearGradient id="soc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dde3"/><stop offset="1" stop-color="#8f96a2"/></linearGradient><linearGradient id="usb3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#1d4fb8"/></linearGradient><linearGradient id="usb2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4f58"/><stop offset="1" stop-color="#23262c"/></linearGradient></defs><rect x="6" y="6" width="168" height="106" rx="8" fill="url(#pcb)" stroke="#124f28" stroke-width="1.5"/><rect x="9" y="9" width="162" height="100" rx="6" fill="none" stroke="#ffffff" stroke-opacity=".12"/><path d="M24 30H58" stroke="#ffffff" stroke-opacity=".10" stroke-width="1"/><path d="M24 36H58" stroke="#ffffff" stroke-opacity=".10" stroke-width="1"/><path d="M24 42H58" stroke="#ffffff" stroke-opacity=".10" stroke-width="1"/><circle cx="16" cy="16" r="4.6" fill="#d8b24a"/><circle cx="16" cy="16" r="2.6" fill="#0f3d20"/><circle cx="16" cy="102" r="4.6" fill="#d8b24a"/><circle cx="16" cy="102" r="2.6" fill="#0f3d20"/><circle cx="122" cy="16" r="4.6" fill="#d8b24a"/><circle cx="122" cy="16" r="2.6" fill="#0f3d20"/><circle cx="122" cy="102" r="4.6" fill="#d8b24a"/><circle cx="122" cy="102" r="2.6" fill="#0f3d20"/><rect x="30" y="10" width="86" height="11" rx="1.5" fill="#1a1c20"/><rect x="33.0" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="33.0" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="37.2" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="37.2" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="41.4" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="41.4" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="45.6" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="45.6" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="49.8" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="49.8" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="54.0" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="54.0" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="58.2" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="58.2" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="62.4" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="62.4" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="66.6" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="66.6" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="70.8" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="70.8" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="75.0" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="75.0" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="79.2" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="79.2" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="83.4" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="83.4" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="87.6" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="87.6" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="91.8" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="91.8" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="96.0" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="96.0" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="100.2" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="100.2" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="104.4" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="104.4" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="108.6" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="108.6" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="112.8" y="12" width="2.2" height="2.2" fill="#e6c25a"/><rect x="112.8" y="16.4" width="2.2" height="2.2" fill="#e6c25a"/><rect x="60" y="36" width="40" height="40" rx="4" fill="#202328"/><rect x="63" y="39" width="34" height="34" rx="3" fill="url(#soc)" stroke="#6f7580" stroke-width="1"/><rect x="68" y="44" width="24" height="24" rx="2" fill="none" stroke="#ffffff" stroke-opacity=".45"/><rect x="106" y="40" width="22" height="26" rx="2.5" fill="#17191d"/><rect x="109" y="43" width="16" height="3" fill="#ffffff" fill-opacity=".14"/><rect x="28" y="44" width="24" height="18" rx="2" fill="url(#met)" stroke="#8d939d" stroke-width=".8"/><rect x="30" y="70" width="7" height="4" rx=".8" fill="#161719"/><rect x="40" y="70" width="7" height="4" rx=".8" fill="#161719"/><rect x="50" y="70" width="7" height="4" rx=".8" fill="#161719"/><rect x="104" y="74" width="5" height="8" rx=".8" fill="#161719"/><rect x="112" y="74" width="5" height="8" rx=".8" fill="#161719"/><rect x="60" y="84" width="10" height="5" rx=".8" fill="#161719"/><rect x="2" y="48" width="20" height="24" rx="2" fill="#2a2d33"/><rect x="4" y="52" width="14" height="16" rx="1" fill="#14161a"/><rect x="130" y="10" width="16" height="6" rx="1" fill="#f0f0ee"/><rect x="130" y="100" width="16" height="6" rx="1" fill="#f0f0ee"/><rect x="22" y="104" width="15" height="9" rx="2.5" fill="url(#met)" stroke="#8d939d" stroke-width=".8"/><rect x="26" y="107" width="7" height="3" rx="1.5" fill="#1a1c20"/><rect x="46" y="104" width="14" height="9" rx="1.5" fill="url(#met)" stroke="#8d939d" stroke-width=".8"/><rect x="49" y="107" width="8" height="3" fill="#1a1c20"/><rect x="66" y="104" width="14" height="9" rx="1.5" fill="url(#met)" stroke="#8d939d" stroke-width=".8"/><rect x="69" y="107" width="8" height="3" fill="#1a1c20"/><rect x="136" y="20" width="40" height="32" rx="2" fill="url(#met)" stroke="#8d939d" stroke-width="1"/><rect x="150" y="26" width="22" height="20" rx="1.5" fill="#14161a"/><rect x="152" y="28" width="18" height="3" fill="#e6c25a" fill-opacity=".8"/><circle cx="142" cy="26" r="1.6" fill="#7bd88f"/><circle cx="142" cy="32" r="1.6" fill="#f2b84b"/><rect x="136" y="54" width="40" height="26" rx="2" fill="url(#usb3)" stroke="#173f94" stroke-width="1"/><rect x="152" y="58" width="20" height="7" fill="#0c1220"/><rect x="152" y="69" width="20" height="7" fill="#0c1220"/><rect x="136" y="82" width="40" height="26" rx="2" fill="url(#usb2)" stroke="#16181c" stroke-width="1"/><rect x="152" y="86" width="20" height="7" fill="#0c0d10"/><rect x="152" y="97" width="20" height="7" fill="#0c0d10"/></svg>';
const BOARD_IMG = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(BOARD_SVG);

// Language: follows Home Assistant, regional variants use the base language, all others English.
const SM_I18N={
  "en": {
    "l_title": "Title",
    "l_subtitle": "Subtitle",
    "l_icon": "Icon",
    "l_show_image": "Show device image",
    "l_image_url": "Custom device image (URL, optional)",
    "l_cpu_entity": "CPU usage",
    "l_temperature_entity": "CPU temperature",
    "l_temperature_warning": "Temperature: orange from (°C)",
    "l_temperature_critical": "Temperature: red from (°C)",
    "l_power_entity": "Power supply / undervoltage",
    "l_memory_percent_entity": "RAM used (%)",
    "l_memory_used_entity": "RAM used",
    "l_memory_free_entity": "RAM free",
    "l_disk_percent_entity": "Storage used (%)",
    "l_disk_used_entity": "Storage used",
    "l_disk_free_entity": "Storage free",
    "l_last_start_entity": "Last boot",
    "s_general": "General",
    "s_system": "System",
    "s_memory": "Memory",
    "s_disk": "Storage",
    "s_boot": "Boot",
    "h_image_url": "Empty = built-in illustration, e.g. /local/images/pi5.png",
    "h_temperature_warning": "Default 75 °C (Raspberry Pi 5 without cooling, idle about 65 °C). With Active Cooler e.g. 70 °C.",
    "h_temperature_critical": "Default 80 °C: the Raspberry Pi starts throttling the CPU here.",
    "memory": "Memory",
    "disk": "Storage",
    "temperature": "Temperature",
    "warning": "Warning",
    "voltage": "Voltage",
    "power_supply": "Power supply",
    "used": "Used",
    "free": "Free",
    "last_start": "Last boot",
    "description": "Compact monitoring card for a host, e.g. Raspberry Pi 5 (System Monitor integration).",
    "setup": "Select the entities of your host in the card settings."
  },
  "de": {
    "l_title": "Titel",
    "l_subtitle": "Untertitel",
    "l_icon": "Symbol",
    "l_show_image": "Gerätebild anzeigen",
    "l_image_url": "Eigenes Gerätebild (URL, optional)",
    "l_cpu_entity": "CPU-Auslastung",
    "l_temperature_entity": "CPU-Temperatur",
    "l_temperature_warning": "Temperatur: orange ab (°C)",
    "l_temperature_critical": "Temperatur: rot ab (°C)",
    "l_power_entity": "Netzteil / Unterspannung",
    "l_memory_percent_entity": "RAM belegt (%)",
    "l_memory_used_entity": "RAM belegt",
    "l_memory_free_entity": "RAM frei",
    "l_disk_percent_entity": "Speicher belegt (%)",
    "l_disk_used_entity": "Speicher belegt",
    "l_disk_free_entity": "Speicher frei",
    "l_last_start_entity": "Letzter Start",
    "s_general": "Allgemein",
    "s_system": "System",
    "s_memory": "Arbeitsspeicher",
    "s_disk": "Speicher",
    "s_boot": "Start",
    "h_image_url": "Leer = eingebettete Illustration, z. B. /local/images/pi5.png",
    "h_temperature_warning": "Standard 75 °C (Raspberry Pi 5 ohne Kühlung, Leerlauf etwa 65 °C). Mit Active Cooler z. B. 70 °C.",
    "h_temperature_critical": "Standard 80 °C: Ab hier drosselt der Raspberry Pi die CPU.",
    "memory": "Arbeitsspeicher",
    "disk": "Speicher",
    "temperature": "Temperatur",
    "warning": "Warnung",
    "voltage": "Spannung",
    "power_supply": "Netzteil",
    "used": "Belegt",
    "free": "Frei",
    "last_start": "Letzter Start",
    "description": "Kompakte Monitoring-Karte für einen Host, z. B. Raspberry Pi 5 (Integration System Monitor).",
    "setup": "Wähle die Entitäten deines Geräts in den Karteneinstellungen aus."
  },
  "es": {
    "l_title": "Título",
    "l_subtitle": "Subtítulo",
    "l_icon": "Icono",
    "l_show_image": "Mostrar imagen del dispositivo",
    "l_image_url": "Imagen propia del dispositivo (URL, opcional)",
    "l_cpu_entity": "Uso de la CPU",
    "l_temperature_entity": "Temperatura de la CPU",
    "l_temperature_warning": "Temperatura: naranja a partir de (°C)",
    "l_temperature_critical": "Temperatura: rojo a partir de (°C)",
    "l_power_entity": "Alimentación / tensión baja",
    "l_memory_percent_entity": "RAM usada (%)",
    "l_memory_used_entity": "RAM usada",
    "l_memory_free_entity": "RAM libre",
    "l_disk_percent_entity": "Almacenamiento usado (%)",
    "l_disk_used_entity": "Almacenamiento usado",
    "l_disk_free_entity": "Almacenamiento libre",
    "l_last_start_entity": "Último arranque",
    "s_general": "General",
    "s_system": "Sistema",
    "s_memory": "Memoria",
    "s_disk": "Almacenamiento",
    "s_boot": "Arranque",
    "h_image_url": "Vacío = ilustración integrada; si no, p. ej. /local/images/pi5.png",
    "h_temperature_warning": "Predeterminado: 75 °C (Raspberry Pi 5 sin refrigeración, en reposo unos 65 °C). Con Active Cooler, p. ej. 70 °C.",
    "h_temperature_critical": "Predeterminado: 80 °C. A partir de ahí, la Raspberry Pi reduce la velocidad de la CPU.",
    "memory": "Memoria",
    "disk": "Disco",
    "temperature": "Temperatura",
    "warning": "Aviso",
    "voltage": "Tensión",
    "power_supply": "Alimentación",
    "used": "Usado",
    "free": "Libre",
    "last_start": "Último arranque",
    "description": "Tarjeta compacta para supervisar un equipo, p. ej. Raspberry Pi 5 (integración System Monitor).",
    "setup": "Selecciona las entidades de tu equipo en los ajustes de la tarjeta."
  },
  "fr": {
    "l_title": "Titre",
    "l_subtitle": "Sous-titre",
    "l_icon": "Icône",
    "l_show_image": "Afficher l'image de l'appareil",
    "l_image_url": "Image personnalisée de l'appareil (URL, facultatif)",
    "l_cpu_entity": "Utilisation du CPU",
    "l_temperature_entity": "Température du CPU",
    "l_temperature_warning": "Température : orange à partir de (°C)",
    "l_temperature_critical": "Température : rouge à partir de (°C)",
    "l_power_entity": "Alimentation / sous-tension",
    "l_memory_percent_entity": "RAM utilisée (%)",
    "l_memory_used_entity": "RAM utilisée",
    "l_memory_free_entity": "RAM libre",
    "l_disk_percent_entity": "Stockage utilisé (%)",
    "l_disk_used_entity": "Stockage utilisé",
    "l_disk_free_entity": "Stockage libre",
    "l_last_start_entity": "Dernier démarrage",
    "s_general": "Général",
    "s_system": "Système",
    "s_memory": "Mémoire",
    "s_disk": "Stockage",
    "s_boot": "Démarrage",
    "h_image_url": "Vide = illustration intégrée, sinon par ex. /local/images/pi5.png",
    "h_temperature_warning": "Par défaut 75 °C (Raspberry Pi 5 sans refroidissement, au repos environ 65 °C). Avec Active Cooler, par ex. 70 °C.",
    "h_temperature_critical": "Par défaut 80 °C : à partir de là, le Raspberry Pi ralentit le CPU.",
    "memory": "Mémoire",
    "disk": "Stockage",
    "temperature": "Température",
    "warning": "Alerte",
    "voltage": "Tension",
    "power_supply": "Alimentation",
    "used": "Utilisé",
    "free": "Libre",
    "last_start": "Dernier démarrage",
    "description": "Carte compacte pour surveiller une machine, par ex. Raspberry Pi 5 (intégration System Monitor).",
    "setup": "Sélectionnez les entités de votre machine dans les paramètres de la carte."
  },
  "it": {
    "l_title": "Titolo",
    "l_subtitle": "Sottotitolo",
    "l_icon": "Icona",
    "l_show_image": "Mostra immagine del dispositivo",
    "l_image_url": "Immagine personalizzata del dispositivo (URL, facoltativa)",
    "l_cpu_entity": "Utilizzo della CPU",
    "l_temperature_entity": "Temperatura della CPU",
    "l_temperature_warning": "Temperatura: arancione da (°C)",
    "l_temperature_critical": "Temperatura: rosso da (°C)",
    "l_power_entity": "Alimentazione / sottotensione",
    "l_memory_percent_entity": "RAM usata (%)",
    "l_memory_used_entity": "RAM usata",
    "l_memory_free_entity": "RAM libera",
    "l_disk_percent_entity": "Archiviazione usata (%)",
    "l_disk_used_entity": "Archiviazione usata",
    "l_disk_free_entity": "Archiviazione libera",
    "l_last_start_entity": "Ultimo avvio",
    "s_general": "Generale",
    "s_system": "Sistema",
    "s_memory": "Memoria",
    "s_disk": "Archiviazione",
    "s_boot": "Avvio",
    "h_image_url": "Vuoto = illustrazione integrata, altrimenti ad es. /local/images/pi5.png",
    "h_temperature_warning": "Predefinito 75 °C (Raspberry Pi 5 senza raffreddamento, a riposo circa 65 °C). Con Active Cooler ad es. 70 °C.",
    "h_temperature_critical": "Predefinito 80 °C: da qui il Raspberry Pi rallenta la CPU.",
    "memory": "Memoria",
    "disk": "Disco",
    "temperature": "Temperatura",
    "warning": "Avviso",
    "voltage": "Tensione",
    "power_supply": "Alimentazione",
    "used": "In uso",
    "free": "Liberi",
    "last_start": "Ultimo avvio",
    "description": "Scheda compatta per monitorare un dispositivo, ad es. Raspberry Pi 5 (integrazione System Monitor).",
    "setup": "Seleziona le entità del tuo dispositivo nelle impostazioni della scheda."
  },
  "pt": {
    "l_title": "Título",
    "l_subtitle": "Subtítulo",
    "l_icon": "Ícone",
    "l_show_image": "Mostrar imagem do dispositivo",
    "l_image_url": "Imagem própria do dispositivo (URL, opcional)",
    "l_cpu_entity": "Utilização da CPU",
    "l_temperature_entity": "Temperatura da CPU",
    "l_temperature_warning": "Temperatura: laranja a partir de (°C)",
    "l_temperature_critical": "Temperatura: vermelho a partir de (°C)",
    "l_power_entity": "Alimentação / subtensão",
    "l_memory_percent_entity": "RAM usada (%)",
    "l_memory_used_entity": "RAM usada",
    "l_memory_free_entity": "RAM livre",
    "l_disk_percent_entity": "Armazenamento usado (%)",
    "l_disk_used_entity": "Armazenamento usado",
    "l_disk_free_entity": "Armazenamento livre",
    "l_last_start_entity": "Último arranque",
    "s_general": "Geral",
    "s_system": "Sistema",
    "s_memory": "Memória",
    "s_disk": "Armazenamento",
    "s_boot": "Arranque",
    "h_image_url": "Vazio = ilustração incluída; caso contrário, p. ex. /local/images/pi5.png",
    "h_temperature_warning": "Predefinição: 75 °C (Raspberry Pi 5 sem arrefecimento, em repouso cerca de 65 °C). Com Active Cooler, p. ex. 70 °C.",
    "h_temperature_critical": "Predefinição: 80 °C. A partir daí, o Raspberry Pi abranda a CPU.",
    "memory": "Memória",
    "disk": "Disco",
    "temperature": "Temperatura",
    "warning": "Aviso",
    "voltage": "Tensão",
    "power_supply": "Alimentação",
    "used": "Usado",
    "free": "Livre",
    "last_start": "Último arranque",
    "description": "Cartão compacto para monitorizar um equipamento, p. ex. Raspberry Pi 5 (integração System Monitor).",
    "setup": "Selecione as entidades do seu equipamento nas definições do cartão."
  },
  "uk": {
    "l_title": "Заголовок",
    "l_subtitle": "Підзаголовок",
    "l_icon": "Піктограма",
    "l_show_image": "Показувати зображення пристрою",
    "l_image_url": "Власне зображення пристрою (URL, необов'язково)",
    "l_cpu_entity": "Завантаження процесора",
    "l_temperature_entity": "Температура процесора",
    "l_temperature_warning": "Температура: помаранчевий від (°C)",
    "l_temperature_critical": "Температура: червоний від (°C)",
    "l_power_entity": "Живлення / знижена напруга",
    "l_memory_percent_entity": "Зайнято RAM (%)",
    "l_memory_used_entity": "Зайнято RAM",
    "l_memory_free_entity": "Вільно RAM",
    "l_disk_percent_entity": "Зайнято сховища (%)",
    "l_disk_used_entity": "Зайнято сховища",
    "l_disk_free_entity": "Вільно сховища",
    "l_last_start_entity": "Останній запуск",
    "s_general": "Загальне",
    "s_system": "Система",
    "s_memory": "Пам'ять",
    "s_disk": "Сховище",
    "s_boot": "Запуск",
    "h_image_url": "Порожньо = вбудована ілюстрація, інакше, напр., /local/images/pi5.png",
    "h_temperature_warning": "Типово 75 °C (Raspberry Pi 5 без охолодження, у спокої близько 65 °C). З Active Cooler, напр., 70 °C.",
    "h_temperature_critical": "Типово 80 °C: від цієї температури Raspberry Pi сповільнює процесор.",
    "memory": "Пам'ять",
    "disk": "Сховище",
    "temperature": "Температура",
    "warning": "Увага",
    "voltage": "Напруга",
    "power_supply": "Живлення",
    "used": "Зайнято",
    "free": "Вільно",
    "last_start": "Останній запуск",
    "description": "Компактна картка для моніторингу пристрою, напр., Raspberry Pi 5 (інтеграція System Monitor).",
    "setup": "Виберіть сутності свого пристрою в налаштуваннях картки."
  }
};
const SMLang=(hass)=>{const l=String(hass?.locale?.language||hass?.language||globalThis.document?.querySelector?.("home-assistant")?.hass?.locale?.language||globalThis.document?.documentElement?.lang||globalThis.navigator?.language||"en").toLowerCase().split(/[-_]/)[0];return Object.hasOwn(SM_I18N,l)?l:"en";};
const SMT=(hass)=>SM_I18N[SMLang(hass)];

const DEF = {
  title: "System Monitor",
  subtitle: "Raspberry Pi 5",
  icon: "mdi:raspberry-pi",
  show_image: true,
  image_url: "",

  cpu_entity: "sensor.system_monitor_processor_use",
  temperature_entity: "sensor.system_monitor_processor_temperature",
  power_entity: "binary_sensor.rpi_power_status",

  // Farbschwellen der CPU-Temperatur in °C, Standard für Raspberry Pi 5 ohne Kühlung:
  // Leerlauf etwa 65 °C, Drosselung ab 80 °C, hartes Limit 85 °C
  temperature_warning: 75,
  temperature_critical: 80,

  memory_percent_entity: "sensor.system_monitor_memory_use_percent",
  memory_used_entity: "sensor.system_monitor_memory_use",
  memory_free_entity: "sensor.system_monitor_memory_free",

  disk_percent_entity: "sensor.system_monitor_disk_use_percent",
  disk_used_entity: "sensor.system_monitor_disk_use",
  disk_free_entity: "sensor.system_monitor_disk_free",

  last_start_entity: "sensor.system_monitor_last_boot",
};

const SM_OFF = ["unavailable", "unknown", ""];

class SystemMonitorCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._raw = {};
    this._config = { ...DEF };
    this._sig = "";
    this._parts = {};
  }

  static getStubConfig(hass) {
    return Object.fromEntries(Object.entries(DEF).filter(([k, v]) => !k.endsWith("_entity") || hass?.states?.[v]));
  }

  static getConfigForm() {
    const e = (n) => ({ name: n, selector: { entity: {} } });
    const t = (n) => ({ name: n, selector: { text: {} } });
    const c = (n) => ({ name: n, selector: { number: { min: 0, max: 120, step: 1, mode: "box", unit_of_measurement: "°C" } } });
    const x = (name, title, schema) => ({ type: "expandable", name, title, flatten: true, schema });
    const T = SMT();
    const L = { memory_title: T.l_title, disk_title: T.l_title };
    return {
      schema: [
        x("general", T.s_general, [t("title"), t("subtitle"), { name: "icon", selector: { icon: {} } }, { name: "show_image", selector: { boolean: {} } }, t("image_url")]),
        x("system", T.s_system, [e("cpu_entity"), e("temperature_entity"), c("temperature_warning"), c("temperature_critical"), e("power_entity")]),
        x("memory", T.s_memory, [t("memory_title"), e("memory_percent_entity"), e("memory_used_entity"), e("memory_free_entity")]),
        x("disk", T.s_disk, [t("disk_title"), e("disk_percent_entity"), e("disk_used_entity"), e("disk_free_entity")]),
        x("boot", T.s_boot, [e("last_start_entity")]),
      ],
      computeLabel: (s) => L[s.name] || T[`l_${s.name}`],
      computeHelper: (s) => T[`h_${s.name}`],
    };
  }

  // Voreingestellte Entitäten gelten nur, wenn es sie gibt (auch vor dem ersten Zustand, laut Register);
  // selbst eingetragene immer. Bausteine ohne Entität entfallen.
  _resolve() {
    const h = this._hass, r = this._raw, c = { ...DEF, ...r };
    if (h) {
      Object.keys(DEF).filter((k) => k.endsWith("_entity") && (r[k] === undefined || r[k] === null))
        .forEach((k) => { c[k] = h.states?.[DEF[k]] || h.entities?.[DEF[k]] ? DEF[k] : ""; });
    }
    this._config = c;
  }

  setConfig(c) {
    this._raw = { ...c };
    this._resolve();
    this._sig = "";
    this._update();
  }

  set hass(h) {
    this._hass = h;
    this._resolve();
    this._update();
  }
  get hass() {
    return this._hass;
  }

  // Sections-Dashboard: Höhe ergibt sich aus dem Inhalt; min_rows verhindert, dass im Layout-Editor
  // weniger Zeilen eingestellt werden, als der Inhalt braucht (sonst ragt die Card in die nächste hinein)
  getGridOptions() {
    return { columns: 12, min_columns: 6, min_rows: this._minRows || 8 };
  }

  // Masonry-Dashboard: ungefähre Höhe in Zeilen (je ca. 50 px)
  getCardSize() {
    const h = this.shadowRoot?.querySelector("ha-card")?.offsetHeight;
    return h ? Math.ceil(h / 50) : 9;
  }

  connectedCallback() {
    if (!this._ro && typeof ResizeObserver !== "undefined") {
      // Im nächsten Bild statt direkt im Callback: Schriftstufe und Layout ändern die Höhe der Card, und eine
      // Größenänderung innerhalb des Callbacks meldet der Browser als Fehler ("ResizeObserver loop …")
      this._ro = new ResizeObserver(() => {
        cancelAnimationFrame(this._raf);
        this._raf = requestAnimationFrame(() => {
          this._applyTier();
          this._measure();
        });
      });
    }
    this._ro?.observe(this);
    this._applyTier();
    this._update();
  }

  disconnectedCallback() {
    this._ro?.disconnect();
    cancelAnimationFrame(this._raf);
  }

  // Schriftstufe nach Breite (14/15/17/19/22 px ab 0/400/600/800/1000 px) und breites Layout ab 700 px, beide
  // mit ±12 px Hysterese: Ändert eine ein- und ausblendende Scrollleiste die Breite um wenige Pixel, kippt
  // nichts hin und her (sonst schwingt die Höhe mit)
  _applyTier() {
    const w = this.clientWidth;
    if (!w) return;
    const T = [0, 400, 600, 800, 1000], S = [14, 15, 17, 19, 22], H = 12;
    let t = this._tier;
    if (t === undefined) {
      t = 0;
      for (let i = 1; i < T.length; i++) if (w >= T[i]) t = i;
    } else {
      while (t < T.length - 1 && w >= T[t + 1] + H) t++;
      while (t > 0 && w < T[t] - H) t--;
    }
    if (t !== this._tier) {
      this._tier = t;
      this.style.setProperty("--fs", S[t] + "px");
    }
    // Auch die schmalen Layouts per Klasse mit Hysterese statt per Container-Abfrage: Sie ändern die Höhe, und eine
    // dadurch ein- und ausblendende Scrollleiste würde die Breite sonst endlos um die Schwelle kippen
    const below = (prev, at) => (prev === undefined ? w <= at : prev ? w <= at + H : w <= at - H);
    this._wide = this._wide === undefined ? w >= 700 : this._wide ? w >= 700 - H : w >= 700 + H;
    this._slim = below(this._slim, 330);
    this._xslim = below(this._xslim, 280);
    const cl = this.shadowRoot.querySelector("ha-card")?.classList;
    if (cl) {
      cl.toggle("wide", this._wide);
      cl.toggle("slim", this._slim);
      cl.toggle("xslim", this._xslim);
    }
  }

  // Natürliche Inhaltshöhe in Grid-Zeilen umrechnen (HA: 56 px Zeile + 8 px Abstand)
  _measure() {
    const card = this.shadowRoot?.querySelector("ha-card"), main = card?.querySelector("main");
    if (!main || !this.clientWidth) return;
    const cs = getComputedStyle(card), hs = getComputedStyle(this);
    const h = main.offsetHeight + (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0);
    const rh = parseFloat(hs.getPropertyValue("--row-height")) || 56, gap = parseFloat(hs.getPropertyValue("--row-gap")) || 8;
    this._minRows = Math.max(1, Math.ceil((h + gap) / (rh + gap)));
  }

  // ---------- Helfer ----------
  _s(id) { return id && this._hass?.states?.[id]; }

  // Zustand nur, wenn verfügbar
  _v(id) {
    const s = this._s(id);
    return s && !SM_OFF.includes(String(s.state ?? "").trim()) ? s : null;
  }

  _f(id) {
    const s = this._v(id);
    if (!s) return "—";
    try {
      if (this._hass?.formatEntityState) return this._hass.formatEntityState(s);
    } catch (_) { /* Fallback unten */ }
    const u = s.attributes?.unit_of_measurement;
    return `${s.state}${u ? ` ${u}` : ""}`;
  }

  _n(id) {
    const s = this._v(id);
    const n = s ? Number(String(s.state).replace(",", ".")) : NaN;
    return Number.isFinite(n) ? n : NaN;
  }

  // Wert und Einheit getrennt (große Zahl, kleine Einheit). Getrennt wird an der Einheit der Entität, nicht per
  // Mustererkennung: Ein Zustand wie "1e5" oder ein Text bleibt so als Ganzes der Wert.
  _split(id) {
    const s = this._v(id);
    if (!s) return { v: "—", u: "" };
    const txt = String(this._f(id) ?? "").trim();
    const u = String(s.attributes?.unit_of_measurement ?? "").trim();
    return u && txt.endsWith(u) && txt.length > u.length ? { v: txt.slice(0, -u.length).trim(), u } : { v: txt, u: "" };
  }

  _e(v) {
    return String(v ?? "")
      .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  }

  // Farbe nach Schwellwerten (warn/err): höher = schlechter; im Normalbereich Akzentfarbe, ohne Wert grau
  _level(id, warn, err) {
    let n = this._n(id);
    // Die Temperaturschwellen sind in °C angegeben, auch wenn Home Assistant °F anzeigt
    if (/°\s*F/.test(this._s(id)?.attributes?.unit_of_measurement || "")) n = (n - 32) * 5 / 9;
    if (!Number.isFinite(n)) return "neutral";
    if (n >= err) return "error";
    if (n >= warn) return "warning";
    return "primary";
  }

  _more(id) {
    if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: id } }));
  }

  // ---------- Bausteine ----------
  // Jeder Baustein beschreibt seinen Stand als Daten: Klasse (Farbton), Texte je Feld, Symbol, Balkenbreite.
  // _build() schreibt sie einmal ins Markup, _update() setzt danach nur geänderte Felder (textContent/Attribute).

  _metricPart(icon, id, label, warn, err) {
    const x = this._split(id);
    return { cls: `tile tone-${this._level(id, warn, err)}`, icon, t: { l: label, v: x.v, u: x.u } };
  }

  // Netzteil (binary_sensor.rpi_power_status): on = Unterspannung erkannt
  _powerPart(id) {
    const T = SMT(this._hass), s = this._v(id), low = s?.state === "on";
    return {
      cls: `tile txt tone-${!s ? "neutral" : low ? "error" : "success"}`,
      icon: low ? "mdi:flash-alert" : "mdi:power-plug-battery-outline",
      t: { l: low ? T.voltage : T.power_supply, v: !s ? "—" : low ? T.warning : "OK", u: "" },
    };
  }

  // Zeile mit Fortschrittsbalken: Prozent + Belegt/Frei
  _barPart(title, percentId, usedId, freeId, warn, err) {
    const T = SMT(this._hass), n = this._n(percentId), x = this._split(percentId);
    return {
      cls: `panel row tone-${this._level(percentId, warn, err)}`,
      w: Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : 0,
      t: { l: title, v: x.v, u: x.u, used: usedId ? `${T.used} ${this._f(usedId)}` : "", free: freeId ? `${T.free} ${this._f(freeId)}` : "" },
    };
  }

  // Temperaturschwellen aus der Konfiguration; leere oder ungültige Werte fallen auf den Standard zurück,
  // und Rot liegt nie unter Orange (sonst würde Orange nie erscheinen)
  _tempLimits() {
    const num = (v, d) => (v === "" || v === null || v === undefined || !Number.isFinite(Number(v)) ? d : Number(v));
    const warn = num(this._config.temperature_warning, DEF.temperature_warning);
    return [warn, Math.max(warn, num(this._config.temperature_critical, DEF.temperature_critical))];
  }

  _computeParts() {
    const c = this._config, T = SMT(this._hass);
    return {
      cpu: this._metricPart("mdi:chip", c.cpu_entity, "CPU", 60, 85),
      temp: this._metricPart("mdi:thermometer", c.temperature_entity, T.temperature, ...this._tempLimits()),
      power: this._powerPart(c.power_entity),
      mem: this._barPart(c.memory_title || T.memory, c.memory_percent_entity, c.memory_used_entity, c.memory_free_entity, 70, 90),
      disk: this._barPart(c.disk_title || T.disk, c.disk_percent_entity, c.disk_used_entity, c.disk_free_entity, 75, 90),
      boot: { cls: "panel info", t: { l: T.last_start, v: this._f(c.last_start_entity) } },
    };
  }

  _field(p, k, tag = "span") {
    return `<${tag} data-k="${k}">${this._e(p.t[k])}</${tag}>`;
  }

  _tileHtml(key, p, id) {
    return `<button class="${p.cls}" data-part="${key}" data-more="${this._e(id)}">
      <span class="chip"><ha-icon icon="${this._e(p.icon)}"></ha-icon></span>
      ${this._field(p, "l", "small")}
      <span class="val">${this._field(p, "v", "b")}${this._field(p, "u", "em")}</span>
    </button>`;
  }

  _barHtml(key, p, icon, percentId, usedId, freeId) {
    return `<button class="${p.cls}" data-part="${key}" data-more="${this._e(percentId)}">
      <span class="chip"><ha-icon icon="${icon}"></ha-icon></span>
      <span class="rb">
        <span class="rt">${this._field(p, "l", "b")}<span class="pct">${this._field(p, "v", "b")}${this._field(p, "u", "em")}</span></span>
        <i class="bar"><u style="width:${p.w}%"></u></i>
        <span class="uf"><span class="lnk" data-k="used" data-more="${this._e(usedId)}">${this._e(p.t.used)}</span><span class="lnk" data-k="free" data-more="${this._e(freeId)}">${this._e(p.t.free)}</span></span>
      </span>
    </button>`;
  }

  // ---------- Aufbau und Aktualisierung ----------

  // Die Card wird nur einmal aufgebaut (und neu bei geänderter Konfiguration oder Sprache). Danach setzt
  // _update() nur die Felder, deren Stand sich geändert hat: Schaltflächen und Bild bleiben bestehen,
  // der Tastaturfokus bleibt erhalten und die Balken gleiten zum neuen Wert.
  _update() {
    if (!this._hass) return;
    const sig = JSON.stringify([SMLang(this._hass), this._config]);
    const parts = this._computeParts();
    if (sig !== this._sig) {
      this._sig = sig;
      this._parts = parts;
      this._build(parts);
      return;
    }
    let changed = false;
    Object.keys(parts).forEach((key) => {
      const now = parts[key], old = this._parts[key] || { t: {} };
      if (JSON.stringify(old) === JSON.stringify(now)) return;
      const el = this.shadowRoot.querySelector(`[data-part="${key}"]`);
      if (!el) return;
      changed = true;
      if (old.cls !== now.cls) el.className = now.cls;
      if (now.icon && old.icon !== now.icon) el.querySelector("ha-icon")?.setAttribute("icon", now.icon);
      if (now.w !== undefined && old.w !== now.w) {
        const bar = el.querySelector(".bar u");
        if (bar) bar.style.width = `${now.w}%`;
      }
      Object.keys(now.t).forEach((k) => {
        if (old.t[k] === now.t[k]) return;
        const f = el.querySelector(`[data-k="${k}"]`);
        if (f) f.textContent = now.t[k];
      });
    });
    this._parts = parts;
    if (changed) this._measure();
  }

  _build(p) {
    const c = this._config;
    const shown = [["cpu", c.cpu_entity], ["temp", c.temperature_entity], ["power", c.power_entity]].filter(([, id]) => id);
    const tiles = shown.map(([key, id]) => this._tileHtml(key, p[key], id)).join(""), count = shown.length;
    const img = c.show_image === false ? "" : String(c.image_url || "").trim() || BOARD_IMG;

    this.shadowRoot.innerHTML = `<style>${SystemMonitorCard.css}</style>
<ha-card>${img ? `<img class="bgimg" src="${this._e(img)}" alt="">` : ""}<main class="${!c.memory_percent_entity !== !c.disk_percent_entity ? "single" : ""}">

  <div class="title">
    <span class="chip big"><ha-icon icon="${this._e(c.icon || "mdi:raspberry-pi")}"></ha-icon></span>
    <div class="tt"><h1>${this._e(c.title)}</h1><p>${this._e(c.subtitle)}</p></div>
  </div>

  ${tiles ? `<section class="tiles n${count}">${tiles}</section>` : ""}
  ${c.memory_percent_entity ? this._barHtml("mem", p.mem, "mdi:memory", c.memory_percent_entity, c.memory_used_entity, c.memory_free_entity) : ""}
  ${c.disk_percent_entity ? this._barHtml("disk", p.disk, "mdi:harddisk", c.disk_percent_entity, c.disk_used_entity, c.disk_free_entity) : ""}

  ${c.last_start_entity ? `<button class="${p.boot.cls}" data-part="boot" data-more="${this._e(c.last_start_entity)}">
    <span class="chip"><ha-icon icon="mdi:clock-outline"></ha-icon></span>
    <span class="at">${this._field(p.boot, "l", "b")}${this._field(p.boot, "v", "small")}</span>
  </button>` : ""}
  ${tiles || c.memory_percent_entity || c.disk_percent_entity || c.last_start_entity ? "" : `<div class="panel setup">${this._e(SMT(this._hass).setup)}</div>`}

</main></ha-card>`;

    const im = this.shadowRoot.querySelector(".bgimg");
    if (im) im.onerror = () => { if (im.getAttribute("src") !== BOARD_IMG) im.setAttribute("src", BOARD_IMG); else im.style.display = "none"; };
    // Ein Klick öffnet den Dialog der nächstliegenden Entität (Belegt/Frei haben eigene, sonst die der Zeile)
    this.shadowRoot.querySelectorAll("button[data-more]").forEach((b) => {
      b.onclick = (ev) => this._more((ev.target.closest?.("[data-more]") || b).dataset.more);
    });
    this._applyTier();
    this._measure();
  }

  /* Alle Größen in em: Die Basisschrift wächst mit der Kartenbreite (iPhone → iPad → Kiosk).
     Bewusst ohne backdrop-filter/blur – schont den Raspberry Pi. */
  static get css() {
    return `
:host{display:block;width:100%;height:100%;container-type:inline-size;
  --txt:var(--primary-text-color,#111);
  --mut:var(--secondary-text-color,#777);
  --pri:var(--primary-color,#03a9f4);
  --ok:var(--success-color,#4caf50);
  --warn:var(--warning-color,#ff9800);
  --err:var(--error-color,#f44336);
  --line:color-mix(in srgb,var(--txt) 12%,transparent);
  --fill:color-mix(in srgb,var(--txt) 5%,transparent);
  --fill-hi:color-mix(in srgb,var(--txt) 10%,transparent)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;text-align:left;border:0;background:none;padding:0;margin:0}
/* Hintergrund, Rand und Radius kommen vom Theme */
ha-card{position:relative;height:100%;font-size:var(--fs,14px);overflow:hidden;color:var(--txt)}
main{position:relative;z-index:1;padding:16px;display:grid;gap:.6em}
.tone-primary{--t:var(--pri)}.tone-success{--t:var(--ok)}.tone-warning{--t:var(--warn)}.tone-error{--t:var(--err)}.tone-neutral{--t:var(--mut)}
.panel{background:var(--fill);border:1px solid var(--line);border-radius:1.1em}
.chip{flex:none;display:grid;place-items:center;width:2.1em;height:2.1em;border-radius:.65em;
  background:color-mix(in srgb,var(--t,var(--pri)) 18%,transparent);color:var(--t,var(--pri))}
.chip ha-icon{--mdc-icon-size:1.3em}
.chip.big{width:2.8em;height:2.8em;border-radius:.85em}.chip.big ha-icon{--mdc-icon-size:1.7em}

.title{display:flex;align-items:center;gap:.7em;min-width:0;min-height:4.2em}
.tt{min-width:0}
h1{margin:0;font-size:1.7em;font-weight:600;line-height:1.1;letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tt p{margin:.25em 0 0;color:var(--mut);font-size:.9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* Gerätebild oben rechts im Kopfbereich, zum Rand hin ausgeblendet; der Titel liegt darüber */
.bgimg{position:absolute;z-index:0;top:.9em;right:.9em;height:4.6em;width:auto;max-width:40%;object-fit:contain;object-position:right top;opacity:.5;pointer-events:none;
  -webkit-mask-image:radial-gradient(ellipse 80% 85% at 60% 40%,#000 45%,transparent 100%);mask-image:radial-gradient(ellipse 80% 85% at 60% 40%,#000 45%,transparent 100%)}

.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6em}
.tiles.n1{grid-template-columns:minmax(0,1fr)}.tiles.n2{grid-template-columns:repeat(2,minmax(0,1fr))}
.setup{padding:1em;color:var(--mut);line-height:1.4}
.wide .setup,.wide .single .row{grid-column:1/-1}
.tile{min-width:0;display:grid;gap:.35em;align-content:start;padding:.7em;background:var(--fill);border:1px solid var(--line);border-radius:1em}
.tile small{font-size:.85em;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.val{display:flex;align-items:baseline;gap:.25em;min-width:0}
.val b{flex:0 1 auto;min-width:0;font-size:1.5em;font-weight:600;line-height:1.1;font-variant-numeric:tabular-nums;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.val em,.pct em{flex:0 8 auto;min-width:0;font-style:normal;font-size:.85em;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
em:empty{display:none}
.tile.txt .val b{font-size:1.1em;line-height:1.5}
.tile.tone-warning .val b,.tile.tone-error .val b{color:var(--t)}
.tile:active,.row:active,.info:active{background:var(--fill-hi);transform:scale(.985)}
@media (hover:hover){.tile:hover,.row:hover,.info:hover{background:var(--fill-hi)}.lnk:hover{text-decoration:underline}}
.tile:focus-visible,.row:focus-visible,.info:focus-visible{outline:2px solid var(--pri);outline-offset:2px}

.row{width:100%;min-width:0;display:flex;align-items:center;gap:.8em;padding:.8em .9em}
.rb{flex:1;min-width:0;display:grid;gap:.45em}
.rt{display:flex;justify-content:space-between;align-items:baseline;gap:.6em;min-width:0}
.rt>b{flex:1 1 auto;font-size:1.05em;font-weight:600;min-width:3.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pct{flex:0 1 auto;min-width:0;display:flex;align-items:baseline;gap:.2em}
.pct b{flex:0 1 auto;min-width:0;font-size:1.25em;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row.tone-warning .pct b,.row.tone-error .pct b{color:var(--t)}
.bar{display:block;height:.3em;border-radius:.2em;background:var(--line);overflow:hidden}
.bar u{display:block;height:100%;border-radius:inherit;background:var(--t);text-decoration:none;transition:width .4s}
.uf{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.1em .6em;color:var(--mut);font-size:.85em;min-width:0}
.uf .lnk{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.info{width:100%;min-width:0;display:flex;align-items:center;gap:.8em;padding:.6em .9em}
.at{display:grid;gap:.1em;min-width:0}
.at b{font-weight:600}
.at small{color:var(--mut);font-size:.85em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* ab ~700 px (iPad, Kiosk): Arbeitsspeicher und Speicher nebeneinander; die Klasse setzt _applyTier() mit Hysterese */
.wide main{grid-template-columns:repeat(2,minmax(0,1fr))}
.wide .title,.wide .tiles,.wide .info{grid-column:1/-1}
/* schmal bis ~330 px (halbe Sections-Spalte, sehr kleine Displays): Messwerte als Zeilen untereinander, Belegt/Frei darf
   umbrechen; unter ~280 px ohne Symbol in den Balkenzeilen. Die Klassen setzt _applyTier() mit Hysterese */
.slim main{padding:12px}
.slim .tiles{grid-template-columns:minmax(0,1fr)}
.slim .tile{grid-template-columns:auto minmax(4em,1fr) minmax(0,auto);align-items:center;column-gap:.6em;padding:.45em .6em}
.slim .tile.txt .val b{font-size:1.5em;line-height:1.1}
.slim .at small{white-space:normal}
.slim .bgimg{max-width:34%}
.xslim .row{padding:.7em}
.xslim .row>.chip{display:none}
@media (prefers-reduced-motion:reduce){
  .bar u{transition:none}
  .tile:active,.row:active,.info:active{transform:none}
}`;
  }
}

if (!customElements.get("system-monitor")) customElements.define("system-monitor", SystemMonitorCard);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "system-monitor")) {
  window.customCards.push({
    type: "system-monitor",
    name: "System Monitor",
    description: SMT().description,
    preview: true,
    documentationURL: "https://github.com/BeGiBue/home-assistant-system-monitor-card",
  });
}
console.info(`System Monitor Card v${SYSTEM_MONITOR_CARD_VERSION}`);
