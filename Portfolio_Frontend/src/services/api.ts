import type {
  EducationDto,
  ExperienceDto,
  ProfileInfoDto,
  ProjectDto,
} from '../types/portfolio'

const API_BASE_URL = 'https://localhost:7293/api'

async function getApiData<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/${path}`, { signal })

  if (!response.ok) {
    throw new Error(
      `Backend svarade med ${response.status} ${response.statusText}.`,
    )
  }

  return (await response.json()) as T
}

export function getProfile(signal?: AbortSignal): Promise<ProfileInfoDto> {
  return getApiData<ProfileInfoDto>('profile', signal)
}

export function getProjects(signal?: AbortSignal): Promise<ProjectDto[]> {
  return getApiData<ProjectDto[]>('projects', signal)
}

export function getExperiences(signal?: AbortSignal): Promise<ExperienceDto[]> {
  return getApiData<ExperienceDto[]>('experiences', signal)
}

export function getEducations(signal?: AbortSignal): Promise<EducationDto[]> {
  return getApiData<EducationDto[]>('educations', signal)
}
