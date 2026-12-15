function Experience() {
    return (
        <section className="bg-white dark:bg-slate-800 dark:border-slate-700 p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 mt-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 border-b-2 border-blue-500 pb-2 inline-block">Досвід роботи</h2>
            <ul className="space-y-4">
                <li className="p-5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700">
                    <strong className="text-xl text-blue-700 dark:text-blue-400 block mb-1">Project Manager</strong>
                    <span className="text-slate-600 dark:text-slate-300 font-medium">— Humanoid and Company</span>
                    <p className="text-slate-500 mt-3 bg-white dark:bg-slate-800 dark:text-slate-400 p-3 rounded-lg border border-slate-100 dark:border-slate-700">Досвід роботи: 3 місяці.</p>
                </li>
            </ul>
        </section>
    );
}
export default Experience;