import type {
  EducationDto,
  ExperienceDto,
  ProfileInfoDto,
  ProjectDto,
} from '../types/portfolio'
import {
  educations as staticEducations,
  experiences as staticExperiences,
  profile as staticProfile,
  projects as staticProjects,
} from '../data/staticData'

const USE_STATIC_DATA = import.meta.env.VITE_USE_STATIC_DATA === 'true'
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'https://localhost:7293'
).replace(/\/+$/, '')

async function getApiData<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/api/${path}`, { signal })

  if (!response.ok) {
    throw new Error(
      `Backend svarade med ${response.status} ${response.statusText}.`,
    )
  }

  return (await response.json()) as T
}

export function getProfile(signal?: AbortSignal): Promise<ProfileInfoDto> {
  if (USE_STATIC_DATA) {
    return Promise.resolve(staticProfile)
  }

  return getApiData<ProfileInfoDto>('profile', signal)
}

export function getProjects(signal?: AbortSignal): Promise<ProjectDto[]> {
  if (USE_STATIC_DATA) {
    return Promise.resolve(staticProjects)
  }

  return getApiData<ProjectDto[]>('projects', signal)
}

export function getExperiences(signal?: AbortSignal): Promise<ExperienceDto[]> {
  if (USE_STATIC_DATA) {
    return Promise.resolve(staticExperiences)
  }

  return getApiData<ExperienceDto[]>('experiences', signal)
}

export function getEducations(signal?: AbortSignal): Promise<EducationDto[]> {
  if (USE_STATIC_DATA) {
    return Promise.resolve(staticEducations)
  }

  return getApiData<EducationDto[]>('educations', signal)
}
