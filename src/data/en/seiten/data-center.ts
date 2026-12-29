/** English version of /rechenzentrum (see src/data/seiten/rechenzentrum.ts). Keywords (DataForSEO, US): dcim,
 * dcim software, data center infrastructure management, data center simulation, power usage effectiveness,
 * data center redundancy, ups monitoring, data center monitoring. */
import type { SubPage } from '../../types';

const seite: SubPage = {
  path: '/en/data-center',
  title: 'Data Center Digital Twin & DCIM Software | Alpine Atlantic',
  description: 'Digital twin for your data center: simulate power chain, UPS, cooling and PUE, monitor equipment read-only via SNMP and raise alerts. With a live demo.',
  waText: 'Hello! I saw the data center demo and would like to talk about a digital twin for our facility.',
  breadcrumb: [{ name: 'Services', href: '/en#leistungen' }],
  breadcrumbName: 'Data center',
  pathline: { links: [{ label: 'Services', href: '/en#leistungen' }], current: 'Data center' },
  hero: {
    title: 'Digital twin for data centers: simulate, monitor, alert',
    lead: [
      'A model of your facility – from the utility feed through generator, UPS and cooling down to the rack. It plays through failures before they happen and monitors the real equipment with the same alarm logic. ',
      { text: 'See the demo live below.', strong: true },
    ],
  },
  heroCta: { label: 'View live demo', href: '#live', icon: 'arrow-down' },
  werkzeug: 'twin',
  og: { image: '/assets/og-data-center.jpg', alt: 'Digital twin for your data center: simulate, monitor, alert – Alpine Atlantic' },
  layoutLabel: 'Digital twin and DCIM for data centers',
  facts: [
    { label: 'Modes', value: 'Simulation, live, replay' },
    { label: 'Connection', value: 'SNMP v2c and v3, read-only' },
    { label: 'Alerting', value: 'Prometheus and Alertmanager: email, Teams, Slack, Telegram, SMS' },
    { label: 'Hosting', value: 'On your own server, no cloud required' },
  ],
  blocks: [
    {
      id: 'demo',
      title: 'What the live demo shows',
      toc: 'The live demo',
      content: [
        { type: 'p', text: 'The demo models a small data hall: eight racks with an initial IT load of 110\u00a0kW are fed by a UPS rated at 120\u00a0kW, upstream of it a transformer, a standby generator and an automatic transfer switch (ATS). During the sequence the load rises to 157\u00a0kW – more than the UPS can bridge. A simulator exposes the equipment via SNMP and the twin reads it – exactly as it would read a real UPS.' },
        {
          type: 'ablauf',
          items: [
            'After about two minutes the IT load rises from 110 to 157\u00a0kW and the twin reports that the UPS cannot bridge the load in a mains failure. Nothing has happened yet – the gap is in the design.',
            'After about five minutes the mains fail. The overloaded UPS shuts down after ten seconds and all eight racks are out of service for about five minutes: the generator restores power just under 20\u00a0seconds after the mains failure, but the servers then need about five minutes to restart.',
            'The facility then keeps running on emergency power until the sequence starts again.',
          ],
        },
        { type: 'p', text: 'Alongside, the twin runs the counter-check: the same facility with a 200\u00a0kW UPS – about 79\u00a0% utilisation – passes the acceptance test. The overview shows both results side by side and states which run the acceptance result refers to, with its start and end. After every completed run the twin writes an acceptance report with the result of each check.' },
        {
          type: 'figure',
          image: {
            src: '/assets/rechenzentrum-gegenprobe.webp',
            srcset: '/assets/rechenzentrum-gegenprobe-800.webp 800w, /assets/rechenzentrum-gegenprobe.webp 1200w',
            sizes: '(max-width: 760px) 100vw, 720px',
            alt: 'Two models of the same facility with eight racks: on the left a small UPS with red-glowing, overloaded power lines, on the right a larger UPS with calmly glowing lines',
            width: 1200,
            height: 800,
            loading: 'lazy',
            decoding: 'async',
          },
          caption: 'Same load, different UPS: at 120\u00a0kW the facility fails, at 200\u00a0kW it passes the acceptance test',
        },
        { type: 'p', text: 'The full dashboard adds the single-line diagram, the floor plan, trend charts and every alarm with an explanation. The public demo is read-only: starting scenarios, acknowledging alarms or changing values is disabled there.' },
        { type: 'p', text: 'In a meeting we also demonstrate a protected operator mode. There you can set the IT load, UPS rating, battery capacity, generator start time and length of the mains failure, plus fault cases: a generator that fails to start, an aged battery, a failed UPS module or mains that return briefly and fail again. Runs play in real time or at 5× or 20× speed, and the same settings always produce the same result.' },
      ],
    },
    {
      id: 'zwilling',
      title: 'What is a digital twin of a data center?',
      toc: 'Digital twin',
      content: [
        { type: 'p', text: 'A digital twin is a computational model of the real facility. It knows every component, its rating and how it is connected – and calculates second by second how power and heat flow. Unlike a design document, it answers questions such as “What happens if the mains fail right now?” with a timeline.' },
        { type: 'p', text: 'The difference from classic DCIM software (data center infrastructure management): DCIM records and displays what is – inventory, capacity, readings. The twin also calculates what would be. The two work together: live readings run through the same alarm rules as the simulation, and both are built from the same description of the facility.' },
      ],
    },
    {
      id: 'simulation',
      title: 'Data center simulation: play through failures before they happen',
      toc: 'Simulation',
      content: [
        { type: 'p', text: 'The facility is described in a text file – utility feed, transformers, generators, transfer switches, switchboards, UPS with batteries, PDUs and racks with A/B feeds, plus chilled-water loops, chillers and CRAH units. This becomes a model that calculates scenarios step by step.' },
        {
          type: 'checks',
          items: [
            [{ text: 'Power chain:', strong: true }, ' mains failure and voltage sags, generator start failure, overload with tolerance curves, UPS bypass, battery ageing, fuel supply.'],
            [{ text: 'Cooling:', strong: true }, ' chiller failure, chilled-water leak, heat wave, free cooling, inlet temperature per rack including recirculation.'],
            [{ text: 'Data center redundancy:', strong: true }, ' N, N+1, 2N and 2(N+1) compared; a single-point-of-failure report shows which component alone would take racks down.'],
            [{ text: 'Key figures:', strong: true }, ' power usage effectiveness (PUE), utilisation of power, cooling and space, remaining headroom.'],
          ],
        },
        { type: 'p', text: 'Every scenario can carry expectations – for example “no customer outage” or “alarm within three minutes”. Capacity planning becomes a repeatable acceptance test that runs again after every change to the facility.' },
      ],
    },
    {
      id: 'live-ueberwachung',
      title: 'Data center monitoring via SNMP – read-only',
      toc: 'Live monitoring',
      content: [
        { type: 'p', text: 'In live mode the twin polls UPS, generators, transfer switches, cooling units and sensors via SNMP and feeds the values into the same model. The same alarm rules apply as in the simulation – from UPS monitoring to temperature alerts in the server room.' },
        {
          type: 'checks',
          items: [
            [{ text: 'No write access:', strong: true }, ' only read commands, SNMP v2c with a read-only community or v3 with user, authentication and encryption. Credentials are not in the code but in the server environment.'],
            [{ text: 'Stale values detected:', strong: true }, ' if a device stops responding, this is reported instead of calculating on with old values.'],
            [{ text: 'Recording and replay:', strong: true }, ' the history is recorded and can be played back later – useful for root-cause analysis after an incident.'],
          ],
        },
      ],
    },
    {
      id: 'alarmierung',
      title: 'Alerting with Prometheus and Alertmanager',
      toc: 'Alerting',
      content: [
        { type: 'p', text: 'All readings and alarms are available as Prometheus metrics and fit into existing monitoring and Grafana. Notifications are handled by Alertmanager: email, Microsoft Teams, Slack, Telegram and SMS, routed by severity.' },
        {
          type: 'checks',
          items: [
            'Escalation if a critical alarm is still open after 15\u00a0minutes.',
            'Acknowledging in the dashboard silences notifications for a few hours without hiding the alarm.',
            'Maintenance windows suppress planned notifications.',
            'A dead man’s switch fires if the monitoring itself fails.',
          ],
        },
      ],
    },
    {
      id: 'ablauf',
      title: 'How a project works',
      toc: 'Process',
      content: [
        {
          type: 'ablauf',
          items: [
            'Initial call: which facility, which equipment, which question should the twin answer?',
            'Model: we describe your power chain and cooling and calculate the most important failures – with a report on redundancy, single points of failure and headroom.',
            'Connection: we map the SNMP data points of your devices and test them against the simulator first.',
            'Operation: the twin runs as containers on your server, alarms go to your channels.',
          ],
        },
        {
          type: 'related',
          links: [
            { label: 'Server maintenance: updates, backups, monitoring', href: '/en/server-maintenance' },
            { label: 'PLC programming and automation', href: '/en/plc-programming' },
            { label: 'AI and automation for businesses', href: '/en/ai-automation' },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: 'What is a digital twin of a data center?',
      a: 'A computational model of the real facility: it knows the power chain, cooling and racks and calculates how failures play out. In live mode it receives the readings of the real equipment and checks them with the same alarm rules.',
    },
    {
      q: 'Is this DCIM software?',
      a: 'It covers the part of DCIM that deals with power, cooling and alarms, and adds simulation. Inventory and cable management are not included – existing DCIM systems can keep running and use the metrics as well.',
    },
    {
      q: 'Can the twin change anything on our equipment?',
      a: 'No. The connection only knows read commands; SNMP write commands are excluded in the code and covered by tests. Actions such as “start generator” exist only in the simulation.',
    },
    {
      q: 'Which devices can be connected?',
      a: 'Anything that provides readings via SNMP v2c or v3 – typically UPS, generator controllers, transfer switches, PDUs, cooling units and temperature sensors. The data points are mapped per device and tested against a simulator first. We add further protocols when needed.',
    },
    {
      q: 'What is power usage effectiveness (PUE)?',
      a: 'The total energy use of the data center divided by the energy used by IT. A PUE of 1.4 means that for every kilowatt-hour for servers, 0.4\u00a0kWh go to cooling, losses and auxiliary systems. The twin calculates it continuously, including during heat waves.',
    },
    {
      q: 'Does it run in the cloud?',
      a: 'No, the twin runs as a container stack on your own server – with Prometheus, Alertmanager and optionally Grafana. Readings stay on your server; only alarm notifications go out, through the channels you approve.',
    },
    {
      q: 'What does a digital twin cost?',
      a: 'That depends on the size of the facility and the number of devices. After the initial call we quote a fixed price for model, connection and commissioning.',
    },
  ],
  faqInToc: true,
  cta: {
    title: 'Your data center as a digital twin',
    text: 'We model your facility, calculate the critical failures and connect your equipment read-only – at a fixed price you know in advance.',
    mailSubject: 'Enquiry: data center digital twin',
  },
  service: {
    name: 'Digital twin for data centers',
    serviceType: 'Data center simulation and monitoring (DCIM)',
    description: 'Simulation of power chain, UPS, generator and cooling, redundancy and single-point-of-failure analysis, PUE, read-only live monitoring via SNMP and alerting through Prometheus and Alertmanager.',
  },
};

export default seite;
