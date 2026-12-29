// Another game from the same people. Nothing opens from Patch's page, so there the button hands over the address.
export const opens = (): boolean => import.meta.env.MODE !== 'patch' && navigator.onLine
export function elsewhere(url: string): boolean {
  if (!opens()) return false
  open(url, '_blank', 'noopener')
  return true
}

/** Eco: a cave in the dark that only shows while the sound comes back from it. */
export const ECO = {
  name: 'Eco',
  url: 'https://patch.gg/games/borderless/eco',
  art: '<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="#03060f"/><circle cx="58" cy="58" r="26" fill="#123a5c" opacity=".55"/><g fill="none" stroke-linecap="round"><path d="M22 104C30 82 14 70 24 52S30 22 52 14s36 4 42 22-6 26 2 40 4 20 2 28" stroke="#7fe3f5" stroke-width="2.4"/><path d="M41 80c4-10 8-6 14-17" stroke="#eef8fb" stroke-width="2"/><circle cx="60" cy="56" r="17" stroke="#7fe3f5" stroke-width="1.2" opacity=".6"/><circle cx="60" cy="56" r="26" stroke="#7fe3f5" stroke-width="1" opacity=".3"/></g><ellipse cx="60" cy="56" rx="7" ry="5" transform="rotate(-38 60 56)" fill="#eef8fb"/></svg>',
} as const
