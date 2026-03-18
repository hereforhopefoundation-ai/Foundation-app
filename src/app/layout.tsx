import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VoiceAgentWrapper from '../components/VoiceAgentWrapper';

export const metadata = {
  title: 'Here For Hope Foundation',
  description: 'Advocating for climate justice and promoting climate action.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <VoiceAgentWrapper />
        </div>
      </body>
    </html>
  );
}
