import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata={title:'Secretless Repo Analyst',description:'Inspect a public GitHub repository using Vercel Sandbox and AI Gateway.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
