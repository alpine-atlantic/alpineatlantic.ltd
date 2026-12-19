/**
 * Unterseite /affiliate-provisionen – Provisionsabgleich für Onlineshops als Auftragsentwicklung (kein Fertigprodukt).
 * Rechner: src/components/ProvisionsRechner.astro (werkzeug: 'provision').
 * Keywords (DataForSEO, 19.12.2026, DE): „affiliate provisionen“ 110/Monat; „provisionsabgleich“, „adcell storno“,
 * „affiliate storno“, „adcell shopware“, „awin shopware“ ohne messbares Volumen. Die Seite lebt von Verlinkung und Gesprächen.
 * Keine Zusagen zu einzelnen Netzwerk-Schnittstellen: Was ein Netzwerk technisch erlaubt, klären wir je Auftrag.
 */
import type { SubPage } from '../types';

const seite: SubPage = {
  path: '/affiliate-provisionen',
  title: 'Affiliate-Provisionen prüfen: Abgleich mit Retouren | Alpine Atlantic',
  description:
    'Provisionen für retournierte oder stornierte Bestellungen automatisch erkennen: Abgleich zwischen Shop und Affiliate-Netzwerk, eingerichtet für Ihren Shop. Mit Rechner.',
  waText: 'Hallo! Ich möchte Affiliate-Provisionen mit unseren Retouren und Stornos abgleichen lassen.',
  breadcrumb: [
    { name: 'Leistungen', href: '/#leistungen' },
    { name: 'Web- & App-Entwicklung', href: '/webentwicklung' },
  ],
  breadcrumbName: 'Affiliate-Provisionen prüfen',
  pathline: {
    links: [
      { label: 'Leistungen', href: '/#leistungen' },
      { label: '05 · Webentwicklung', href: '/webentwicklung' },
    ],
    current: 'Affiliate-Provisionen',
  },
  hero: {
    title: 'Affiliate-Provisionen prüfen: Retouren und Stornos automatisch erkennen',
    lead: [
      'Wird eine Bestellung zurückgeschickt oder storniert, steht dem Partner meist keine Provision zu. Ob das im Netzwerk auch so ankommt, prüft in vielen Shops jemand von Hand – oder niemand. Wir verbinden Ihren Shop mit dem Affiliate-Netzwerk, damit solche Fälle erkannt und nach Ihren Regeln behandelt werden. ',
      { text: 'Eingerichtet für Ihren Shop, zum Festpreis.', strong: true },
    ],
  },
  heroCta: { label: 'Kosten berechnen', href: '#rechner', icon: 'arrow-down' },
  werkzeug: 'provision',
  layoutLabel: 'Leistungsbeschreibung',
  facts: [
    { label: 'Preis', value: 'Festpreis nach Bestandsaufnahme' },
    { label: 'Shopsysteme', value: 'Shopware, WooCommerce und eigene Shops' },
    { label: 'Ansprechpartner', value: 'Ambrosius Schmidt' },
    { label: 'Erreichbar', value: 'Antwort in 24 Stunden; bei Stillstand und für Wartungskunden rund um die Uhr' },
  ],
  blocks: [
    {
      id: 'problem',
      title: 'Wo Provisionen unnötig ausgezahlt werden',
      toc: 'Das Problem',
      content: [
        {
          type: 'p',
          text: 'Affiliate-Netzwerke vergüten Partner für vermittelte Bestellungen. Was danach im Shop passiert – Retoure, Storno, nie bezahlte Rechnung – erfährt das Netzwerk nur, wenn der Händler es meldet. Bleibt die Meldung aus, wird die Provision nach Ablauf der Prüffrist bestätigt und ausgezahlt.',
        },
        {
          type: 'checks',
          items: [
            'Retouren und Stornos werden im Shop gebucht, aber nicht ans Netzwerk weitergegeben',
            'Die Prüfung läuft über Listen und Tabellen – zeitaufwendig und fehleranfällig',
            'Prüffristen laufen ab, während die Fälle noch offen sind',
            'Bei Kooperationen mit Fixvergütung wird zusätzlich noch Provision gezahlt',
          ],
        },
      ],
    },
    {
      id: 'leistung',
      title: 'Was wir für Sie einrichten',
      toc: 'Leistung',
      content: [
        {
          type: 'checks',
          items: [
            [
              { text: 'Abgleich Shop und Netzwerk:', strong: true },
              ' Bestellungen aus dem Netzwerk werden den Bestellungen im Shop zugeordnet, inklusive Status, Zahlung und Retoure',
            ],
            [
              { text: 'Ihre Regeln:', strong: true },
              ' Sie legen fest, welche Fälle als Storno gelten – etwa Vollretoure, Teilretoure oder nach einer Wartezeit unbezahlte Bestellungen',
            ],
            [
              { text: 'Erst Vorschau, dann Automatik:', strong: true },
              ' Zuerst sehen Sie, was storniert würde. Automatisch läuft es erst, wenn Sie es freigeben',
            ],
            [
              { text: 'Offene Fälle und Fristen:', strong: true },
              ' Unklare Bestellungen bleiben zur Prüfung offen, mit Übersicht, was bald fällig ist',
            ],
            [
              { text: 'Nachvollziehbar:', strong: true },
              ' Jede Entscheidung wird mit Bestellung, Grund und Betrag protokolliert',
            ],
            [
              { text: 'Auswertung je Partner:', strong: true },
              ' Umsatz, Retouren und Provisionen pro Partner, damit Sie sehen, welche Zusammenarbeit sich lohnt',
            ],
          ],
        },
      ],
    },
    {
      id: 'netzwerke',
      title: 'Shopsysteme und Netzwerke',
      toc: 'Systeme',
      content: [
        {
          type: 'p',
          text: [
            'Wir arbeiten nicht mit einem festen Plugin, sondern richten den Abgleich für Ihre Systeme ein: für ',
            { text: 'Shopware', href: '/shopware' },
            ', WooCommerce oder einen eigenen Shop, und für Netzwerke wie ADCELL, AWIN oder Tradedoubler. Ob ein Netzwerk Stornos über eine Schnittstelle annimmt oder ob wir eine Datei für den Upload vorbereiten, klären wir in der Bestandsaufnahme – bevor Sie ein Angebot bekommen.',
          ],
        },
        {
          type: 'p',
          text: 'Wenn Ihre Warenwirtschaft die Retouren führt, binden wir sie direkt an. Dann zählt der Stand dort, nicht der im Shop.',
        },
      ],
    },
    {
      id: 'ablauf',
      title: 'So läuft es ab',
      toc: 'Ablauf',
      content: [
        {
          type: 'ablauf',
          items: [
            [{ text: 'Erstgespräch.', strong: true }, ' Sie nennen Shopsystem, Netzwerk und wie Sie heute prüfen. Kostenlos und unverbindlich.'],
            [{ text: 'Bestandsaufnahme.', strong: true }, ' Wir prüfen, welche Daten Shop und Netzwerk liefern und was sich automatisieren lässt.'],
            [{ text: 'Festpreisangebot.', strong: true }, ' Umfang, Regeln und Preis schriftlich.'],
            [{ text: 'Testlauf mit Vorschau.', strong: true }, ' Der Abgleich läuft, storniert aber noch nichts. Sie prüfen die Ergebnisse.'],
            [{ text: 'Freigabe und Betreuung.', strong: true }, ' Sie schalten die Automatik frei. Auf Wunsch betreuen wir den Abgleich laufend.'],
          ],
        },
        {
          type: 'related',
          links: [
            { label: 'Shopware-Entwicklung', href: '/shopware' },
            { label: 'Webentwicklung', href: '/webentwicklung' },
            { label: 'Serverwartung', href: '/serverwartung' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'Wird sofort automatisch storniert?',
      a: 'Nein. Zuerst läuft der Abgleich nur als Vorschau, und Sie sehen, welche Provisionen storniert würden. Automatisch läuft es erst nach Ihrer Freigabe – und nur für die Fälle, die Ihren Regeln entsprechen.',
    },
    {
      q: 'Spare ich damit sicher Geld?',
      a: 'Das hängt davon ab, wie viele Affiliate-Bestellungen zurückkommen und wie Sie heute prüfen. Der Rechner oben zeigt eine Beispielrechnung mit Ihren Zahlen. Eine Garantie ist das nicht.',
    },
    {
      q: 'Dürfen wir Provisionen für Retouren überhaupt stornieren?',
      a: 'Das regeln die Bedingungen Ihres Partnerprogramms und des Netzwerks. Der Abgleich setzt nur die Regeln um, die Sie dort vereinbart haben. Wir richten ihn so ein, dass er diesen Bedingungen folgt.',
    },
    {
      q: 'Was kostet die Einrichtung?',
      a: 'Das hängt von Shopsystem, Netzwerk und Ihren Regeln ab. Nach dem kostenlosen Erstgespräch und der Bestandsaufnahme bekommen Sie einen schriftlichen Festpreis. Laufende Betreuung ist optional.',
    },
    {
      q: 'Gehen Kundendaten an Sie oder an Dritte?',
      a: 'Der Abgleich läuft auf Ihrem Server oder in Ihrem Shop. Für den Abgleich reichen Bestellnummer, Status und Beträge; Namen und Adressen der Kunden werden dafür nicht gebraucht.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Wie prüfen Sie Ihre Provisionen heute?',
    text: 'Nennen Sie uns Shopsystem, Affiliate-Netzwerk und ungefähr die Zahl der Bestellungen über Partner – Sie bekommen eine ehrliche Einschätzung, ob sich ein Abgleich lohnt.',
    mailSubject: 'Anfrage Affiliate-Provisionen',
  },
  service: {
    name: 'Abgleich von Affiliate-Provisionen für Onlineshops',
    serviceType: 'Softwareentwicklung für Onlineshops',
    description:
      'Automatischer Abgleich zwischen Shop und Affiliate-Netzwerk: Provisionen für Retouren, Stornos und unbezahlte Bestellungen erkennen und nach eigenen Regeln behandeln. Für Shopware, WooCommerce und eigene Shops.',
  },
};

export default seite;
