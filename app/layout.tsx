import type { ReactNode } from 'react'
export const metadata = {
  title: 'DevJourney — Learn. Build. Evolve.',
  description: 'Belajar coding lewat praktikum interaktif, dari dasar hingga keamanan siber. Oleh hemzstudio.',
  manifest: '/manifest.webmanifest',
  icons: {icon:'/mark.svg'}
}
export default function RootLayout({ children }: {children: ReactNode}) {
  return <html lang="id" data-scroll-behavior="smooth"><head><link rel="stylesheet" href="/journey.css" /></head><body>{children}</body></html>
}

