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

/** モックユーザー（ログイン用） */
export const mockUsers: User[] = [
  { id: '1', email: 'demo@example.com', name: 'デモユーザー' },
  { id: '2', email: 'test@example.com', name: 'テスト太郎' }
]

/** モックフリーランス一覧 */
export const mockFreelancers: Freelancer[] = [
  {
    id: 'f1',
    name: '山田 花子',
    title: 'フロントエンドエンジニア',
    skills: ['Vue.js', 'TypeScript', 'Nuxt'],
    hourlyRate: 8000,
    experience: '5年',
    bio: 'Vue/Nuxtを中心にWebアプリ開発。UI/UXにもこだわります。',
    location: '東京都'
  },
  {
    id: 'f2',
    name: '佐藤 健一',
    title: 'バックエンドエンジニア',
    skills: ['Node.js', 'Python', 'AWS'],
    hourlyRate: 9000,
    experience: '7年',
    bio: 'スケーラブルなAPI設計とインフラ構築が得意です。',
    location: '大阪府'
  },
  {
    id: 'f3',
    name: '鈴木 美咲',
    title: 'UI/UXデザイナー',
    skills: ['Figma', 'デザインシステム', 'プロトタイプ'],
    hourlyRate: 7500,
    experience: '4年',
    bio: 'ユーザー中心のデザインで成果につなげます。',
    location: '福岡県'
  },
  {
    id: 'f4',
    name: '高橋 大輔',
    title: 'フルスタックエンジニア',
    skills: ['React', 'Next.js', 'PostgreSQL'],
    hourlyRate: 9500,
    experience: '6年',
    bio: '設計からリリースまで一気通貫で対応可能です。',
    location: '東京都'
  },
  {
    id: 'f5',
    name: '伊藤 さくら',
    title: 'マークアップエンジニア',
    skills: ['HTML', 'CSS', 'アクセシビリティ'],
    hourlyRate: 6000,
    experience: '3年',
    bio: '保守しやすいマークアップとWCAG準拠を心がけています。',
    location: '神奈川県'
  }
]
