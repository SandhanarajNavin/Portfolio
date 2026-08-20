import './globals.css';

export const metadata = {
  title: 'Sandhanaraj Navin C | AI Engineer',
  description: 'AI Engineer building production LLM applications, RAG systems, and multi-cloud governance platforms.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
