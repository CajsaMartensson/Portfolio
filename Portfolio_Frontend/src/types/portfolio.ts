export interface ProfileInfoDto {
  id: number
  fullName: string
  title: string
  bio: string
  email: string
  phone: string
  location: string
  linkedInUrl: string
  gitHubUrl: string
  liaPeriod1: string
  liaPeriod2: string
}

export interface ExperienceDto {
  id: number
  role: string
  workplace: string
  startYear: number
  endYear: number | null
  isCurrent: boolean
  description: string
  keyLearnings: string | null
}

export interface EducationDto {
  id: number
  program: string
  school: string
  startYear: number
  endYear: number | null
  description: string
}

export interface ProjectDto {
  id: number
  title: string
  shortDescription: string
  fullDescription: string
  technologies: string
  gitHubUrl: string | null
  liveUrl: string | null
  imageUrl: string | null
  isFeatured: boolean
}

export interface OverviewResponse {
  profileInfo: ProfileInfoDto
  experiences: ExperienceDto[]
  educations: EducationDto[]
  projects: ProjectDto[]
}
