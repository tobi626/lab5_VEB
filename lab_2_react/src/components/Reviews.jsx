import { useEffect, useState } from 'react';

const VARIANT = 6;

function Reviews() {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchComments() {
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
                if (!response.ok) throw new Error('HTTP ' + response.status);
                const data = await response.json();
                setComments(data);
            } catch (err) {
                setError('Не вдалося завантажити відгуки.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchComments();
    }, []);

    return (
        <section className="max-w-5xl mx-auto px-6 w-full mt-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 border-b-2 border-violet-500 pb-2 inline-block">
                    Відгуки попередніх роботодавців
                </h2>

                {loading && <p className="text-slate-500">Завантаження...</p>}
                {error && <p className="text-red-500">{error}</p>}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {comments.map(comment => (
                        <article key={comment.id} className="p-5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700">
                            <h3 className="font-bold text-slate-800 dark:text-slate-100 capitalize">{comment.name}</h3>
                            <span className="text-sm text-violet-600 dark:text-violet-400">{comment.email}</span>
                            <p className="text-slate-600 dark:text-slate-400 mt-2">{comment.body}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Reviews;
