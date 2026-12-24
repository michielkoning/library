export const themes = ['wdt', 'adler', 'recepten'] as const
export type Theme = (typeof themes)[number]
