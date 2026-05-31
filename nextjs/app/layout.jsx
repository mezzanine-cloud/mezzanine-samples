export const metadata = { title: 'Mezzanine sample — Next.js' };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: '14px/1.5 system-ui', maxWidth: '40rem', margin: '4rem auto', padding: '0 1rem' }}>
        {children}
      </body>
    </html>
  );
}
