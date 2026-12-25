export const wa = (msg: string) => `https://api.whatsapp.com/send?phone=22644608789&text=${encodeURIComponent(msg)}`;
export const WA = wa("Bonjour Nour, j'ai un restaurant. Je voudrais un site, on peut en parler ?");
