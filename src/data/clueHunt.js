// The 8 hidden clues. Edit the wording here; positions are set in Corkboard.jsx.
export const HIDDEN_CLUES = [
  { id: 'coffee', icon: 'coffee', xp: 10, where: 'Subject Statement', title: 'Coffee Stain',
    text: 'A ring of cold coffee. Subject cannot leave a problem unsolved.',
    note: 'Motivation: persistent problem solver.' },
  { id: 'search', icon: 'search', xp: 10, where: 'GitHub Log', title: 'Magnified Repo',
    text: 'Subject builds what he shows. Exhibit A is this very case file.',
    note: 'Ships real projects, not just ideas.' },
  { id: 'git', icon: 'git', xp: 15, where: 'Forensic Skills', title: 'Commit Log',
    text: 'a3f9c1 - fixed bug, broke two more, fixed those too.',
    note: 'Learns by building, breaking and fixing.' },
  { id: 'print', icon: 'print', xp: 15, where: 'Scenery Polaroid', title: 'Fingerprint',
    text: 'Handwritten on the back: Highland Waterfalls. No signal, no bugs, no deadlines.',
    note: 'Photographer who chases waterfalls.' },
  { id: 'pin', icon: 'pin', xp: 20, where: 'Trail Polaroid', title: 'Hidden Note',
    text: 'Moving the photo uncovered a note: "Best debugging happens after a long hike."',
    note: 'Recharges outdoors, returns with fresh ideas.' },
  { id: 'car', icon: 'car', xp: 20, where: 'Surveillance Report', title: 'License Plate',
    text: 'Plate spotted at the Harman Motors showcase. Subject admires design and detail.',
    note: 'Eye for design: cars, stance, aesthetics.' },
  { id: 'key', icon: 'key', xp: 25, where: 'LinkedIn File', title: 'Hidden Message',
    text: 'Open to: Internships, Collaborations & Software Engineering Roles.',
    note: 'Available. Ready for questioning.' },
  { id: 'redact', icon: 'redact', xp: 25, where: 'World News', title: 'Declassified Text',
    text: 'The redacted words read: React, Python, SQL and a habit of finishing what he starts.',
    note: 'Core strengths: full-stack basics + persistence.' },
];

export const SECRET_CLUE = {
  id: 'elementary', xp: 30, title: 'Secret Clue: Elementary',
  text: '"You know my methods." Bonus clue unlocked by the true detective.',
  note: 'Knows his classics.',
};

export const RANKS = [
  { min: 8, name: 'Chief Inspector' },
  { min: 6, name: 'Detective' },
  { min: 3, name: 'Junior Detective' },
  { min: 0, name: 'Rookie' },
];
export const getRank = (n) => RANKS.find((r) => n >= r.min).name;

export const CLEARED_CLUE = {
  id: 'cleared', xp: 50, title: 'Secret Clue: Cleared Board',
  text: 'You moved every case file and found the message carved into the cork: nothing hides from a detective.',
  note: 'Thorough. Leaves no stone, or pin, unturned.',
};
