/* Daniel Camargo Moreira — Language switcher (English / Português / Español)
   How it works:
   - Every translatable element in index.html has data-i18n="key" (its text)
     or data-i18n-attr="attribute:key" (e.g. alt or aria-label).
   - The English text is read from the page itself, so English never needs
     to be written twice. Only Portuguese and Spanish are stored below.
   - The chosen language is remembered in localStorage.
   - script.js uses I18N.t('key') for messages it creates (form errors etc.). */

const TRANSLATIONS = {
  /* ---------------- Português (Brasil) ---------------- */
  pt: {
    'skip': 'Pular para o conteúdo principal',
    'nav.label': 'Principal',
    'nav.logo': 'Daniel Camargo Moreira, voltar ao topo',
    'nav.about': 'Sobre',
    'nav.education': 'Formação',
    'nav.modules': 'Módulos',
    'nav.projects': 'Projetos',
    'nav.skills': 'Habilidades',
    'nav.experience': 'Experiência',
    'nav.interests': 'Interesses',
    'nav.certifications': 'Certificações',
    'nav.contact': 'Contato',
    'lang.label': 'Idioma',

    'hero.role': 'Estudante de Computação | Futuro profissional de TI e Cibersegurança',
    'hero.lead': 'Estudante do BSc (Hons) Computing na Bath Spa University, com aulas na GBS Stratford, em Londres. Desenvolvo habilidades práticas em programação, gestão de bancos de dados e desenvolvimento web, com um interesse crescente em cibersegurança, inteligência artificial e infraestrutura de TI.',
    'hero.projects': 'Ver meus projetos',
    'hero.cv': 'Baixar currículo',
    'hero.cvNote': '(PDF, em inglês)',
    'hero.alt': 'Retrato de Daniel Camargo Moreira',
    'stats.start': 'Início da jornada acadêmica',
    'stats.levelValue': 'Level 4',
    'stats.level': 'Etapa acadêmica atual',
    'stats.disciplines': 'Áreas técnicas',

    'about.title': 'Sobre mim',
    'about.p1': 'Sou estudante de Computação na Bath Spa University, com aulas na Global Banking School, em Stratford, Londres. Minha jornada acadêmica começou em 2025 com o Integrated Foundation Year, e em 2026 avancei para o Level 4.',
    'about.p2': 'Os estudos me deram conhecimento prático de programação em Python, sistemas de bancos de dados relacionais, desenvolvimento web front-end e resolução de problemas computacionais.',
    'about.p3': 'Além dos estudos, tenho experiência prática com instalação do Windows, configuração de drivers, upgrades de hardware (SSD, HDD, RAM e CPU), instalação de software e solução de problemas em computadores. Anos de trabalho em ambientes dinâmicos e de grande responsabilidade também me ensinaram a apoiar as pessoas com calma, confiabilidade e profissionalismo.',
    'about.p4': 'Tenho interesse especial em cibersegurança, inteligência artificial, automação e infraestrutura de TI. Gosto de explorar como a tecnologia pode resolver problemas reais e melhorar a forma como pessoas e organizações trabalham.',
    'about.p5': 'Minha meta é construir uma carreira de sucesso no setor de tecnologia, continuando a desenvolver meu conhecimento técnico, minha experiência prática e minhas habilidades profissionais.',
    'facts.course': 'Curso',
    'facts.university': 'Universidade',
    'facts.stage': 'Etapa atual',
    'facts.stageValue': 'Level 4 (primeiro ano)',
    'facts.location': 'Localização',
    'facts.locationValue': 'Londres, Reino Unido',
    'facts.languages': 'Idiomas',
    'facts.languagesValue': 'Inglês, português, espanhol',
    'facts.seeking': 'Busco',
    'facts.seekingValue': 'Vagas de Junior IT Support / Helpdesk',

    'edu.title': 'Jornada acadêmica',
    'edu.lead': 'BSc (Hons) Computing with Integrated Foundation Year — Bath Spa University, oferecido na GBS Stratford.',
    'edu.l3': 'Foundation Year — Level 3',
    'edu.l3When': '2025–2026 · 6 módulos · 120 créditos',
    'edu.l3Text': 'Uma base sólida em princípios de computação, tecnologias digitais, pesquisa acadêmica, pensamento crítico, desenvolvimento profissional e empregabilidade, como preparação para o Level 4.',
    'edu.l4': 'Primeiro ano — Level 4',
    'edu.l4Text': 'Programação, sistemas de bancos de dados, desenvolvimento web e design centrado no usuário.',
    'edu.l5': 'Segundo ano — Level 5',
    'edu.l5When': '2027–2028 · Previsto',
    'edu.l6': 'Último ano — Level 6',
    'edu.l6When': '2028–2029 · Previsto',
    'edu.grad': 'Formatura em BSc (Hons) Computing',
    'edu.gradWhen': '2029 · Previsto',
    'edu.note': 'As datas futuras são estimativas e dependem do calendário acadêmico oficial da GBS.',
    'badge.completed': 'Concluído',
    'badge.inProgress': 'Em andamento',
    'badge.upcoming': 'A seguir',
    'badge.goal': 'Meta',
    'badge.studied': 'Cursado',

    'mod.title': 'Módulos acadêmicos',
    'mod.lead': 'O que já estudei e o que vem a seguir. Os nomes dos módulos aparecem em inglês, como no currículo oficial.',
    'mod.l4': 'Level 4 — Primeiro ano',
    'mod.dbTopics': 'SQL, MySQL, ERDs, normalização',
    'mod.sdg': 'Objetivos de Desenvolvimento Sustentável da ONU',
    'mod.l3': 'Foundation Year — Level 3',
    'mod.l3Meta': '2025–2026 · 6 módulos · 120 créditos · Concluído',
    'mod.prmf000': 'Técnicas de estudo, aprendizagem independente, gestão do tempo, pesquisa acadêmica e preparação para a graduação.',
    'mod.prmf001': 'Escrita acadêmica, pensamento crítico, pesquisa e referências, com ênfase em integridade acadêmica e preparação para avaliações.',
    'mod.cpuf100': 'Letramento digital, tecnologias de comunicação, consciência sobre cibersegurança, cidadania digital e colaboração online. Projeto: Digital Communication and Crisis Management na Fly-Tech.',
    'mod.cpuf101': 'Hardware e software, sistemas operacionais, pensamento computacional e resolução de problemas técnicos.',
    'mod.prmf004': 'Autoavaliação, plano de desenvolvimento pessoal, exploração de carreira, habilidades transferíveis e aprendizagem reflexiva.',
    'mod.prmf005': 'Empregabilidade, comunicação profissional, elaboração de currículo, preparação para entrevistas e ética no trabalho. Projeto: pesquisa de carreira rumo à função de Cybersecurity Analyst.',

    'proj.title': 'Projetos em destaque',
    'proj.lead': 'Projetos acadêmicos que mostram como abordo problemas reais, do planejamento à implementação.',
    'proj.features': 'Recursos técnicos',
    'proj.tech': 'Tecnologias',
    'proj.demo': 'Ver site',
    'proj.code': 'Código-fonte',
    'proj.algorithms': 'Algoritmos',
    'proj.p1Alt': 'Página inicial do site Curitiba City Guide, com o banner Discover Curitiba, destaques e atrações imperdíveis',
    'proj.p1Text': 'Um site de turismo responsivo que apresenta atrações, pontos culturais e informações para visitantes de Curitiba, no Brasil.',
    'proj.p1f1': 'Design responsivo',
    'proj.p1f2': 'Listagem dinâmica de atrações',
    'proj.p1f3': 'Mapas interativos',
    'proj.p1f4': 'HTML semântico',
    'proj.p1f5': 'Acessibilidade e testes com Lighthouse',
    'proj.p1f6': 'Otimização de imagens',
    'proj.p2Alt': 'Diagrama ER do Crownfield Hospital com pacientes, clínicos, consultas e prescrições, ao lado do MySQL Workbench executando o script do esquema com sucesso',
    'proj.p2Text': 'Um projeto acadêmico em grupo voltado ao planejamento e à implementação de um banco de dados relacional para uma organização de saúde.',
    'proj.p2f1': 'Diagramas Entidade-Relacionamento',
    'proj.p2f2': 'Normalização de banco de dados (1FN, 2FN, 3FN)',
    'proj.p2f3': 'Chaves primárias e estrangeiras',
    'proj.p2f4': 'Consultas SQL e joins',
    'proj.p2f5': 'Integridade dos dados',
    'proj.p2f6': 'Implementação de banco de dados relacional',
    'proj.p3Alt': 'Código Python do jogo Wordle no VS Code, com funções que verificam o tamanho do palpite e a resposta correta',
    'proj.p3Text': 'Uma coleção de exercícios acadêmicos de programação que resolvem cenários práticos de negócios, como clínicas veterinárias, planos de academia e sistemas de avaliação de cinema.',
    'proj.p3f1': 'Funções e parâmetros',
    'proj.p3f2': 'Estruturas condicionais',
    'proj.p3f3': 'Loops for e while',
    'proj.p3f4': 'Listas, tuplas e dicionários',
    'proj.p3f5': 'Validação de entradas',
    'proj.p3f6': 'Resolução de problemas computacionais',
    'newTab': '(abre em uma nova aba)',

    'skills.title': 'Habilidades técnicas',
    'skills.lead': 'Habilidades desenvolvidas ao longo do curso até agora.',
    'skills.prog': 'Programação',
    'skills.problem': 'Resolução de problemas',
    'skills.web': 'Desenvolvimento web',
    'skills.db': 'Bancos de dados',
    'skills.normalisation': 'Normalização',
    'skills.tools': 'Ferramentas de desenvolvimento',
    'skills.os': 'Sistemas operacionais',
    'skills.it': 'Suporte de TI e hardware',
    'skills.it1': 'Instalação e configuração do Windows',
    'skills.it2': 'Instalação de drivers',
    'skills.it3': 'Upgrades de hardware (SSD, HDD, RAM, CPU)',
    'skills.it4': 'Instalação de software',
    'skills.it5': 'Manutenção e diagnóstico de PCs',
    'skills.it6': 'Solução de problemas',
    'skills.it7': 'Noções básicas de redes',
    'skills.prod': 'Ferramentas de produtividade',
    'skills.media': 'Edição básica de vídeo e imagem',
    'skills.quality': 'Qualidade web',
    'skills.a11y': 'Acessibilidade',
    'skills.responsive': 'Design responsivo',

    'exp.title': 'Experiência profissional',
    'exp.j1When': 'Abril de 2020 – atual',
    'exp.j1Title': 'Bank Ward Technician / Domestic Assistant',
    'exp.j1b1': 'Trabalho em um ambiente dinâmico e de grande responsabilidade, apoiando a equipe e os pacientes.',
    'exp.j1b2': 'Sigo procedimentos rigorosos, organizo as tarefas com eficiência e garanto a continuidade do serviço.',
    'exp.j1b3': 'Ajudo colegas e atendo solicitações com calma e profissionalismo.',
    'exp.j2When': 'Julho de 2017 – março de 2020',
    'exp.j2Title': 'Mobile Cleaner',
    'exp.j2b1': 'Trabalhei em vários locais, seguindo cronogramas e padrões de serviço.',
    'exp.j2b2': 'Desenvolvi confiabilidade, gestão do tempo e atenção aos detalhes.',
    'soft.title': 'Habilidades transferíveis',
    'soft.s1': 'Atendimento',
    'soft.s1Text': 'Apoio à equipe e aos pacientes com calma e profissionalismo em ambiente hospitalar.',
    'soft.s2': 'Comunicação',
    'soft.s2Text': 'Comunicação clara em inglês, português e espanhol.',
    'soft.s3': 'Trabalho em equipe',
    'soft.s3Text': 'Trabalho com colegas em tarefas compartilhadas e em projetos de grupo, como o banco de dados do hospital.',
    'soft.s4': 'Gestão do tempo e organização',
    'soft.s4Text': 'Organização de tarefas entre locais e horários, mantendo os padrões de serviço.',
    'soft.s5': 'Trabalho sob pressão',
    'soft.s5Text': 'Cumprimento de procedimentos rigorosos em ambientes dinâmicos e de grande responsabilidade.',
    'soft.s6': 'Resolução de problemas',
    'soft.s6Text': 'Divido os problemas em etapas claras e testáveis.',

    'int.title': 'Interesses profissionais',
    'int.lead': 'Áreas em que estou me desenvolvendo — o que quero aprender a seguir, além do que já sei.',
    'int.i1': 'Cibersegurança',
    'int.i1Text': 'Segurança de redes, segurança da informação e defesa cibernética.',
    'int.i2': 'Inteligência artificial',
    'int.i2Text': 'Arquitetura de IA, sistemas inteligentes e automação.',
    'int.i3': 'Infraestrutura e suporte de TI',
    'int.i3Text': 'Solução de problemas técnicos, administração de sistemas e redes.',
    'int.i4': 'Desenvolvimento full-stack',
    'int.i4Text': 'Desenvolvimento front-end e back-end, APIs e integração com bancos de dados.',

    'cert.title': 'Certificações',
    'cert.empty': 'Ainda não há certificações.',
    'cert.text': 'Certificados acadêmicos e de tecnologia verificados aparecerão aqui à medida que eu os concluir.',

    'contact.title': 'Vamos conversar',
    'contact.social': 'Redes sociais',
    'contact.lead': 'Aberto a vagas de Junior IT Support e Helpdesk, estágios, placements e colaboração em projetos.',
    'form.demo': 'Formulário de demonstração: as mensagens são verificadas aqui, mas ainda não são enviadas. Por enquanto, escreva diretamente para o meu e-mail.',
    'form.name': 'Nome',
    'form.subject': 'Assunto',
    'form.message': 'Mensagem',
    'form.submit': 'Verificar e enviar',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.top': 'Voltar ao topo ↑',
    'toTop.label': 'Voltar ao topo',

    /* Messages created by script.js */
    'js.menu': 'Menu',
    'js.close': 'Fechar',
    'js.dark': 'Escuro',
    'js.light': 'Claro',
    'js.toDark': 'Mudar para o tema escuro',
    'js.toLight': 'Mudar para o tema claro',
    'js.errName': 'Digite o seu nome.',
    'js.errEmailEmpty': 'Digite o seu e-mail.',
    'js.errEmail': 'Digite um e-mail válido.',
    'js.errMsg': 'Escreva uma mensagem com pelo menos 10 caracteres.',
    'js.fix': 'Corrija os campos destacados.',
    'js.thanks': 'Obrigado, {name}. Sua mensagem passou em todas as verificações, mas este é um formulário de demonstração e ela não foi enviada. Entre em contato pelo meu e-mail.'
  },

  /* ---------------- Español ---------------- */
  es: {
    'skip': 'Saltar al contenido principal',
    'nav.label': 'Principal',
    'nav.logo': 'Daniel Camargo Moreira, volver al inicio',
    'nav.about': 'Sobre mí',
    'nav.education': 'Formación',
    'nav.modules': 'Módulos',
    'nav.projects': 'Proyectos',
    'nav.skills': 'Habilidades',
    'nav.experience': 'Experiencia',
    'nav.interests': 'Intereses',
    'nav.certifications': 'Certificaciones',
    'nav.contact': 'Contacto',
    'lang.label': 'Idioma',

    'hero.role': 'Estudiante de Informática | Futuro profesional de TI y Ciberseguridad',
    'hero.lead': 'Estudiante del BSc (Hons) Computing en Bath Spa University, con clases en GBS Stratford, Londres. Desarrollo habilidades prácticas en programación, gestión de bases de datos y desarrollo web, con un interés creciente en ciberseguridad, inteligencia artificial e infraestructura de TI.',
    'hero.projects': 'Ver mis proyectos',
    'hero.cv': 'Descargar CV',
    'hero.cvNote': '(PDF, en inglés)',
    'hero.alt': 'Retrato de Daniel Camargo Moreira',
    'stats.start': 'Inicio de la trayectoria académica',
    'stats.levelValue': 'Level 4',
    'stats.level': 'Etapa académica actual',
    'stats.disciplines': 'Áreas técnicas',

    'about.title': 'Sobre mí',
    'about.p1': 'Soy estudiante de Informática en Bath Spa University, con clases en Global Banking School, en Stratford, Londres. Mi trayectoria académica comenzó en 2025 con el Integrated Foundation Year, y en 2026 pasé al Level 4.',
    'about.p2': 'Mis estudios me han dado conocimientos prácticos de programación en Python, sistemas de bases de datos relacionales, desarrollo web front-end y resolución de problemas computacionales.',
    'about.p3': 'Además de mis estudios, tengo experiencia práctica en la instalación de Windows, la configuración de controladores, la mejora de hardware (SSD, HDD, RAM y CPU), la instalación de software y la resolución de problemas en ordenadores. Años de trabajo en entornos dinámicos y de gran responsabilidad también me han enseñado a ayudar a las personas con calma, fiabilidad y profesionalidad.',
    'about.p4': 'Me interesan especialmente la ciberseguridad, la inteligencia artificial, la automatización y la infraestructura de TI. Disfruto explorando cómo la tecnología puede resolver problemas reales y mejorar la forma en que trabajan las personas y las organizaciones.',
    'about.p5': 'Mi objetivo es construir una carrera de éxito en el sector tecnológico, mientras sigo desarrollando mis conocimientos técnicos, mi experiencia práctica y mis habilidades profesionales.',
    'facts.course': 'Carrera',
    'facts.university': 'Universidad',
    'facts.stage': 'Etapa actual',
    'facts.stageValue': 'Level 4 (primer año)',
    'facts.location': 'Ubicación',
    'facts.locationValue': 'Londres, Reino Unido',
    'facts.languages': 'Idiomas',
    'facts.languagesValue': 'Inglés, portugués, español',
    'facts.seeking': 'Busco',
    'facts.seekingValue': 'Puestos de Junior IT Support / Helpdesk',

    'edu.title': 'Trayectoria académica',
    'edu.lead': 'BSc (Hons) Computing with Integrated Foundation Year — Bath Spa University, impartido en GBS Stratford.',
    'edu.l3': 'Foundation Year — Level 3',
    'edu.l3When': '2025–2026 · 6 módulos · 120 créditos',
    'edu.l3Text': 'Una base sólida en principios de informática, tecnologías digitales, investigación académica, pensamiento crítico, desarrollo profesional y empleabilidad, como preparación para el Level 4.',
    'edu.l4': 'Primer año — Level 4',
    'edu.l4Text': 'Programación, sistemas de bases de datos, desarrollo web y diseño centrado en el usuario.',
    'edu.l5': 'Segundo año — Level 5',
    'edu.l5When': '2027–2028 · Previsto',
    'edu.l6': 'Último año — Level 6',
    'edu.l6When': '2028–2029 · Previsto',
    'edu.grad': 'Graduación en BSc (Hons) Computing',
    'edu.gradWhen': '2029 · Previsto',
    'edu.note': 'Las fechas futuras son estimaciones y dependen del calendario académico oficial de GBS.',
    'badge.completed': 'Completado',
    'badge.inProgress': 'En curso',
    'badge.upcoming': 'Próximo',
    'badge.goal': 'Meta',
    'badge.studied': 'Cursado',

    'mod.title': 'Módulos académicos',
    'mod.lead': 'Lo que he estudiado hasta ahora y lo que viene. Los nombres de los módulos aparecen en inglés, como en el plan de estudios oficial.',
    'mod.l4': 'Level 4 — Primer año',
    'mod.dbTopics': 'SQL, MySQL, diagramas ER, normalización',
    'mod.sdg': 'Objetivos de Desarrollo Sostenible de la ONU',
    'mod.l3': 'Foundation Year — Level 3',
    'mod.l3Meta': '2025–2026 · 6 módulos · 120 créditos · Completado',
    'mod.prmf000': 'Técnicas de estudio, aprendizaje autónomo, gestión del tiempo, investigación académica y preparación para el grado.',
    'mod.prmf001': 'Escritura académica, pensamiento crítico, investigación y citación, con énfasis en la integridad académica y la preparación para las evaluaciones.',
    'mod.cpuf100': 'Alfabetización digital, tecnologías de la comunicación, conciencia sobre ciberseguridad, ciudadanía digital y colaboración en línea. Proyecto: Digital Communication and Crisis Management en Fly-Tech.',
    'mod.cpuf101': 'Hardware y software, sistemas operativos, pensamiento computacional y resolución de problemas técnicos.',
    'mod.prmf004': 'Autoevaluación, plan de desarrollo personal, exploración profesional, habilidades transferibles y aprendizaje reflexivo.',
    'mod.prmf005': 'Empleabilidad, comunicación profesional, redacción del CV, preparación de entrevistas y ética laboral. Proyecto: investigación profesional para llegar a ser Cybersecurity Analyst.',

    'proj.title': 'Proyectos destacados',
    'proj.lead': 'Proyectos académicos que muestran cómo abordo problemas reales, desde el diseño hasta la implementación.',
    'proj.features': 'Características técnicas',
    'proj.tech': 'Tecnologías',
    'proj.demo': 'Ver sitio',
    'proj.code': 'Código fuente',
    'proj.algorithms': 'Algoritmos',
    'proj.p1Alt': 'Página de inicio del sitio Curitiba City Guide, con el banner Discover Curitiba, lo más destacado y las atracciones imprescindibles',
    'proj.p1Text': 'Un sitio web de turismo adaptable que presenta atracciones, lugares culturales e información para visitantes de Curitiba, Brasil.',
    'proj.p1f1': 'Diseño web adaptable',
    'proj.p1f2': 'Listado dinámico de atracciones',
    'proj.p1f3': 'Mapas interactivos',
    'proj.p1f4': 'HTML semántico',
    'proj.p1f5': 'Accesibilidad y pruebas con Lighthouse',
    'proj.p1f6': 'Optimización de imágenes',
    'proj.p2Alt': 'Diagrama entidad-relación del Crownfield Hospital con pacientes, clínicos, citas y recetas, junto a MySQL Workbench ejecutando con éxito el script del esquema',
    'proj.p2Text': 'Un proyecto académico en grupo centrado en el diseño y la implementación de una base de datos relacional para una organización sanitaria.',
    'proj.p2f1': 'Diagramas entidad-relación',
    'proj.p2f2': 'Normalización de bases de datos (1FN, 2FN, 3FN)',
    'proj.p2f3': 'Claves primarias y foráneas',
    'proj.p2f4': 'Consultas SQL y joins',
    'proj.p2f5': 'Integridad de los datos',
    'proj.p2f6': 'Implementación de una base de datos relacional',
    'proj.p3Alt': 'Código Python del juego Wordle en VS Code, con funciones que comprueban la longitud del intento y la respuesta correcta',
    'proj.p3Text': 'Una colección de ejercicios académicos de programación que resuelven escenarios prácticos de negocio, como clínicas veterinarias, cuotas de gimnasio y sistemas de valoración de cine.',
    'proj.p3f1': 'Funciones y parámetros',
    'proj.p3f2': 'Estructuras condicionales',
    'proj.p3f3': 'Bucles for y while',
    'proj.p3f4': 'Listas, tuplas y diccionarios',
    'proj.p3f5': 'Validación de entradas',
    'proj.p3f6': 'Resolución de problemas computacionales',
    'newTab': '(se abre en una nueva pestaña)',

    'skills.title': 'Habilidades técnicas',
    'skills.lead': 'Habilidades desarrolladas a lo largo de mis estudios hasta ahora.',
    'skills.prog': 'Programación',
    'skills.problem': 'Resolución de problemas',
    'skills.web': 'Desarrollo web',
    'skills.db': 'Bases de datos',
    'skills.normalisation': 'Normalización',
    'skills.tools': 'Herramientas de desarrollo',
    'skills.os': 'Sistemas operativos',
    'skills.it': 'Soporte de TI y hardware',
    'skills.it1': 'Instalación y configuración de Windows',
    'skills.it2': 'Instalación de controladores',
    'skills.it3': 'Mejoras de hardware (SSD, HDD, RAM, CPU)',
    'skills.it4': 'Instalación de software',
    'skills.it5': 'Mantenimiento y diagnóstico de PC',
    'skills.it6': 'Resolución de incidencias',
    'skills.it7': 'Nociones básicas de redes',
    'skills.prod': 'Herramientas de productividad',
    'skills.media': 'Edición básica de vídeo e imagen',
    'skills.quality': 'Calidad web',
    'skills.a11y': 'Accesibilidad',
    'skills.responsive': 'Diseño adaptable',

    'exp.title': 'Experiencia profesional',
    'exp.j1When': 'Abril de 2020 – actualidad',
    'exp.j1Title': 'Bank Ward Technician / Domestic Assistant',
    'exp.j1b1': 'Trabajo en un entorno dinámico y de gran responsabilidad, apoyando al personal y a los pacientes.',
    'exp.j1b2': 'Sigo procedimientos estrictos, gestiono las tareas con eficiencia y garantizo la continuidad del servicio.',
    'exp.j1b3': 'Ayudo a mis compañeros y atiendo solicitudes con calma y profesionalidad.',
    'exp.j2When': 'Julio de 2017 – marzo de 2020',
    'exp.j2Title': 'Mobile Cleaner',
    'exp.j2b1': 'Trabajé en varios centros, siguiendo horarios y estándares de servicio.',
    'exp.j2b2': 'Desarrollé fiabilidad, gestión del tiempo y atención al detalle.',
    'soft.title': 'Habilidades transferibles',
    'soft.s1': 'Atención al cliente',
    'soft.s1Text': 'Apoyo al personal y a los pacientes con calma y profesionalidad en un entorno hospitalario.',
    'soft.s2': 'Comunicación',
    'soft.s2Text': 'Comunicación clara en inglés, portugués y español.',
    'soft.s3': 'Trabajo en equipo',
    'soft.s3Text': 'Colaboración con compañeros en tareas compartidas y en proyectos de grupo, como la base de datos del hospital.',
    'soft.s4': 'Gestión del tiempo y organización',
    'soft.s4Text': 'Gestión de tareas entre distintos centros y horarios, manteniendo los estándares de servicio.',
    'soft.s5': 'Trabajo bajo presión',
    'soft.s5Text': 'Cumplimiento de procedimientos estrictos en entornos dinámicos y de gran responsabilidad.',
    'soft.s6': 'Resolución de problemas',
    'soft.s6Text': 'Divido los problemas en pasos claros y comprobables.',

    'int.title': 'Intereses profesionales',
    'int.lead': 'Áreas en las que me estoy formando: lo que quiero aprender a continuación, más allá de lo que ya sé.',
    'int.i1': 'Ciberseguridad',
    'int.i1Text': 'Seguridad de redes, seguridad de la información y ciberdefensa.',
    'int.i2': 'Inteligencia artificial',
    'int.i2Text': 'Arquitectura de IA, sistemas inteligentes y automatización.',
    'int.i3': 'Infraestructura y soporte de TI',
    'int.i3Text': 'Resolución de incidencias técnicas, administración de sistemas y redes.',
    'int.i4': 'Desarrollo full-stack',
    'int.i4Text': 'Desarrollo front-end y back-end, API e integración con bases de datos.',

    'cert.title': 'Certificaciones',
    'cert.empty': 'Todavía no hay certificaciones.',
    'cert.text': 'Los certificados académicos y tecnológicos verificados aparecerán aquí a medida que los obtenga.',

    'contact.title': 'Hablemos',
    'contact.social': 'Redes sociales',
    'contact.lead': 'Abierto a puestos de Junior IT Support y Helpdesk, prácticas, placements y colaboración en proyectos.',
    'form.demo': 'Formulario de demostración: los mensajes se comprueban aquí, pero todavía no se envían. Por ahora, escríbeme directamente por correo electrónico.',
    'form.name': 'Nombre',
    'form.subject': 'Asunto',
    'form.message': 'Mensaje',
    'form.submit': 'Comprobar y enviar',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.top': 'Volver arriba ↑',
    'toTop.label': 'Volver arriba',

    /* Messages created by script.js */
    'js.menu': 'Menú',
    'js.close': 'Cerrar',
    'js.dark': 'Oscuro',
    'js.light': 'Claro',
    'js.toDark': 'Cambiar al tema oscuro',
    'js.toLight': 'Cambiar al tema claro',
    'js.errName': 'Escribe tu nombre.',
    'js.errEmailEmpty': 'Escribe tu correo electrónico.',
    'js.errEmail': 'Escribe un correo electrónico válido.',
    'js.errMsg': 'Escribe un mensaje de al menos 10 caracteres.',
    'js.fix': 'Corrige los campos marcados.',
    'js.thanks': 'Gracias, {name}. Tu mensaje ha superado todas las comprobaciones, pero este es un formulario de demostración y no se ha enviado. Por favor, escríbeme por correo electrónico.'
  }
};

/* English versions of the messages created by script.js */
const JS_ENGLISH = {
  'js.menu': 'Menu',
  'js.close': 'Close',
  'js.dark': 'Dark',
  'js.light': 'Light',
  'js.toDark': 'Switch to dark theme',
  'js.toLight': 'Switch to light theme',
  'js.errName': 'Please enter your name.',
  'js.errEmailEmpty': 'Please enter your email address.',
  'js.errEmail': 'Please enter a valid email address.',
  'js.errMsg': 'Please write a message of at least 10 characters.',
  'js.fix': 'Please correct the highlighted fields.',
  'js.thanks': 'Thank you, {name}. Your message passed all checks, but this is a demonstration form and it has not been sent. Please contact me by email.'
};

const I18N = (() => {
  const HTML_LANG = { en: 'en-GB', pt: 'pt-BR', es: 'es' };
  const english = { ...JS_ENGLISH };
  const listeners = [];
  let current = 'en';

  /* Read the English text from the page once, before anything is translated */
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    english[el.dataset.i18n] = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      english[key] = el.getAttribute(attr);
    });
  });

  function t(key, values) {
    const dict = current === 'en' ? english : TRANSLATIONS[current];
    let text = (dict && dict[key] !== undefined) ? dict[key] : english[key];
    if (values) Object.keys(values).forEach((k) => { text = text.replace('{' + k + '}', values[k]); });
    return text;
  }

  function apply(lang) {
    current = (lang === 'pt' || lang === 'es') ? lang : 'en';
    document.documentElement.lang = HTML_LANG[current];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(key));
      });
    });
    document.querySelectorAll('.lang-switch [data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === current));
    });

    try { localStorage.setItem('lang', current); } catch (e) { /* storage unavailable */ }
    listeners.forEach((fn) => fn(current));
  }

  document.querySelectorAll('.lang-switch [data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => apply(btn.dataset.lang));
  });

  /* Start with the saved choice; otherwise English */
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* storage unavailable */ }
  if (saved && saved !== 'en') apply(saved);

  return {
    t,
    get lang() { return current; },
    onChange(fn) { listeners.push(fn); }
  };
})();
