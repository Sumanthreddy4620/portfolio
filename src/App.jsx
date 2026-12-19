import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './sections/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import Work from './sections/Work.jsx';
import About from './sections/About.jsx';
import Footer from './sections/Footer.jsx';
import ChatBot from './components/ChatBot.jsx';

const App = () => (
    <>
        <Navbar />
        <main className="site-shell" id="main-content">
            <Hero />
            <Work />
            <About />
        </main>
        <Footer />
        <ChatBot />
        <Analytics />
        <SpeedInsights />
    </>
);

export default App;
