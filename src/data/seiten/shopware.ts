/** Unterseite /shopware – Shopware-Leistungen (Shop-Entwicklung, Migration, Plugins, Schnittstellen, Betreuung) */
import type { SubPage } from '../types';

const seite: SubPage = {
  path: '/shopware',
  title: 'Shopware-Entwicklung & Migration auf Shopware 6 | Alpine Atlantic',
  description: 'Shopware 6 für KMU: neuer Shop, Umzug von Shopware 5, Plugins und Themes, ERP- und Zahlungsanbindung, Updates, Hosting und Shopware-SEO – zum Festpreis.',
  waText: 'Hallo! Ich interessiere mich für Shopware.',
  breadcrumb: [
    { name: 'Leistungen', href: '/#leistungen' },
    { name: 'Web- & App-Entwicklung', href: '/webentwicklung' },
  ],
  breadcrumbName: 'Shopware',
  pathline: {
    links: [
      { label: 'Leistungen', href: '/#leistungen' },
      { label: '03 · Webentwicklung', href: '/webentwicklung' },
    ],
    current: 'Shopware',
  },
  hero: {
    title: 'Shopware: neuer Shop, Umzug, Plugins und Betreuung',
    lead: [
      'Ob Sie mit Shopware 6 neu starten, einen Shopware-5-Shop umziehen müssen oder Ihr bestehender Shop endlich mit der Warenwirtschaft sprechen soll: Wir übernehmen Entwicklung, Anbindung und laufende Betreuung – ',
      { text: 'mit einem Ansprechpartner und zum Festpreis.', strong: true },
    ],
  },
  layoutLabel: 'Leistungsbeschreibung',
  facts: [
    { label: 'Preis', value: 'Festpreis nach Erstgespräch' },
    { label: 'Shopware-Version', value: 'Shopware 6, Umzug von Shopware 5' },
    { label: 'Ansprechpartner', value: 'Ambrosius Schmidt' },
    { label: 'Erreichbar', value: 'Antwort in 24 Stunden; bei Stillstand und für Wartungskunden rund um die Uhr' },
  ],
  blocks: [
    {
      id: 'leistungen',
      title: 'Was wir für Ihren Shopware-Shop tun',
      toc: 'Leistungen im Überblick',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Neuer Shop mit Shopware 6:', strong: true },
              ' Einrichtung, Design nach Ihrer Marke, Produktdaten, Versand, Steuern und Rechtstexte – bis zum ersten Verkauf',
            ],
            [
              { text: 'Umzug von Shopware 5:', strong: true },
              ' Produkte, Kunden, Bestellungen und Weiterleitungen sauber übernehmen, damit weder Daten noch Google-Platzierungen verloren gehen',
            ],
            [
              { text: 'Wechsel von anderen Systemen:', strong: true },
              ' von WooCommerce, Magento, JTL-Shop, Gambio oder xt:Commerce auf Shopware 6',
            ],
            [
              { text: 'Plugins und Apps:', strong: true },
              ' eigene Erweiterungen, wenn es keine passende gibt – und Anpassung oder Ersatz bestehender Plugins',
            ],
            [
              { text: 'Themes und Storefront:', strong: true },
              ' eigenes Design auf Basis des Shopware-Standards, schnell und auf dem Handy gut bedienbar',
            ],
            [
              { text: 'Schnittstellen:', strong: true },
              ' Warenwirtschaft und ERP, Zahlungsanbieter, Versanddienstleister, Marktplätze und Buchhaltung',
            ],
            [
              { text: 'Updates, Hosting und Wartung:', strong: true },
              ' Shopware- und Plugin-Updates geprüft einspielen, Server betreuen, Backups und Überwachung',
            ],
            [
              { text: 'Shopware-SEO:', strong: true },
              ' saubere URLs, Weiterleitungen, Ladezeit, strukturierte Daten und Inhalte, die gefunden werden',
            ],
          ],
        },
      ],
    },
    {
      id: 'shopware-5',
      title: 'Shopware 5 auf Shopware 6 umziehen',
      toc: 'Umzug von Shopware 5',
      content: [
        {
          type: 'p',
          text: 'Shopware 5 bekommt vom Hersteller keine regulären Updates mehr. Ein Shop, der darauf weiterläuft, sammelt mit jedem Monat offene Sicherheitslücken – und neue Zahlungs- oder Versandmodule erscheinen nur noch für Shopware 6. Ein Umzug ist deshalb meist keine Frage des Ob, sondern des Wann.',
        },
        {
          type: 'p',
          text: 'Shopware 6 ist technisch ein neues System. Themes und Plugins aus Shopware 5 lassen sich nicht einfach übernehmen, sondern müssen ersetzt oder neu entwickelt werden. Die Daten dagegen ziehen wir mit dem Migrations-Assistenten von Shopware und eigenen Skripten um und prüfen sie danach Stück für Stück.',
        },
        {
          type: 'h3',
          text: 'So gehen wir beim Umzug vor',
        },
        {
          type: 'checks',
          items: [
            'Bestandsaufnahme: welche Plugins, Anpassungen und Schnittstellen der alte Shop nutzt – und was davon wirklich noch gebraucht wird',
            'Für jedes Plugin eine Entscheidung: Standardfunktion von Shopware 6, fertige Erweiterung oder eigene Entwicklung',
            'Datenübernahme in eine Testumgebung: Produkte, Varianten, Kategorien, Kunden, Bestellungen und Medien',
            'Weiterleitungen von allen alten Adressen auf die neuen, damit Suchmaschinen-Platzierungen und Links erhalten bleiben',
            'Abnahme durch Sie im Testshop, dann Umstellung zu einem ruhigen Zeitpunkt – ohne lange Ausfallzeit',
          ],
        },
      ],
    },
    {
      id: 'plugins',
      title: 'Plugins, Apps und eigene Funktionen',
      toc: 'Plugins und Apps',
      content: [
        {
          type: 'p',
          text: 'Im Shopware Store gibt es für vieles eine fertige Erweiterung. Wir prüfen zuerst, ob eine bestehende Lösung passt und gepflegt wird – das ist fast immer günstiger. Wo nicht, entwickeln wir die Funktion selbst: als Plugin für selbst gehostete Shops oder als App, wenn Ihr Shop in der Shopware-Cloud läuft.',
        },
        {
          type: 'checks',
          items: [
            'Eigene Produktkonfiguratoren, Preisberechnungen und Bestellabläufe',
            'B2B-Funktionen wie kundenspezifische Preise, Schnellbestellung und Freigaben',
            'Zusätzliche Felder und Auswertungen in der Shopware-Administration',
            'Anpassung bestehender Plugins, wenn sie nach einem Update nicht mehr laufen',
          ],
        },
      ],
    },
    {
      id: 'schnittstellen',
      title: 'Schnittstellen: Shop, Warenwirtschaft und Buchhaltung verbinden',
      toc: 'Schnittstellen',
      content: [
        {
          type: 'p',
          text: 'Ein Shop, in den Bestände und Bestellungen von Hand übertragen werden, kostet jeden Tag Zeit und produziert Fehler. Wir verbinden Shopware mit den Systemen, die Sie schon nutzen – über die Schnittstellen von Shopware, fertige Konnektoren oder eine eigene Anbindung.',
        },
        {
          type: 'checks',
          items: [
            [{ text: 'Warenwirtschaft und ERP:', strong: true }, ' Artikel, Lagerbestände, Preise und Bestellungen abgleichen, etwa mit JTL-Wawi, Xentral, weclapp oder SAP Business One'],
            [{ text: 'Zahlung:', strong: true }, ' Anbieter wie PayPal, Mollie, Stripe oder Klarna sauber eingebunden'],
            [{ text: 'Versand:', strong: true }, ' Etiketten und Sendungsverfolgung mit DHL, Österreichischer Post, DPD oder GLS'],
            [{ text: 'Marktplätze:', strong: true }, ' Produkte und Bestellungen mit Amazon, eBay oder Kaufland abgleichen'],
            [{ text: 'Buchhaltung:', strong: true }, ' Rechnungen und Zahlungen für Steuerberatung und DATEV aufbereiten'],
          ],
        },
      ],
    },
    {
      id: 'betreuung',
      title: 'Updates, Hosting und laufende Betreuung',
      toc: 'Updates und Hosting',
      content: [
        {
          type: 'p',
          text: [
            'Shopware erscheint regelmäßig in neuen Versionen, und nicht jedes Plugin verträgt jedes Update. Wir spielen Updates zuerst in einer Testumgebung ein, prüfen Bestellablauf und Schnittstellen und übernehmen sie erst dann in den Live-Shop. Auf Wunsch betreuen wir auch den Server, auf dem Ihr Shop läuft – mehr dazu unter ',
            { text: 'Serverwartung', href: '/serverwartung' },
            '.',
          ],
        },
        {
          type: 'p',
          text: 'Seit 28. Juni 2025 müssen viele Onlineshops für Verbraucher barrierefrei sein – in Deutschland nach dem Barrierefreiheitsstärkungsgesetz, in Österreich nach dem Barrierefreiheitsgesetz. Kleinstunternehmen sind teilweise ausgenommen. Wir prüfen Ihren Shop auf die häufigsten Hürden wie fehlende Bildbeschreibungen, schwache Kontraste oder Formulare, die sich nicht mit der Tastatur bedienen lassen, und beheben sie.',
        },
      ],
    },
    {
      id: 'seo',
      title: 'Shopware-SEO: gefunden werden',
      toc: 'Shopware-SEO',
      content: [
        {
          type: 'p',
          text: 'Shopware bringt eine gute Grundlage für Suchmaschinen mit – genutzt wird sie oft nicht. Wir richten sprechende Adressen für Kategorien und Produkte ein, vermeiden doppelte Inhalte durch Filter und Varianten, beschleunigen die Ladezeit und ergänzen strukturierte Daten, damit Preis und Verfügbarkeit direkt in den Suchergebnissen erscheinen. Kategorietexte und Ratgeber schreiben wir auf Basis echter Suchanfragen.',
        },
        {
          type: 'related',
          links: [
            { label: 'SEO, GEO & Backlinks', href: '/webentwicklung#seo' },
            { label: 'Kostenloser Website-Check', href: '/website-check' },
          ],
        },
      ],
    },
    {
      id: 'ablauf',
      title: 'So läuft ein Shopware-Projekt ab',
      toc: 'Ablauf',
      content: [
        {
          type: 'ablauf',
          items: [
            [{ text: 'Erstgespräch.', strong: true }, ' Sie erzählen, was der Shop können soll oder was heute klemmt. Kostenlos und unverbindlich.'],
            [{ text: 'Bestandsaufnahme.', strong: true }, ' Bei bestehenden Shops sehen wir uns Version, Plugins, Schnittstellen und Server an.'],
            [{ text: 'Festpreisangebot.', strong: true }, ' Umfang, Zeitplan und Preis schriftlich – ohne spätere Überraschungen.'],
            [{ text: 'Umsetzung in der Testumgebung.', strong: true }, ' Sie sehen den Fortschritt laufend und geben Rückmeldung.'],
            [{ text: 'Livegang und Betreuung.', strong: true }, ' Umstellung zu einem ruhigen Zeitpunkt, danach Updates und Hilfe, wenn etwas ist.'],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Muss ich von Shopware 5 auf Shopware 6 umsteigen?',
      a: 'Wenn der Shop weiter sicher laufen soll, ja. Shopware 5 bekommt vom Hersteller keine regulären Updates mehr, und neue Erweiterungen für Zahlung oder Versand erscheinen nur noch für Shopware 6. Je länger der alte Shop läuft, desto größer werden Sicherheitsrisiko und Aufwand beim späteren Umzug.',
    },
    {
      q: 'Kann ich meine Plugins und mein Theme aus Shopware 5 mitnehmen?',
      a: 'Nein, Shopware 6 ist technisch ein neues System. Für viele Plugins gibt es eine Version für Shopware 6 oder die Funktion ist schon eingebaut. Den Rest ersetzen wir durch passende Erweiterungen oder entwickeln ihn neu. Produkte, Kunden und Bestellungen ziehen dagegen mit um.',
    },
    {
      q: 'Gehen beim Umzug meine Google-Platzierungen verloren?',
      a: 'Nicht, wenn der Umzug sauber geplant ist. Wir leiten jede alte Adresse dauerhaft auf die passende neue weiter, übernehmen Titel und Beschreibungen und prüfen nach dem Livegang in der Google Search Console, ob alles richtig ankommt.',
    },
    {
      q: 'Was kostet ein Shopware-Projekt?',
      a: 'Das hängt vor allem von Produktzahl, Schnittstellen und eigenen Funktionen ab. Nach dem kostenlosen Erstgespräch und einer kurzen Bestandsaufnahme bekommen Sie einen schriftlichen Festpreis mit Zeitplan.',
    },
    {
      q: 'Betreuen Sie auch bestehende Shopware-Shops, die wir nicht bei Ihnen gebaut haben?',
      a: 'Ja. Wir sehen uns den Shop zuerst an, schließen offene Updates und Sicherheitslücken und übernehmen dann Pflege, Weiterentwicklung und Hilfe im Notfall – auch wenn die ursprüngliche Agentur nicht mehr erreichbar ist.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Was soll Ihr Shopware-Shop können?',
    text: 'Nennen Sie uns Shopware-Version, Plugins und Systeme, die angebunden werden sollen – Sie bekommen eine ehrliche Einschätzung und einen Festpreis.',
    mailSubject: 'Anfrage Shopware',
  },
  service: {
    name: 'Shopware-Entwicklung, Migration und Betreuung',
    serviceType: 'Shopware-Entwicklung',
    description: 'Shopware-6-Shops, Umzug von Shopware 5 und anderen Systemen, Plugins und Themes, Schnittstellen zu ERP und Zahlungsanbietern, Updates, Hosting und Shopware-SEO.',
  },
};

export default seite;
