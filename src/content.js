// All visible text, in English and German.
// Rule for this site: no dashes or hyphens in visible text.

export const links = {
  email: 'mailto:divya2207.work@gmail.com',
  emailText: 'divya2207.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/divya-gupta-3a505617a',
  github: 'https://github.com/vsdoe',
  cv: '/resume.pdf',
};

export const content = {
  en: {
    meta: {
      themeToDark: 'Dark',
      themeToLight: 'Light',
      nav: 'Sections',
      sections: ['Home', 'Projects', 'Thesis', 'Journey'],
    },
    home: {
      kicker: 'Applied AI Engineer',
      intro:
        'Applied AI engineer with three years of backend experience at FICO, finishing an MSc in Computer Science at Saarland University. I build LLM products end to end and research how people decide to trust AI feedback.',
      contact: 'Contact',
      cv: 'CV',
    },
    projects: {
      heading: 'Selected Projects',
      more: 'Learn more',
      items: [
        {
          title: 'Tamarin Prover',
          text: 'Two years of open source work on the web interface of Tamarin, a tool for verifying security protocols. I rebuilt its proof graph view on a JSON based pipeline.',
          url: 'https://github.com/tamarin-prover/tamarin-prover/pull/887',
        },
        {
          title: 'Threadline',
          text: 'An AI job application tracker. A LangGraph agent reads job posts and Gmail replies and keeps every application up to date on its own.',
          url: 'https://github.com/vsdoe/Threadline',
        },
        {
          title: 'AI Safety',
          text: 'An AI safety fellowship where I studied how to keep advanced AI systems safe and aligned, covering interpretability, model evaluations, adversarial robustness and AI governance.',
          url: '', // TODO: add the fellowship link
        },
      ],
    },
    thesis: {
      heading: "Master's Thesis",
      title: 'PrepBot',
      text: "An AI interview simulator I designed and built. Candidates answer spoken questions, an LLM scores them, and a controlled study measures whether people's trust matches how reliable that feedback really is.",
      more: 'Learn more',
      url: 'https://prepbot-interview-simulator.vercel.app/',
    },
    journey: {
      heading: 'Journey',
      items: [
        { title: 'FICO · 2021 to 2024', text: 'Software engineer building backend APIs for fraud detection products in India.' },
        { title: 'Saarland University · 2024', text: 'MSc in Computer Science with a focus on applied AI, HCI and security.' },
        { title: 'CISPA · 2024 to 2026', text: "Research assistant in Cas Cremers' group, working on the Tamarin prover interface." },
        { title: 'Now', text: 'Writing my thesis and open to Werkstudent roles in applied AI.', current: true },
      ],
    },
  },

  de: {
    meta: {
      themeToDark: 'Dunkel',
      themeToLight: 'Hell',
      nav: 'Abschnitte',
      sections: ['Start', 'Projekte', 'Masterarbeit', 'Werdegang'],
    },
    home: {
      kicker: 'Applied AI Engineer',
      intro:
        'Applied AI Engineerin mit drei Jahren Backend Erfahrung bei FICO, kurz vor dem Master in Informatik an der Universität des Saarlandes. Ich baue Produkte mit LLMs von Anfang bis Ende und erforsche, wann Menschen KI Feedback vertrauen.',
      contact: 'Kontakt',
      cv: 'Lebenslauf',
    },
    projects: {
      heading: 'Ausgewählte Projekte',
      more: 'Mehr erfahren',
      items: [
        {
          title: 'Tamarin Prover',
          text: 'Zwei Jahre Open Source Arbeit an der Weboberfläche von Tamarin, einem Werkzeug zur Verifikation von Sicherheitsprotokollen. Ich habe die Ansicht der Beweisgraphen auf eine Pipeline mit JSON umgebaut.',
          url: 'https://github.com/tamarin-prover/tamarin-prover/pull/887',
        },
        {
          title: 'Threadline',
          text: 'Ein Bewerbungstracker mit KI. Ein Agent mit LangGraph liest Stellenanzeigen und Antworten aus Gmail und hält jede Bewerbung selbstständig aktuell.',
          url: 'https://github.com/vsdoe/Threadline',
        },
        {
          title: 'AI Safety',
          text: 'Ein Fellowship zu AI Safety, in dem ich gelernt habe, wie fortgeschrittene KI Systeme sicher und an menschlichen Werten ausgerichtet bleiben: Interpretierbarkeit, Modellevaluation, Robustheit gegen Angriffe und KI Governance.',
          url: '',
        },
      ],
    },
    thesis: {
      heading: 'Masterarbeit',
      title: 'PrepBot',
      text: 'Ein Interviewsimulator mit KI, den ich entworfen und gebaut habe. Bewerber beantworten Fragen mündlich, ein LLM bewertet sie, und eine kontrollierte Studie misst, ob das Vertrauen der Menschen zur tatsächlichen Zuverlässigkeit des Feedbacks passt.',
      more: 'Mehr erfahren',
      url: 'https://prepbot-interview-simulator.vercel.app/',
    },
    journey: {
      heading: 'Werdegang',
      items: [
        { title: 'FICO · 2021 bis 2024', text: 'Software Engineer, Backend APIs für Produkte zur Betrugserkennung in Indien.' },
        { title: 'Universität des Saarlandes · 2024', text: 'Master in Informatik mit Schwerpunkt angewandte KI, HCI und Sicherheit.' },
        { title: 'CISPA · 2024 bis 2026', text: 'Wissenschaftliche Hilfskraft in der Gruppe von Cas Cremers, Arbeit an der Oberfläche des Tamarin Provers.' },
        { title: 'Jetzt', text: 'Ich schreibe meine Masterarbeit und suche eine Werkstudentenstelle in angewandter KI.', current: true },
      ],
    },
  },
};