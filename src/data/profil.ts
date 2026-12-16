// Alles, was sich öfter ändert, steht hier. Nach dem Ändern: git push.

export const profil = {
  name: 'Zoe Wellershausen',
  mail: 'software@zoewelli.de',
  github: 'https://github.com/codaapple',
  // Gelber Kasten im Titelbild. Für alle drei Felder gilt: leer lassen = wird nicht angezeigt
  zurzeit: 'Zurzeit: Bachelorarbeit, Abgabe im Januar',
  linkedin: '',
  lebenslaufPdf: '',
};

export type Station = {
  was: string;
  wo: string;
  link?: string;
  // Zum Beispiel '2023 bis 2027'. Weglassen = wird nicht angezeigt
  zeitraum?: string;
  text: string;
};

export const werdegang: Station[] = [
  {
    was: 'Informatik, Bachelor of Science',
    wo: 'Universität der Bundeswehr München',
    link: 'https://www.unibw.de',
    text: 'Ich schreibe gerade meine Bachelorarbeit und gebe sie im Januar 2027 ab.',
  },
  {
    was: 'Cybersecurity, Master of Science',
    wo: 'Universität der Bundeswehr München',
    link: 'https://www.unibw.de',
    text: 'Im Anschluss an den Bachelor geplant.',
  },
  {
    was: 'Projektmanagerin und ISB',
    wo: 'Bundeswehr',
    link: 'https://www.bundeswehr.de',
    text: 'Ich bin die Schnittstelle zwischen Backend, Frontend und den Menschen, die die Software benutzen.',
  },
];

export const werkzeuge: { was: string; wofuer: string }[] = [
  { was: 'SvelteKit, TypeScript, Tailwind', wofuer: 'Oberfläche und Server von köpfchen' },
  { was: 'PostgreSQL, Supabase', wofuer: 'Datenbank, Anmeldung und Zugriffsrechte von köpfchen' },
  { was: 'Claude API', wofuer: 'der Assistent in köpfchen' },
  { was: 'Godot, GDScript', wofuer: 'Bubble Odysea beim Global Game Jam' },
  { was: 'Astro, HTML, CSS', wofuer: 'diese Webseite' },
  { was: 'Scala', wofuer: 'meine erste Programmiersprache, im Studium' },
  { was: 'Java, Python, C, Ruby', wofuer: 'damit habe ich auch schon gearbeitet' },
  { was: 'Git, Linux', wofuer: 'alles davon' },
];
