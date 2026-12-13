/** A counter pages bump after starting a site publish; PublishStatus refreshes when it changes. */
export function usePublishNudge() {
  return useState<number>('publish:nudge', () => 0)
}
