import { useEffect, useState } from 'react';

function Footer() {
    const [systemInfo, setSystemInfo] = useState({ userAgent: '', platform: '' });

    useEffect(() => {
        // Зчитуємо дані про систему при монтуванні та зберігаємо в localStorage
        localStorage.setItem('userAgent', navigator.userAgent);
        localStorage.setItem('platform', navigator.platform);

        // Отримуємо дані з localStorage для відображення
        setSystemInfo({
            userAgent: localStorage.getItem('userAgent'),
            platform: localStorage.getItem('platform'),
        });
    }, []);

    return (
        <footer className="bg-slate-900 text-slate-400 p-10 text-center mt-12 rounded-t-3xl shadow-inner">
            <p className="mb-3 text-lg font-medium">Місто: <span className="text-white">Львів</span></p>
            <p className="text-lg font-medium">
                Email: <a href="mailto:oleksii.hrom.kb.2025@lpnu.ua" className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">oleksii.hrom.kb.2025@gmail.com</a>
            </p>

            <div className="mt-8 max-w-3xl mx-auto text-left text-sm border-t border-slate-700 pt-6">
                <h3 className="text-white font-bold mb-3 text-center">Системна інформація (з localStorage)</h3>
                <p className="mb-2 break-words"><b className="text-slate-200">Платформа:</b> {systemInfo.platform}</p>
                <p className="break-words"><b className="text-slate-200">User Agent:</b> {systemInfo.userAgent}</p>
            </div>
        </footer>
    );
}
export default Footer;
