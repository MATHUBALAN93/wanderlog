export type User = {
  id: string
  name: string
  handle: string
  avatar: string
  bio: string
  location: string
}

export type Post = {
  id: string
  user: User
  image: string
  caption: string
  location: string
  likes: number
  comments: number
  createdAt: string
}

export type Trip = {
  id: string
  title: string
  destination: string
  dates: string
  vibe: string
  image: string
}
