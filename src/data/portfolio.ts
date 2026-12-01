export interface Project {
  title: string
  description: string
  tags: string[]
  repoUrl: string
  liveUrl?: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface ContactInfo {
  email: string
  phone?: string
}

export const personal = {
  name: "Francisco Rafael Pires",
  role: "Desenvolvedor Full Stack",
  bio: "Desenvolvedor apaixonado por tecnologia, focado em construir aplicações web modernas e escaláveis.",
  avatarUrl: "",
}

export const projects: Project[] = [
  {
    title: "Geomash",
    description: "Projeto do 5º semestre - aplicação desenvolvida para a Tecsys para planejar a cobertura de radiofrequência em redes de distribuição de energia e recomendar locais para instalação de gateways.",
    tags: ["Flutter", "Dart", "TypeScript", "Node.js", "Python", "PostgreSQL", "PostGIS"],
    repoUrl: "https://github.com/Equipe-Beavers/API-5-Sem-Tecsys",
  },
  {
    title: "GeneSys",
    description: "Projeto do 4º semestre - sistema IoT de gerenciamento de estações meteorológicas.",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
    repoUrl: "https://github.com/GeneSys-fatec/API-4DSM",
  },
  {
    title: "SideQuest",
    description: "Projeto do 3º semestre - plataforma de side quests e gamificação.",
    tags: ["React", "TypeScript", "Spring Boot", "Java", "MongoDB"],
    repoUrl: "https://github.com/Syntax-Fatec-SJC/SideQuest",
  },
  {
    title: "Orbis",
    description: "Projeto do 2º semestre - API para gerenciamento de dados.",
    tags: ["React", "TypeScript", "Node.js", "MySQL"],
    repoUrl: "https://github.com/ORBIS-2DSM-API/orbis-main",
  },
  {
    title: "Byte Team API",
    description: "Projeto do 1º semestre - primeira API desenvolvida na faculdade.",
    tags: ["Python", "Flask", "Node.js", "MySQL"],
    repoUrl: "https://github.com/Byte-Team-Fatec/Byte_Team-API-1",
  },
]

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/franciscorafaelpires",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/francisco-rafael-pires/",
    icon: "linkedin",
  },
  {
    name: "Email",
    url: "mailto:franciscorafaelpires@gmail.com",
    icon: "email",
  },
]
