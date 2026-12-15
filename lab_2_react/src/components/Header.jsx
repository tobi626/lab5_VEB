function Header({ theme, onToggleTheme }) {
    return (
        <header className="flex flex-col items-center justify-center bg-slate-800 dark:bg-black text-white p-10 shadow-lg">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">Гром Олексій</h1>
            <p className="text-xl md:text-2xl text-slate-300 font-medium">Project Manager, TeamLead, Студент</p>
            <button
                type="button"
                onClick={onToggleTheme}
                className="mt-5 px-5 py-2 rounded-full border border-slate-500 hover:bg-slate-700 transition-colors"
            >
                {theme === 'dark' ? '☀️ Денна тема' : '🌙 Нічна тема'}
            </button>
        </header>
    );
}
export default Header;
