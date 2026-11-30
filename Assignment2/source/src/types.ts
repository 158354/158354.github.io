export interface Post {
  slug: string
  file: string
  title: string
  date: string
  updated: string
  tags: string[]
  category: string
  icon: string
  color: 'violet' | 'teal' | 'amber'
  playUrl: string | null
  playKicker: string
  playTitle: string
  playDesc: string
  playTags: string[]
  playLabel: string
  status: string
  excerpt: string
  readMinutes: number
}
