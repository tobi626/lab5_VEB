const VARIANT = 6;

//Зберігання даних у браузері
function saveSystemInfo() {
    const info = {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages.join(', '),
        vendor: navigator.vendor,
        cookieEnabled: navigator.cookieEnabled,
        online: navigator.onLine,
        cpuCores: navigator.hardwareConcurrency,
        deviceMemory: navigator.deviceMemory ? navigator.deviceMemory + ' GB' : 'невідомо',
        screen: `${screen.width}x${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };

    // localStorage зберігає тільки рядки
    for (const key in info) {
        localStorage.setItem(key, String(info[key]));
    }
}

function showLocalStorage() {
    const list = document.getElementById('storageInfo');
    list.innerHTML = '';

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const li = document.createElement('li');
        const b = document.createElement('b');
        b.textContent = key + ': ';
        li.append(b, localStorage.getItem(key));
        list.appendChild(li);
    }
}

//Відгуки з сервера
async function loadReviews() {
    const container = document.getElementById('reviews');
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const comments = await response.json();

        container.innerHTML = '';
        comments.forEach(comment => {
            const card = document.createElement('div');
            card.className = 'review';

            const name = document.createElement('h4');
            name.textContent = comment.name;
            const email = document.createElement('span');
            email.className = 'email';
            email.textContent = comment.email;
            const body = document.createElement('p');
            body.textContent = comment.body;

            card.append(name, email, body);
            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
        container.innerHTML = '<p class="muted">Не вдалося завантажити відгуки.</p>';
    }
}

//вікно з формою
const modal = document.getElementById('modal');

function openModal() {
    // не показувати вікно після закриття
    if (sessionStorage.getItem('modalClosed')) return;
    modal.classList.remove('hidden');
}

function closeModal() {
    modal.classList.add('hidden');
    sessionStorage.setItem('modalClosed', 'true');
}

document.getElementById('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', event => {
    if (event.target === modal) closeModal(); // клік поза вікном
});

setTimeout(openModal, 60000); // через 1 хвилину

// теми
const themeBtn = document.getElementById('themeToggle');

function setTheme(theme) {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    themeBtn.textContent = isDark ? '☀️ Денна тема' : '🌙 Нічна тема';
}

function autoTheme() {
    const hours = new Date().getHours();
    // Денна тема: 07:00 - 21:00, нічна — решта часу
    setTheme(hours >= 7 && hours < 21 ? 'light' : 'dark');
}

themeBtn.addEventListener('click', () => {
    setTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});

// ================= Запуск =================
autoTheme();
saveSystemInfo();
showLocalStorage();
loadReviews();
