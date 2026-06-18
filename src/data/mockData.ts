import type { Post, Trip, User } from '../types'

export const users: User[] = [
  { id: 'u1', name: 'Ava Stone', handle: '@avastone', avatar: 'https://i.pravatar.cc/80?img=32', bio: 'Sunrise chaser', location: 'Reykjavik' },
  { id: 'u2', name: 'Mateo Cruz', handle: '@mateo', avatar: 'https://i.pravatar.cc/80?img=15', bio: 'City + coffee + rooftops', location: 'Lisbon' },
  { id: 'u3', name: 'Nora Ellis', handle: '@nora', avatar: 'https://i.pravatar.cc/80?img=47', bio: 'Mountain escapes and tiny cafes', location: 'Swiss Alps' },
]

export const mockPosts: Post[] = [
  { id: 'p1', user: users[0], image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80', caption: 'Golden hour in Iceland with the best kind of silence.', location: 'Reykjavik, Iceland', likes: 412, comments: 28, createdAt: '2h ago' },
  { id: 'p2', user: users[1], image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=80', caption: 'Fresh pastries, ocean breeze, and a map full of possibilities.', location: 'Lisbon, Portugal', likes: 287, comments: 19, createdAt: '1d ago' },
  { id: 'p3', user: users[2], image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80', caption: 'A quiet morning makes every trail feel cinematic.', location: 'Swiss Alps', likes: 354, comments: 24, createdAt: '3d ago' },
]

export const mockTrips: Trip[] = [
  { id: 't1', title: 'Northern Lights Loop', destination: 'Iceland', dates: 'Dec 12 – Dec 18', vibe: 'Cozy cabins + aurora hunts', image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80' },
  { id: 't2', title: 'Coastal Lisbon Escape', destination: 'Portugal', dates: 'Jun 24 – Jun 30', vibe: 'Sunset views + food trail', image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=900&q=80' },
  { id: 't3', title: 'Alpine Reset', destination: 'Switzerland', dates: 'Jul 05 – Jul 11', vibe: 'Hikes, lakes, and slow mornings', image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80' },
]
