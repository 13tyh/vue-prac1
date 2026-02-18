import { mockFreelancers } from '../utils/mockData'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const skill = query.skill as string | undefined
  const limit = Number(query.limit) || 20
  const offset = Number(query.offset) || 0

  let list = [...mockFreelancers]

  if (skill) {
    const lower = skill.toLowerCase()
    list = list.filter(f =>
      f.skills.some(s => s.toLowerCase().includes(lower))
    )
  }

  const total = list.length
  const freelancers = list.slice(offset, offset + limit)

  return {
    freelancers,
    total
  }
})
