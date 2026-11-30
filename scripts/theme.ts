export type Theme = {
  text: string
  secondary: string
  tertiary: string
  cardBg: string
  border: string
}

export type ThemeName = 'light' | 'dark'

export const themes: Record<ThemeName, Theme> = {
  light: {
    text: '#000000',
    secondary: '#666666',
    tertiary: '#999999',
    cardBg: '#fafafa',
    border: '#e5e5e7',
  },
  dark: {
    text: '#f5f5f7',
    secondary: '#a1a1a6',
    tertiary: '#8e8e93',
    cardBg: '#111111',
    border: '#2c2c2e',
  },
}
