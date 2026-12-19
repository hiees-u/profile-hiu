export interface MediaItem {
  type: 'image' | 'video'
  src: string
  alt: string
  caption?: string
  poster?: string
}
