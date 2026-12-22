// All visible text, in English and German.
// Rule for this site: no dashes or hyphens in visible text.
// Exception: German compound words that need a hyphen (KI-Systeme, Open-Source-Werkzeug).

export const links = {
  email: 'mailto:divya2207.work@gmail.com',
  emailText: 'divya2207.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/divya-gupta-3a505617a',
  github: 'https://github.com/vsdoe',
  cv: '/resume.pdf',
  lab: 'https://lala.cs.uni-saarland.de/',
};

export const content = {
  en: {
    meta: {
      themeToDark: 'Dark',
      themeToLight: 'Light',
      nav: 'Sections',
      sections: ['Home', 'Projects', 'Thesis', 'Journey'],
      toTop: 'Back to top',
    },
    home: {
      kicker: 'Applied AI Engineer',
      hook: "Anyone can demo AI. I build it so people can rely on it.",
      intro:
        "I've always been a bit of a nerd, curious about how things work, and every experience so far has shaped the way I build. At FICO, I grew from intern to software engineer and worked on Falcon, a fraud detection platform, which showed me how security and good design together make something people can rely on. I wanted to go deeper, so I came to Saarland University to do my master's in Computer Science and worked on the interface of Tamarin Prover, a protocol verification tool, at CISPA. Along the way I tried courses in all kinds of areas, and that's how I found AI safety, where everything I'd learned came together. Now I'm building AI applications and working on my master's thesis on trustworthy AI.",
      openTo: "Open to Werkstudent roles in applied AI now, and full time after my thesis.",
      contact: 'Contact',
      cv: 'CV',
    },
    projects: {
      heading: 'Selected Projects',
      allOnGithub: 'More projects and research on GitHub',
      items: [
        {
          title: 'Tamarin Prover',
          text: "Tamarin is an open source tool that uses symbolic verification to check whether security protocols hold up against attackers. Its proofs turn into large dependency graphs, and those are only useful if people can read them. The project deepened my understanding of formal verification, functional programming in Haskell, and the visualization of complex graph structures.",
          more: "View pull request on GitHub",
          url: 'https://github.com/tamarin-prover/tamarin-prover/pull/887',
        },
        {
          title: 'Threadline',
          text: "Threadline is an agentic system for automated job application tracking. It uses LangGraph agents to turn messy emails and job posts into structured data. The project strengthened my knowledge of agent orchestration, structured output generation, and the reliability constraints of LLM pipelines.",
          more: "View source code on GitHub",
          url: 'https://github.com/vsdoe/Threadline',
        },
        {
          title: 'AI Safety',
          text: "The introductory fellowship of AI Safety Saarland addresses the technical and societal challenges of aligning advanced AI systems. Its themes include mechanistic interpretability, model evaluations, adversarial robustness, and AI governance. It gave me a conceptual foundation for analysing failure modes and assessing risk, and taught me to ask not only what a model can do, but how it could go wrong.",
          more: "View credential",
          url: 'https://credsverse.com/credentials/b6d43b0c-a4e4-4c41-94dd-dd451af0dc45?preview=1',
        },
      ],
    },
    thesis: {
      heading: "Master's Thesis",
      title: 'PrepBot',
      labBefore: 'In progress at',
      labName: 'The LaLa Lab',
      labAfter: 'Saarland University',
      text: "This thesis is situated at the intersection of human AI interaction and trustworthy AI. It combines the development of an LLM based system with empirical user research to examine how people engage with AI in practice. It aims to inform the design of more reliable and human centred AI.",
    },
    journey: {
      heading: 'Journey',
      items: [
        { title: "FICO · 2021 to 2024", text: "Software Engineer, previously Associate Software Engineer and Intern" },
        { title: "Saarland University · since 2024", text: "MSc Computer Science" },
        { title: "CISPA · 2024 to 2026", text: "Research Assistant in Cas Cremers' group" },
        { title: "The LaLa Lab · since 2026", text: "Master's Thesis" },
        { title: "HCI Lab · since 2026", text: "Teaching Assistant, Human Computer Interaction" },
        { title: "Open to", text: "Werkstudent roles in applied AI now, and full time after my thesis", current: true },
      ],
    },
  },

  de: {
    meta: {
      themeToDark: 'Dunkel',
      themeToLight: 'Hell',
      nav: 'Abschnitte',
      sections: ['Start', 'Projekte', 'Masterarbeit', 'Werdegang'],
      toTop: 'Nach oben',
    },
    home: {
      kicker: 'Applied AI Engineer',
      hook: "KI vorführen kann jeder. Ich baue sie so, dass man sich auf sie verlassen kann.",
      intro:
        "Ich war schon immer ein kleiner Nerd und wollte wissen, wie Dinge funktionieren. Jede Station hat geprägt, wie ich heute entwickle. Bei FICO wurde ich von der Praktikantin zur Softwareentwicklerin und arbeitete an Falcon, einer Plattform zur Betrugserkennung. Dort habe ich gesehen, wie Sicherheit und gutes Design zusammen etwas schaffen, auf das man sich verlassen kann. Ich wollte tiefer einsteigen, kam für den Master in Informatik an die Universität des Saarlandes und arbeitete am CISPA an der Oberfläche des Tamarin Provers, eines Werkzeugs zur Protokollverifikation. Nebenbei habe ich Kurse aus ganz verschiedenen Bereichen besucht und so AI Safety entdeckt. Dort kam alles zusammen, was ich bis dahin gelernt hatte. Heute baue ich KI-Anwendungen und schreibe meine Masterarbeit über vertrauenswürdige KI.",
      openTo: "Offen für Werkstudentenstellen in angewandter KI, nach der Masterarbeit auch in Vollzeit.",
      contact: 'Kontakt',
      cv: 'Lebenslauf',
    },
    projects: {
      heading: 'Ausgewählte Projekte',
      allOnGithub: 'Mehr Projekte und Forschung auf GitHub',
      items: [
        {
          title: 'Tamarin Prover',
          text: "Tamarin ist ein Open-Source-Werkzeug, das mit symbolischer Verifikation prüft, ob Sicherheitsprotokolle Angreifern standhalten. Aus den Beweisen entstehen große Abhängigkeitsgraphen, die nur nützlich sind, wenn Menschen sie lesen können. Das Projekt hat mein Verständnis von formaler Verifikation, funktionaler Programmierung in Haskell und der Visualisierung komplexer Graphen vertieft.",
          more: "Pull Request auf GitHub ansehen",
          url: 'https://github.com/tamarin-prover/tamarin-prover/pull/887',
        },
        {
          title: 'Threadline',
          text: "Threadline ist ein agentisches System zur automatisierten Verwaltung von Bewerbungen. Mit LangGraph gebaute Agenten machen aus unübersichtlichen Mails und Stellenanzeigen strukturierte Daten. Das Projekt hat mein Wissen über die Orchestrierung von Agenten, strukturierte Ausgaben und die Grenzen der Zuverlässigkeit von LLM-Pipelines erweitert.",
          more: "Quellcode auf GitHub ansehen",
          url: 'https://github.com/vsdoe/Threadline',
        },
        {
          title: 'AI Safety',
          text: "Das Introductory Fellowship von AI Safety Saarland behandelt die technischen und gesellschaftlichen Herausforderungen beim Alignment fortgeschrittener KI-Systeme. Themen sind mechanistische Interpretierbarkeit, Modellevaluation, Robustheit gegen Angriffe und KI-Governance. Es hat mir eine Grundlage gegeben, um Fehlerquellen und Risiken zu analysieren, und mir beigebracht, nicht nur zu fragen, was ein Modell kann, sondern auch, was schiefgehen könnte.",
          more: "Zertifikat ansehen",
          url: 'https://credsverse.com/credentials/b6d43b0c-a4e4-4c41-94dd-dd451af0dc45?preview=1',
        },
      ],
    },
    thesis: {
      heading: 'Masterarbeit',
      title: 'PrepBot',
      labBefore: 'Entsteht am',
      labName: 'LaLa Lab',
      labAfter: 'Universität des Saarlandes',
      text: "Diese Arbeit liegt an der Schnittstelle von Mensch-KI-Interaktion und vertrauenswürdiger KI. Sie verbindet die Entwicklung eines Systems auf Basis von LLMs mit empirischer Nutzerforschung und untersucht, wie Menschen in der Praxis mit KI umgehen. Ziel sind Erkenntnisse für die Gestaltung zuverlässiger, am Menschen orientierter KI.",
    },
    journey: {
      heading: 'Werdegang',
      items: [
        { title: "FICO · 2021 bis 2024", text: "Software Engineer, zuvor Associate Software Engineer und Praktikantin" },
        { title: "Universität des Saarlandes · seit 2024", text: "M.Sc. Informatik" },
        { title: "CISPA · 2024 bis 2026", text: "Wissenschaftliche Hilfskraft in der Gruppe von Cas Cremers" },
        { title: "LaLa Lab · seit 2026", text: "Masterarbeit" },
        { title: "HCI Lab · seit 2026", text: "Tutorin für Human-Computer Interaction" },
        { title: "Offen für", text: "Werkstudentenstellen in angewandter KI, nach der Masterarbeit auch in Vollzeit", current: true },
      ],
    },
  },
};