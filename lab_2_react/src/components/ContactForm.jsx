import { useEffect, useState } from 'react';

// Ендпоінт Formspree (той самий, що в Частині 1)
const FORMSPREE_URL = 'https://formspree.io/f/mgaykrrb';

function ContactForm() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Не показуємо вікно повторно, якщо його вже закрили в цій сесії
        if (sessionStorage.getItem('modalClosed')) return;

        const timer = setTimeout(() => setIsOpen(true), 60000); // 1 хвилина
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        sessionStorage.setItem('modalClosed', 'true');
    };

    const inputClass = 'w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100';

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl p-8 w-full max-w-md relative shadow-2xl">
                        <h2 className="text-2xl font-bold mb-6">Зворотний зв'язок</h2>

                        <form action={FORMSPREE_URL} method="POST" className="flex flex-col gap-4">
                            <label className="font-semibold">Ім'я
                                <input type="text" name="name" required className={inputClass} />
                            </label>
                            <label className="font-semibold">Email
                                <input type="email" name="email" required className={inputClass} />
                            </label>
                            <label className="font-semibold">Телефон
                                <input type="tel" name="phone" placeholder="+380..." required className={inputClass} />
                            </label>
                            <label className="font-semibold">Повідомлення
                                <textarea name="message" rows="4" required className={inputClass} />
                            </label>

                            <div className="flex gap-3 mt-2">
                                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg">
                                    Надіслати
                                </button>
                                <button type="button" onClick={handleClose} className="flex-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 font-bold py-2 rounded-lg">
                                    Закрити
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
export default ContactForm;
