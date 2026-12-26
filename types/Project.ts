import type { MediaItem } from './MediaItem'

export type ProjectCategory = 'frontend' | 'backend' | 'personal' | 'websites'
export type ProjectEngagement = 'company' | 'freelance' | 'personal'

export interface Project {
  slug: string
  title: string
  engagement: ProjectEngagement
  categories: ProjectCategory[]
  period?: string
  role: string
  description: string
  details: string[]
  problemSolutionResult?: {
    problem: string
    solution: string
    result: string
  }[]
  architecture?: string[]
  tags: string[]
  media: MediaItem[]
  confidential?: boolean
  liveUrl?: string
  previewUrl?: string
  previewTimeoutMs?: number
  linkLabel?: string
}
