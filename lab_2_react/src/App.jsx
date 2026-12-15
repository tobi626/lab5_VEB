import { useEffect, useState } from 'react';
import Header from './components/Header';
import Experience from './components/Experience';
import Education from './components/Education';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
    const [theme, setTheme] = useState('light');

    // Автоматичне перемикання теми при завантаженні: 07:00-21:00 — світла, інакше темна
    useEffect(() => {
        const hours = new Date().getHours();
        setTheme(hours >= 7 && hours < 21 ? 'light' : 'dark');
    }, []);

    // Застосовуємо клас dark до <html>, щоб працювали класи dark: з Tailwind
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 font-sans flex flex-col transition-colors">
            <Header theme={theme} onToggleTheme={toggleTheme} />

            <main className="flex-grow max-w-5xl mx-auto p-6 w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <Experience />
                <Education />
            </main>

            <Reviews />
            <ContactForm />
            <Footer />
        </div>
    );
}

export default App;
