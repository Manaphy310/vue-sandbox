export interface User {
  id: number
  name: string
  email: string
  role: string
}

export const users: User[] = [
  {
    id: 1,
    name: '山田太郎',
    email: 'taro.yamada@example.com',
    role: '開発者'
  },
  {
    id: 2,
    name: '鈴木花子',
    email: 'hanako.suzuki@example.com',
    role: 'デザイナー'
  },
  {
    id: 3,
    name: '田中次郎',
    email: 'jiro.tanaka@example.com',
    role: 'プロジェクトマネージャー'
  },
  {
    id: 4,
    name: '佐藤美咲',
    email: 'misaki.sato@example.com',
    role: '開発者'
  },
  {
    id: 5,
    name: '高橋健太',
    email: 'kenta.takahashi@example.com',
    role: 'QAエンジニア'
  }
]
