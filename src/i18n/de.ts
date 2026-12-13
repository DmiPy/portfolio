import type { Dict } from './types';

const de: Dict = {
  htmlLang: 'de',
  langName: 'Deutsch',
  name: ['Vladyslava', 'Meshcheriakova'],
  meta: {
    title: 'Vladyslava Meshcheriakova — Maschinenbau, Werkstoffe, Simulation',
    description:
      'Portfolio von Vladyslava Meshcheriakova: Gyroid-Struktur vom 3D-Scan bis zur Strömungssimulation, additive Fertigung und Werkstoffprüfung, elektrochemische Korrosionsmessungen.',
  },
  ui: {
    skip: 'Zum Inhalt springen',
    menu: 'Menü',
    language: 'Sprache',
    brandSub: 'Portfolio · Maschinenbau',
    nav: { exhibits: 'Exponate', path: 'Werdegang', about: 'Über mich', contact: 'Kontakt', media: 'Media' },
    toProject: 'Zum Exponat',
    step: 'Schritt',
    figure: 'Abb.',
    backToTop: 'Nach oben',
  },
  hero: {
    kicker: 'Eine kleine Ausstellung ingenieurwissenschaftlicher Forschung',
    role: 'Maschinenbau · Werkstofftechnik · Additive Fertigung · Simulation',
    lead: 'Ein Bauteil, fünf Zustände: vom realen Objekt bis zur Strömungssimulation.',
    pause: 'Animation anhalten',
    play: 'Animation abspielen',
    stagesLabel: 'Zustände des Bauteils',
    scrollHint: 'Scrollen',
    source: 'Abbildungen aus dem Forschungspraktikum an der BTU Cottbus-Senftenberg, 2025',
    stages: [
      {
        title: 'Bauteil',
        text: 'Zylindrische Anode mit Gyroid-Struktur. Orange umrandet: die untersuchte Einheitszelle.',
        alt: 'Foto einer metallischen, zylindrischen Anode mit wellenförmigen Öffnungen in Gyroid-Struktur; eine Einheitszelle ist orange umrandet.',
      },
      {
        title: 'Oberfläche',
        text: 'Topografie der Zelle am Digitalmikroskop Keyence VHX-7000, ×200. Rot: höchste, Blau: tiefste Punkte.',
        alt: 'Farbige Höhenkarte der Zelloberfläche bei 200-facher Vergrößerung, Farbskala von Rot bis Blau.',
      },
      {
        title: 'Scan',
        text: '3D-Scan mit ATOS-Streifenlicht. Das Bauteil wurde dafür matt weiß besprüht.',
        alt: 'Weißes 3D-Scanmodell des perforierten Zylinders auf blauem Hintergrund.',
      },
      {
        title: 'CAD',
        text: 'Aus dem Scan rekonstruierte Einheitszelle als Volumenmodell in Autodesk Inventor.',
        alt: 'Graues CAD-Volumenmodell der Einheitszelle mit geschwungenen Flächen auf blauem Hintergrund.',
      },
      {
        title: 'Strömung',
        text: 'Wasserströmung durch die Zelle in ANSYS CFX: Stromlinien, eingefärbt nach Geschwindigkeit.',
        alt: 'ANSYS-Darstellung farbiger Stromlinien im Zellvolumen mit Geschwindigkeitsskala von Blau bis Rot.',
      },
    ],
  },
  intro: {
    label: 'Zur Ausstellung',
    heading: 'Ich verbinde Werkstoffprüfung im Labor mit digitaler Modellierung.',
    paragraphs: [
      'Ich habe Industriemaschinenbau an der Kharkiv National Automobile and Highway University (KhNADU) studiert und mit dem Bachelor abgeschlossen. Als Austauschstudentin an der BTU Cottbus-Senftenberg habe ich mich mit Fertigungstechnik und Werkstoffkunde beschäftigt: vom 3D-Scan über CAD und Strömungssimulation bis zu elektrochemischen Messungen.',
      'Mich interessieren Fertigung, technische Entwicklung, Prozessoptimierung und angewandte Forschung. Zurzeit lerne ich im Studienkolleg der BTU Deutsch und bereite mich auf das weitere Studium in Deutschland vor.',
    ],
    portraitAlt:
      'Porträt von Vladyslava Meshcheriakova: junge Frau mit schulterlangem, gewelltem hellbraunem Haar und schwarzem Oberteil vor hellem Hintergrund, sie lächelt leicht.',
    portraitCaption: 'Vladyslava Meshcheriakova, Cottbus',
    facts: [
      { k: 'Studium', v: 'Bachelor Maschinenbau, KhNADU (Charkiw)' },
      { k: 'Austausch', v: 'BTU Cottbus-Senftenberg, Erasmus+' },
      { k: 'Schwerpunkte', v: 'Werkstofftechnik, additive Fertigung, Fügetechnik, Elektrochemie' },
      { k: 'Sprachen', v: 'Ukrainisch (Muttersprache), Russisch (fließend), Englisch (B2), Deutsch (B2 in Vorbereitung)' },
    ],
  },
  exhibits: {
    label: 'Exponate',
    heading: 'Drei Arbeiten, gezeigt mit den Originalabbildungen aus Berichten und Präsentationen.',
    keys: { context: 'Rahmen', date: 'Zeitraum', methods: 'Methoden', tools: 'Werkzeuge' },
    resultLabel: 'Ergebnis',
    gyroid: {
      kicker: 'Exponat 01 · Forschungspraktikum',
      title: 'Gyroid-Struktur: vom Scan zur Strömung',
      context: 'Forschungspraktikum (Modul 13641), BTU Cottbus-Senftenberg',
      date: '02/2025',
      methods: 'Digitalmikroskopie, Rauheitsmessung, Nanoindentation, Probenpräparation, 3D-Scan, CAD, CFD',
      tools: 'Keyence VHX-7000, Nano Indenter G200X, ATOS, MeshMixer, Autodesk Inventor, ANSYS Workbench (CFX)',
      intro:
        'Ziel war es, ein zylindrisches Bauteil mit gleichmäßig verteilten Öffnungen, einer Gyroid-Struktur, zu untersuchen und die Wasserströmung durch seine Einheitszelle zu simulieren.',
      steps: [
        {
          title: 'Rauheit messen',
          text: 'Rauheit an 14 Linien gemessen. Für die Simulation gewählt: ×200 mit Ra = 0,012 µm. Die größere Messfläche ist repräsentativer als ×500 (Ra = 0,008 µm).',
          alt: 'Digitalmikroskop Keyence VHX-7000 im Labor, auf dem Bildschirm eine vergrößerte Metalloberfläche.',
        },
        {
          title: 'Für den Scan vorbereiten',
          text: 'Metall reflektiert das Streifenlicht. Deshalb wurde das Bauteil vor dem ATOS-Scan mit mattem Weiß besprüht.',
          alt: 'Weiß besprühter, perforierter Metallzylinder auf hellem Tisch.',
        },
        {
          title: 'Netz bereinigen',
          text: 'In MeshMixer: Dreiecke reduziert, Scanartefakte geglättet, die Einheitszelle freigestellt.',
          alt: 'Vereinfachtes, weißes Dreiecksnetz eines Ausschnitts der Gyroid-Struktur auf blauem Hintergrund.',
        },
        {
          title: 'Zelle rekonstruieren',
          text: 'In Autodesk Inventor das Netz in einen Volumenkörper umgewandelt, Konturen projiziert, mit Loft-Flächen aufgebaut und gespiegelt.',
          alt: 'Graue CAD-Zelle über dem türkisfarbenen Scan-Netz der Struktur gelegt.',
        },
        {
          title: 'Vernetzen',
          text: 'Tetraedernetz, an den Wänden verfeinert; Ein- und Auslass definiert, Wände mit Haftbedingung (no-slip), Medium Wasser.',
          alt: 'Tetraedernetz des Zellvolumens in ANSYS mit Maßstab in Metern.',
        },
        {
          title: 'Strömung auswerten',
          text: 'Stromlinien zeigen Geschwindigkeit und Ablösegebiete, Ansatzpunkte für eine Optimierung.',
          alt: 'Farbige Stromlinien durch das Zellvolumen in ANSYS CFX, schnelle Strömung rot am Einlass, langsame blau.',
        },
      ],
      result:
        'Messung und Rechnung ergänzen sich: Die gemessene Oberflächenrauheit fließt in die Betrachtung der Strömung ein. Dazu kamen Nanoindentation und metallografische Probenpräparation (Trennen, Einbetten, Schleifen, Polieren).',
    },
    werkstoff: {
      kicker: 'Exponat 02 · Additive Fertigung',
      title: 'Vom CAD-Modell zur Werkstoffprüfung',
      context: 'Modul 11173 „Generative Herstellungsverfahren“, Fachgebiet Füge- und Schweißtechnik, BTU Cottbus-Senftenberg',
      date: '02/2025',
      methods: 'NURBS-Modellierung, Slicing, FDM-Druck, selektives Laserschmelzen (SLM), Mikroskopie, Vickers-Härteprüfung, Zugversuch',
      tools: 'Rhino 8, Original Prusa i3 MK3, REALizer SLM 125, Keyence VHX-7000, DuraScan',
      intro:
        'Aufgabe: ein Bauwerk auswählen, modellieren, für den Druck vorbereiten und gedruckte Metallproben untersuchen. Gewählt wurde das Opus-Gebäude in Dubai von Zaha Hadid, ein Kubus mit frei geformter Öffnung in der Mitte.',
      steps: [
        {
          title: 'Modellieren',
          text: 'In Rhino 8 modelliert. Die Grundform erwies sich nicht als Quadrat, sondern als leicht verformtes Parallelepiped; die Proportionen wurden angepasst.',
          alt: 'Drahtgittermodell des Opus-Gebäudes: Quader mit geschwungener Öffnung in der Mitte.',
        },
        {
          title: 'Prototyp drucken',
          text: 'Polymer-Prototyp im FDM-Verfahren auf einem Original Prusa i3 MK3.',
          alt: 'Blaues 3D-gedrucktes Modell eines Würfels mit geschwungener Öffnung auf einem Schreibtisch.',
        },
        {
          title: 'Metall laserschmelzen',
          text: 'Selektives Laserschmelzen (SLM) auf der REALizer SLM 125; Zugproben nach DIN 50125.',
          alt: 'Metall-3D-Drucker REALizer SLM 125 im Labor.',
        },
        {
          title: 'Gefüge untersuchen',
          text: 'SLM-gefertigter 316L zeigt säulenförmige Körner, Schmelzbadgrenzen und zelluläre Substrukturen.',
          alt: 'Digitalmikroskop Keyence VHX-7000 mit Monitor auf einem Labortisch.',
        },
        {
          title: 'Härte und Zugversuch',
          text: 'Vickers-Härte (HV 0,5, 10 s) am DuraScan; im Zugversuch Festigkeit und Bruchdehnung.',
          alt: 'Mikrohärteprüfer DuraScan mit Bedienbildschirm im Labor.',
        },
      ],
      result:
        'SLM-gefertigter 316L war härter und fester als konventionell hergestellter Stahl, aber weniger duktil. Nachbehandlung wie Wärmebehandlung oder HIP ist deshalb entscheidend.',
      seminar:
        'Außerdem: Seminarvortrag Fügetechnik (07/2024) über Multi-Material Wire Arc Additive Manufacturing, mit einem Vergleich von Mehrdraht-, Fülldraht- und Litzendraht-WAAM.',
    },
    korrosion: {
      kicker: 'Exponat 03 · Elektrochemie',
      title: 'Wie korrosionsbeständig ist welcher Stahl?',
      context: 'Praktikum, Panta Rhei gGmbH, Cottbus',
      date: '05/2025 – 07/2025',
      methods: 'Linear-Sweep-Voltammetrie, Tafel-Auswertung, Drei-Elektroden-Messzelle',
      tools: 'Potentiostat Metrohm Autolab PGSTAT101, NOVA 2.1, Handrefraktometer, Excel',
      intro:
        'Untersucht wurden verzinkter Stahl DX56+Z (glatt, strukturiert, strukturiert und geschweißt), kaltgewalzter Stahl DC04 und Edelstahl 304 in 3-prozentiger NaCl-Lösung.',
      assemblyTitle: 'Aufbau der Flachzelle in sechs Schritten',
      assembly: [
        { text: 'Unterteil des Halters mit Dichtung', alt: 'Graues Unterteil des Probenhalters mit Dichtring und drei Gewindebolzen, daneben Glaszylinder und Flügelmuttern.' },
        { text: 'Probe auflegen', alt: 'Runde, glatte Metallprobe liegt auf dem Unterteil des Halters.' },
        { text: 'Glaszylinder aufsetzen', alt: 'Glaszylinder steht auf der Probe zwischen den Gewindebolzen.' },
        { text: 'Oberen Flansch aufsetzen', alt: 'Oberer Flansch über den Glaszylinder geschoben, Halter von schräg oben.' },
        { text: 'Sitz der Dichtung prüfen', alt: 'Nahaufnahme von Flansch, Gewindebolzen und Zylinderboden.' },
        { text: 'Mit Flügelmuttern verschrauben', alt: 'Fertig verschraubte Messzelle mit Glaszylinder und Flügelmuttern.' },
      ],
      figures: {
        refractometer: {
          text: 'Konzentration der NaCl-Lösung am Handrefraktometer geprüft.',
          alt: 'Blick durch das Okular eines Refraktometers: Skala mit Hell-Dunkel-Grenze.',
        },
        faraday: {
          text: 'Angeschlossene Zelle im Faradaykäfig: Arbeitselektrode rot, Referenz blau, Gegenelektrode schwarz, Masse grün.',
          alt: 'Messzelle mit Elektroden und farbigen Kabeln in einem metallischen Faradaykäfig.',
        },
      },
      chart: {
        title: 'Tafel-Kurven dreier strukturierter Proben',
        note: 'Gezeichnet aus den Vektordaten der Originalgrafik im Bericht.',
        x: 'log(i / A·cm⁻²)',
        y: 'Potenzial (V vs. Ref)',
        series: { s304: 'Edelstahl 304', dc04: 'DC04', dx56: 'DX56+Z' },
        desc: 'Liniendiagramm: Die Kurve von Edelstahl 304 liegt am höchsten, bei etwa −0,1 bis −0,3 V; DC04 bei etwa −0,5 bis −0,7 V; DX56+Z am niedrigsten, bei etwa −0,9 bis −1,1 V.',
      },
      findings: [
        'Edelstahl 304 zeigte die höchste Korrosionsbeständigkeit, gefolgt von DC04; DX56+Z war am wenigsten beständig.',
        'Strukturierte Proben mit der gewölbten Seite nach unten liefern stabilere, besser auswertbare Kurven.',
        'Schon kleine Kratzer oder wiederverwendete Proben verfälschen die Kurve; von den getesteten Referenzelektroden waren drei geeignet.',
        'Aus der Arbeit entstand eine Schritt-für-Schritt-Anleitung für künftige Nutzer der Messzelle.',
      ],
    },
  },
  path: {
    label: 'Werdegang',
    heading: 'Studium, Austausch, Forschung, Praxis.',
    items: [
      { date: '09/2021 – 06/2025', org: 'Kharkiv National Automobile and Highway University (KhNADU)', role: 'Bachelorstudium Maschinenbau', text: 'Ich habe Industriemaschinenbau studiert und den Bachelor abgeschlossen.' },
      { date: '04/2024 – 09/2025', org: 'BTU Cottbus-Senftenberg', role: 'Austauschstudentin', text: 'Während des Austauschs habe ich mich mit Fertigungstechnik und Werkstoffkunde beschäftigt.' },
      { date: '02/2025', org: 'BTU Cottbus-Senftenberg', role: 'Kurs Additive Fertigung', text: 'Ich habe das Opus-Gebäude modelliert und einzelne Metallproben geprüft.', link: 'werkstoff' },
      { date: '02/2025', org: 'BTU Cottbus-Senftenberg', role: 'Forschungspraktikum', text: 'Ich habe die Gyroid-Struktur gescannt, die Zelle rekonstruiert und die Wasserströmung simuliert.', link: 'gyroid' },
      { date: '05/2025 – 07/2025', org: 'Panta Rhei gGmbH', role: 'Praktikantin · Werkstofftechnik und Fügetechnik', text: 'Ich habe elektrochemische Messungen durchgeführt und die Daten dokumentiert.', link: 'korrosion' },
      { date: 'seit 10/2026', org: 'BTU Cottbus-Senftenberg', role: 'Studienkolleg · Programm „Brücke zum Studium“', text: 'Ich lerne Deutsch und bereite mich auf das weitere Studium an einer deutschen Hochschule vor.' },
    ],
  },
  about: {
    label: 'Über mich',
    heading: 'Neben dem Labor: Video und Social Media.',
    text: 'Ich schneide Videos und betreue Social-Media-Kanäle: Konzept, Aufnahme, Schnitt und Veröffentlichung.',
    media: [
      { date: '2020 – 2024', text: 'Eigene TikTok-Projekte: Konzeption, Aufnahme und Schnitt von Kurzvideos, insgesamt über 2.000 Follower' },
      { date: '09/2022 – 03/2023', text: 'Videoschnitt für einen YouTube-Kanal, freiberuflich' },
      { date: '09/2021 – 09/2024', text: 'BigBenClub: Betreuung der Instagram-Seite und Organisation von Veranstaltungen' },
      { date: '09/2020 – 06/2021', text: 'Lyzeum Nr. 107: Praktikum Social Media, Telegram-Kanal mit über 1.500 Abonnenten' },
    ],
    toolsLabel: 'Werkzeugkasten',
    tools: [
      { k: 'Konstruktion & Simulation', v: 'AutoCAD, Autodesk Inventor, Rhino 8, MeshMixer, ANSYS, Simufact Additive' },
      { k: 'Labor & Messtechnik', v: 'Potentiostat mit NOVA, Digitalmikroskop, 3D-Scanner ATOS, Härteprüfung, Nanoindentation, Metallografie' },
      { k: 'Medien & Office', v: 'Adobe Premiere Pro, CapCut, Sony Vegas, Adobe Photoshop, Microsoft Office' },
    ],
  },
  contact: {
    label: 'Kontakt',
    heading: 'Ich freue mich über Nachrichten zu Praktika, Werkstudententätigkeiten und Projekten im Maschinenbau.',
    email: 'E-Mail schreiben',
    location: 'Cottbus, Deutschland',
  },
  footer: {
    note: 'Abbildungen aus eigenen Projektberichten und Präsentationen.',
  },
  mediaPage: {
    title: 'Media',
    heading: 'Videos und Social Media',
    intro: 'Ausgewählte Arbeiten aus Videoschnitt und Social Media.',
  },
};

export default de;
