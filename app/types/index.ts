export interface User {
  id: string
  email: string
  name: string
  avatar?: string
}

export interface Freelancer {
  id: string
  name: string
  avatar?: string
  title: string
  skills: string[]
  hourlyRate: number
  experience: string
  bio: string
  location: string
}
