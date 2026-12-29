/**
 * Unterseite /rechenzentrum – digitaler Zwilling und DCIM für Rechenzentren mit Live-Demo (Dezember 2026).
 * Das Live-Feld steckt in components/TwinLive.astro und liest die öffentliche Demo auf twin.alpineatlantic.ltd
 * (Repo alpine-atlantic/datacenter-twin, Schaufenster-Modus, nur lesend).
 * Keywords laut DataForSEO 13.12.2026: digitaler zwilling, dcim, dcim software, rechenzentrum kühlung,
 * pue rechenzentrum / pue wert, usv snmp, snmp monitoring, prometheus alertmanager, rechenzentrum planung,
 * serverraum temperaturüberwachung.
 */
import type { SubPage } from '../types';

const seite: SubPage = {
  path: '/rechenzentrum',
  title: 'Digitaler Zwilling für Rechenzentren | Alpine Atlantic',
  description: 'Digitaler Zwilling für Ihr Rechenzentrum: Stromkette, USV, Kühlung und PUE simulieren, Anlagen per SNMP nur lesend überwachen und alarmieren. Mit Live-Demo.',
  waText: 'Hallo! Ich habe die Rechenzentrums-Demo gesehen und möchte über einen digitalen Zwilling für unsere Anlage sprechen.',
  breadcrumb: [{ name: 'Leistungen', href: '/#leistungen' }],
  breadcrumbName: 'Rechenzentrum',
  pathline: { links: [{ label: 'Leistungen', href: '/#leistungen' }], current: 'Rechenzentrum' },
  hero: {
    title: 'Digitaler Zwilling für Rechenzentren: simulieren, überwachen, alarmieren',
    lead: [
      'Ein Modell Ihrer Anlage – von der Netzeinspeisung über Aggregat, USV und Kühlung bis zum Rack. Es spielt Ausfälle durch, bevor sie passieren, und überwacht die echten Geräte mit derselben Alarmlogik. ',
      { text: 'Unten sehen Sie die Demo live.', strong: true },
    ],
  },
  heroCta: { label: 'Live-Demo ansehen', href: '#live', icon: 'arrow-down' },
  werkzeug: 'twin',
  og: { image: '/assets/og-rechenzentrum.jpg', alt: 'Digitaler Zwilling für Ihr Rechenzentrum: simulieren, überwachen, alarmieren – Alpine Atlantic' },
  layoutLabel: 'Digitaler Zwilling und DCIM für Rechenzentren',
  facts: [
    { label: 'Betriebsarten', value: 'Simulation, Live, Wiedergabe' },
    { label: 'Anbindung', value: 'SNMP v2c und v3, nur lesend' },
    { label: 'Alarmierung', value: 'Prometheus und Alertmanager: E-Mail, Teams, Slack, Telegram, SMS' },
    { label: 'Betrieb', value: 'Auf Ihrem Server, ohne Cloud-Zwang' },
  ],
  blocks: [
    {
      id: 'demo',
      title: 'Was die Live-Demo zeigt',
      toc: 'Die Live-Demo',
      content: [
        { type: 'p', text: 'Die Demo bildet einen kleinen Rechenzentrumsraum ab: acht Racks mit zunächst 110\u00a0kW IT-Last hängen an einer USV mit 120\u00a0kW Nennleistung, dahinter Trafo, Netzersatzaggregat und automatische Umschaltung (ATS). Im Ablauf steigt die Last auf 157\u00a0kW – mehr, als die USV überbrücken kann. Ein Simulator stellt die Geräte per SNMP bereit, der Zwilling liest sie aus – genau so, wie er eine echte USV auslesen würde.' },
        {
          type: 'ablauf',
          items: [
            'Nach rund zwei Minuten steigt die IT-Last von 110 auf 157\u00a0kW, und der Zwilling meldet: Die USV kann die Last bei einem Netzausfall nicht überbrücken. Noch ist nichts passiert – die Lücke steckt in der Planung.',
            'Nach rund fünf Minuten fällt das Netz aus. Die überlastete USV schaltet nach zehn Sekunden ab, und alle acht Racks sind für rund fünf Minuten außer Betrieb: Das Aggregat liefert zwar knapp 20\u00a0Sekunden nach dem Netzausfall wieder Strom, die Server brauchen danach aber rund fünf Minuten für den Neustart.',
            'Danach läuft die Anlage auf Notstrom weiter, bis der Ablauf von vorn beginnt.',
          ],
        },
        { type: 'p', text: 'Daneben rechnet der Zwilling die Gegenprobe: Dieselbe Anlage mit einer USV von 200\u00a0kW – rund 79\u00a0% Auslastung – besteht die Abnahme. Die Übersicht zeigt beide Ergebnisse nebeneinander und nennt beim Abnahmeergebnis, welcher Durchlauf bewertet wurde, mit Beginn und Ende. Nach jedem abgeschlossenen Durchlauf legt der Zwilling einen Abnahmebericht mit dem Ergebnis jeder Prüfung an.' },
        {
          type: 'figure',
          image: {
            src: '/assets/rechenzentrum-gegenprobe.webp',
            srcset: '/assets/rechenzentrum-gegenprobe-800.webp 800w, /assets/rechenzentrum-gegenprobe.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Zwei Modelle derselben Anlage mit acht Racks: links eine kleine USV mit rot glühenden, überlasteten Leitungen, rechts eine größere USV mit ruhig leuchtenden Leitungen',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Gleiche Last, andere USV: Mit 120\u00a0kW fällt die Anlage durch, mit 200\u00a0kW besteht sie die Abnahme',
        },
        { type: 'p', text: 'Das vollständige Dashboard zeigt dazu das Einlinien-Schaltbild, den Grundriss, Verläufe und jede Alarmmeldung mit Erklärung. Die öffentliche Demo ist schreibgeschützt: Szenarien starten, Alarme quittieren oder Werte ändern geht dort nicht.' },
        { type: 'p', text: 'Im Gespräch führen wir zusätzlich einen geschützten Bedienmodus vor. Dort lassen sich IT-Last, USV-Leistung, Batteriekapazität, Startzeit des Aggregats und Dauer des Netzausfalls einstellen, dazu Fehlerfälle: ein Aggregat, das nicht anspringt, eine gealterte Batterie, ein ausgefallenes USV-Modul oder ein Netz, das kurz zurückkehrt und erneut ausfällt. Der Ablauf läuft wahlweise in Echtzeit oder im 5- bzw. 20-fachen Zeitraffer, und gleiche Einstellungen liefern immer dasselbe Ergebnis.' },
      ],
    },
    {
      id: 'zwilling',
      title: 'Was ist ein digitaler Zwilling im Rechenzentrum?',
      toc: 'Digitaler Zwilling',
      content: [
        { type: 'p', text: 'Ein digitaler Zwilling ist ein rechnendes Modell der echten Anlage. Er kennt jede Komponente, ihre Nennleistung und wie sie verschaltet ist – und berechnet daraus Sekunde für Sekunde, wie Strom und Wärme fließen. Anders als ein Planungsdokument beantwortet er Fragen wie „Was passiert, wenn jetzt das Netz ausfällt?“ mit einer Zeitachse.' },
        { type: 'p', text: 'Der Unterschied zur klassischen DCIM-Software: DCIM verwaltet und zeigt, was ist – Inventar, Belegung, Messwerte. Der Zwilling rechnet zusätzlich, was wäre. Beides greift ineinander: Die Messwerte aus dem Live-Betrieb laufen durch dieselben Alarmregeln wie die Simulation, und die Anlage wird in beiden Fällen aus derselben Beschreibung aufgebaut.' },
      ],
    },
    {
      id: 'simulation',
      title: 'Simulation: Ausfälle durchspielen, bevor sie passieren',
      toc: 'Simulation',
      content: [
        { type: 'p', text: 'Die Anlage wird als Textdatei beschrieben – Einspeisung, Trafos, Aggregate, Umschalter, Verteilungen, USV mit Batterie, PDU und Racks mit A/B-Versorgung, dazu Kaltwasserkreise, Kältemaschinen und Umluftkühler. Daraus entsteht ein Modell, das Szenarien Schritt für Schritt durchrechnet.' },
        {
          type: 'checks',
          items: [
            [{ text: 'Stromkette:', strong: true }, ' Netzausfall und Spannungseinbruch, Startversagen des Aggregats, Überlast mit Toleranzkurven, USV-Bypass, Batterie-Alterung, Kraftstoffvorrat.'],
            [{ text: 'Kühlung im Rechenzentrum:', strong: true }, ' Ausfall einer Kältemaschine, Leckage im Kaltwasserkreis, Hitzewelle, freie Kühlung, Zulufttemperatur je Rack mit Rezirkulation.'],
            [{ text: 'Redundanz:', strong: true }, ' N, N+1, 2N und 2(N+1) im Vergleich; ein Einzelfehler-Bericht (SPOF) zeigt, welches Bauteil allein Racks stromlos machen würde.'],
            [{ text: 'Kennzahlen:', strong: true }, ' PUE, Auslastung von Strom, Kühlung und Fläche, verbleibende Reserven.'],
          ],
        },
        { type: 'p', text: 'Jedes Szenario kann Erwartungen enthalten – etwa „kein Kundenausfall“ oder „Alarm spätestens nach drei Minuten“. So wird aus der Rechenzentrumsplanung ein wiederholbarer Abnahmetest, der nach jeder Änderung an der Anlage erneut läuft.' },
      ],
    },
    {
      id: 'live-ueberwachung',
      title: 'Live-Überwachung per SNMP – nur lesend',
      toc: 'Live-Überwachung',
      content: [
        { type: 'p', text: 'Im Live-Betrieb fragt der Zwilling USV, Aggregate, Umschalter, Klimageräte und Sensoren per SNMP ab und setzt die Werte in dasselbe Modell ein. Damit gelten dieselben Alarmregeln wie in der Simulation – vom USV-Batteriebetrieb bis zur Temperaturüberwachung im Serverraum.' },
        {
          type: 'checks',
          items: [
            [{ text: 'Kein schreibender Zugriff:', strong: true }, ' Es gibt nur Lesebefehle, SNMP v2c mit Lese-Community oder v3 mit Benutzer, Authentifizierung und Verschlüsselung. Zugangsdaten liegen nicht im Code, sondern in der Umgebung des Servers.'],
            [{ text: 'Veraltete Werte erkennen:', strong: true }, ' Antwortet ein Gerät nicht mehr, wird das gemeldet, statt mit alten Werten weiterzurechnen.'],
            [{ text: 'Aufzeichnung und Wiedergabe:', strong: true }, ' Der Verlauf wird mitgeschrieben und lässt sich später abspielen – hilfreich für die Ursachensuche nach einer Störung.'],
          ],
        },
      ],
    },
    {
      id: 'alarmierung',
      title: 'Alarmierung mit Prometheus und Alertmanager',
      toc: 'Alarmierung',
      content: [
        { type: 'p', text: 'Alle Messwerte und Alarme stehen als Prometheus-Metriken bereit und lassen sich in bestehende Überwachung und Grafana einbinden. Für die Benachrichtigung sorgt der Alertmanager: E-Mail, Microsoft Teams, Slack, Telegram und SMS, getrennt nach Schwere.' },
        {
          type: 'checks',
          items: [
            'Eskalation, wenn ein kritischer Alarm nach 15\u00a0Minuten noch offen ist.',
            'Quittieren im Dashboard schaltet die Benachrichtigung für einige Stunden stumm, ohne den Alarm zu verstecken.',
            'Wartungsfenster unterdrücken geplante Meldungen.',
            'Ein Totmannschalter meldet sich, wenn die Überwachung selbst ausfällt.',
          ],
        },
      ],
    },
    {
      id: 'ablauf',
      title: 'So läuft ein Projekt ab',
      toc: 'Ablauf',
      content: [
        {
          type: 'ablauf',
          items: [
            'Erstgespräch: Welche Anlage, welche Geräte, welche Frage soll der Zwilling beantworten?',
            'Modell: Wir beschreiben Ihre Stromkette und Kühlung und rechnen die wichtigsten Ausfälle durch – mit Bericht zu Redundanz, Einzelfehlern und Reserven.',
            'Anbindung: Wir ordnen die SNMP-Messpunkte Ihrer Geräte zu und prüfen sie zuerst gegen den Simulator.',
            'Betrieb: Der Zwilling läuft als Container auf Ihrem Server, die Alarme gehen an Ihre Kanäle.',
          ],
        },
        {
          type: 'related',
          links: [
            { label: 'Serverwartung: Updates, Backups, Überwachung', href: '/serverwartung' },
            { label: 'SPS-Programmierung und Automatisierung', href: '/sps-programmierung' },
            { label: 'KI und Automatisierung für Unternehmen', href: '/ki-automatisierung' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Was ist ein digitaler Zwilling im Rechenzentrum?',
      a: 'Ein rechnendes Modell der echten Anlage: Es kennt Stromkette, Kühlung und Racks und berechnet, wie sich Ausfälle auswirken. Im Live-Betrieb bekommt es die Messwerte der echten Geräte und prüft sie mit denselben Alarmregeln.',
    },
    {
      q: 'Ist das eine DCIM-Software?',
      a: 'Es deckt den Teil von DCIM ab, der Strom, Kühlung und Alarme betrifft, und ergänzt ihn um die Simulation. Inventar- und Kabelverwaltung gehören nicht dazu – vorhandene DCIM-Systeme können weiterlaufen und die Metriken mitnutzen.',
    },
    {
      q: 'Kann der Zwilling an unseren Anlagen etwas verstellen?',
      a: 'Nein. Die Anbindung kennt nur Lesebefehle; schreibende SNMP-Befehle sind im Code ausgeschlossen und durch Tests abgesichert. Eingriffe wie „Aggregat starten“ gibt es nur in der Simulation.',
    },
    {
      q: 'Welche Geräte lassen sich anbinden?',
      a: 'Alles, was Messwerte per SNMP v2c oder v3 liefert – typisch sind USV, Aggregatsteuerungen, Umschalter, PDU, Klimageräte und Temperatursensoren. Die Zuordnung der Messpunkte wird je Gerät hinterlegt und vorab gegen einen Simulator geprüft. Weitere Protokolle binden wir bei Bedarf an.',
    },
    {
      q: 'Was ist der PUE-Wert?',
      a: 'Power Usage Effectiveness: der gesamte Energiebedarf des Rechenzentrums geteilt durch den Bedarf der IT. Ein PUE von 1,4 heißt, dass auf jede Kilowattstunde für Server 0,4\u00a0kWh für Kühlung, Verluste und Nebenanlagen kommen. Der Zwilling berechnet ihn laufend, auch für Hitzewellen.',
    },
    {
      q: 'Läuft das in der Cloud?',
      a: 'Nein, der Zwilling läuft als Container-Stack auf Ihrem eigenen Server – mit Prometheus, Alertmanager und auf Wunsch Grafana. Die Messwerte bleiben auf Ihrem Server; nach außen gehen nur Alarmmeldungen über die Kanäle, die Sie freigeben.',
    },
    {
      q: 'Was kostet ein digitaler Zwilling?',
      a: 'Das hängt von Größe der Anlage und Zahl der Geräte ab. Nach dem Erstgespräch nennen wir Ihnen einen Festpreis für Modell, Anbindung und Inbetriebnahme.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Ihr Rechenzentrum als digitaler Zwilling',
    text: 'Wir bilden Ihre Anlage ab, rechnen die kritischen Ausfälle durch und binden die Geräte nur lesend an – zum Festpreis, den Sie vorher kennen.',
    mailSubject: 'Anfrage: Digitaler Zwilling Rechenzentrum',
  },
  service: {
    name: 'Digitaler Zwilling für Rechenzentren',
    serviceType: 'Rechenzentrums-Simulation und Monitoring (DCIM)',
    description: 'Simulation von Stromkette, USV, Aggregat und Kühlung, Redundanz- und Einzelfehleranalyse, PUE, Live-Überwachung per SNMP (nur lesend) und Alarmierung über Prometheus und Alertmanager.',
  },
};

export default seite;
