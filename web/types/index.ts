// types/index.ts
export interface Misi {
  id: string
  symbol: string
  title: string
  description: string
}

export interface Visi {
  id: number
  tabLabel: string
  tag: string
  title: string
  fokus: string
  dimensi: string
  quote: string
  accentColor: string
  borderColor: string
  misi: Misi[]
}
