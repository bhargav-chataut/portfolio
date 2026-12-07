import articles from './articles.json'
export { articles }
export type Article = (typeof articles)[number]
export function articleHref(slug: string) {
  return `#/writing/${slug}`
}
export function articleDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}
