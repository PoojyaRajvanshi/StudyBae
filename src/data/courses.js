// Official Harvard CS50 resources. Never add a URL that was not seen on an official page.
// null = not yet verified (NOT "does not exist").
export const VERIFIED_AT = '2026-12-22';
const H = 'https://cs50.harvard.edu';

const make = (courseId, week, title, extra = {}) => ({
  id: `${courseId}-w${week}`, courseId, week, title,
  weekUrl: `${H}/${courseId}/weeks/${week}/`,
  videoUrl: null, notesUrl: null, slidesUrl: null, assignmentUrl: null,
  sourceUrl: `${H}/${courseId}/weeks/${week}/`, sourceVerifiedAt: VERIFIED_AT,
  ...extra,
});

// [title, video id]; each week page was opened and checked
const python = [
  ['Functions, Variables', 'JP7ITIXGpHk'], ['Conditionals', '_b6NgY_pMdw'],
  ['Loops', '-7xg8pGcP6w'], ['Exceptions', 'LW7g1169v7w'],
  ['Libraries', 'MztLZWibctI'], ['Unit Tests', 'tIrcxwLqzjQ'],
  ['File I/O', 'KD-Yoel6EVQ'], ['Regular Expressions', 'hy3sd9MOAcc'],
  ['Object-Oriented Programming', 'e4fwY9ZsxPw'], ['Et Cetera', '6pgodt1mezg'],
].map(([title, v], n) => make('python', n, title, {
  videoUrl: `https://video.cs50.io/${v}`,
  notesUrl: `${H}/python/notes/${n}/`,
  slidesUrl: `https://cdn.cs50.net/python/2022/x/lectures/${n}/lecture${n}.pdf`,
  assignmentUrl: n < 9 ? `${H}/python/psets/${n}/` : `${H}/python/project/`,
}));

// Week list verified on the course homepage; per-week resources not yet checked
const fromList = (id, titles) => titles.map((t, n) =>
  make(id, n, t, { sourceUrl: `${H}/${id}/` }));

export const COURSES = [
  { id: 'python', name: "CS50's Introduction to Programming with Python",
    homeUrl: `${H}/python/`, modules: python },
  { id: 'web', name: "CS50's Web Programming with Python and JavaScript",
    homeUrl: `${H}/web/`, modules: fromList('web', ['HTML, CSS', 'Git', 'Python', 'Django',
      'SQL, Models, and Migrations', 'JavaScript', 'User Interfaces', 'Testing, CI/CD',
      'Scalability and Security']) },
  { id: 'ai', name: "CS50's Introduction to Artificial Intelligence with Python",
    homeUrl: `${H}/ai/`, modules: fromList('ai', ['Search', 'Knowledge', 'Uncertainty',
      'Optimization', 'Learning', 'Neural Networks', 'Language']) },
];

export const getModule = (id) =>
  COURSES.flatMap((c) => c.modules).find((m) => m.id === id) ?? null;
