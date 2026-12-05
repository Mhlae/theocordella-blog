export interface Project {
  key: number;
  technologies: string;
  url: string | null;
  github: boolean;
  currentSite?: boolean;
}

export const projects: Project[] = [
  // 1º — ARA
  {
    key: 7,
    technologies: 'IA · React · Node.js',
    url: 'https://ara.app.br',
    github: false,
  },
  // 2º — Sistema para Escola de Taekwondo
  {
    key: 6,
    technologies: 'React · JavaScript',
    url: 'https://aftkd.vercel.app',
    github: false,
  },
  // 3º — Portfólio Pessoal
  {
    key: 0,
    technologies: 'Angular · TypeScript · SCSS',
    url: 'https://theocordella.com.br',
    github: false,
    currentSite: true,
  },
  // 4º — Shirley Semijoias
  {
    key: 3,
    technologies: 'React · JavaScript',
    url: 'https://shirleysemijoias.vercel.app',
    github: false,
  },
  // 5º — OnyxStack
  {
    key: 4,
    technologies: 'React · JavaScript',
    url: 'https://onyxstack.theocordella.com.br',
    github: false,
  },
  // 6º — To-Do List Full Stack
  {
    key: 1,
    technologies: 'Node.js · Express · MySQL · Docker',
    url: 'https://github.com/mhlae/todolist-fullstack',
    github: true,
  },
  // 7º — Sistema de Cadastro de Clientes
  {
    key: 2,
    technologies: 'Node.js · Express · SQLite · React',
    url: 'https://github.com/mhlae/cadastro-clientes',
    github: true,
  },
  // 8º — Nextcloud em Docker (HomeLab)
  {
    key: 5,
    technologies: 'Docker · Linux',
    url: null,
    github: false,
  },
];
