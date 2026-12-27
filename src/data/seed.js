export const initialTasks = [
  { id: 1, title: 'Finish Python lecture: Functions', course: 'CS50 Python', time: '09:00', duration: '60 min', priority: 'High', done: true },
  { id: 2, title: 'Solve two practice problems', course: 'Python practice', time: '11:00', duration: '45 min', priority: 'High', done: false },
  { id: 3, title: 'Revise SQL SELECT and WHERE', course: 'Data analytics', time: '14:00', duration: '40 min', priority: 'Medium', done: false },
  { id: 4, title: 'Build the Study Bae dashboard', course: 'Personal project', time: '16:00', duration: '60 min', priority: 'Medium', done: false },
]
export const courses = [
  { id: 'python', name: 'CS50 Python', subtitle: 'Introduction to Programming with Python', category: 'Programming', progress: 24, done: 3, total: 10, color: 'orange', next: 'Loops and exceptions' },
  { id: 'web', name: 'CS50 Web', subtitle: 'Web Programming with Python and JavaScript', category: 'Web development', progress: 8, done: 1, total: 9, color: 'teal', next: 'HTML, CSS and Git' },
  { id: 'ai', name: 'CS50 AI', subtitle: 'Introduction to Artificial Intelligence with Python', category: 'Artificial intelligence', progress: 0, done: 0, total: 7, color: 'purple', next: 'Search' },
]
export const events = [
  { id: 1, title: 'Python focused learning', date: '2026-12-23', time: '09:00', type: 'Learning' },
  { id: 2, title: 'SQL practice', date: '2026-12-23', time: '14:00', type: 'Practice' },
  { id: 3, title: 'Weekly review', date: '2026-12-27', time: '17:00', type: 'Review' },
  { id: 4, title: 'CS50 problem set target', date: '2026-12-29', time: '18:00', type: 'Deadline' },
]
export const opportunities = [
  { id: 1, name: 'TCS NQT', type: 'Assessment', status: 'Research', date: 'Check official schedule', note: 'Verify current registration window and eligibility on the official TCS NextStep portal.' },
  { id: 2, name: 'Graduate software roles', type: 'Full-time', status: 'Preparing', date: 'Ongoing', note: 'Track company career pages and role-specific eligibility.' },
  { id: 3, name: 'Data analyst internships', type: 'Internship', status: 'Shortlisting', date: 'Ongoing', note: 'Prioritize SQL, spreadsheets, statistics and portfolio projects.' },
]
export const notes = [
  { id: 1, title: 'Python functions', folder: 'Programming / Python', updated: 'Today', tags: ['python', 'fundamentals'], preview: 'Functions package reusable logic into named blocks. They help keep programs modular, testable and easier to reason about.' },
  { id: 2, title: 'Lists vs tuples', folder: 'Programming / Python', updated: 'Yesterday', tags: ['python', 'comparison'], preview: 'Choose lists for collections that change and tuples for fixed groupings or records that should remain immutable.' },
  { id: 3, title: 'SQL query basics', folder: 'Data Analytics / SQL', updated: '2 days ago', tags: ['sql', 'data'], preview: 'SELECT chooses columns, FROM identifies the source table, and WHERE filters rows before results are returned.' },
]
