// Recuerda el último juego y, en la versión instalada desde Safari, deja todo disponible sin internet.
try { localStorage.setItem('ultimo', location.pathname.split('/').pop()); } catch {}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
