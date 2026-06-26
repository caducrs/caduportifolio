export type Lang = 'pt' | 'en';

export const content = {
  pt: {
    nav: {
      journey: 'Jornada',
      skills: 'Skills',
      projects: 'Projetos',
      contact: 'Contato',
    },
    hero: {
      greeting: 'Olá, eu sou',
      name: 'Carlos Eduardo Corrêa',
      handle: 'caducrs',
      subtitle: 'Full Stack Developer | C# · .NET | React · TypeScript',
      bio: 'Crio aplicações web modernas com foco em performance e escalabilidade — do backend em .NET a interfaces React bem estruturadas.',
      cta_projects: 'Ver Projetos',
      cta_contact: 'Contato',
      scroll: 'Scroll',
      metrics: [
        { value: '1+', label: 'Anos de\nExperiência' },
        { value: '10+', label: 'Projetos\nEntregues' },
        { value: 'C#', label: 'Stack\nPrincipal' },
      ],
      languages: [
        { lang: 'Português', level: 'Nativo', code: 'pt' },
        { lang: 'English', level: 'Intermediário', code: 'en' },
      ],
      terminal: {
        filename: '~/caducrs/developer.py',
        code: [
          'class Developer:',
          '    name       = "Carlos Eduardo Corrêa"',
          '    handle     = "caducrs"',
          '    location   = "Mato Grosso, Brasil"',
          '    role       = "Full Stack Developer"',
          '    experience = "1+ anos"',
          '    stack = {',
          '        "backend":  ["C#", ".NET", "Java", "Golang", "PHP"],',
          '        "frontend": ["React", "TypeScript", "Next.js"],',
          '        "database": ["SQL Server", "PostgreSQL", "MySQL"],',
          '        "devops":   ["Docker", "AWS", "CI/CD"],',
          '    }',
          '    education = "Ciência da Computação (em andamento)"',
        ],
      },
    },
    journey: {
      title: 'Jornada',
      experiences: [
        {
          role: 'Analista Desenvolvedor',
          company: 'Agenda Assessoria — Fábrica de Software CODES',
          period: '2025 – Presente',
          type: 'Híbrido',
          description:
            'Atuo integrando os ecossistemas de Novos Requisitos (NR) e Incidentes (BUG). Responsável por analisar demandas, propor soluções técnicas e implementar melhorias contínuas em sistemas corporativos.',
          tech: ['C#', 'SQL Server', '.NET', 'Code Review', 'AWS'],
        },
      ],
    },
    skills: {
      title: 'Habilidades & Tecnologias',
    },
    projects: {
      title: 'Projetos em Destaque',
      live: 'Ver site',
      repo: 'Repositório',
    },
    contact: {
      title: 'Vamos Conversar',
      subtitle:
        'Estou sempre aberto a novas oportunidades, projetos interessantes ou colaborações criativas.',
      email_label: 'Email',
      email_response: 'Tempo de resposta: ~24 horas',
      location_label: 'Localização',
      location_value: 'Mato Grosso, Brasil',
      location_note: 'Disponível para trabalho remoto',
      social_label: 'Redes Sociais',
      form: {
        name: 'Nome Completo',
        name_placeholder: 'Seu nome',
        email: 'Email',
        email_placeholder: 'voce@exemplo.com',
        subject: 'Assunto',
        subject_placeholder: 'Oportunidade de projeto',
        message: 'Mensagem',
        message_placeholder: 'Olá Carlos, gostaria de...',
        submit: 'Enviar Mensagem',
      },
    },
  },

  en: {
    nav: {
      journey: 'Journey',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Carlos Eduardo Corrêa',
      handle: 'caducrs',
      subtitle: 'Full Stack Developer | C# · .NET | React · TypeScript',
      bio: 'I build modern web applications focused on performance and scalability — from .NET backends to well-structured React interfaces.',
      cta_projects: 'View Projects',
      cta_contact: 'Contact',
      scroll: 'Scroll',
      metrics: [
        { value: '1+', label: 'Years of\nExperience' },
        { value: '10+', label: 'Projects\nDelivered' },
        { value: 'C#', label: 'Main\nStack' },
      ],
      languages: [
        { lang: 'Português', level: 'Native', code: 'pt' },
        { lang: 'English', level: 'Intermediate', code: 'en' },
      ],
      terminal: {
        filename: '~/caducrs/developer.py',
        code: [
          'class Developer:',
          '    name       = "Carlos Eduardo Corrêa"',
          '    handle     = "caducrs"',
          '    location   = "Mato Grosso, Brazil"',
          '    role       = "Full Stack Developer"',
          '    experience = "1+ years"',
          '    stack = {',
          '        "backend":  ["C#", ".NET", "Java", "Golang", "PHP"],',
          '        "frontend": ["React", "TypeScript", "Next.js"],',
          '        "database": ["SQL Server", "PostgreSQL", "MySQL"],',
          '        "devops":   ["Docker", "AWS", "CI/CD"],',
          '    }',
          '    education = "Computer Science (ongoing)"',
        ],
      },
    },
    journey: {
      title: 'Journey',
      experiences: [
        {
          role: 'Software Developer Analyst',
          company: 'Agenda Assessoria — CODES Software Factory',
          period: '2025 – Present',
          type: 'Hybrid',
          description:
            'Working across New Requirements (NR) and Incident (BUG) ecosystems. Responsible for analyzing demands, proposing technical solutions, and implementing continuous improvements in enterprise systems.',
          tech: ['C#', 'SQL Server', '.NET', 'Code Review', 'AWS'],
        },
      ],
    },
    skills: {
      title: 'Skills & Technologies',
    },
    projects: {
      title: 'Featured Projects',
      live: 'Live site',
      repo: 'Repository',
    },
    contact: {
      title: "Let's Talk",
      subtitle:
        "I'm always open to new opportunities, interesting projects, or creative collaborations.",
      email_label: 'Email',
      email_response: 'Response time: ~24 hours',
      location_label: 'Location',
      location_value: 'Mato Grosso, Brazil',
      location_note: 'Available for remote work',
      social_label: 'Social Networks',
      form: {
        name: 'Full Name',
        name_placeholder: 'Your name',
        email: 'Email',
        email_placeholder: 'you@example.com',
        subject: 'Subject',
        subject_placeholder: 'Project opportunity',
        message: 'Message',
        message_placeholder: 'Hi Carlos, I would like to...',
        submit: 'Send Message',
      },
    },
  },
} as const;

export type Content = typeof content.pt;
