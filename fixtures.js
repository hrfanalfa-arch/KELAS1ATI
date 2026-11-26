// ---------------------------------------------------------------------------
// KELAS1ATI sample content.
// Every public page reads from this module through js/data/api.js.
// When the backend milestone lands, api.js switches to fetch('/api/...') and
// this file can be deleted — page code does not import it directly.
// ---------------------------------------------------------------------------

export const classProfile = {
  name: 'KELAS1ATI',
  tagline: 'One Class, One Story, One Journey Towards the Future.',
  program: 'Applied Information Technology (ATI)',
  faculty: 'Faculty of Engineering & Computer Science',
  campus: 'Main Campus, Building C — Floor 3',
  intake: 'Class of 2026',
  semester: 'Semester 1 · Odd Semester 2026/2027',
  advisor: 'Siti Rahmawati, S.T., M.T.',
  founded: '2026-08-25',
  email: 'kelas1ati@student.example.ac.id',
  instagram: '@kelas1ati',
  intro:
    'We are 18 first-year students of Applied Information Technology who met in August 2026 and decided to build more than a group chat. KELAS1ATI is where we keep our notes, our plans, our photos, and the small wins we collect on the way to graduation.',
  description:
    'KELAS1ATI is a first-year cohort that learns by building. Between algorithms labs and math quizzes we run study circles every Wednesday, document every class event, and share materials so nobody falls behind. This website is our shared notebook: announcements from the class officers, the weekly timetable, learning materials from each course, and the moments we want to remember.',
  vision:
    'To become a solid, curious and caring class community that grows into competent, ethical IT professionals by the end of our studies.',
  mission: [
    'Build a culture of learning together through weekly study circles and shared materials.',
    'Keep every classmate informed with clear, timely announcements.',
    'Document our journey — academic, social and creative — for the whole class to keep.',
    'Support each other in academics, organisation activities and personal growth.',
    'Represent the Applied IT program with good character on and off campus.',
  ],
  values: ['Collaborate', 'Stay curious', 'Show up', 'Lift others'],
}

export const organization = [
  { role: 'Class Advisor', name: 'Siti Rahmawati, S.T., M.T.', level: 0 },
  { role: 'Class President', name: 'Raka Pradipta', level: 1 },
  { role: 'Vice President', name: 'Nadia Kusumawardani', level: 1 },
  { role: 'Secretary', name: 'Salsabila Putri', level: 2 },
  { role: 'Treasurer', name: 'Dimas Ardiansyah', level: 2 },
  { role: 'Academic Division', name: 'Citra Anindya · Fikri Maulana', level: 3 },
  { role: 'Media & Documentation', name: 'Gilang Ramadhan · Zahra Aulia', level: 3 },
  { role: 'Events & Sports', name: 'Bagas Wicaksono · Intan Permatasari', level: 3 },
]

export const categories = {
  gallery: ['Academic', 'Events', 'Sports', 'Trips'],
  videos: ['Events', 'Academic', 'Vlog', 'Tutorials'],
  materials: [
    'Algorithms & Programming',
    'Basic Mathematics',
    'Intro to Information Technology',
    'English for IT',
    'Web Design Fundamentals',
    'Pancasila Education',
  ],
}

export const gallery = [
  { id: 'g1', title: 'First week on campus', description: 'Our first group photo on the steps of Building C, right after orientation ended. Seventeen of us made it — Yoga was stuck in traffic.', category: 'Events', image: '/img/hero.png', uploadedAt: '2026-08-29', featured: true },
  { id: 'g2', title: 'Wednesday study circle', description: 'The library room on the 2nd floor became our unofficial base for the algorithms study circle.', category: 'Academic', image: '/img/study-group.png', uploadedAt: '2026-10-08', featured: true },
  { id: 'g3', title: 'Futsal cup vs. 1TK', description: 'Inter-class futsal cup, group stage. We won 4–2, Arya scored twice.', category: 'Sports', image: '/img/sports-day.png', uploadedAt: '2026-10-18', featured: true },
  { id: 'g4', title: 'Intro to IT presentations', description: 'Group presentations about the history of computing. Group 3 brought a real floppy disk.', category: 'Academic', image: '/img/seminar.png', uploadedAt: '2026-10-23' },
  { id: 'g5', title: 'Industry visit', description: 'Visiting a software company in the city centre to see how product teams actually work.', category: 'Trips', image: '/img/field-trip.png', uploadedAt: '2026-11-06', featured: true },
  { id: 'g6', title: 'Algorithms lab #4', description: 'Lab session on loops and arrays. Fikri helped half the class debug their nested loops.', category: 'Academic', image: '/img/lab.png', uploadedAt: '2026-11-13' },
  { id: 'g7', title: 'Malam Keakraban', description: 'Our class bonding night — balloons in class colours, a lot of snacks and one very long group selfie.', category: 'Events', image: '/img/celebration.png', uploadedAt: '2026-11-21', featured: true },
]

// Sample videos use openly licensed Blender Foundation films as stand-ins
// until the class uploads its own YouTube videos.
export const videos = [
  { id: 'v1', youtubeId: 'aqz-KE-bpKQ', title: 'Malam Keakraban 2026 — Highlights', description: 'Three minutes of the best moments from our class bonding night: games, performances and the group photo marathon.', category: 'Events', publishedAt: '2026-11-23', featured: true },
  { id: 'v2', youtubeId: 'eRsGyueVLvQ', title: 'A day in the life of an ATI student', description: 'Gilang follows Zahra from the 7:30 math class to the evening study circle.', category: 'Vlog', publishedAt: '2026-11-02', featured: true },
  { id: 'v3', youtubeId: 'R6MlUcmOul8', title: 'Futsal cup recap: 1ATI vs. 1TK', description: 'Every goal from the group stage, with commentary from Bagas.', category: 'Events', publishedAt: '2026-10-20' },
  { id: 'v4', youtubeId: 'WhWc3b3KhnY', title: 'Pseudocode in 10 minutes', description: 'Citra explains sequence, selection and repetition before the first algorithms quiz.', category: 'Tutorials', publishedAt: '2026-10-12' },
  { id: 'v5', youtubeId: 'Y-rmzh0PI3c', title: 'Intro to IT — Group 3 presentation', description: 'Recording of the history of computing presentation, with the famous floppy disk.', category: 'Academic', publishedAt: '2026-10-24' },
]

export const announcements = [
  { id: 'a1', title: 'Web Design midterm project: guidelines are out', important: true, publishedAt: '2026-11-25', author: 'Academic Division', excerpt: 'Build a 3-page personal website. Deadline Friday, 12 December 2026 at 23:59.', body: 'The midterm project for Web Design Fundamentals has been announced by Mr. Arif Setiawan.\n\nBuild a 3-page personal website using semantic HTML and CSS. It must be responsive and include at least one form. Submit both the repository link and the deployed URL through the e-learning portal.\n\nDeadline: Friday, 12 December 2026, 23:59. The full guidelines PDF is in Learning Materials under Web Design Fundamentals. The Academic Division will hold a Q&A session on Wednesday after the study circle.' },
  { id: 'a2', title: 'Basic Mathematics class moved to Room C.304', important: true, publishedAt: '2026-11-24', author: 'Secretary', excerpt: 'Starting Monday 30 November, Basic Mathematics takes place in C.304 instead of C.201.', body: 'Room C.201 is being renovated, so starting Monday 30 November 2026 our Basic Mathematics class with Dr. Hendra Wijaya moves to Room C.304 (same floor as the lab).\n\nThe time does not change: 07:30–09:10. The timetable on this website has already been updated.' },
  { id: 'a3', title: 'Class fund (kas) for November', important: false, publishedAt: '2026-11-20', author: 'Treasurer', excerpt: 'Monthly class fund of Rp15.000 is due by 30 November. Current balance: Rp1.284.500.', body: 'Friendly reminder that the class fund for November (Rp15.000) is due by 30 November 2026. You can pay Dimas directly or transfer to the class account shared in the group chat.\n\nCurrent balance after Malam Keakraban expenses: Rp1.284.500. The full report is pinned in the group chat.' },
  { id: 'a4', title: 'Wednesday study circle: Algorithms quiz prep', important: false, publishedAt: '2026-11-17', author: 'Academic Division', excerpt: 'Library room 2.07, 15:30–17:00. We will go through arrays and nested loops.', body: 'This week\'s study circle focuses on the upcoming Algorithms & Programming quiz: arrays, nested loops and tracing tables.\n\nPlace: Library room 2.07\nTime: Wednesday, 15:30–17:00\nBring your laptop and the Lab 02 starter code from Learning Materials.' },
  { id: 'a5', title: 'Thank you for an amazing Malam Keakraban!', important: false, publishedAt: '2026-11-22', author: 'Events & Sports', excerpt: 'Photos are up in the gallery and the highlight video is on the Videos page.', body: 'Thank you to everyone who came to Malam Keakraban last Saturday — and special thanks to the decoration team for the blue and lilac balloons.\n\nThe photos are now in the Gallery under Events and the highlight video is on the Videos page.' },
  { id: 'a6', title: 'Class t-shirt order closes this Friday', important: false, publishedAt: '2026-11-10', author: 'Events & Sports', excerpt: 'Light blue, sizes S–XXL, Rp85.000. Fill in the size form via Intan.', body: 'Our class t-shirts (light blue with the KELAS1ATI logo on the back) are open for order until Friday 13 November 2026.\n\nPrice: Rp85.000, sizes S to XXL. Send your size and name to Intan.' },
]

const m = (id, name, nim, position, role, bio, interests) => ({ id, name, nim, position, role, bio, interests, photo: null })
// role: officer | division | member — used for filtering
export const students = [
  m('s1', 'Raka Pradipta', '2601001', 'Class President', 'officer', 'Keeps the group chat calm and the class on schedule.', ['Leadership', 'Backend']),
  m('s2', 'Nadia Kusumawardani', '2601002', 'Vice President', 'officer', 'Plans everything two weeks ahead. Coffee-powered.', ['UI Design', 'Public speaking']),
  m('s3', 'Salsabila Putri', '2601003', 'Secretary', 'officer', 'Writes the minutes and most of our announcements.', ['Writing', 'Databases']),
  m('s4', 'Dimas Ardiansyah', '2601004', 'Treasurer', 'officer', 'Knows the class fund balance to the last rupiah.', ['Spreadsheets', 'Fintech']),
  m('s5', 'Citra Anindya', '2601005', 'Academic Division', 'division', 'Explains pseudocode better than most textbooks.', ['Algorithms', 'Tutoring']),
  m('s6', 'Fikri Maulana', '2601006', 'Academic Division', 'division', 'The one you message when your loop never ends.', ['Python', 'Competitive programming']),
  m('s7', 'Gilang Ramadhan', '2601007', 'Media & Documentation', 'division', 'Behind the camera at every class event.', ['Video editing', 'Photography']),
  m('s8', 'Zahra Aulia', '2601008', 'Media & Documentation', 'division', 'Designs our posters and runs the class Instagram.', ['Illustration', 'Social media']),
  m('s9', 'Bagas Wicaksono', '2601009', 'Events & Sports', 'division', 'Futsal captain and part-time commentator.', ['Futsal', 'Event planning']),
  m('s10', 'Intan Permatasari', '2601010', 'Events & Sports', 'division', 'Organised Malam Keakraban and the t-shirt order.', ['Event planning', 'Marketing']),
  m('s11', 'Arya Nugroho', '2601011', 'Member', 'member', 'Two goals against 1TK and counting.', ['Futsal', 'Networking']),
  m('s12', 'Ayu Lestari', '2601012', 'Member', 'member', 'Front row in every math class.', ['Mathematics', 'Data analysis']),
  m('s13', 'Hana Fauziah', '2601013', 'Member', 'member', 'Turns lecture notes into colourful mind maps.', ['Note-taking', 'UI Design']),
  m('s14', 'Kevin Santoso', '2601014', 'Member', 'member', 'Built a Discord bot for our class in week three.', ['JavaScript', 'Automation']),
  m('s15', 'Melati Sari', '2601015', 'Member', 'member', 'Brings snacks to every study circle.', ['English', 'Content writing']),
  m('s16', 'Putri Ramadhani', '2601016', 'Member', 'member', 'Quiet, fast, and always first to finish the lab.', ['Web development', 'Linux']),
  m('s17', 'Rizky Hidayat', '2601017', 'Member', 'member', 'Hardware enthusiast — has opened every PC in the lab.', ['Hardware', 'IoT']),
  m('s18', 'Yoga Saputra', '2601018', 'Member', 'member', 'Late to the first photo, never late since.', ['Cyber security', 'Gaming']),
]

// day: 1 = Monday … 5 = Friday
export const schedules = [
  { id: 'c1', day: 1, start: '07:30', end: '09:10', subject: 'Basic Mathematics', lecturer: 'Dr. Hendra Wijaya, M.Kom.', room: 'C.304', credits: 2 },
  { id: 'c2', day: 1, start: '09:30', end: '12:00', subject: 'Algorithms & Programming', lecturer: 'Rina Marlina, S.Kom., M.Cs.', room: 'Lab C.310', credits: 3 },
  { id: 'c3', day: 2, start: '08:00', end: '09:40', subject: 'English for IT', lecturer: 'Dewi Anggraini, S.Pd., M.A.', room: 'B.105', credits: 2 },
  { id: 'c4', day: 2, start: '10:00', end: '11:40', subject: 'Pancasila Education', lecturer: 'Drs. Bambang Sutrisno, M.Si.', room: 'A.201', credits: 2 },
  { id: 'c5', day: 2, start: '13:00', end: '15:30', subject: 'Web Design Fundamentals', lecturer: 'Arif Setiawan, S.T., M.Kom.', room: 'Lab C.312', credits: 3 },
  { id: 'c6', day: 3, start: '07:30', end: '10:00', subject: 'Intro to Information Technology', lecturer: 'Siti Rahmawati, S.T., M.T.', room: 'C.302', credits: 3 },
  { id: 'c7', day: 3, start: '15:30', end: '17:00', subject: 'Study Circle (class activity)', lecturer: 'Academic Division', room: 'Library 2.07', credits: 0 },
  { id: 'c8', day: 4, start: '08:00', end: '10:30', subject: 'Algorithms & Programming (Lab)', lecturer: 'Rina Marlina, S.Kom., M.Cs.', room: 'Lab C.310', credits: 1 },
  { id: 'c9', day: 4, start: '13:00', end: '14:40', subject: 'Indonesian Language', lecturer: 'Wulan Sari, S.S., M.Hum.', room: 'B.204', credits: 2 },
  { id: 'c10', day: 5, start: '08:00', end: '09:40', subject: 'Basic Mathematics (Tutorial)', lecturer: 'Dr. Hendra Wijaya, M.Kom.', room: 'C.304', credits: 1 },
  { id: 'c11', day: 5, start: '13:30', end: '15:10', subject: 'Religious Education', lecturer: 'H. Ahmad Fauzi, Lc., M.A.', room: 'A.105', credits: 2 },
]

export const materials = [
  { id: 'l1', title: 'Week 1 — Introduction to Algorithms', subject: 'Algorithms & Programming', fileName: 'algorithms-week-01-intro.pdf', fileUrl: '/files/algorithms-week-01-intro.pdf', fileType: 'PDF', sizeBytes: 1105, uploadedAt: '2026-09-01', uploadedBy: 'Academic Division' },
  { id: 'l2', title: 'Lab 02 — Starter code (loops)', subject: 'Algorithms & Programming', fileName: 'algorithms-lab-02-starter-code.zip', fileUrl: '/files/algorithms-lab-02-starter-code.zip', fileType: 'ZIP', sizeBytes: 557, uploadedAt: '2026-11-12', uploadedBy: 'Fikri Maulana' },
  { id: 'l3', title: 'Sets & Logic — Notes and practice set', subject: 'Basic Mathematics', fileName: 'basic-math-sets-and-logic.pdf', fileUrl: '/files/basic-math-sets-and-logic.pdf', fileType: 'PDF', sizeBytes: 1096, uploadedAt: '2026-09-15', uploadedBy: 'Ayu Lestari' },
  { id: 'l4', title: 'Computer Systems — Lecture slides', subject: 'Intro to Information Technology', fileName: 'intro-it-slides-computer-systems.pdf', fileUrl: '/files/intro-it-slides-computer-systems.pdf', fileType: 'PDF', sizeBytes: 1065, uploadedAt: '2026-09-23', uploadedBy: 'Academic Division' },
  { id: 'l5', title: 'Vocabulary list 1', subject: 'English for IT', fileName: 'english-for-it-vocabulary.pdf', fileUrl: '/files/english-for-it-vocabulary.pdf', fileType: 'PDF', sizeBytes: 1039, uploadedAt: '2026-10-06', uploadedBy: 'Melati Sari' },
  { id: 'l6', title: 'Midterm project guidelines', subject: 'Web Design Fundamentals', fileName: 'web-design-uts-guidelines.pdf', fileUrl: '/files/web-design-uts-guidelines.pdf', fileType: 'PDF', sizeBytes: 1061, uploadedAt: '2026-11-25', uploadedBy: 'Academic Division' },
  { id: 'l7', title: 'Group assignment template', subject: 'Pancasila Education', fileName: 'pancasila-group-assignment-template.docx', fileUrl: '/files/pancasila-group-assignment-template.docx', fileType: 'DOCX', sizeBytes: 1061, uploadedAt: '2026-10-28', uploadedBy: 'Salsabila Putri' },
]
