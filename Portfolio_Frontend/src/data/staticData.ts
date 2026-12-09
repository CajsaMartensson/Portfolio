import type {
  EducationDto,
  ExperienceDto,
  ProfileInfoDto,
  ProjectDto,
} from '../types/portfolio'

export const profile: ProfileInfoDto = {
  id: 1,
  fullName: 'Cajsa Mårtensson',
  title: 'Systemutvecklare .NET Student',
  bio: 'Studerar till systemutvecklare med inriktning .NET på Campus Varberg och söker LIA. Har tidigare bakgrund som sjuksköterska på akuten och brinner för kombinationen av problemlösning och att bygga robusta system som gör verklig nytta.',
  email: 'cajsa.maartensson@gmail.com',
  location: 'Varberg, Sverige',
  linkedInUrl: 'https://linkedin.com/in/cajsa-mårtensson',
  gitHubUrl: 'https://github.com/CajsaMartensson',
  liaPeriod1: 'v. 45 2026 – v. 7 2027',
  liaPeriod2: 'v. 8 2027 – v. 17 2027',
}

export const projects: ProjectDto[] = [
  {
    id: 1,
    title: 'Ninja Scientists',
    shortDescription:
      'Fullstackprojekt utvecklat som ett agilt grupparbete med fokus på teamarbete och versionshantering. Byggt med C#, TypeScript och React, och driftsatt i Azure.',
    fullDescription:
      'Fullstackprojekt utvecklat som ett agilt grupparbete med fokus på teamarbete och versionshantering. Byggt med C#, TypeScript och React, och driftsatt i Azure.',
    technologies: 'C#, .NET, TypeScript, React, Azure, SQL Server, Git',
    gitHubUrl: 'https://github.com/RocketMaster404/ninja_scientists_frontend',
    liveUrl: null,
    imageUrl: null,
    isFeatured: true,
  },
  {
    id: 2,
    title: 'GymLog',
    shortDescription:
      'Mobilapp för att logga träningspass och följa min progression över tid. Byggd med React Native och Expo, med ett C#-API, Entity Framework och SQLite för lagring.',
    fullDescription:
      'Mobilapp för att logga träningspass och följa min progression över tid. Byggd med React Native och Expo, med ett C#-API, Entity Framework och SQLite för lagring.',
    technologies: 'React Native, Expo, TypeScript, C#, .NET, Entity Framework, SQLite',
    gitHubUrl: 'https://github.com/CajsaMartensson/GymLog',
    liveUrl: null,
    imageUrl: null,
    isFeatured: true,
  },
  {
    id: 3,
    title: 'AI Mötesassistent',
    shortDescription:
      'Skolprojekt där jag integrerade Googles Gemini i en fullstackapplikation. Assistenten hjälper användaren att sammanfatta mötesanteckningar, skapa agendor och skriva mötesinbjudningar, via ett eget ASP.NET Core Web API med en separat AI-service och styrda systemprompter.',
    fullDescription:
      'Skolprojekt där jag integrerade Googles Gemini i en fullstackapplikation. Assistenten hjälper användaren att sammanfatta mötesanteckningar, skapa agendor och skriva mötesinbjudningar, via ett eget ASP.NET Core Web API med en separat AI-service och styrda systemprompter.',
    technologies: 'C#, ASP.NET Core Web API, Gemini API, React, JavaScript, Swagger',
    gitHubUrl: 'https://github.com/CajsaMartensson/Labb3_AI',
    liveUrl: null,
    imageUrl: null,
    isFeatured: true,
  },
]

export const experiences: ExperienceDto[] = [
  {
    id: 1,
    role: 'Sjuksköterska, akutmottagning',
    workplace: 'Region Halland',
    startYear: 2024,
    endYear: 2026,
    isCurrent: false,
    description: 'Medicin och omvårdnad på akutmottagning i högt tempo.',
    keyLearnings: 'Stresshantering, teamarbete, problemlösning',
  },
  {
    id: 2,
    role: 'Receptionist',
    workplace: 'Apelviken',
    startYear: 2026,
    endYear: null,
    isCurrent: true,
    description:
      'Extrajobb med mycket kundbemötande och hantering av bokningssystem.',
    keyLearnings: 'Kundbemötande, systemvana, service',
  },
  {
    id: 3,
    role: 'Medarbetare',
    workplace: 'Circle K',
    startYear: 2022,
    endYear: 2022,
    isCurrent: false,
    description: 'Kassahantering och kundbemötande.',
    keyLearnings: 'Kundservice, ansvarstagande',
  },
  {
    id: 4,
    role: 'Medarbetare',
    workplace: "McDonald's",
    startYear: 2018,
    endYear: 2022,
    isCurrent: false,
    description: 'Stresshantering och samarbete i team.',
    keyLearnings: 'Stresstålighet, samarbete',
  },
  {
    id: 5,
    role: 'Omvårdnadsassistent, akutmottagning',
    workplace: 'Region Halland',
    startYear: 2022,
    endYear: 2024,
    isCurrent: false,
    description:
      'Omvårdnad och patientnära arbete på akutmottagning, parallellt med sjuksköterskeutbildningen.',
    keyLearnings: 'Patientbemötande, samarbete, att arbeta under press',
  },
]

export const educations: EducationDto[] = [
  {
    id: 1,
    program: 'Systemutvecklare .NET',
    school: 'Campus Varberg',
    startYear: 2025,
    endYear: null,
    description: 'C#, .NET, databaser, React, TypeScript och agila metoder.',
  },
  {
    id: 2,
    program: 'Sjuksköterskeutbildning',
    school: 'Högskolan i Borås',
    startYear: 2021,
    endYear: 2024,
    description: 'Kandidatexamen i omvårdnad.',
  },
  {
    id: 3,
    program: 'Samhällsvetenskapsprogrammet (Beteende)',
    school: 'Lerums gymnasium',
    startYear: 2018,
    endYear: 2021,
    description: 'Beteendevetenskap och kommunikation.',
  },
]
