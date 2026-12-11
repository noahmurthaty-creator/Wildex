export const wikiUrl = (title: string) => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(title.replace(/ /g, '_'));

export function useWikiImage(_title?: string, _width = 600): { img: { src: string; page: string } | undefined; done: boolean } {
  return { img: undefined, done: true };
}
