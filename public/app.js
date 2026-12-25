(function () {
  'use strict';

  /* =====================================================================
     CONSTANTS & METADATA
     ===================================================================== */
  var STORAGE_KEY = 'studycraft_neo_data_v1';

  var SUBJECT_CARDS = [
    { key: 'Mathematics', label: 'Mathematics', bg: '#3B82F6', text: '#FFFFFF', soft: '#DBEAFE', desc: 'Numbers, logic & geometry', icon: 'math' },
    { key: 'Physics', label: 'Physics', bg: '#1E3A8A', text: '#FFFFFF', soft: '#DCE6FF', desc: 'Motion, energy & forces', icon: 'physics' },
    { key: 'Chemistry', label: 'Chemistry', bg: '#10B981', text: '#FFFFFF', soft: '#D1FAE5', desc: 'Matter, reactions & atoms', icon: 'chem' },
    { key: 'Biology', label: 'Biology', bg: '#F59E0B', text: '#1E1E1E', soft: '#FEF3C7', desc: 'Plants, cells & ecosystems', icon: 'bio' },
    { key: 'History', label: 'History', bg: '#F43F5E', text: '#FFFFFF', soft: '#FFE4E6', desc: 'Events, cultures & heritage', icon: 'history' },
    { key: 'Geography', label: 'Geography', bg: '#F472B6', text: '#1E1E1E', soft: '#FCE7F3', desc: 'Maps, climate & continents', icon: 'geo' }
  ];

  var ALL_SUBJECTS = [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
    'Geography',
    'General Science',
    'Mental Ability'
  ];

  var SUBJECT_META = {
    'Mathematics':     { color: '#3B82F6', soft: '#DBEAFE', text: '#FFFFFF' },
    'Physics':         { color: '#1E3A8A', soft: '#DCE6FF', text: '#FFFFFF' },
    'Chemistry':       { color: '#10B981', soft: '#D1FAE5', text: '#FFFFFF' },
    'Biology':         { color: '#F59E0B', soft: '#FEF3C7', text: '#1E1E1E' },
    'History':         { color: '#F43F5E', soft: '#FFE4E6', text: '#FFFFFF' },
    'Geography':       { color: '#F472B6', soft: '#FCE7F3', text: '#1E1E1E' },
    'General Science': { color: '#0D9488', soft: '#CCFBF1', text: '#FFFFFF' },
    'Mental Ability':  { color: '#6366F1', soft: '#E0E7FF', text: '#FFFFFF' }
  };

  var DIFFICULTIES = {
    easy:   { label: 'Easy',   seconds: 30, points: 10 },
    medium: { label: 'Medium', seconds: 20, points: 15 },
    hard:   { label: 'Hard',   seconds: 12, points: 20 }
  };

  var SKIN_TONES = ['#FFDFC4', '#F3C8A0', '#E0AC69', '#C68642', '#9C6239', '#6B3E26'];
  var HAIR_COLORS = ['#1E1E1E', '#4A2C2A', '#8D5524', '#C68642', '#E5B25D', '#B91C1C', '#2563EB', '#7C3AED'];
  var OUTFIT_COLORS = ['#3B82F6', '#1E3A8A', '#10B981', '#F59E0B', '#F43F5E', '#F472B6', '#8B5CF6', '#1E1E1E'];
  var BG_THEMES = [
    { key: 'cream',    label: 'Cream',    bg: '#FFF6D1', accent: '#FFD449' },
    { key: 'sky',      label: 'Sky',      bg: '#DBEAFE', accent: '#60A5FA' },
    { key: 'mint',     label: 'Mint',     bg: '#D1FAE5', accent: '#34D399' },
    { key: 'sunset',   label: 'Sunset',   bg: '#FFE4E6', accent: '#FB7185' },
    { key: 'lavender', label: 'Lavender', bg: '#EDE9FE', accent: '#A78BFA' },
    { key: 'peach',    label: 'Peach',    bg: '#FFEDD5', accent: '#FB923C' }
  ];
  var ORBITS = ['None', 'Ring', 'Dots', 'Sparkle'];
  var HAIR_STYLES = ['Short', 'Curly', 'Bob', 'Spiky', 'Ponytail', 'Bun'];
  var OUTFIT_STYLES = ['Tee', 'Hoodie', 'Jacket', 'Dress', 'Lab Coat', 'Varsity'];
  var ACCESSORIES = ['None', 'Glasses', 'Sunglasses', 'Cap', 'Crown', 'Headset', 'Bow'];

  var DEFAULT_AVATAR = {
    skin: '#F3C8A0',
    hairColor: '#1E1E1E',
    outfitColor: '#3B82F6',
    orbit: 'Sparkle',
    hairStyle: 'Short',
    outfit: 'Hoodie',
    accessory: 'Glasses',
    bg: 'cream'
  };

  /* =====================================================================
     DEFAULT SEED DATA
     ===================================================================== */
  function buildDefaultState() {
    return {
      admin: {
        name: 'Admin_Teacher',
        password: 'Admin@123',
        setupComplete: false
      },
      quizzes: [
        {
          id: 'quiz_class5_science',
          title: 'Class 5 General Science',
          subject: 'General Science',
          standard: 5,
          owner: 'admin',
          ownerName: 'Curriculum Library',
          isTemplate: true,
          createdAt: '2026-01-10T09:00:00Z',
          questions: [
            {
              text: 'Which gas do green plants absorb from the air during photosynthesis?',
              options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
              correctIndex: 1,
              explanation: 'Plants take in carbon dioxide through tiny leaf pores called stomata and release oxygen.'
            },
            {
              text: 'Which planet in our solar system is known as the Red Planet?',
              options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
              correctIndex: 1,
              explanation: 'Mars looks reddish because its soil contains lots of iron oxide (rust).'
            },
            {
              text: 'Which organ pumps blood to every part of the human body?',
              options: ['Lungs', 'Brain', 'Heart', 'Stomach'],
              correctIndex: 2,
              explanation: 'The heart is a muscular organ that continuously pumps oxygen-rich blood through arteries.'
            },
            {
              text: 'When liquid water turns into water vapour upon heating, the process is called:',
              options: ['Condensation', 'Freezing', 'Evaporation', 'Melting'],
              correctIndex: 2,
              explanation: 'Evaporation changes water from liquid to gas when molecules gain enough heat energy.'
            },
            {
              text: 'Which of these is a renewable source of energy?',
              options: ['Coal', 'Petroleum', 'Solar energy', 'Natural gas'],
              correctIndex: 2,
              explanation: 'Sunlight renews naturally every day and does not run out like fossil fuels.'
            },
            {
              text: 'A seesaw on a playground is an example of which simple machine?',
              options: ['Pulley', 'Lever', 'Screw', 'Wheel and axle'],
              correctIndex: 1,
              explanation: 'A seesaw balances a load around a fixed pivot point called the fulcrum.'
            },
            {
              text: 'Which two poles of a magnet attract each other?',
              options: ['North and North', 'South and South', 'North and South', 'Both sides repel'],
              correctIndex: 2,
              explanation: 'Opposite magnetic poles attract, while like poles push each other away.'
            },
            {
              text: 'Which vitamin do we mainly get when our skin is exposed to morning sunlight?',
              options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
              correctIndex: 3,
              explanation: 'Vitamin D helps our body absorb calcium for strong bones and teeth.'
            }
          ]
        },
        {
          id: 'quiz_class6_mental_math',
          title: 'Class 6 Mental Ability and Math',
          subject: 'Mathematics',
          standard: 6,
          owner: 'admin',
          ownerName: 'Curriculum Library',
          isTemplate: true,
          createdAt: '2026-01-12T09:00:00Z',
          questions: [
            {
              text: 'What comes next in the number pattern: 2, 6, 12, 20, 30, ___?',
              options: ['36', '40', '42', '44'],
              correctIndex: 2,
              explanation: 'Differences increase by 2 each time: +4, +6, +8, +10, so next is 30 + 12 = 42.'
            },
            {
              text: 'Which of the following numbers is a prime number?',
              options: ['21', '29', '35', '39'],
              correctIndex: 1,
              explanation: '29 has only two positive factors: 1 and 29.'
            },
            {
              text: 'What is the perimeter of a rectangle with length 9 cm and breadth 5 cm?',
              options: ['14 cm', '28 cm', '45 cm', '24 cm'],
              correctIndex: 1,
              explanation: 'Perimeter = 2 × (length + breadth) = 2 × (9 + 5) = 28 cm.'
            },
            {
              text: 'What is 3/4 expressed as a percentage?',
              options: ['25%', '50%', '75%', '80%'],
              correctIndex: 2,
              explanation: 'Multiply 3/4 by 100 to get 75%.'
            },
            {
              text: 'Find the odd one out: Triangle, Square, Cube, Pentagon.',
              options: ['Triangle', 'Square', 'Cube', 'Pentagon'],
              correctIndex: 2,
              explanation: 'A cube is a 3D solid shape, whereas the others are flat 2D polygons.'
            },
            {
              text: 'At exactly 3:00, what angle is formed between the hour hand and minute hand?',
              options: ['60°', '90°', '120°', '180°'],
              correctIndex: 1,
              explanation: 'Each hour mark represents 30°; 3 × 30° = 90° (a right angle).'
            },
            {
              text: 'If 4 notebooks cost ₹120, how much will 7 identical notebooks cost?',
              options: ['₹180', '₹200', '₹210', '₹240'],
              correctIndex: 2,
              explanation: 'One notebook costs 120 ÷ 4 = ₹30, so 7 notebooks cost 7 × 30 = ₹210.'
            },
            {
              text: 'Solve for x: 3x + 5 = 26',
              options: ['6', '7', '8', '9'],
              correctIndex: 1,
              explanation: 'Subtract 5 from both sides to get 3x = 21, then divide by 3: x = 7.'
            }
          ]
        }
      ],
      studyNotes: [
        {
          id: 'note_class5_science',
          title: 'Plants, Solar System & Energy',
          subject: 'General Science',
          standard: 5,
          owner: 'admin',
          ownerName: 'Curriculum Library',
          isTemplate: true,
          createdAt: '2026-01-10T09:00:00Z',
          summary: '• Green plants make their own food using sunlight, water, and carbon dioxide through photosynthesis, releasing oxygen.\n• Mars is called the Red Planet because its soil is rich in iron oxide (rust).\n• The heart is a muscular organ that pumps oxygen-rich blood through arteries to the entire body.\n• Heating turns liquid water into vapour (evaporation), while renewable energy sources like sunlight refill naturally every day.\n• Simple machines like levers (seesaws) reduce effort, and opposite magnetic poles (North and South) attract each other.',
          definitions: [
            { term: 'Photosynthesis', definition: 'The process by which green plants absorb carbon dioxide and sunlight to make food and release oxygen.' },
            { term: 'Stomata', definition: 'Tiny pores on the underside of leaves that let gases enter and leave a plant.' },
            { term: 'Evaporation', definition: 'The change of liquid water into water vapour when heated.' },
            { term: 'Renewable Energy', definition: 'Energy from natural sources like sunlight or wind that refills itself and does not run out.' },
            { term: 'Fulcrum', definition: 'The fixed pivot point around which a lever such as a seesaw turns.' }
          ],
          flashcards: [
            { front: 'Which gas do green plants absorb during photosynthesis?', back: 'Carbon dioxide (CO₂) — and they release oxygen.' },
            { front: 'Why does Mars look reddish?', back: 'Its soil contains lots of iron oxide (rust).' },
            { front: 'Which organ pumps blood through the body?', back: 'The heart.' },
            { front: 'Name one renewable source of energy.', back: 'Solar energy (sunlight), wind, or flowing water.' },
            { front: 'Which magnetic poles attract each other?', back: 'Opposite poles — North and South attract!' },
            { front: 'Which vitamin does morning sunlight help our skin produce?', back: 'Vitamin D, which keeps bones and teeth strong.' }
          ]
        },
        {
          id: 'note_class6_math',
          title: 'Patterns, Geometry & Fractions',
          subject: 'Mathematics',
          standard: 6,
          owner: 'admin',
          ownerName: 'Curriculum Library',
          isTemplate: true,
          createdAt: '2026-01-12T09:00:00Z',
          summary: '• Number patterns grow by spotting the difference between consecutive terms (for example +4, +6, +8, +10).\n• A prime number has exactly two positive factors: 1 and itself (such as 2, 3, 5, 7, 29).\n• Perimeter is the total distance around a 2D shape: for a rectangle, Perimeter = 2 × (length + breadth).\n• Convert a fraction to a percentage by multiplying by 100 (so 3/4 × 100 = 75%).\n• Each hour mark on an analog clock equals 30°, so 3:00 makes a 90° right angle.',
          definitions: [
            { term: 'Prime Number', definition: 'A whole number greater than 1 that has exactly two factors: 1 and itself.' },
            { term: 'Perimeter', definition: 'The total length of the outer boundary of a flat 2D shape.' },
            { term: 'Percentage', definition: 'A fraction expressed out of 100 using the % symbol.' },
            { term: 'Polygon', definition: 'A closed flat 2D shape formed by straight line segments, such as a triangle or pentagon.' },
            { term: 'Right Angle', definition: 'An angle that measures exactly 90°, like the corner of a square.' }
          ],
          flashcards: [
            { front: 'Next term in 2, 6, 12, 20, 30, ___?', back: '42 (differences increase by +2 each step: +4, +6, +8, +10, +12).' },
            { front: 'Formula for the perimeter of a rectangle?', back: '2 × (length + breadth).' },
            { front: 'What is 3/4 as a percentage?', back: '75% (multiply 3/4 by 100).' },
            { front: 'Angle between clock hands at 3:00?', back: '90° (a right angle).' },
            { front: 'Is 21 a prime number?', back: 'No — 21 can be divided by 3 and 7. (29 is prime!)' },
            { front: 'Solve: 3x + 5 = 26', back: 'x = 7 (subtract 5 to get 3x = 21, then divide by 3).' }
          ]
        }
      ],
      interactions: [
        {
          id: 'int_phet',
          name: 'PhET Interactive Simulations',
          url: 'https://phet.colorado.edu/',
          instructions: '1. Choose a subject such as Physics, Chemistry, or Math.\n2. Pick a grade-level simulation like Circuit Construction Kit or Balancing Equations.\n3. Press Play and adjust sliders to observe how changing variables affects the result.'
        },
        {
          id: 'int_geogebra',
          name: 'GeoGebra',
          url: 'https://www.geogebra.org/',
          instructions: '1. Open the Geometry or Graphing Calculator workspace.\n2. Plot points, draw triangles, or type a simple rule like y = 2x + 1.\n3. Drag vertices on the canvas to watch angles, lengths, and slopes update live.'
        }
      ],
      classes: [],
      students: {},
      submissions: [],
      session: {
        role: null,
        adminAuthenticated: false,
        demoMode: null,
        adminTab: 'home',
        teacherTab: 'classes',
        studentTab: 'dashboard',
        teacherName: '',
        studentKey: ''
      }
    };
  }

  /* =====================================================================
     STORAGE HELPERS
     ===================================================================== */
  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        var fresh = buildDefaultState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
        return fresh;
      }
      var parsed = JSON.parse(raw);
      var fallback = buildDefaultState();
      return {
        admin: Object.assign({}, fallback.admin, parsed.admin || {}),
        quizzes: Array.isArray(parsed.quizzes) ? parsed.quizzes : fallback.quizzes,
        studyNotes: Array.isArray(parsed.studyNotes) && parsed.studyNotes.length ? parsed.studyNotes : fallback.studyNotes,
        interactions: Array.isArray(parsed.interactions) ? parsed.interactions : fallback.interactions,
        classes: Array.isArray(parsed.classes) ? parsed.classes : [],
        students: parsed.students && typeof parsed.students === 'object' ? parsed.students : {},
        submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
        session: Object.assign({}, fallback.session, parsed.session || {})
      };
    } catch (e) {
      return buildDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota issues gracefully
    }
  }

  var state = loadState();

  /* Transient UI state (non-persistent view helpers) */
  var ui = {
    loginTab: 'student',
    loginStudentName: '',
    loginStudentClass: 5,
    loginTeacherName: '',
    loginTeacherPassword: '',
    loginPwVisible: false,
    loginError: '',

    setupName: '',
    setupPass: '',
    setupPassConfirm: '',
    setupPwVisible: false,
    setupError: '',

    adminProfileMsg: '',
    adminProfileErr: '',
    adminProfilePwVisible: false,
    adminQuizSearch: '',
    adminQuizStdFilter: 'all',

    notes: {
      activeNoteId: null,
      activeSection: 'summary', // 'summary' | 'definitions' | 'flashcards'
      cardIndex: 0,
      cardFlipped: false,
      knownMap: {}, // noteId -> { cardIdx: true }
      cardOrder: [],
      subjectFilter: 'all',
      stdFilter: 'all',
      search: '',
      msg: '',
      err: '',
      builder: {
        editingId: null,
        title: '',
        subject: 'General Science',
        standard: 5,
        summary: '',
        definitions: [{ term: '', definition: '' }],
        flashcards: [{ front: '', back: '' }],
        msg: '',
        err: ''
      }
    },

    studentSubjectFilter: 'all',
    joinCodeInput: '',
    joinMsg: '',
    joinErr: '',
    avatarSavedMsg: '',

    teacherClassName: '',
    teacherClassStd: 5,
    teacherClassMsg: '',
    teacherClassErr: '',
    teacherCopiedCode: '',
    teacherTemplateSearch: '',
    teacherTemplateStd: 'all',
    teacherAssignTarget: {}, // quizId -> classId
    teacherAssignMsg: '',
    teacherManageClassId: null,

    confirmDeleteId: null,

    interactionDraft: { id: null, name: '', url: '', instructions: '' },
    interactionMsg: '',
    interactionErr: '',

    siteRequestDraft: { name: '', url: '', instructions: '' },
    siteRequestMsg: '',
    siteRequestErr: '',
    quizRequestMsg: '',
    adminReqFilter: 'pending',
    adminReqMsg: '',
    adminReqNotes: {},

    cloudModalOpen: false,
    cloud: {
      signedIn: false,
      uid: null,
      displayName: null,
      photoURL: null,
      isAdmin: false,
      hasAccessToken: false,
      emailVerified: false,
      syncStatus: 'offline',
      syncMsg: 'Local backup active',
      authErr: ''
    },
    exportModal: {
      open: false,
      quizId: null,
      format: 'json',
      includeAnswerKey: true,
      busy: false,
      err: '',
      msg: '',
      driveLink: '',
      fileName: ''
    },
    driveModal: {
      open: false,
      busy: false,
      err: '',
      msg: '',
      files: [],
      confirmDeleteId: null,
      confirmDeleteName: ''
    },
    classroom: {
      loading: false,
      err: '',
      msg: '',
      courses: [],
      selectedCourseId: '',
      feedTab: 'feed',
      rosterStudents: [],
      rosterTeachers: [],
      announcements: [],
      courseWork: [],
      materials: [],
      activeWorkId: '',
      submissions: [],
      shareType: 'coursework',
      shareQuizId: '',
      shareSiteId: '',
      sharePoints: 100,
      shareNote: '',
      attachDriveLink: '',
      confirmAction: null
    },

    // Shared Quiz Builder draft for Admin and Teacher
    builder: {
      target: null, // 'admin' | 'teacher'
      editingId: null,
      title: '',
      subject: 'Mathematics',
      standard: 5,
      assignClassId: '',
      questions: [emptyQuestion()],
      msg: '',
      err: ''
    },

    // Active Student Quiz Gameplay
    play: {
      active: false,
      quizId: null,
      index: 0,
      timeLeft: 20,
      timeTotal: 20,
      answered: false,
      selectedOption: null,
      runCorrect: 0,
      runPoints: 0,
      runBestStreak: 0,
      runStreak: 0,
      answers: [], // { questionText, options, correctIndex, selectedOption, isCorrect, explanation }
      finished: false,
      timerId: null
    }
  };

  function emptyQuestion() {
    return {
      text: '',
      options: ['', '', '', ''],
      correctIndex: 0,
      explanation: ''
    };
  }

  function resetBuilder(target, quiz) {
    if (quiz) {
      ui.builder = {
        target: target,
        editingId: quiz.id,
        title: quiz.title,
        subject: quiz.subject,
        standard: quiz.standard,
        assignClassId: '',
        questions: quiz.questions.map(function (q) {
          return {
            text: q.text,
            options: [q.options[0] || '', q.options[1] || '', q.options[2] || '', q.options[3] || ''],
            correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
            explanation: q.explanation || ''
          };
        }),
        msg: '',
        err: ''
      };
    } else {
      ui.builder = {
        target: target,
        editingId: null,
        title: '',
        subject: 'Mathematics',
        standard: 5,
        assignClassId: '',
        questions: [emptyQuestion(), emptyQuestion()],
        msg: '',
        err: ''
      };
    }
  }

  /* =====================================================================
     UTILITIES
     ===================================================================== */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function generateJoinCode() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var existing = {};
    state.classes.forEach(function (c) { existing[c.joinCode] = true; });
    for (var tries = 0; tries < 200; tries++) {
      var code = '';
      for (var i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      if (!existing[code]) return code;
    }
    return 'ST' + Math.floor(1000 + Math.random() * 9000);
  }

  function safeUrl(raw) {
    var s = String(raw || '').trim();
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return s;
    if (/^[a-zA-Z0-9][a-zA-Z0-9.-]*\.[a-zA-Z]{2,}/.test(s)) return 'https://' + s;
    return '';
  }

  function subjectInfo(subj) {
    return SUBJECT_META[subj] || { color: '#3B82F6', soft: '#DBEAFE', text: '#FFFFFF' };
  }

  function quizMatchesSubjectCard(quiz, cardKey) {
    if (cardKey === 'all') return true;
    if (quiz.subject === cardKey) return true;
    if (cardKey === 'Mathematics' && quiz.subject === 'Mental Ability') return true;
    if ((cardKey === 'Biology' || cardKey === 'Chemistry' || cardKey === 'Physics') && quiz.subject === 'General Science') return true;
    return false;
  }

  function getCurrentStudent() {
    var key = state.session.studentKey;
    if (key && state.students[key]) return state.students[key];
    return null;
  }

  function ensureStudentProfile(name, standard) {
    var clean = String(name || 'Student').trim();
    var key = clean.toLowerCase();
    if (!state.students[key]) {
      state.students[key] = {
        name: clean,
        standard: Number(standard) || 5,
        avatar: Object.assign({}, DEFAULT_AVATAR),
        joinedClassCodes: [],
        points: 0,
        totalAnswered: 0,
        totalCorrect: 0,
        currentStreak: 0,
        bestStreak: 0,
        difficulty: 'medium',
        quizHistory: []
      };
    } else {
      state.students[key].name = clean;
      /* Preserve the class selected when the student first created their profile. */
      if (!state.students[key].standard && standard) state.students[key].standard = Number(standard);
      if (!state.students[key].avatar) state.students[key].avatar = Object.assign({}, DEFAULT_AVATAR);
      if (!Array.isArray(state.students[key].joinedClassCodes)) state.students[key].joinedClassCodes = [];
    }
    return key;
  }

  function getStudentAccuracy(student) {
    if (!student || !student.totalAnswered) return 0;
    return Math.round((student.totalCorrect / student.totalAnswered) * 100);
  }

  function stopTimer() {
    if (ui.play.timerId !== null) {
      clearInterval(ui.play.timerId);
      ui.play.timerId = null;
    }
  }

  /* =====================================================================
     INLINE SVG ICONS & AVATAR RENDERER (100% Offline)
     ===================================================================== */
  function iconSvg(name, size) {
    var s = size || 20;
    var attrs = 'width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    switch (name) {
      case 'book':     return '<svg ' + attrs + '><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>';
      case 'eye':      return '<svg ' + attrs + '><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>';
      case 'eye-off':  return '<svg ' + attrs + '><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"/><path d="m2 2 20 20"/></svg>';
      case 'math':     return '<svg ' + attrs + '><line x1="5" y1="9" x2="11" y2="9"/><line x1="8" y1="6" x2="8" y2="12"/><line x1="14" y1="9" x2="19" y2="9"/><line x1="5" y1="17" x2="11" y2="17"/><line x1="14" y1="15" x2="19" y2="19"/><line x1="19" y1="15" x2="14" y2="19"/></svg>';
      case 'physics':  return '<svg ' + attrs + '><circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(35 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-35 12 12)"/></svg>';
      case 'chem':     return '<svg ' + attrs + '><path d="M9 3h6"/><path d="M10 3v6.5L5.2 18A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-3L14 9.5V3"/><line x1="7.5" y1="15" x2="16.5" y2="15"/></svg>';
      case 'bio':      return '<svg ' + attrs + '><path d="M12 21c0-6 4-10 9-10 0 6-4 10-9 10z"/><path d="M12 21c0-6-4-10-9-10 0 6 4 10 9 10z"/><path d="M12 21V7"/><circle cx="12" cy="5" r="2"/></svg>';
      case 'history':  return '<svg ' + attrs + '><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-8h6v8"/><line x1="9" y1="9" x2="15" y2="9"/></svg>';
      case 'geo':      return '<svg ' + attrs + '><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a13 13 0 0 1 0 18"/><path d="M12 3a13 13 0 0 0 0 18"/></svg>';
      case 'plus':     return '<svg ' + attrs + '><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
      case 'trash':    return '<svg ' + attrs + '><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>';
      case 'edit':     return '<svg ' + attrs + '><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>';
      case 'ext':      return '<svg ' + attrs + '><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
      case 'play':     return '<svg ' + attrs + '><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></svg>';
      case 'logout':   return '<svg ' + attrs + '><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>';
      case 'copy':     return '<svg ' + attrs + '><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
      case 'back':     return '<svg ' + attrs + '><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
      case 'shuffle':  return '<svg ' + attrs + '><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>';
      case 'check':    return '<svg ' + attrs + '><polyline points="20 6 9 17 4 12"/></svg>';
      default:         return '';
    }
  }

  function renderAvatarSvg(avatar, cls) {
    var a = Object.assign({}, DEFAULT_AVATAR, avatar || {});
    var theme = BG_THEMES[0];
    for (var i = 0; i < BG_THEMES.length; i++) {
      if (BG_THEMES[i].key === a.bg) { theme = BG_THEMES[i]; break; }
    }

    var orbitBack = '';
    var orbitFront = '';
    if (a.orbit === 'Ring') {
      orbitBack = '<ellipse cx="100" cy="108" rx="84" ry="26" fill="none" stroke="' + theme.accent + '" stroke-width="6" transform="rotate(-14 100 108)"/>' +
                  '<ellipse cx="100" cy="108" rx="84" ry="26" fill="none" stroke="#1E1E1E" stroke-width="2.5" stroke-dasharray="10 6" transform="rotate(-14 100 108)"/>';
      orbitFront = '<path d="M21 128 A84 26 -14 0 0 179 88" fill="none" stroke="' + theme.accent + '" stroke-width="6" stroke-linecap="round"/>' +
                   '<path d="M21 128 A84 26 -14 0 0 179 88" fill="none" stroke="#1E1E1E" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="10 6"/>';
    } else if (a.orbit === 'Dots') {
      orbitFront = '<g class="orbit-spin">' +
        '<circle cx="100" cy="18" r="7" fill="#FFD449" stroke="#1E1E1E" stroke-width="2.5"/>' +
        '<circle cx="180" cy="100" r="6" fill="#10B981" stroke="#1E1E1E" stroke-width="2.5"/>' +
        '<circle cx="100" cy="182" r="5" fill="#F43F5E" stroke="#1E1E1E" stroke-width="2.5"/>' +
        '<circle cx="20" cy="100" r="6.5" fill="#3B82F6" stroke="#1E1E1E" stroke-width="2.5"/>' +
        '<circle cx="156" cy="40" r="4.5" fill="#F472B6" stroke="#1E1E1E" stroke-width="2"/>' +
        '<circle cx="44" cy="160" r="4.5" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="2"/>' +
      '</g>';
    } else if (a.orbit === 'Sparkle') {
      orbitFront = '<g>' +
        '<path d="M34 38 L37 46 L45 49 L37 52 L34 60 L31 52 L23 49 L31 46 Z" fill="#FFD449" stroke="#1E1E1E" stroke-width="2"/>' +
        '<path d="M166 30 L169 38 L177 41 L169 44 L166 52 L163 44 L155 41 L163 38 Z" fill="#F472B6" stroke="#1E1E1E" stroke-width="2"/>' +
        '<path d="M172 130 L174 136 L180 138 L174 140 L172 146 L170 140 L164 138 L170 136 Z" fill="#10B981" stroke="#1E1E1E" stroke-width="2"/>' +
        '<path d="M26 128 L28 134 L34 136 L28 138 L26 144 L24 138 L18 136 L24 134 Z" fill="#3B82F6" stroke="#1E1E1E" stroke-width="2"/>' +
      '</g>';
    }

    var hairBack = '';
    var hairFront = '';
    if (a.hairStyle === 'Short') {
      hairFront = '<path d="M58 92 C56 54, 144 54, 142 92 C136 74, 118 68, 100 72 C82 68, 64 74, 58 92 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>';
    } else if (a.hairStyle === 'Curly') {
      hairBack = '<circle cx="62" cy="84" r="18" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                 '<circle cx="138" cy="84" r="18" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                 '<circle cx="72" cy="60" r="18" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                 '<circle cx="128" cy="60" r="18" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                 '<circle cx="100" cy="52" r="20" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>';
      hairFront = '<path d="M62 84 C64 66, 136 66, 138 84 C124 72, 76 72, 62 84 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="2.5"/>';
    } else if (a.hairStyle === 'Bob') {
      hairBack = '<path d="M52 94 C50 48, 150 48, 148 94 L152 134 C144 138, 136 134, 134 128 L66 128 C64 134, 56 138, 48 134 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>';
      hairFront = '<path d="M56 90 C60 58, 140 58, 144 90 C130 74, 114 78, 100 72 C84 78, 70 74, 56 90 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>';
    } else if (a.hairStyle === 'Spiky') {
      hairFront = '<path d="M58 92 L54 66 L74 72 L82 46 L98 66 L112 42 L120 68 L142 56 L138 82 L148 92 C136 74, 116 70, 100 72 C84 70, 68 76, 58 92 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3" stroke-linejoin="round"/>';
    } else if (a.hairStyle === 'Ponytail') {
      hairBack = '<path d="M136 72 C164 68, 174 98, 166 126 C158 122, 148 112, 142 96 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                 '<ellipse cx="141" cy="78" rx="7" ry="7" fill="#FFD449" stroke="#1E1E1E" stroke-width="2.5"/>';
      hairFront = '<path d="M58 92 C58 50, 142 50, 142 92 C126 70, 74 70, 58 92 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>';
    } else if (a.hairStyle === 'Bun') {
      hairBack = '<circle cx="100" cy="40" r="18" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>';
      hairFront = '<path d="M58 92 C58 52, 142 52, 142 92 C126 72, 74 72, 58 92 Z" fill="' + a.hairColor + '" stroke="#1E1E1E" stroke-width="3"/>';
    }

    var outfitSvg = '';
    if (a.outfit === 'Tee') {
      outfitSvg = '<path d="M40 202 C42 158, 66 144, 100 144 C134 144, 158 158, 160 202 Z" fill="' + a.outfitColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                  '<path d="M84 144 C90 158, 110 158, 116 144" fill="' + a.skin + '" stroke="#1E1E1E" stroke-width="2.5"/>';
    } else if (a.outfit === 'Hoodie') {
      outfitSvg = '<path d="M36 202 C38 156, 64 142, 100 142 C136 142, 162 156, 164 202 Z" fill="' + a.outfitColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                  '<path d="M72 145 C80 166, 120 166, 128 145" fill="none" stroke="#1E1E1E" stroke-width="3"/>' +
                  '<line x1="90" y1="159" x2="90" y2="180" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
                  '<line x1="110" y1="159" x2="110" y2="180" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>' +
                  '<path d="M76 184 L124 184 L128 202 L72 202 Z" fill="rgba(0,0,0,0.14)" stroke="#1E1E1E" stroke-width="2"/>';
    } else if (a.outfit === 'Jacket') {
      outfitSvg = '<path d="M36 202 C38 156, 64 144, 100 144 C136 144, 162 156, 164 202 Z" fill="' + a.outfitColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                  '<path d="M84 144 L100 202 L116 144 Z" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="2.5"/>' +
                  '<path d="M76 145 L88 168 L74 172 Z" fill="rgba(0,0,0,0.15)" stroke="#1E1E1E" stroke-width="2"/>' +
                  '<path d="M124 145 L112 168 L126 172 Z" fill="rgba(0,0,0,0.15)" stroke="#1E1E1E" stroke-width="2"/>';
    } else if (a.outfit === 'Dress') {
      outfitSvg = '<path d="M46 202 C50 160, 72 146, 100 146 C128 146, 150 160, 154 202 Z" fill="' + a.outfitColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                  '<path d="M72 148 Q100 172 128 148" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="2.5"/>' +
                  '<rect x="60" y="176" width="80" height="8" rx="4" fill="#FFD449" stroke="#1E1E1E" stroke-width="2"/>';
    } else if (a.outfit === 'Lab Coat') {
      outfitSvg = '<path d="M36 202 C38 156, 64 144, 100 144 C136 144, 162 156, 164 202 Z" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="3"/>' +
                  '<path d="M86 144 L100 182 L114 144 Z" fill="' + a.outfitColor + '" stroke="#1E1E1E" stroke-width="2.5"/>' +
                  '<line x1="100" y1="182" x2="100" y2="202" stroke="#1E1E1E" stroke-width="2.5"/>' +
                  '<rect x="118" y="176" width="22" height="16" rx="3" fill="' + theme.bg + '" stroke="#1E1E1E" stroke-width="2"/>';
    } else if (a.outfit === 'Varsity') {
      outfitSvg = '<path d="M36 202 C38 156, 64 144, 100 144 C136 144, 162 156, 164 202 Z" fill="' + a.outfitColor + '" stroke="#1E1E1E" stroke-width="3"/>' +
                  '<path d="M36 202 C38 164, 52 152, 64 148 L64 202 Z" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="2.5"/>' +
                  '<path d="M164 202 C162 164, 148 152, 136 148 L136 202 Z" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="2.5"/>' +
                  '<circle cx="100" cy="166" r="3" fill="#FFD449"/><circle cx="100" cy="182" r="3" fill="#FFD449"/>' +
                  '<text x="76" y="176" font-size="14" font-weight="900" fill="#FFD449" stroke="#1E1E1E" stroke-width="0.6">A</text>';
    }

    var accSvg = '';
    if (a.accessory === 'Glasses') {
      accSvg = '<g fill="rgba(255,255,255,0.28)" stroke="#1E1E1E" stroke-width="3">' +
        '<rect x="68" y="92" width="26" height="18" rx="6"/>' +
        '<rect x="106" y="92" width="26" height="18" rx="6"/>' +
        '<line x1="94" y1="100" x2="106" y2="100"/>' +
        '<line x1="60" y1="98" x2="68" y2="100"/>' +
        '<line x1="132" y1="100" x2="140" y2="98"/>' +
      '</g>';
    } else if (a.accessory === 'Sunglasses') {
      accSvg = '<g stroke="#1E1E1E" stroke-width="3">' +
        '<path d="M66 93 H95 V103 C95 110, 66 110, 66 103 Z" fill="#1E1E1E"/>' +
        '<path d="M105 93 H134 V103 C134 110, 105 110, 105 103 Z" fill="#1E1E1E"/>' +
        '<line x1="95" y1="98" x2="105" y2="98"/>' +
        '<line x1="72" y1="98" x2="78" y2="104" stroke="#FFFFFF" stroke-width="2"/>' +
        '<line x1="111" y1="98" x2="117" y2="104" stroke="#FFFFFF" stroke-width="2"/>' +
      '</g>';
    } else if (a.accessory === 'Cap') {
      accSvg = '<g stroke="#1E1E1E" stroke-width="3">' +
        '<path d="M56 76 C58 46, 142 46, 144 76 Z" fill="' + a.outfitColor + '"/>' +
        '<path d="M52 74 H158 C154 84, 134 84, 120 79 H52 Z" fill="#1E1E1E"/>' +
        '<circle cx="100" cy="52" r="4" fill="#FFD449"/>' +
      '</g>';
    } else if (a.accessory === 'Crown') {
      accSvg = '<path d="M68 68 L64 42 L84 56 L100 34 L116 56 L136 42 L132 68 Z" fill="#FFD449" stroke="#1E1E1E" stroke-width="3" stroke-linejoin="round"/>' +
               '<circle cx="100" cy="56" r="3.5" fill="#F43F5E" stroke="#1E1E1E" stroke-width="1.8"/>';
    } else if (a.accessory === 'Headset') {
      accSvg = '<g stroke="#1E1E1E" stroke-width="3">' +
        '<path d="M56 98 C56 48, 144 48, 144 98" fill="none" stroke-width="6"/>' +
        '<rect x="48" y="88" width="14" height="28" rx="6" fill="' + a.outfitColor + '"/>' +
        '<rect x="138" y="88" width="14" height="28" rx="6" fill="' + a.outfitColor + '"/>' +
        '<path d="M144 114 Q138 128 118 126" fill="none" stroke-width="3"/>' +
        '<circle cx="116" cy="126" r="4" fill="#FFD449"/>' +
      '</g>';
    } else if (a.accessory === 'Bow') {
      accSvg = '<g stroke="#1E1E1E" stroke-width="2.5" fill="#F472B6">' +
        '<path d="M100 58 L80 46 L80 70 Z"/>' +
        '<path d="M100 58 L120 46 L120 70 Z"/>' +
        '<circle cx="100" cy="58" r="6" fill="#FFD449"/>' +
      '</g>';
    }

    return '<div class="' + (cls || 'avatar-frame') + '" style="background:' + theme.bg + '">' +
      '<svg viewBox="0 0 200 200" width="100%" height="100%" role="img" aria-label="Student avatar">' +
        '<circle cx="30" cy="30" r="14" fill="' + theme.accent + '" opacity="0.32"/>' +
        '<circle cx="176" cy="164" r="18" fill="' + theme.accent + '" opacity="0.3"/>' +
        orbitBack +
        hairBack +
        outfitSvg +
        '<rect x="88" y="130" width="24" height="22" rx="8" fill="' + a.skin + '" stroke="#1E1E1E" stroke-width="3"/>' +
        '<circle cx="60" cy="104" r="9" fill="' + a.skin + '" stroke="#1E1E1E" stroke-width="3"/>' +
        '<circle cx="140" cy="104" r="9" fill="' + a.skin + '" stroke="#1E1E1E" stroke-width="3"/>' +
        '<rect x="60" y="60" width="80" height="80" rx="36" fill="' + a.skin + '" stroke="#1E1E1E" stroke-width="3"/>' +
        '<circle cx="82" cy="101" r="4.5" fill="#1E1E1E"/>' +
        '<circle cx="118" cy="101" r="4.5" fill="#1E1E1E"/>' +
        '<circle cx="83.5" cy="99.5" r="1.4" fill="#FFFFFF"/>' +
        '<circle cx="119.5" cy="99.5" r="1.4" fill="#FFFFFF"/>' +
        '<ellipse cx="73" cy="112" rx="6" ry="3.5" fill="#F472B6" opacity="0.45"/>' +
        '<ellipse cx="127" cy="112" rx="6" ry="3.5" fill="#F472B6" opacity="0.45"/>' +
        '<path d="M88 117 Q100 128 112 117" fill="none" stroke="#1E1E1E" stroke-width="3" stroke-linecap="round"/>' +
        hairFront +
        accSvg +
        orbitFront +
      '</svg>' +
    '</div>';
  }

  function renderBrandMark() {
    return '<div class="brand">' +
      '<span class="brand-mark">' + iconSvg('book', 20) + '</span>' +
      '<span>StudyCraft</span>' +
    '</div>';
  }

  /* =====================================================================
     RENDER: OPENING LOGIN SCREEN
     (Zero mention of Admin anywhere on this screen!)
     ===================================================================== */
  function renderLogin() {
    var isStudent = ui.loginTab === 'student';
    var classPills = '';
    for (var c = 1; c <= 8; c++) {
      classPills += '<button type="button" class="class-pill' + (ui.loginStudentClass === c ? ' active' : '') + '" data-action="login-pick-class" data-val="' + c + '">' + c + '</button>';
    }

    var subjectChips = SUBJECT_CARDS.map(function (s) {
      return '<span class="subject-chip" style="background:' + s.bg + ';color:' + s.text + ';">' + esc(s.label) + '</span>';
    }).join('');

    var rightForm = '';
    if (isStudent) {
      rightForm =
        '<form data-form="student-login" novalidate>' +
          '<div class="field">' +
            '<label class="field-label" for="stu-name">Student Name</label>' +
            '<input id="stu-name" class="input" type="text" placeholder="Enter your full name" value="' + esc(ui.loginStudentName) + '" data-bind="loginStudentName" autocomplete="off" />' +
          '</div>' +
          '<div class="field">' +
            '<span class="field-label">Select Class (1 to 8)</span>' +
            '<div class="class-pills">' + classPills + '</div>' +
            '<span style="font-size:0.78rem;font-weight:700;color:var(--muted);">Your account stays locked to the class you choose first.</span>' +
          '</div>' +
          (ui.loginError ? '<div class="notice notice-err">' + esc(ui.loginError) + '</div>' : '') +
          '<button type="submit" class="btn btn-yellow btn-lg" style="margin-top:8px;">Start Studying</button>' +
        '</form>';
    } else {
      rightForm =
        '<form data-form="teacher-login" novalidate>' +
          '<div class="field">' +
            '<label class="field-label" for="tch-name">Teacher Name</label>' +
            '<input id="tch-name" class="input" type="text" placeholder="Enter your name" value="' + esc(ui.loginTeacherName) + '" data-bind="loginTeacherName" autocomplete="off" />' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="tch-pass">Password</label>' +
            '<div class="pw-wrap">' +
              '<input id="tch-pass" class="input" type="' + (ui.loginPwVisible ? 'text' : 'password') + '" placeholder="Enter password" value="' + esc(ui.loginTeacherPassword) + '" data-bind="loginTeacherPassword" />' +
              '<button type="button" class="pw-eye" data-action="toggle-login-pw" aria-label="' + (ui.loginPwVisible ? 'Hide password' : 'Show password') + '">' +
                iconSvg(ui.loginPwVisible ? 'eye-off' : 'eye', 18) +
              '</button>' +
            '</div>' +
          '</div>' +
          (ui.loginError ? '<div class="notice notice-err">' + esc(ui.loginError) + '</div>' : '') +
          '<button type="submit" class="btn btn-yellow btn-lg" style="margin-top:8px;">Sign in as teacher</button>' +
        '</form>';
    }

    return '<main class="login-stage">' +
      '<div class="login-card">' +
        '<section class="login-left">' +
          '<div>' +
            renderBrandMark() +
            '<h1 class="hero-title" style="margin-top:26px;">Learn, quiz, and build your streak.</h1>' +
            '<p class="hero-sub">Interactive practice quizzes, live classrooms, and customizable avatars built for Classes 1 to 8.</p>' +
          '</div>' +
          '<div style="display:flex;justify-content:center;">' +
            '<svg viewBox="0 0 280 155" width="260" height="144" aria-hidden="true">' +
              '<rect x="18" y="88" width="128" height="24" rx="8" fill="#3B82F6" stroke="#1E1E1E" stroke-width="3"/>' +
              '<rect x="30" y="64" width="112" height="24" rx="8" fill="#F43F5E" stroke="#1E1E1E" stroke-width="3"/>' +
              '<rect x="42" y="42" width="96" height="22" rx="8" fill="#10B981" stroke="#1E1E1E" stroke-width="3"/>' +
              '<rect x="160" y="26" width="96" height="106" rx="16" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="3"/>' +
              '<circle cx="208" cy="64" r="22" fill="#F472B6" stroke="#1E1E1E" stroke-width="2.5"/>' +
              '<path d="M198 64 L205 71 L220 56" fill="none" stroke="#1E1E1E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
              '<rect x="178" y="98" width="60" height="8" rx="4" fill="#1E1E1E"/>' +
              '<rect x="188" y="112" width="40" height="7" rx="3.5" fill="#F59E0B" stroke="#1E1E1E" stroke-width="2"/>' +
              '<circle cx="34" cy="24" r="10" fill="#FFFFFF" stroke="#1E1E1E" stroke-width="2.5"/>' +
              '<line x1="14" y1="136" x2="266" y2="136" stroke="#1E1E1E" stroke-width="3" stroke-linecap="round"/>' +
            '</svg>' +
          '</div>' +
          '<div class="subject-mini-grid">' + subjectChips + '</div>' +
        '</section>' +
        '<section class="login-right">' +
          '<h2 style="font-size:1.55rem;font-weight:900;margin-bottom:4px;">' + (isStudent ? 'Welcome, Student' : 'Teacher Sign In') + '</h2>' +
          '<p class="section-sub" style="margin-bottom:18px;">' + (isStudent ? 'Pick your class and jump straight into practice quizzes.' : 'Sign in to create classes, assign quizzes, and track progress.') + '</p>' +
          '<div class="toggle-bar" role="tablist" aria-label="Account type">' +
            '<button type="button" role="tab" aria-selected="' + isStudent + '" class="toggle-btn' + (isStudent ? ' active' : '') + '" data-action="login-tab" data-tab="student">Student</button>' +
            '<button type="button" role="tab" aria-selected="' + (!isStudent) + '" class="toggle-btn' + (!isStudent ? ' active' : '') + '" data-action="login-tab" data-tab="teacher">Teacher</button>' +
          '</div>' +
          rightForm +
          '<div style="margin-top:20px;padding-top:16px;border-top:1px solid rgba(30,30,30,0.1);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
            '<span style="font-size:0.78rem;font-weight:700;color:var(--muted);">' + (ui.cloud.signedIn ? 'Synced as ' + esc(ui.cloud.displayName || 'Google User') : 'Optional cloud sync across devices:') + '</span>' +
            (ui.cloud.signedIn
              ? renderSyncChip()
              : renderGoogleSignInBtn('Sync with Google', 'cloud-sign-in')) +
          '</div>' +
        '</section>' +
      '</div>' +
    '</main>';
  }

  /* =====================================================================
     RENDER: ADMIN FIRST-TIME SETUP CARD
     ===================================================================== */
  function renderAdminSetup() {
    return '<main class="setup-stage">' +
      '<div class="card card-lg setup-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;gap:10px;flex-wrap:wrap;">' +
          renderBrandMark() +
          '<span class="tag" style="background:var(--sun);">First-Time Setup</span>' +
        '</div>' +
        '<h1 style="font-size:1.65rem;font-weight:900;">Secure Your Admin Account</h1>' +
        '<p class="section-sub" style="margin-bottom:20px;">Before entering the dashboard, choose a custom Admin Name and a new Password.</p>' +
        '<form data-form="admin-setup" novalidate>' +
          '<div class="field">' +
            '<label class="field-label" for="adm-setup-name">Custom Admin Name</label>' +
            '<input id="adm-setup-name" class="input" type="text" placeholder="e.g. Principal_Maya" value="' + esc(ui.setupName) + '" data-bind="setupName" autocomplete="off" />' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="adm-setup-pass">New Password</label>' +
            '<div class="pw-wrap">' +
              '<input id="adm-setup-pass" class="input" type="' + (ui.setupPwVisible ? 'text' : 'password') + '" placeholder="Create a new password (min 4 chars)" value="' + esc(ui.setupPass) + '" data-bind="setupPass" />' +
              '<button type="button" class="pw-eye" data-action="toggle-setup-pw" aria-label="Show or hide password">' +
                iconSvg(ui.setupPwVisible ? 'eye-off' : 'eye', 18) +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="adm-setup-confirm">Confirm New Password</label>' +
            '<input id="adm-setup-confirm" class="input" type="' + (ui.setupPwVisible ? 'text' : 'password') + '" placeholder="Re-enter your new password" value="' + esc(ui.setupPassConfirm) + '" data-bind="setupPassConfirm" />' +
          '</div>' +
          (ui.setupError ? '<div class="notice notice-err">' + esc(ui.setupError) + '</div>' : '') +
          '<div style="display:flex;gap:10px;margin-top:8px;">' +
            '<button type="submit" class="btn btn-yellow btn-lg">Save &amp; Enter Dashboard</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</main>';
  }

  /* =====================================================================
     SHARED QUIZ BUILDER RENDERER (Admin & Teacher)
     ===================================================================== */
  function renderBuilderQuestionsColumn() {
    var b = ui.builder;
    var letters = ['A', 'B', 'C', 'D'];
    var cards = b.questions.map(function (q, qi) {
      var optRows = [0, 1, 2, 3].map(function (oi) {
        var isRight = q.correctIndex === oi;
        return '<div class="opt-edit-row">' +
          '<button type="button" class="ans-radio' + (isRight ? ' selected' : '') + '" data-action="builder-set-correct" data-qi="' + qi + '" data-oi="' + oi + '" title="Mark option ' + letters[oi] + ' as correct">' + letters[oi] + '</button>' +
          '<input class="input" type="text" placeholder="Option ' + letters[oi] + '" value="' + esc(q.options[oi]) + '" data-qfield="option" data-qi="' + qi + '" data-oi="' + oi + '" />' +
        '</div>';
      }).join('');

      return '<div class="q-editor-card">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">' +
          '<span class="tag" style="background:var(--sun);">Question ' + (qi + 1) + '</span>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="font-size:0.78rem;font-weight:800;color:var(--muted);">Correct: ' + letters[q.correctIndex] + '</span>' +
            (b.questions.length > 1
              ? '<button type="button" class="btn btn-sm btn-coral" data-action="builder-remove-q" data-qi="' + qi + '">' + iconSvg('trash', 14) + ' Remove</button>'
              : '') +
          '</div>' +
        '</div>' +
        '<div class="field">' +
          '<label class="field-label">Question Text</label>' +
          '<input class="input" type="text" placeholder="Write a clear multiple-choice question..." value="' + esc(q.text) + '" data-qfield="text" data-qi="' + qi + '" />' +
        '</div>' +
        '<div style="margin-bottom:10px;">' +
          '<div class="field-label" style="margin-bottom:6px;">Options (click letter button to select correct answer)</div>' +
          optRows +
        '</div>' +
        '<div class="field" style="margin-bottom:0;">' +
          '<label class="field-label">Explanation (optional)</label>' +
          '<input class="input" type="text" placeholder="Short explanation shown after answering" value="' + esc(q.explanation) + '" data-qfield="explanation" data-qi="' + qi + '" />' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">' +
        '<h3 style="font-size:1.15rem;font-weight:900;">Questions (' + b.questions.length + ')</h3>' +
        '<button type="button" class="btn btn-sm btn-blue" data-action="builder-add-q">' + iconSvg('plus', 15) + ' Add Question</button>' +
      '</div>' +
      cards +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px;">' +
        '<button type="button" class="btn btn-soft" data-action="builder-add-q">' + iconSvg('plus', 16) + ' Add Another Question</button>' +
        '<button type="submit" class="btn btn-yellow">' + (b.editingId ? 'Save Changes' : 'Save Quiz') + '</button>' +
        (b.editingId ? '<button type="button" class="btn btn-soft" data-action="builder-cancel-edit">Cancel Edit</button>' : '') +
      '</div>' +
    '</div>';
  }

  function renderBuilderMetadataColumn(mode) {
    var b = ui.builder;
    var subjOpts = ALL_SUBJECTS.map(function (s) {
      return '<option value="' + esc(s) + '"' + (b.subject === s ? ' selected' : '') + '>' + esc(s) + '</option>';
    }).join('');

    var classPills = '';
    for (var c = 1; c <= 8; c++) {
      classPills += '<button type="button" class="class-pill' + (Number(b.standard) === c ? ' active' : '') + '" data-action="builder-pick-class" data-val="' + c + '">' + c + '</button>';
    }

    var assignField = '';
    if (mode === 'teacher') {
      var myClasses = getTeacherClasses();
      if (myClasses.length > 0) {
        var clsOpts = '<option value="">Do not auto-assign yet</option>' + myClasses.map(function (cl) {
          return '<option value="' + esc(cl.id) + '"' + (b.assignClassId === cl.id ? ' selected' : '') + '>' + esc(cl.name) + ' (Class ' + cl.standard + ' — ' + esc(cl.joinCode) + ')</option>';
        }).join('');
        assignField = '<div class="field">' +
          '<label class="field-label" for="qb-assign">Assign to Class (optional)</label>' +
          '<select id="qb-assign" class="select" data-builder="assignClassId">' + clsOpts + '</select>' +
        '</div>';
      }
    }

    return '<div class="card">' +
      '<h3 style="font-size:1.18rem;font-weight:900;margin-bottom:4px;">' + (b.editingId ? 'Edit Quiz Details' : 'Quiz Details') + '</h3>' +
      '<p class="section-sub" style="margin-bottom:14px;">' +
        (mode === 'admin'
          ? 'Saved quizzes automatically appear as Templates for Teachers and Practice Quizzes for Students.'
          : 'Build a custom quiz for your classes. You can assign it directly right here.') +
      '</p>' +
      '<div class="field">' +
        '<label class="field-label" for="qb-title">Quiz Title</label>' +
        '<input id="qb-title" class="input" type="text" placeholder="e.g. Fractions & Decimals Sprint" value="' + esc(b.title) + '" data-builder="title" />' +
      '</div>' +
      '<div class="field">' +
        '<label class="field-label" for="qb-subj">Subject</label>' +
        '<select id="qb-subj" class="select" data-builder="subject">' + subjOpts + '</select>' +
      '</div>' +
      '<div class="field">' +
        '<span class="field-label">Standard (Class 1 to 8)</span>' +
        '<div class="class-pills compact">' + classPills + '</div>' +
      '</div>' +
      assignField +
      (b.err ? '<div class="notice notice-err">' + esc(b.err) + '</div>' : '') +
      (b.msg ? '<div class="notice notice-ok">' + esc(b.msg) + '</div>' : '') +
      '<button type="submit" class="btn btn-yellow btn-lg">' + (b.editingId ? 'Update Quiz' : 'Publish Quiz') + '</button>' +
    '</div>';
  }

  /* =====================================================================
     RENDER: ADMIN DASHBOARD
     ===================================================================== */
  function renderGoogleSignInBtn(label, actionName) {
    return '<button type="button" class="gsi-material-button" data-action="' + esc(actionName || 'cloud-sign-in') + '">' +
      '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">' +
        '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
        '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
        '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
        '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>' +
      '</svg>' +
      '<span>' + esc(label || 'Sign in with Google') + '</span>' +
    '</button>';
  }

  function renderSyncChip() {
    var st = ui.cloud.syncStatus || 'offline';
    var lbl = st === 'synced' ? 'Synced' : (st === 'syncing' ? 'Syncing...' : (st === 'error' ? 'Sync Issue' : 'Local'));
    return '<button type="button" class="sync-chip ' + esc(st) + '" data-action="open-cloud-modal" title="Cloud Sync &amp; Google Drive">' +
      '<span class="sync-dot"></span><span>' + esc(lbl) + '</span>' +
    '</button>';
  }

  function renderCloudModal() {
    if (!ui.cloudModalOpen) return '';
    var c = ui.cloud;
    var body = '';
    if (!c.signedIn) {
      body = '<p class="section-sub" style="margin-bottom:16px;">Sign in with Google to sync quizzes, study notes, classes, and progress across all your devices. Drive &amp; Classroom access can be enabled separately when needed.</p>' +
        (c.authErr ? '<div class="notice notice-err" style="margin-bottom:12px;">' + esc(c.authErr) + '</div>' : '') +
        '<div style="display:flex;justify-content:flex-start;margin-bottom:12px;">' + renderGoogleSignInBtn('Sign in with Google', 'cloud-sign-in') + '</div>' +
        '<div class="card-flat" style="font-size:0.82rem;"><strong>Offline backup active:</strong> Everything you do stays saved in this browser and automatically merges when you connect.</div>';
    } else {
      body = '<div class="card-flat" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">' +
          '<div>' +
            '<div style="font-weight:900;font-size:1rem;">' + esc(c.displayName || 'Connected Google Account') + '</div>' +
            '<div style="font-size:0.8rem;font-weight:700;color:var(--muted);">Status: ' + esc(c.syncMsg || c.syncStatus) + '</div>' +
          '</div>' +
          '<span class="tag" style="background:' + (c.syncStatus === 'synced' ? '#D1FAE5' : (c.syncStatus === 'error' ? '#FFE4E6' : '#FEF3C7')) + ';">' + esc(c.syncStatus.toUpperCase()) + '</span>' +
        '</div>' +
        (c.authErr ? '<div class="notice notice-err" style="margin-bottom:12px;">' + esc(c.authErr) + '</div>' : '') +
        (!c.hasAccessToken
          ? '<div class="card-flat" style="margin-bottom:12px;font-size:0.84rem;"><strong>Cloud Sync is active.</strong> Connect Google Drive &amp; Classroom below if you want to save files to Drive or post to Classroom.</div>' +
            '<div style="margin-bottom:12px;">' + renderGoogleSignInBtn('Connect Drive & Classroom', 'cloud-connect-apis') + '</div>'
          : '') +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-sm btn-yellow" data-action="cloud-sync-now">Sync Now</button>' +
          '<button type="button" class="btn btn-sm btn-blue" data-action="open-drive-modal">My Drive Quizzes</button>' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="cloud-sign-out">Disconnect Google</button>' +
        '</div>';
    }
    return '<div class="sc-modal-backdrop" data-action="close-modal-backdrop" data-modal="cloud">' +
      '<div class="sc-modal" role="dialog" aria-modal="true" aria-label="Cloud Sync and Google Drive">' +
        '<div class="sc-modal-head">' +
          '<h2 class="sc-modal-title">Cloud Sync &amp; Google Drive</h2>' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="close-cloud-modal">Close</button>' +
        '</div>' +
        body +
      '</div>' +
    '</div>';
  }

  function renderExportModal() {
    var em = ui.exportModal;
    if (!em.open) return '';
    var quiz = state.quizzes.find(function (q) { return q.id === em.quizId; });
    if (!quiz) return '';
    var formats = [
      { key: 'json', title: 'JSON Quiz', desc: 'Re-importable into StudyCraft Neo' },
      { key: 'csv', title: 'CSV Spreadsheet', desc: 'Opens cleanly in Google Sheets' },
      { key: 'html', title: 'Printable Worksheet', desc: 'Ready-to-print HTML handout' },
      { key: 'md', title: 'Study Sheet (.md)', desc: 'Clean Markdown notes format' }
    ];
    var formatBtns = formats.map(function (f) {
      return '<button type="button" class="sc-format-btn' + (em.format === f.key ? ' active' : '') + '" data-action="export-pick-format" data-val="' + f.key + '">' +
        '<strong>' + esc(f.title) + '</strong><span>' + esc(f.desc) + '</span>' +
      '</button>';
    }).join('');

    var driveBtn = ui.cloud.signedIn && ui.cloud.hasAccessToken
      ? '<button type="button" class="btn btn-blue" data-action="export-to-drive"' + (em.busy ? ' disabled' : '') + '>' + (em.busy ? 'Saving...' : 'Save to Google Drive') + '</button>'
      : renderGoogleSignInBtn('Connect Google to Save to Drive', 'cloud-connect-apis');

    return '<div class="sc-modal-backdrop" data-action="close-modal-backdrop" data-modal="export">' +
      '<div class="sc-modal" role="dialog" aria-modal="true" aria-label="Save or Export Quiz">' +
        '<div class="sc-modal-head">' +
          '<h2 class="sc-modal-title">Save / Export Quiz</h2>' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="close-export-modal">Close</button>' +
        '</div>' +
        '<div style="font-weight:900;font-size:1rem;margin-bottom:4px;">' + esc(quiz.title) + '</div>' +
        '<p class="section-sub" style="margin-bottom:14px;">' + esc(quiz.subject) + ' · Class ' + quiz.standard + ' · ' + quiz.questions.length + ' questions</p>' +
        '<div class="sc-format-grid">' + formatBtns + '</div>' +
        '<label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.88rem;margin-bottom:14px;cursor:pointer;">' +
          '<input type="checkbox" data-action="export-toggle-key"' + (em.includeAnswerKey ? ' checked' : '') + ' /> Include Answer Key &amp; Explanations' +
        '</label>' +
        (em.err ? '<div class="notice notice-err">' + esc(em.err) + '</div>' : '') +
        (em.msg ? '<div class="notice notice-ok">' + esc(em.msg) +
          (em.driveLink ? ' <a href="' + esc(safeUrl(em.driveLink)) + '" target="_blank" rel="noopener noreferrer" style="font-weight:900;color:#1D4ED8;text-decoration:underline;">Open in Drive</a>' : '') +
        '</div>' : '') +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-yellow" data-action="export-download-local">Download Locally</button>' +
          driveBtn +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderDriveModal() {
    var dm = ui.driveModal;
    if (!dm.open) return '';
    var isStudent = state.session.role === 'student';
    var listHtml = '';
    if (!ui.cloud.signedIn || !ui.cloud.hasAccessToken) {
      listHtml = '<p class="section-sub" style="margin-bottom:12px;">Connect Google Drive to view and manage quizzes saved in your Google Drive.</p>' +
        (ui.cloud.authErr ? '<div class="notice notice-err" style="margin-bottom:12px;">' + esc(ui.cloud.authErr) + '</div>' : '') +
        renderGoogleSignInBtn('Connect Google Drive', 'cloud-connect-apis');
    } else if (dm.busy && !dm.files.length) {
      listHtml = '<div class="empty-state">Loading files from Google Drive...</div>';
    } else if (!dm.files.length) {
      listHtml = '<div class="empty-state">No StudyCraft quizzes saved in Google Drive yet. Use Save / Export on any quiz card.</div>';
    } else {
      listHtml = '<div class="sc-row-list">' + dm.files.map(function (f) {
        var appProps = f.appProperties || {};
        var fmt = String(appProps.format || 'file').toUpperCase();
        var isJson = f.mimeType === 'application/json' || fmt === 'JSON';
        var confirming = dm.confirmDeleteId === f.id;
        return '<div class="sc-item-row">' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="font-weight:900;font-size:0.94rem;word-break:break-word;">' + esc(f.name) + '</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">' +
              '<span class="tag" style="background:#DBEAFE;">' + esc(fmt) + '</span>' +
              (appProps.standard ? '<span class="tag">Class ' + esc(String(appProps.standard)) + '</span>' : '') +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
            (f.webViewLink ? '<a class="btn btn-sm btn-soft" href="' + esc(safeUrl(f.webViewLink)) + '" target="_blank" rel="noopener noreferrer">Open</a>' : '') +
            (isJson && !isStudent ? '<button type="button" class="btn btn-sm btn-mint" data-action="drive-import-file" data-id="' + esc(f.id) + '">Import</button>' : '') +
            (confirming
              ? '<button type="button" class="btn btn-sm btn-coral" data-action="drive-delete-confirm" data-id="' + esc(f.id) + '">Confirm Delete</button>' +
                '<button type="button" class="btn btn-sm btn-soft" data-action="drive-delete-cancel">Cancel</button>'
              : '<button type="button" class="btn btn-sm btn-soft" data-action="drive-delete-ask" data-id="' + esc(f.id) + '" data-name="' + esc(f.name) + '">Delete</button>') +
          '</div>' +
        '</div>';
      }).join('') + '</div>';
    }

    return '<div class="sc-modal-backdrop" data-action="close-modal-backdrop" data-modal="drive">' +
      '<div class="sc-modal" role="dialog" aria-modal="true" aria-label="My Google Drive Quizzes">' +
        '<div class="sc-modal-head">' +
          '<h2 class="sc-modal-title">My Drive Quizzes</h2>' +
          '<div style="display:flex;gap:6px;">' +
            (ui.cloud.signedIn && ui.cloud.hasAccessToken ? '<button type="button" class="btn btn-sm btn-soft" data-action="drive-refresh">Refresh</button>' : '') +
            '<button type="button" class="btn btn-sm btn-soft" data-action="close-drive-modal">Close</button>' +
          '</div>' +
        '</div>' +
        (dm.err ? '<div class="notice notice-err">' + esc(dm.err) + '</div>' : '') +
        (dm.msg ? '<div class="notice notice-ok">' + esc(dm.msg) + '</div>' : '') +
        listHtml +
      '</div>' +
    '</div>';
  }

  function renderClassroomConfirmModal() {
    var ca = ui.classroom.confirmAction;
    if (!ca) return '';
    var label = ca.kind === 'coursework' ? 'Create Classroom Assignment' : (ca.kind === 'material' ? 'Post Study Material' : 'Post Announcement');
    return '<div class="sc-modal-backdrop" data-action="close-modal-backdrop" data-modal="classroom-confirm">' +
      '<div class="sc-modal" role="dialog" aria-modal="true" aria-label="Confirm Classroom Post">' +
        '<div class="sc-modal-head">' +
          '<h2 class="sc-modal-title">Confirm ' + esc(label) + '</h2>' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="cr-cancel-confirm">Cancel</button>' +
        '</div>' +
        '<div class="card-flat" style="margin-bottom:14px;font-size:0.9rem;">' +
          '<div><strong>Course:</strong> ' + esc(ca.courseName || ca.courseId) + '</div>' +
          '<div style="margin-top:4px;"><strong>Title:</strong> ' + esc(ca.title) + '</div>' +
          (ca.description ? '<div style="margin-top:4px;"><strong>Details:</strong> ' + esc(ca.description) + '</div>' : '') +
          (ca.url ? '<div style="margin-top:4px;word-break:break-all;"><strong>Link:</strong> ' + esc(ca.url) + '</div>' : '') +
          (ca.kind === 'coursework' ? '<div style="margin-top:4px;"><strong>Points:</strong> ' + esc(String(ca.maxPoints)) + '</div>' : '') +
        '</div>' +
        '<p class="section-sub" style="margin-bottom:14px;">This will publish immediately to everyone enrolled in this Google Classroom course.</p>' +
        '<div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-soft" data-action="cr-cancel-confirm">Cancel</button>' +
          '<button type="button" class="btn btn-yellow" data-action="cr-execute-confirm">Confirm &amp; Publish</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderClassroomTab(role) {
    var isTeacher = role === 'teacher';
    var cr = ui.classroom;
    if (!ui.cloud.signedIn || !ui.cloud.hasAccessToken) {
      return '<div class="card card-lg" style="max-width:620px;margin:0 auto;">' +
        '<h1 class="section-title" style="margin-bottom:6px;">Google Classroom</h1>' +
        '<p class="section-sub" style="margin-bottom:16px;">' + (isTeacher ? 'Connect Google to view your courses and rosters, assign quizzes, post announcements, and share interactive study websites.' : 'Connect Google to view your enrolled courses, announcements, study materials, and assignments.') + '</p>' +
        (ui.cloud.authErr ? '<div class="notice notice-err" style="margin-bottom:12px;">' + esc(ui.cloud.authErr) + '</div>' : '') +
        renderGoogleSignInBtn('Connect Google Classroom', 'cloud-connect-apis') +
      '</div>';
    }

    var courseOptions = cr.courses.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (cr.selectedCourseId === c.id ? ' selected' : '') + '>' + esc(c.name) + (c.section ? ' — ' + esc(c.section) : '') + '</option>';
    }).join('');

    var quizOptions = state.quizzes.map(function (q) {
      return '<option value="' + esc(q.id) + '"' + (cr.shareQuizId === q.id ? ' selected' : '') + '>' + esc(q.title) + ' (Class ' + q.standard + ')</option>';
    }).join('');

    var siteOptions = state.interactions.map(function (s) {
      return '<option value="' + esc(s.id) + '"' + (cr.shareSiteId === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>';
    }).join('');

    var feedTabs = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
      '<button type="button" class="btn btn-sm ' + (cr.feedTab === 'feed' ? 'btn-yellow' : 'btn-soft') + '" data-action="cr-feed-tab" data-val="feed">Stream &amp; Work</button>' +
      (isTeacher ? '<button type="button" class="btn btn-sm ' + (cr.feedTab === 'share' ? 'btn-yellow' : 'btn-soft') + '" data-action="cr-feed-tab" data-val="share">Share Quiz / Site</button>' : '') +
      (isTeacher ? '<button type="button" class="btn btn-sm ' + (cr.feedTab === 'roster' ? 'btn-yellow' : 'btn-soft') + '" data-action="cr-feed-tab" data-val="roster">Roster (' + cr.rosterStudents.length + ')</button>' : '') +
    '</div>';

    var mainContent = '';
    if (!cr.courses.length) {
      mainContent = cr.loading
        ? '<div class="empty-state">Loading Google Classroom courses...</div>'
        : '<div class="empty-state">No active Google Classroom courses found. Click Refresh Courses to check again.</div>';
    } else if (cr.feedTab === 'roster' && isTeacher) {
      mainContent = '<div class="grid-2">' +
        '<div class="card"><h3 style="font-size:1.1rem;font-weight:900;margin-bottom:10px;">Teachers (' + cr.rosterTeachers.length + ')</h3>' +
          (cr.rosterTeachers.length
            ? cr.rosterTeachers.map(function (t) {
                var name = (t.profile && t.profile.name && t.profile.name.fullName) || 'Teacher';
                return '<div class="student-row"><strong>' + esc(name) + '</strong></div>';
              }).join('')
            : '<p class="section-sub">No teachers listed.</p>') +
        '</div>' +
        '<div class="card"><h3 style="font-size:1.1rem;font-weight:900;margin-bottom:10px;">Students (' + cr.rosterStudents.length + ')</h3>' +
          (cr.rosterStudents.length
            ? cr.rosterStudents.map(function (s) {
                var name = (s.profile && s.profile.name && s.profile.name.fullName) || 'Student';
                return '<div class="student-row"><strong>' + esc(name) + '</strong></div>';
              }).join('')
            : '<p class="section-sub">No students enrolled yet.</p>') +
        '</div>' +
      '</div>';
    } else if (cr.feedTab === 'share' && isTeacher) {
      mainContent = '<div class="card" style="max-width:680px;">' +
        '<h3 style="font-size:1.18rem;font-weight:900;margin-bottom:12px;">Share to Selected Course</h3>' +
        '<div class="field"><label class="field-label">What would you like to post?</label>' +
          '<select class="select" data-cr="shareType">' +
            '<option value="coursework"' + (cr.shareType === 'coursework' ? ' selected' : '') + '>Quiz as Assignment (CourseWork)</option>' +
            '<option value="announcement"' + (cr.shareType === 'announcement' ? ' selected' : '') + '>Quiz Announcement</option>' +
            '<option value="material"' + (cr.shareType === 'material' ? ' selected' : '') + '>Interactive Study Website (Material)</option>' +
          '</select>' +
        '</div>' +
        (cr.shareType === 'material'
          ? '<div class="field"><label class="field-label">Study Website</label><select class="select" data-cr="shareSiteId">' + (siteOptions || '<option value="">No websites available</option>') + '</select></div>'
          : '<div class="field"><label class="field-label">Quiz</label><select class="select" data-cr="shareQuizId">' + (quizOptions || '<option value="">No quizzes available</option>') + '</select></div>' +
            (cr.shareType === 'coursework' ? '<div class="field"><label class="field-label">Max Points</label><input class="input" type="number" min="0" max="1000" value="' + esc(String(cr.sharePoints)) + '" data-cr="sharePoints" /></div>' : '') +
            '<div class="field"><label class="field-label">Optional Google Drive Link</label><input class="input" type="url" placeholder="https://drive.google.com/..." value="' + esc(cr.attachDriveLink) + '" data-cr="attachDriveLink" /></div>') +
        '<div class="field"><label class="field-label">Message / Instructions</label><textarea class="textarea" placeholder="Add helpful instructions for students..." data-cr="shareNote">' + esc(cr.shareNote) + '</textarea></div>' +
        '<button type="button" class="btn btn-yellow" data-action="cr-ask-publish">Review &amp; Publish to Classroom</button>' +
      '</div>';
    } else {
      var annHtml = cr.announcements.map(function (a) {
        return '<div class="sc-item-row"><div><div style="font-weight:800;font-size:0.94rem;white-space:pre-line;">' + esc(a.text || 'Announcement') + '</div>' +
          (a.alternateLink ? '<a href="' + esc(safeUrl(a.alternateLink)) + '" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem;font-weight:800;color:#1D4ED8;">Open in Classroom</a>' : '') +
        '</div><span class="tag" style="background:#DBEAFE;">Announcement</span></div>';
      }).join('');

      var cwHtml = cr.courseWork.map(function (cw) {
        return '<div class="sc-item-row"><div style="flex:1;">' +
          '<div style="font-weight:900;font-size:0.96rem;">' + esc(cw.title || 'Assignment') + '</div>' +
          (cw.description ? '<div style="font-size:0.84rem;color:var(--muted);margin-top:2px;">' + esc(cw.description) + '</div>' : '') +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">' +
            (cw.alternateLink ? '<a class="btn btn-sm btn-soft" href="' + esc(safeUrl(cw.alternateLink)) + '" target="_blank" rel="noopener noreferrer">Open</a>' : '') +
            (isTeacher ? '<button type="button" class="btn btn-sm btn-blue" data-action="cr-load-subs" data-id="' + esc(cw.id) + '">View Submissions</button>' : '') +
          '</div>' +
          (isTeacher && cr.activeWorkId === cw.id
            ? '<div class="card-flat" style="margin-top:8px;font-size:0.82rem;">' +
                (cr.submissions.length
                  ? cr.submissions.map(function (sb) {
                      return '<div>User ' + esc(sb.userId || '') + ' — <strong>' + esc(sb.state || 'NEW') + '</strong>' + (sb.assignedGrade !== undefined ? ' (' + esc(String(sb.assignedGrade)) + ' pts)' : '') + '</div>';
                    }).join('')
                  : 'No student submissions found yet.') +
              '</div>'
            : '') +
        '</div><span class="tag" style="background:#FEF3C7;">Assignment</span></div>';
      }).join('');

      var matHtml = cr.materials.map(function (m) {
        var firstLink = (m.materials && m.materials[0] && m.materials[0].link && m.materials[0].link.url) || '';
        return '<div class="sc-item-row"><div>' +
          '<div style="font-weight:900;font-size:0.96rem;">' + esc(m.title || 'Material') + '</div>' +
          (m.description ? '<div style="font-size:0.84rem;color:var(--muted);margin-top:2px;">' + esc(m.description) + '</div>' : '') +
          (firstLink ? '<a href="' + esc(safeUrl(firstLink)) + '" target="_blank" rel="noopener noreferrer" style="font-size:0.82rem;font-weight:800;color:#1D4ED8;display:inline-block;margin-top:4px;">Open Website</a>' : '') +
        '</div><span class="tag" style="background:#D1FAE5;">Material</span></div>';
      }).join('');

      mainContent = '<div class="grid-2">' +
        '<div class="card"><h3 style="font-size:1.1rem;font-weight:900;margin-bottom:10px;">Assignments &amp; Materials</h3>' +
          '<div class="sc-row-list">' + ((cwHtml + matHtml) || '<p class="section-sub">No assignments or study materials posted yet.</p>') + '</div>' +
        '</div>' +
        '<div class="card"><h3 style="font-size:1.1rem;font-weight:900;margin-bottom:10px;">Announcements</h3>' +
          '<div class="sc-row-list">' + (annHtml || '<p class="section-sub">No announcements yet.</p>') + '</div>' +
        '</div>' +
      '</div>';
    }

    return '<div class="section-head">' +
        '<div><h1 class="section-title">Google Classroom</h1><p class="section-sub">' + (isTeacher ? 'Manage your courses, share StudyCraft quizzes &amp; websites, and view submissions.' : 'View your enrolled Google Classroom courses, materials, and assignments.') + '</p></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          (cr.courses.length ? '<select class="select" style="width:220px;" data-cr="selectedCourseId">' + courseOptions + '</select>' : '') +
          '<button type="button" class="btn btn-sm btn-blue" data-action="cr-refresh-courses"' + (cr.loading ? ' disabled' : '') + '>' + (cr.loading ? 'Loading...' : 'Refresh Courses') + '</button>' +
        '</div>' +
      '</div>' +
      (cr.err ? '<div class="notice notice-err">' + esc(cr.err) + '</div>' : '') +
      (cr.msg ? '<div class="notice notice-ok">' + esc(cr.msg) + '</div>' : '') +
      (cr.courses.length ? feedTabs : '') +
      mainContent;
  }

  /* =====================================================================
     STUDY NOTES HELPERS & RENDERERS (Student / Teacher / Admin)
     ===================================================================== */
  function resetNoteBuilder(noteObj, defaultStd) {
    if (noteObj) {
      ui.notes.builder = {
        editingId: noteObj.id,
        title: noteObj.title || '',
        subject: noteObj.subject || 'General Science',
        standard: Number(noteObj.standard) || 5,
        summary: noteObj.summary || '',
        definitions: (noteObj.definitions && noteObj.definitions.length)
          ? noteObj.definitions.map(function (d) { return { term: d.term || '', definition: d.definition || '' }; })
          : [{ term: '', definition: '' }],
        flashcards: (noteObj.flashcards && noteObj.flashcards.length)
          ? noteObj.flashcards.map(function (c) { return { front: c.front || '', back: c.back || '' }; })
          : [{ front: '', back: '' }],
        msg: '',
        err: ''
      };
    } else {
      ui.notes.builder = {
        editingId: null,
        title: '',
        subject: 'General Science',
        standard: Number(defaultStd) || 5,
        summary: '',
        definitions: [{ term: '', definition: '' }],
        flashcards: [{ front: '', back: '' }],
        msg: '',
        err: ''
      };
    }
  }

  function openStudyNoteDeck(noteId) {
    var note = (state.studyNotes || []).find(function (n) { return n.id === noteId; });
    if (!note) return;
    var order = [];
    for (var i = 0; i < (note.flashcards || []).length; i++) order.push(i);
    ui.notes.activeNoteId = noteId;
    ui.notes.activeSection = 'summary';
    ui.notes.cardIndex = 0;
    ui.notes.cardFlipped = false;
    ui.notes.cardOrder = order;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getNoteSubmissionStatus(noteId) {
    for (var i = 0; i < state.submissions.length; i++) {
      var s = state.submissions[i];
      if (s.type === 'note' && s.noteId === noteId) return s;
    }
    return null;
  }

  function renderStudyNoteViewer(note, role) {
    var meta = subjectInfo(note.subject);
    var defs = note.definitions || [];
    var cards = note.flashcards || [];
    var sec = ui.notes.activeSection || 'summary';
    var order = (ui.notes.cardOrder && ui.notes.cardOrder.length === cards.length)
      ? ui.notes.cardOrder
      : cards.map(function (_, i) { return i; });
    var idx = Math.max(0, Math.min(Math.max(0, order.length - 1), ui.notes.cardIndex || 0));
    var realCardIdx = order[idx] !== undefined ? order[idx] : 0;
    var currentCard = cards[realCardIdx];
    var knownObj = ui.notes.knownMap[note.id] || {};
    var knownCount = Object.keys(knownObj).filter(function (k) { return knownObj[k]; }).length;
    var isKnown = Boolean(knownObj[realCardIdx]);
    var pct = cards.length ? Math.round((knownCount / cards.length) * 100) : 0;

    var secHtml = '';
    if (sec === 'definitions') {
      secHtml = defs.length
        ? '<div class="def-grid">' + defs.map(function (d) {
            return '<div class="def-card"><div class="def-term">' + esc(d.term) + '</div><div class="def-text">' + esc(d.definition) + '</div></div>';
          }).join('') + '</div>'
        : '<div class="empty-state">No definitions added to this note deck yet.</div>';
    } else if (sec === 'flashcards') {
      if (!cards.length) {
        secHtml = '<div class="empty-state">No flashcards added to this note deck yet.</div>';
      } else {
        secHtml = '<div class="flashcard-stage">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
            '<span class="tag tabular" style="background:#DBEAFE;">Card ' + (idx + 1) + ' of ' + cards.length + '</span>' +
            '<span class="tag tabular" style="background:#D1FAE5;">Mastered: ' + knownCount + '/' + cards.length + '</span>' +
          '</div>' +
          '<button type="button" class="flashcard-btn' + (ui.notes.cardFlipped ? ' flipped' : '') + '" data-action="note-flip-card" aria-pressed="' + (ui.notes.cardFlipped ? 'true' : 'false') + '" aria-label="Flip flashcard">' +
            '<div class="flashcard-inner">' +
              '<div class="flashcard-face flashcard-front">' +
                '<span class="flashcard-label">Prompt</span>' +
                '<div class="flashcard-text">' + esc(currentCard.front) + '</div>' +
                '<span class="flashcard-hint">Tap card or press Space to flip</span>' +
              '</div>' +
              '<div class="flashcard-face flashcard-back">' +
                '<span class="flashcard-label">Answer</span>' +
                '<div class="flashcard-text">' + esc(currentCard.back) + '</div>' +
                '<span class="flashcard-hint">Tap again to flip back</span>' +
              '</div>' +
            '</div>' +
          '</button>' +
          '<div class="flashcard-progress"><div class="flashcard-progress-fill" style="width:' + pct + '%;"></div></div>' +
          '<div class="flashcard-controls">' +
            '<button type="button" class="btn btn-sm btn-soft" data-action="note-prev-card"' + (cards.length <= 1 ? ' disabled' : '') + '>← Previous</button>' +
            '<button type="button" class="btn btn-sm ' + (isKnown ? 'btn-mint' : 'btn-yellow') + '" data-action="note-toggle-known" data-ci="' + realCardIdx + '">' + (isKnown ? '✓ Got It!' : 'Mark Got It') + '</button>' +
            '<button type="button" class="btn btn-sm btn-soft" data-action="note-shuffle-cards"' + (cards.length <= 1 ? ' disabled' : '') + '>Shuffle</button>' +
            '<button type="button" class="btn btn-sm btn-soft" data-action="note-next-card"' + (cards.length <= 1 ? ' disabled' : '') + '>Next →</button>' +
          '</div>' +
        '</div>';
      }
    } else {
      secHtml = note.summary
        ? '<div class="note-summary-box">' + esc(note.summary) + '</div>'
        : '<div class="empty-state">No topic summary provided for this note deck yet.</div>';
    }

    var quizCta = role === 'student'
      ? '<button type="button" class="btn btn-sm btn-yellow" data-action="student-tab" data-tab="dashboard">Practice Quizzes →</button>'
      : '';

    return '<div style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-sm btn-soft" data-action="note-close-deck">' + iconSvg('back', 15) + ' Back to Study Notes</button>' +
      quizCta +
    '</div>' +
    '<div class="card card-lg">' +
      '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
      '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;">' +
        '<div>' +
          '<h1 style="font-size:1.65rem;font-weight:900;">' + esc(note.title) + '</h1>' +
          '<div class="quiz-meta" style="margin-top:8px;">' +
            '<span class="tag" style="background:' + meta.soft + ';">' + esc(note.subject) + '</span>' +
            '<span class="tag">Class ' + note.standard + '</span>' +
            '<span class="tag tabular">' + defs.length + ' Definitions</span>' +
            '<span class="tag tabular">' + cards.length + ' Flashcards</span>' +
          '</div>' +
        '</div>' +
        '<span class="tag" style="background:' + (note.isTemplate ? '#FFF6D1' : '#E0E7FF') + ';">' + (note.isTemplate ? 'Curriculum Note' : 'By ' + esc(note.ownerName || 'Teacher')) + '</span>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">' +
        '<button type="button" class="btn btn-sm ' + (sec === 'summary' ? 'btn-yellow' : 'btn-soft') + '" data-action="note-section" data-val="summary">Topic Summary</button>' +
        '<button type="button" class="btn btn-sm ' + (sec === 'definitions' ? 'btn-yellow' : 'btn-soft') + '" data-action="note-section" data-val="definitions">Definitions (' + defs.length + ')</button>' +
        '<button type="button" class="btn btn-sm ' + (sec === 'flashcards' ? 'btn-yellow' : 'btn-soft') + '" data-action="note-section" data-val="flashcards">Flip Flashcards (' + cards.length + ')</button>' +
      '</div>' +
      secHtml +
    '</div>';
  }

  function renderStudyNotesTab(role, studentObj) {
    var allNotes = state.studyNotes || [];
    if (ui.notes.activeNoteId) {
      var found = allNotes.find(function (n) { return n.id === ui.notes.activeNoteId; });
      if (found && (role !== 'student' || (studentObj && Number(found.standard) === Number(studentObj.standard)))) {
        return renderStudyNoteViewer(found, role);
      }
      ui.notes.activeNoteId = null;
    }

    var isStudent = role === 'student';
    var isAdmin = role === 'admin';
    var lockedStd = isStudent && studentObj ? Number(studentObj.standard) : null;
    var tKey = (state.session.teacherName || '').trim().toLowerCase();
    var search = (ui.notes.search || '').trim().toLowerCase();
    var subjFilter = ui.notes.subjectFilter || 'all';
    var stdFilter = isStudent ? String(lockedStd) : (ui.notes.stdFilter || 'all');

    var visibleNotes = allNotes.filter(function (n) {
      if (isStudent) {
        if (!n.isTemplate && n.owner !== 'admin') return false;
        if (Number(n.standard) !== lockedStd) return false;
      } else if (role === 'teacher') {
        var isMine = n.owner === 'teacher' && (n.ownerName || '').trim().toLowerCase() === tKey;
        if (!n.isTemplate && n.owner !== 'admin' && !isMine) return false;
      }
      if (stdFilter !== 'all' && Number(n.standard) !== Number(stdFilter)) return false;
      if (subjFilter !== 'all' && n.subject !== subjFilter) return false;
      if (search && n.title.toLowerCase().indexOf(search) === -1 && n.subject.toLowerCase().indexOf(search) === -1) return false;
      return true;
    });

    var subjOpts = '<option value="all">All Subjects</option>' + ALL_SUBJECTS.map(function (s) {
      return '<option value="' + esc(s) + '"' + (subjFilter === s ? ' selected' : '') + '>' + esc(s) + '</option>';
    }).join('');

    var stdOpts = '<option value="all">All Classes</option>';
    for (var c = 1; c <= 8; c++) {
      stdOpts += '<option value="' + c + '"' + (String(stdFilter) === String(c) ? ' selected' : '') + '>Class ' + c + '</option>';
    }

    var cardsHtml = visibleNotes.map(function (n) {
      var meta = subjectInfo(n.subject);
      var confirmKey = 'note_' + n.id;
      var isOwner = isAdmin || (role === 'teacher' && n.owner === 'teacher' && (n.ownerName || '').trim().toLowerCase() === tKey);
      var sub = role === 'teacher' && isOwner ? getNoteSubmissionStatus(n.id) : null;
      var reqBtn = '';
      if (role === 'teacher' && isOwner) {
        if (n.isTemplate || (sub && sub.status === 'approved')) reqBtn = '<span class="tag" style="background:#D1FAE5;">In Library</span>';
        else if (sub && sub.status === 'pending') reqBtn = '<span class="tag" style="background:#FFF6D1;">Pending</span>';
        else reqBtn = '<button type="button" class="btn btn-sm btn-blue" data-action="teacher-request-note" data-id="' + esc(n.id) + '">' + (sub && sub.status === 'rejected' ? 'Resubmit' : 'Ask to Upload') + '</button>';
      }
      return '<article class="quiz-card">' +
        '<div>' +
          '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
          '<h3 style="font-size:1.12rem;font-weight:900;">' + esc(n.title) + '</h3>' +
          '<div class="quiz-meta">' +
            '<span class="tag" style="background:' + meta.soft + ';">' + esc(n.subject) + '</span>' +
            '<span class="tag">Class ' + n.standard + '</span>' +
            '<span class="tag tabular">' + (n.definitions ? n.definitions.length : 0) + ' Defs</span>' +
            '<span class="tag tabular">' + (n.flashcards ? n.flashcards.length : 0) + ' Cards</span>' +
          '</div>' +
          (sub && sub.status === 'rejected' && sub.adminNote
            ? '<div style="font-size:0.78rem;font-weight:700;color:#9F1239;margin-top:8px;">Feedback: ' + esc(sub.adminNote) + '</div>'
            : '') +
        '</div>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-sm btn-yellow" style="flex:1;" data-action="note-open-deck" data-id="' + esc(n.id) + '">Study &amp; Flashcards</button>' +
          (isOwner ? '<button type="button" class="btn btn-sm btn-soft" data-action="note-edit" data-id="' + esc(n.id) + '">Edit</button>' : '') +
          reqBtn +
          (isOwner
            ? (ui.confirmDeleteId === confirmKey
                ? '<button type="button" class="btn btn-sm btn-coral" data-action="note-delete-confirm" data-id="' + esc(n.id) + '">Confirm</button>' +
                  '<button type="button" class="btn btn-sm btn-soft" data-action="cancel-delete">Cancel</button>'
                : '<button type="button" class="btn btn-sm btn-soft" data-action="ask-delete" data-key="' + esc(confirmKey) + '">Delete</button>')
            : '') +
        '</div>' +
      '</article>';
    }).join('');

    var header = '<div class="section-head">' +
      '<div><h1 class="section-title">Study Notes</h1><p class="section-sub">' +
        (isStudent
          ? 'Review Class ' + lockedStd + ' topic summaries, key definitions, and flip flashcards before taking quizzes.'
          : 'Create and share topic summaries, key definitions, and interactive flashcards synced with students.') +
      '</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<input class="input" style="width:200px;" type="search" placeholder="Search notes..." value="' + esc(ui.notes.search) + '" data-note-filter="search" />' +
        '<select class="select" style="width:150px;" data-note-filter="subjectFilter">' + subjOpts + '</select>' +
        (!isStudent ? '<select class="select" style="width:130px;" data-note-filter="stdFilter">' + stdOpts + '</select>' : '') +
      '</div>' +
    '</div>';

    if (isStudent) {
      return header + (visibleNotes.length
        ? '<div class="grid-2">' + cardsHtml + '</div>'
        : '<div class="empty-state">No Study Notes available for Class ' + lockedStd + ' matching this filter yet.</div>');
    }

    var nb = ui.notes.builder;
    var builderSubjOpts = ALL_SUBJECTS.map(function (s) {
      return '<option value="' + esc(s) + '"' + (nb.subject === s ? ' selected' : '') + '>' + esc(s) + '</option>';
    }).join('');
    var builderStdPills = '';
    for (var k = 1; k <= 8; k++) {
      builderStdPills += '<button type="button" class="class-pill' + (Number(nb.standard) === k ? ' active' : '') + '" data-action="note-builder-std" data-val="' + k + '">' + k + '</button>';
    }

    var defRows = nb.definitions.map(function (d, i) {
      return '<div class="sc-item-row" style="flex-direction:column;align-items:stretch;">' +
        '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
          '<input class="input" style="flex:1;min-width:140px;" type="text" placeholder="Term (e.g. Photosynthesis)" value="' + esc(d.term) + '" data-nbdef="term" data-idx="' + i + '" />' +
          (nb.definitions.length > 1 ? '<button type="button" class="btn btn-sm btn-soft" data-action="note-remove-def" data-idx="' + i + '">Remove</button>' : '') +
        '</div>' +
        '<textarea class="textarea" style="min-height:60px;" placeholder="Clear definition..." data-nbdef="definition" data-idx="' + i + '">' + esc(d.definition) + '</textarea>' +
      '</div>';
    }).join('');

    var cardRows = nb.flashcards.map(function (fc, i) {
      return '<div class="sc-item-row" style="flex-direction:column;align-items:stretch;">' +
        '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;">' +
          '<span class="tag" style="background:#FFF6D1;">Flashcard ' + (i + 1) + '</span>' +
          (nb.flashcards.length > 1 ? '<button type="button" class="btn btn-sm btn-soft" data-action="note-remove-card" data-idx="' + i + '">Remove</button>' : '') +
        '</div>' +
        '<input class="input" type="text" placeholder="Front (question or prompt)" value="' + esc(fc.front) + '" data-nbcard="front" data-idx="' + i + '" />' +
        '<input class="input" type="text" placeholder="Back (answer or explanation)" value="' + esc(fc.back) + '" data-nbcard="back" data-idx="' + i + '" />' +
      '</div>';
    }).join('');

    var builderHtml = '<form data-form="note-builder" data-mode="' + esc(role) + '" novalidate>' +
      '<div class="card" style="margin-bottom:24px;">' +
        '<h2 style="font-size:1.22rem;font-weight:900;margin-bottom:12px;">' + (nb.editingId ? 'Edit Study Note Deck' : 'Create Study Note Deck') + '</h2>' +
        '<div class="grid-2">' +
          '<div class="field"><label class="field-label">Topic Title</label><input class="input" type="text" placeholder="e.g. Force, Friction &amp; Motion" value="' + esc(nb.title) + '" data-nb="title" /></div>' +
          '<div class="field"><label class="field-label">Subject</label><select class="select" data-nb="subject">' + builderSubjOpts + '</select></div>' +
        '</div>' +
        '<div class="field"><span class="field-label">Class (1 to 8)</span><div class="class-pills">' + builderStdPills + '</div></div>' +
        '<div class="field"><label class="field-label">Topic Summary</label><textarea class="textarea" style="min-height:110px;" placeholder="Key bullet points and takeaways students should read before the quiz..." data-nb="summary">' + esc(nb.summary) + '</textarea></div>' +
        '<div class="grid-2" style="margin-top:10px;">' +
          '<div><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;"><span class="field-label" style="margin:0;">Key Definitions</span><button type="button" class="btn btn-sm btn-soft" data-action="note-add-def">+ Add Term</button></div><div class="sc-row-list">' + defRows + '</div></div>' +
          '<div><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;"><span class="field-label" style="margin:0;">Flip Flashcards</span><button type="button" class="btn btn-sm btn-soft" data-action="note-add-card">+ Add Card</button></div><div class="sc-row-list">' + cardRows + '</div></div>' +
        '</div>' +
        (nb.err ? '<div class="notice notice-err" style="margin-top:14px;">' + esc(nb.err) + '</div>' : '') +
        (nb.msg ? '<div class="notice notice-ok" style="margin-top:14px;">' + esc(nb.msg) + '</div>' : '') +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
          '<button type="submit" class="btn btn-yellow">' + (nb.editingId ? 'Save Changes' : (isAdmin ? 'Publish Study Note' : 'Save Study Note')) + '</button>' +
          (nb.editingId ? '<button type="button" class="btn btn-soft" data-action="note-cancel-edit">Cancel Edit</button>' : '') +
        '</div>' +
      '</div>' +
    '</form>';

    return header +
      (ui.notes.msg ? '<div class="notice notice-ok">' + esc(ui.notes.msg) + '</div>' : '') +
      builderHtml +
      '<div class="section-head"><h2 class="section-title">Saved Study Notes (' + visibleNotes.length + ')</h2></div>' +
      (visibleNotes.length ? '<div class="grid-3">' + cardsHtml + '</div>' : '<div class="empty-state">No study note decks match this filter yet.</div>');
  }

  function renderAdminDashboard() {
    var tab = state.session.adminTab || 'home';
    var pendingCount = state.submissions.filter(function (s) { return s.status === 'pending'; }).length;
    var topbar = '<header class="topbar"><div class="topbar-inner">' +
      renderBrandMark() +
      '<nav class="nav-pills" aria-label="Admin navigation">' +
        '<button type="button" class="nav-pill' + (tab === 'home' ? ' active' : '') + '" data-action="admin-tab" data-tab="home">Home</button>' +
        '<button type="button" class="nav-pill' + (tab === 'quiz' ? ' active' : '') + '" data-action="admin-tab" data-tab="quiz">Quiz</button>' +
        '<button type="button" class="nav-pill' + (tab === 'notes' ? ' active' : '') + '" data-action="admin-tab" data-tab="notes">Study Notes</button>' +
        '<button type="button" class="nav-pill' + (tab === 'interactions' ? ' active' : '') + '" data-action="admin-tab" data-tab="interactions">Interactions</button>' +
        '<button type="button" class="nav-pill' + (tab === 'requests' ? ' active' : '') + '" data-action="admin-tab" data-tab="requests">Requests' + (pendingCount ? ' (' + pendingCount + ')' : '') + '</button>' +
        '<button type="button" class="nav-pill' + (tab === 'profile' ? ' active' : '') + '" data-action="admin-tab" data-tab="profile">Profile</button>' +
      '</nav>' +
      '<div class="topbar-actions">' +
        renderSyncChip() +
        '<button type="button" class="btn btn-sm btn-blue" data-action="enter-demo" data-demo="teacher">Teacher Demo Mode</button>' +
        '<button type="button" class="btn btn-sm btn-pink" data-action="enter-demo" data-demo="student">Student Demo Mode</button>' +
        '<button type="button" class="btn btn-sm btn-soft" data-action="sign-out">' + iconSvg('logout', 15) + ' Sign Out</button>' +
      '</div>' +
    '</div></header>';

    var body = '';
    if (tab === 'home') {
      body = renderAdminHome();
    } else if (tab === 'quiz') {
      body = renderAdminQuizTab();
    } else if (tab === 'notes') {
      body = renderStudyNotesTab('admin', null);
    } else if (tab === 'interactions') {
      body = renderAdminInteractionsTab();
    } else if (tab === 'requests') {
      body = renderAdminRequestsTab();
    } else if (tab === 'profile') {
      body = renderAdminProfileTab();
    }

    return topbar + '<main class="container">' + body + '</main>';
  }

  function renderAdminHome() {
    var totalStudents = Object.keys(state.students).length;
    var pendingReqs = state.submissions.filter(function (s) { return s.status === 'pending'; }).length;
    var quizCards = state.quizzes.map(function (q) {
      var meta = subjectInfo(q.subject);
      return '<article class="quiz-card">' +
        '<div>' +
          '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
          '<h3 style="font-size:1.12rem;font-weight:900;">' + esc(q.title) + '</h3>' +
          '<div class="quiz-meta">' +
            '<span class="tag" style="background:' + meta.soft + ';">' + esc(q.subject) + '</span>' +
            '<span class="tag">Class ' + q.standard + '</span>' +
            '<span class="tag tabular">' + q.questions.length + ' Qs</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<span style="font-size:0.78rem;font-weight:700;color:var(--muted);">' + (q.owner === 'admin' ? 'Template Quiz' : 'By ' + esc(q.ownerName || 'Teacher')) + '</span>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-sm btn-soft" data-action="open-export" data-id="' + esc(q.id) + '">Save / Export</button>' +
            '<button type="button" class="btn btn-sm btn-yellow" data-action="admin-edit-quiz" data-id="' + esc(q.id) + '">' + iconSvg('edit', 14) + ' Edit</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    return '<section class="card card-tint-sun" style="margin-bottom:22px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">' +
      '<div>' +
        '<h1 style="font-size:1.85rem;font-weight:900;">Hello, ' + esc(state.admin.name) + '</h1>' +
        '<p class="section-sub">Manage curriculum quizzes, interactive study websites, teacher upload requests, and preview Teacher or Student experiences.</p>' +
        '<p style="font-size:0.8rem;font-weight:700;color:var(--muted);margin-top:6px;">Demo Mode exit: press Ctrl + A on a keyboard, or tap the StudyCraft logo 5 times (or hold it for 1 second) on phones.</p>' +
      '</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-yellow" data-action="admin-tab" data-tab="quiz">' + iconSvg('plus', 16) + ' Create Quiz</button>' +
        '<button type="button" class="btn btn-soft" data-action="admin-tab" data-tab="requests">Review Requests' + (pendingReqs ? ' (' + pendingReqs + ')' : '') + '</button>' +
      '</div>' +
    '</section>' +
    '<div class="grid-4" style="margin-bottom:24px;">' +
      '<div class="card" style="background:#DBEAFE;"><div class="stat-num tabular" style="font-size:2rem;">' + state.quizzes.length + '</div><div class="stat-lbl" style="font-size:0.84rem;">Total Quizzes</div></div>' +
      '<div class="card" style="background:#D1FAE5;"><div class="stat-num tabular" style="font-size:2rem;">' + state.interactions.length + '</div><div class="stat-lbl" style="font-size:0.84rem;">Interactive Sites</div></div>' +
      '<div class="card" style="background:#FCE7F3;cursor:pointer;" data-action="admin-tab" data-tab="requests"><div class="stat-num tabular" style="font-size:2rem;">' + pendingReqs + '</div><div class="stat-lbl" style="font-size:0.84rem;">Pending Requests</div></div>' +
      '<div class="card" style="background:#FEF3C7;"><div class="stat-num tabular" style="font-size:2rem;">' + totalStudents + '</div><div class="stat-lbl" style="font-size:0.84rem;">Student Profiles</div></div>' +
    '</div>' +
    '<div class="section-head">' +
      '<div><h2 class="section-title">All Created Quizzes</h2><p class="section-sub">Target classes and question counts across your study library.</p></div>' +
    '</div>' +
    (state.quizzes.length
      ? '<div class="grid-3">' + quizCards + '</div>'
      : '<div class="empty-state">No quizzes yet. Open the Quiz tab to build your first quiz.</div>');
  }

  function renderAdminQuizTab() {
    if (ui.builder.target !== 'admin') resetBuilder('admin', null);

    var filterStd = ui.adminQuizStdFilter;
    var qStr = ui.adminQuizSearch.trim().toLowerCase();
    var list = state.quizzes.filter(function (q) {
      if (filterStd !== 'all' && Number(q.standard) !== Number(filterStd)) return false;
      if (qStr && q.title.toLowerCase().indexOf(qStr) === -1 && q.subject.toLowerCase().indexOf(qStr) === -1) return false;
      return true;
    });

    var stdOpts = '<option value="all">All Classes</option>';
    for (var c = 1; c <= 8; c++) {
      stdOpts += '<option value="' + c + '"' + (String(filterStd) === String(c) ? ' selected' : '') + '>Class ' + c + '</option>';
    }

    var listHtml = list.map(function (q) {
      var meta = subjectInfo(q.subject);
      var confirmKey = 'quiz_' + q.id;
      return '<div class="quiz-card">' +
        '<div>' +
          '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
          '<h4 style="font-size:1.06rem;font-weight:900;">' + esc(q.title) + '</h4>' +
          '<div class="quiz-meta">' +
            '<span class="tag" style="background:' + meta.soft + ';">' + esc(q.subject) + '</span>' +
            '<span class="tag">Class ' + q.standard + '</span>' +
            '<span class="tag tabular">' + q.questions.length + ' Qs</span>' +
            '<span class="tag" style="background:' + (q.owner === 'admin' ? '#FFF6D1' : '#E0E7FF') + ';">' + (q.owner === 'admin' ? 'Template' : esc(q.ownerName || 'Teacher')) + '</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-sm btn-yellow" data-action="admin-edit-quiz" data-id="' + esc(q.id) + '">' + iconSvg('edit', 14) + ' Edit</button>' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="open-export" data-id="' + esc(q.id) + '">Save / Export</button>' +
          (ui.confirmDeleteId === confirmKey
            ? '<button type="button" class="btn btn-sm btn-coral" data-action="delete-quiz-confirm" data-id="' + esc(q.id) + '">Confirm Delete</button>' +
              '<button type="button" class="btn btn-sm btn-soft" data-action="cancel-delete">Cancel</button>'
            : '<button type="button" class="btn btn-sm btn-soft" data-action="ask-delete" data-key="' + esc(confirmKey) + '">' + iconSvg('trash', 14) + ' Delete</button>') +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="section-head">' +
      '<div><h1 class="section-title">Quiz Builder &amp; Library</h1><p class="section-sub">Create or edit quizzes synced straight to Teachers and Students.</p></div>' +
    '</div>' +
    '<form data-form="quiz-builder" data-mode="admin" novalidate>' +
      '<div class="builder-layout" style="margin-bottom:32px;">' +
        renderBuilderMetadataColumn('admin') +
        renderBuilderQuestionsColumn() +
      '</div>' +
    '</form>' +
    '<hr class="divider" />' +
    '<div class="section-head" style="margin-top:22px;">' +
      '<div><h2 class="section-title">All Saved Quizzes (' + list.length + ')</h2></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<input class="input" style="width:220px;" type="search" placeholder="Search title or subject..." value="' + esc(ui.adminQuizSearch) + '" data-bind="adminQuizSearch" />' +
        '<select class="select" style="width:140px;" data-bind="adminQuizStdFilter">' + stdOpts + '</select>' +
      '</div>' +
    '</div>' +
    (list.length ? '<div class="grid-3">' + listHtml + '</div>' : '<div class="empty-state">No quizzes match this filter.</div>');
  }

  function renderAdminInteractionsTab() {
    var d = ui.interactionDraft;
    var items = state.interactions.map(function (site) {
      var confirmKey = 'int_' + site.id;
      return '<article class="quiz-card">' +
        '<div>' +
          '<h3 style="font-size:1.15rem;font-weight:900;">' + esc(site.name) + '</h3>' +
          '<p style="font-size:0.82rem;font-weight:700;color:#1D4ED8;word-break:break-all;margin:4px 0 10px;">' + esc(site.url) + '</p>' +
          '<div class="card-flat" style="font-size:0.88rem;white-space:pre-line;">' + esc(site.instructions) + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<a class="btn btn-sm btn-blue" href="' + esc(site.url) + '" target="_blank" rel="noopener noreferrer">' + iconSvg('ext', 14) + ' Open Site</a>' +
          '<button type="button" class="btn btn-sm btn-yellow" data-action="edit-interaction" data-id="' + esc(site.id) + '">' + iconSvg('edit', 14) + ' Edit</button>' +
          (ui.confirmDeleteId === confirmKey
            ? '<button type="button" class="btn btn-sm btn-coral" data-action="delete-interaction-confirm" data-id="' + esc(site.id) + '">Confirm</button>' +
              '<button type="button" class="btn btn-sm btn-soft" data-action="cancel-delete">Cancel</button>'
            : '<button type="button" class="btn btn-sm btn-soft" data-action="ask-delete" data-key="' + esc(confirmKey) + '">' + iconSvg('trash', 14) + ' Delete</button>') +
        '</div>' +
      '</article>';
    }).join('');

    return '<div class="section-head">' +
      '<div><h1 class="section-title">Interactive Study Websites</h1><p class="section-sub">Resources saved here appear automatically inside every Student’s Interactions tab.</p></div>' +
    '</div>' +
    '<div class="builder-layout">' +
      '<div class="card">' +
        '<h3 style="font-size:1.18rem;font-weight:900;margin-bottom:14px;">' + (d.id ? 'Edit Website' : 'Add New Website') + '</h3>' +
        '<form data-form="interaction-save" novalidate>' +
          '<div class="field">' +
            '<label class="field-label" for="int-name">Website Name</label>' +
            '<input id="int-name" class="input" type="text" placeholder="e.g. Desmos Graphing Calculator" value="' + esc(d.name) + '" data-int="name" />' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="int-url">Website URL</label>' +
            '<input id="int-url" class="input" type="url" placeholder="https://example.com" value="' + esc(d.url) + '" data-int="url" />' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="int-inst">How to Interact</label>' +
            '<textarea id="int-inst" class="textarea" placeholder="Step-by-step instructions for students..." data-int="instructions">' + esc(d.instructions) + '</textarea>' +
          '</div>' +
          (ui.interactionErr ? '<div class="notice notice-err">' + esc(ui.interactionErr) + '</div>' : '') +
          (ui.interactionMsg ? '<div class="notice notice-ok">' + esc(ui.interactionMsg) + '</div>' : '') +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="submit" class="btn btn-yellow">' + (d.id ? 'Save Changes' : 'Add Website') + '</button>' +
            (d.id ? '<button type="button" class="btn btn-soft" data-action="cancel-interaction">Cancel</button>' : '') +
          '</div>' +
        '</form>' +
      '</div>' +
      '<div>' +
        (state.interactions.length ? '<div class="grid-2">' + items + '</div>' : '<div class="empty-state">No interactive websites added yet.</div>') +
      '</div>' +
    '</div>';
  }

  function renderAdminProfileTab() {
    return '<div style="max-width:560px;margin:0 auto;">' +
      '<div class="card card-lg">' +
        '<h1 style="font-size:1.55rem;font-weight:900;margin-bottom:4px;">Admin Profile</h1>' +
        '<p class="section-sub" style="margin-bottom:18px;">Update your Admin Name and Password anytime. Changes persist automatically in browser storage.</p>' +
        '<form data-form="admin-profile" novalidate>' +
          '<div class="field">' +
            '<label class="field-label" for="prof-name">Admin Name</label>' +
            '<input id="prof-name" class="input" type="text" value="' + esc(state.admin.name) + '" autocomplete="off" />' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="prof-pass">New Password (leave blank to keep current)</label>' +
            '<div class="pw-wrap">' +
              '<input id="prof-pass" class="input" type="' + (ui.adminProfilePwVisible ? 'text' : 'password') + '" placeholder="Enter new password" />' +
              '<button type="button" class="pw-eye" data-action="toggle-prof-pw" aria-label="Show or hide password">' +
                iconSvg(ui.adminProfilePwVisible ? 'eye-off' : 'eye', 18) +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="field">' +
            '<label class="field-label" for="prof-pass2">Confirm New Password</label>' +
            '<input id="prof-pass2" class="input" type="' + (ui.adminProfilePwVisible ? 'text' : 'password') + '" placeholder="Re-enter new password" />' +
          '</div>' +
          (ui.adminProfileErr ? '<div class="notice notice-err">' + esc(ui.adminProfileErr) + '</div>' : '') +
          (ui.adminProfileMsg ? '<div class="notice notice-ok">' + esc(ui.adminProfileMsg) + '</div>' : '') +
          '<button type="submit" class="btn btn-yellow btn-lg">Update Profile</button>' +
        '</form>' +
      '</div>' +
    '</div>';
  }

  /* =====================================================================
     RENDER: TEACHER DASHBOARD (100% PURE — zero Admin elements)
     ===================================================================== */
  function renderAdminRequestsTab() {
    var filter = ui.adminReqFilter || 'pending';
    var counts = { pending: 0, approved: 0, rejected: 0, all: state.submissions.length };
    state.submissions.forEach(function (s) {
      if (counts[s.status] !== undefined) counts[s.status] += 1;
    });

    var filtered = state.submissions.filter(function (s) {
      return filter === 'all' ? true : s.status === filter;
    });

    var filterBar = ['pending', 'approved', 'rejected', 'all'].map(function (fk) {
      var lbl = fk === 'pending' ? 'Pending' : (fk === 'approved' ? 'Approved' : (fk === 'rejected' ? 'Declined' : 'All'));
      return '<button type="button" class="btn btn-sm ' + (filter === fk ? 'btn-yellow' : 'btn-soft') + '" data-action="admin-req-filter" data-val="' + fk + '">' + lbl + ' (' + counts[fk] + ')</button>';
    }).join('');

    var cards = filtered.map(function (sub) {
      var isQuiz = sub.type === 'quiz';
      var isNote = sub.type === 'note';
      var statusBg = sub.status === 'approved' ? '#D1FAE5' : (sub.status === 'rejected' ? '#FFE4E6' : '#FFF6D1');
      var statusLbl = sub.status === 'approved' ? 'Approved & Published' : (sub.status === 'rejected' ? 'Declined' : 'Pending Review');
      var dateStr = '';
      try { dateStr = new Date(sub.createdAt).toLocaleDateString(); } catch (e) {}

      var detailHtml = '';
      if (isQuiz) {
        var meta = subjectInfo(sub.subject);
        detailHtml = '<div class="quiz-meta" style="margin-bottom:10px;">' +
          '<span class="tag" style="background:' + meta.soft + ';">' + esc(sub.subject) + '</span>' +
          '<span class="tag">Class ' + sub.standard + '</span>' +
          '<span class="tag tabular">' + (sub.questions ? sub.questions.length : 0) + ' Qs</span>' +
        '</div>' +
        '<details style="margin-bottom:10px;">' +
          '<summary style="cursor:pointer;font-weight:800;font-size:0.86rem;color:var(--muted);">Preview submitted questions</summary>' +
          '<ol style="margin:8px 0 0;padding-left:18px;font-size:0.84rem;font-weight:600;display:flex;flex-direction:column;gap:6px;">' +
            (sub.questions || []).map(function (q) {
              return '<li>' + esc(q.text) + '<br/><span style="color:#065F46;font-size:0.78rem;">Answer: ' + esc((q.options && q.options[q.correctIndex]) || '') + '</span></li>';
            }).join('') +
          '</ol>' +
        '</details>';
      } else if (isNote) {
        var nMeta = subjectInfo(sub.subject);
        detailHtml = '<div class="quiz-meta" style="margin-bottom:10px;">' +
          '<span class="tag" style="background:' + nMeta.soft + ';">' + esc(sub.subject) + '</span>' +
          '<span class="tag">Class ' + sub.standard + '</span>' +
          '<span class="tag tabular">' + (sub.definitions ? sub.definitions.length : 0) + ' Defs</span>' +
          '<span class="tag tabular">' + (sub.flashcards ? sub.flashcards.length : 0) + ' Cards</span>' +
        '</div>' +
        (sub.summary ? '<div class="card-flat" style="font-size:0.84rem;white-space:pre-line;margin-bottom:10px;">' + esc(sub.summary) + '</div>' : '');
      } else {
        detailHtml = '<p style="font-size:0.84rem;font-weight:700;color:#1D4ED8;word-break:break-all;margin:4px 0 8px;">' + esc(sub.siteUrl) + '</p>' +
          '<div class="card-flat" style="font-size:0.86rem;white-space:pre-line;margin-bottom:10px;">' + esc(sub.instructions) + '</div>';
      }

      var actionsHtml = '';
      if (sub.status === 'pending') {
        var noteVal = ui.adminReqNotes[sub.id] !== undefined ? ui.adminReqNotes[sub.id] : (sub.adminNote || '');
        actionsHtml = '<div class="field" style="margin-bottom:10px;">' +
          '<input class="input" type="text" placeholder="Optional note for teacher (shown on approval or decline)" value="' + esc(noteVal) + '" data-reqnote="' + esc(sub.id) + '" />' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-sm btn-mint" data-action="admin-approve-sub" data-id="' + esc(sub.id) + '">Approve &amp; Publish</button>' +
          '<button type="button" class="btn btn-sm btn-coral" data-action="admin-reject-sub" data-id="' + esc(sub.id) + '">Decline</button>' +
        '</div>';
      } else {
        actionsHtml = (sub.adminNote ? '<div class="card-flat" style="font-size:0.84rem;"><strong>Note:</strong> ' + esc(sub.adminNote) + '</div>' : '');
      }

      return '<article class="card">' +
        '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px;">' +
          '<div>' +
            '<h3 style="font-size:1.18rem;font-weight:900;">' + esc(isQuiz ? sub.quizTitle : (isNote ? sub.noteTitle : sub.siteName)) + '</h3>' +
            '<p style="font-size:0.82rem;font-weight:700;color:var(--muted);">Submitted by ' + esc(sub.teacherName) + (dateStr ? ' · ' + esc(dateStr) : '') + '</p>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<span class="tag" style="background:' + (isQuiz ? '#DBEAFE' : (isNote ? '#FEF3C7' : '#FCE7F3')) + ';">' + (isQuiz ? 'Quiz' : (isNote ? 'Study Note' : 'Website')) + '</span>' +
            '<span class="tag" style="background:' + statusBg + ';">' + statusLbl + '</span>' +
          '</div>' +
        '</div>' +
        detailHtml +
        actionsHtml +
      '</article>';
    }).join('');

    return '<div class="section-head">' +
      '<div><h1 class="section-title">Teacher Upload Requests</h1><p class="section-sub">Review teacher-submitted quizzes, study notes, and interactive websites before publishing them to the shared library.</p></div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + filterBar + '</div>' +
    '</div>' +
    (ui.adminReqMsg ? '<div class="notice notice-ok">' + esc(ui.adminReqMsg) + '</div>' : '') +
    (filtered.length
      ? '<div style="display:flex;flex-direction:column;gap:14px;">' + cards + '</div>'
      : '<div class="empty-state">No ' + (filter === 'all' ? '' : filter + ' ') + 'teacher upload requests right now.</div>');
  }

  function getQuizSubmissionStatus(quizId) {
    for (var i = 0; i < state.submissions.length; i++) {
      var s = state.submissions[i];
      if (s.type === 'quiz' && s.quizId === quizId) return s;
    }
    return null;
  }

  function getTeacherClasses() {
    var name = (state.session.teacherName || '').trim().toLowerCase();
    return state.classes.filter(function (c) {
      return (c.teacherName || '').trim().toLowerCase() === name;
    });
  }

  function renderTeacherDashboard() {
    var tab = state.session.teacherTab || 'classes';
    var tName = state.session.teacherName || 'Teacher';

    var topbar = '<header class="topbar"><div class="topbar-inner">' +
      renderBrandMark() +
      '<nav class="nav-pills" aria-label="Teacher navigation">' +
        '<button type="button" class="nav-pill' + (tab === 'classes' ? ' active' : '') + '" data-action="teacher-tab" data-tab="classes">My Classes</button>' +
        '<button type="button" class="nav-pill' + (tab === 'create' ? ' active' : '') + '" data-action="teacher-tab" data-tab="create">Create a Quiz</button>' +
        '<button type="button" class="nav-pill' + (tab === 'notes' ? ' active' : '') + '" data-action="teacher-tab" data-tab="notes">Study Notes</button>' +
        '<button type="button" class="nav-pill' + (tab === 'templates' ? ' active' : '') + '" data-action="teacher-tab" data-tab="templates">Template Library</button>' +
        '<button type="button" class="nav-pill' + (tab === 'requests' ? ' active' : '') + '" data-action="teacher-tab" data-tab="requests">Library Requests</button>' +
        '<button type="button" class="nav-pill' + (tab === 'classroom' ? ' active' : '') + '" data-action="teacher-tab" data-tab="classroom">Classroom</button>' +
      '</nav>' +
      '<div class="topbar-actions">' +
        renderSyncChip() +
        '<span style="font-weight:800;font-size:0.88rem;padding-right:4px;">' + esc(tName) + '</span>' +
        '<button type="button" class="btn btn-sm btn-soft" data-action="sign-out">' + iconSvg('logout', 15) + ' Sign Out</button>' +
      '</div>' +
    '</div></header>';

    var body = '';
    if (tab === 'classes') body = renderTeacherClasses();
    else if (tab === 'create') body = renderTeacherCreateQuiz();
    else if (tab === 'notes') body = renderStudyNotesTab('teacher', null);
    else if (tab === 'templates') body = renderTeacherTemplates();
    else if (tab === 'requests') body = renderTeacherRequestsTab();
    else if (tab === 'classroom') body = renderClassroomTab('teacher');

    return topbar + '<main class="container">' + body + '</main>';
  }

  function renderTeacherClasses() {
    var classes = getTeacherClasses();
    var stdPills = '';
    for (var c = 1; c <= 8; c++) {
      stdPills += '<button type="button" class="class-pill' + (Number(ui.teacherClassStd) === c ? ' active' : '') + '" data-action="teacher-class-std" data-val="' + c + '">' + c + '</button>';
    }

    var classCards = classes.map(function (cls) {
      var joinedStudents = Object.keys(state.students).map(function (k) { return state.students[k]; }).filter(function (s) {
        return Array.isArray(s.joinedClassCodes) && s.joinedClassCodes.indexOf(cls.joinCode) !== -1;
      });

      var assignedQuizzes = (cls.assignedQuizIds || []).map(function (qid) {
        return state.quizzes.find(function (q) { return q.id === qid; });
      }).filter(Boolean);

      var isManaging = ui.teacherManageClassId === cls.id;
      var confirmKey = 'cls_' + cls.id;

      var assignChecklist = '';
      if (isManaging) {
        assignChecklist = '<div class="card-flat" style="margin-top:12px;">' +
          '<div style="font-weight:900;font-size:0.9rem;margin-bottom:8px;">Select Quizzes to Assign</div>' +
          (state.quizzes.length
            ? state.quizzes.map(function (q) {
                var checked = (cls.assignedQuizIds || []).indexOf(q.id) !== -1;
                return '<label class="checklist-item">' +
                  '<span style="display:flex;align-items:center;gap:8px;min-width:0;">' +
                    '<input type="checkbox" ' + (checked ? 'checked ' : '') + 'data-action="toggle-class-quiz" data-class-id="' + esc(cls.id) + '" data-quiz-id="' + esc(q.id) + '" />' +
                    '<span style="font-weight:800;font-size:0.86rem;">' + esc(q.title) + '</span>' +
                  '</span>' +
                  '<span class="tag">Class ' + q.standard + '</span>' +
                '</label>';
              }).join('')
            : '<p style="font-size:0.84rem;color:var(--muted);">No quizzes available yet.</p>') +
          '<button type="button" class="btn btn-sm btn-yellow" style="margin-top:6px;" data-action="close-manage-class">Done</button>' +
        '</div>';
      }

      var studentListHtml = joinedStudents.length
        ? joinedStudents.map(function (st) {
            return '<div class="student-row">' +
              '<div style="display:flex;align-items:center;gap:10px;">' +
                renderAvatarSvg(st.avatar, 'avatar-xs') +
                '<div>' +
                  '<div style="font-weight:900;font-size:0.9rem;">' + esc(st.name) + '</div>' +
                  '<div style="font-size:0.76rem;font-weight:700;color:var(--muted);">Class ' + st.standard + '</div>' +
                '</div>' +
              '</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;">' +
                '<span class="tag tabular" style="background:#FFF6D1;">' + (st.points || 0) + ' pts</span>' +
                '<span class="tag tabular" style="background:#D1FAE5;">' + getStudentAccuracy(st) + '%</span>' +
                '<span class="tag tabular" style="background:#DBEAFE;">Best ' + (st.bestStreak || 0) + '</span>' +
              '</div>' +
            '</div>';
          }).join('')
        : '<p style="font-size:0.84rem;color:var(--muted);font-weight:600;">No students have joined with code ' + esc(cls.joinCode) + ' yet.</p>';

      return '<article class="card">' +
        '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
          '<div>' +
            '<h3 style="font-size:1.25rem;font-weight:900;">' + esc(cls.name) + '</h3>' +
            '<div class="quiz-meta">' +
              '<span class="tag" style="background:#DBEAFE;">Class ' + cls.standard + '</span>' +
              '<span class="tag tabular">' + joinedStudents.length + ' student' + (joinedStudents.length === 1 ? '' : 's') + '</span>' +
              '<span class="tag tabular">' + assignedQuizzes.length + ' quiz' + (assignedQuizzes.length === 1 ? '' : 'zes') + '</span>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<div class="code-badge" title="6-character join code">' + esc(cls.joinCode) + '</div>' +
            '<button type="button" class="btn btn-sm btn-soft" data-action="copy-code" data-code="' + esc(cls.joinCode) + '">' +
              iconSvg(ui.teacherCopiedCode === cls.joinCode ? 'check' : 'copy', 14) +
              (ui.teacherCopiedCode === cls.joinCode ? ' Copied' : ' Copy') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<hr class="divider" />' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
          '<h4 style="font-size:0.95rem;font-weight:900;">Assigned Quizzes</h4>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" class="btn btn-sm btn-yellow" data-action="manage-class-quizzes" data-id="' + esc(cls.id) + '">' + (isManaging ? 'Hide Picker' : 'Assign Quizzes') + '</button>' +
            (ui.confirmDeleteId === confirmKey
              ? '<button type="button" class="btn btn-sm btn-coral" data-action="delete-class-confirm" data-id="' + esc(cls.id) + '">Confirm</button>' +
                '<button type="button" class="btn btn-sm btn-soft" data-action="cancel-delete">Cancel</button>'
              : '<button type="button" class="btn btn-sm btn-soft" data-action="ask-delete" data-key="' + esc(confirmKey) + '" aria-label="Delete class">' + iconSvg('trash', 14) + '</button>') +
          '</div>' +
        '</div>' +
        (assignedQuizzes.length
          ? '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">' +
              assignedQuizzes.map(function (q) {
                return '<span class="tag" style="background:' + subjectInfo(q.subject).soft + ';">' + esc(q.title) + ' (' + q.questions.length + ' Qs)</span>';
              }).join('') +
            '</div>'
          : '<p style="font-size:0.84rem;color:var(--muted);font-weight:600;">No quizzes assigned yet. Assign quizzes or pick from the Template Library.</p>') +
        assignChecklist +
        '<hr class="divider" />' +
        '<h4 style="font-size:0.95rem;font-weight:900;margin-bottom:8px;">Joined Students</h4>' +
        studentListHtml +
      '</article>';
    }).join('');

    return '<div class="section-head">' +
      '<div><h1 class="section-title">My Classes</h1><p class="section-sub">Create classes, share the 6-character Join Code, assign quizzes, and monitor joined students.</p></div>' +
    '</div>' +
    '<div class="builder-layout">' +
      '<div class="card card-tint-sun">' +
        '<h3 style="font-size:1.18rem;font-weight:900;margin-bottom:12px;">Create a Class</h3>' +
        '<form data-form="create-class" novalidate>' +
          '<div class="field">' +
            '<label class="field-label" for="cls-name">Class Name</label>' +
            '<input id="cls-name" class="input" type="text" placeholder="e.g. Section 5A Science" value="' + esc(ui.teacherClassName) + '" data-bind="teacherClassName" />' +
          '</div>' +
          '<div class="field">' +
            '<span class="field-label">Standard (Class 1 to 8)</span>' +
            '<div class="class-pills compact">' + stdPills + '</div>' +
          '</div>' +
          (ui.teacherClassErr ? '<div class="notice notice-err">' + esc(ui.teacherClassErr) + '</div>' : '') +
          (ui.teacherClassMsg ? '<div class="notice notice-ok">' + esc(ui.teacherClassMsg) + '</div>' : '') +
          '<button type="submit" class="btn btn-yellow btn-lg">' + iconSvg('plus', 17) + ' Create Class</button>' +
        '</form>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:16px;">' +
        (classes.length ? classCards : '<div class="empty-state">You have not created any classes yet. Use the form to create a class and get its unique 6-character Join Code.</div>') +
      '</div>' +
    '</div>';
  }

  function renderTeacherCreateQuiz() {
    if (ui.builder.target !== 'teacher') resetBuilder('teacher', null);
    var tName = (state.session.teacherName || '').trim().toLowerCase();
    var myQuizzes = state.quizzes.filter(function (q) {
      return q.owner === 'teacher' && (q.ownerName || '').trim().toLowerCase() === tName;
    });

    var myQuizHtml = myQuizzes.map(function (q) {
      var meta = subjectInfo(q.subject);
      var confirmKey = 'quiz_' + q.id;
      var sub = getQuizSubmissionStatus(q.id);
      var reqBtn = '';
      if (q.isTemplate || (sub && sub.status === 'approved')) {
        reqBtn = '<span class="tag" style="background:#D1FAE5;">In Library</span>';
      } else if (sub && sub.status === 'pending') {
        reqBtn = '<span class="tag" style="background:#FFF6D1;">Pending Review</span>';
      } else {
        reqBtn = '<button type="button" class="btn btn-sm btn-blue" data-action="teacher-request-quiz" data-id="' + esc(q.id) + '">' + (sub && sub.status === 'rejected' ? 'Resubmit to Library' : 'Ask to Upload') + '</button>';
      }

      return '<div class="quiz-card">' +
        '<div>' +
          '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
          '<h4 style="font-size:1.06rem;font-weight:900;">' + esc(q.title) + '</h4>' +
          '<div class="quiz-meta">' +
            '<span class="tag" style="background:' + meta.soft + ';">' + esc(q.subject) + '</span>' +
            '<span class="tag">Class ' + q.standard + '</span>' +
            '<span class="tag tabular">' + q.questions.length + ' Qs</span>' +
          '</div>' +
          (sub && sub.status === 'rejected' && sub.adminNote
            ? '<div style="font-size:0.78rem;font-weight:700;color:#9F1239;margin-top:8px;">Feedback: ' + esc(sub.adminNote) + '</div>'
            : '') +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
          '<button type="button" class="btn btn-sm btn-yellow" data-action="teacher-edit-quiz" data-id="' + esc(q.id) + '">' + iconSvg('edit', 14) + ' Edit</button>' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="open-export" data-id="' + esc(q.id) + '">Save / Export</button>' +
          reqBtn +
          (ui.confirmDeleteId === confirmKey
            ? '<button type="button" class="btn btn-sm btn-coral" data-action="delete-quiz-confirm" data-id="' + esc(q.id) + '">Confirm</button>' +
              '<button type="button" class="btn btn-sm btn-soft" data-action="cancel-delete">Cancel</button>'
            : '<button type="button" class="btn btn-sm btn-soft" data-action="ask-delete" data-key="' + esc(confirmKey) + '">' + iconSvg('trash', 14) + ' Delete</button>') +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="section-head">' +
      '<div><h1 class="section-title">Create a Quiz</h1><p class="section-sub">Set quiz metadata on the left and build multiple-choice questions on the right.</p></div>' +
    '</div>' +
    '<form data-form="quiz-builder" data-mode="teacher" novalidate>' +
      '<div class="builder-layout" style="margin-bottom:28px;">' +
        renderBuilderMetadataColumn('teacher') +
        renderBuilderQuestionsColumn() +
      '</div>' +
    '</form>' +
    '<hr class="divider" />' +
    '<div class="section-head" style="margin-top:20px;">' +
      '<h2 class="section-title">My Created Quizzes (' + myQuizzes.length + ')</h2>' +
    '</div>' +
    (ui.quizRequestMsg ? '<div class="notice notice-ok">' + esc(ui.quizRequestMsg) + '</div>' : '') +
    (myQuizzes.length
      ? '<div class="grid-3">' + myQuizHtml + '</div>'
      : '<div class="empty-state">No custom quizzes created yet. Save a quiz above or clone one from the Template Library.</div>');
  }

  function renderTeacherRequestsTab() {
    var tName = (state.session.teacherName || 'Teacher').trim();
    var tKey = tName.toLowerCase();
    var d = ui.siteRequestDraft;

    var myQuizzes = state.quizzes.filter(function (q) {
      return q.owner === 'teacher' && (q.ownerName || '').trim().toLowerCase() === tKey;
    });

    var mySubs = state.submissions.filter(function (s) {
      return (s.teacherName || '').trim().toLowerCase() === tKey;
    });

    var quizPickerHtml = myQuizzes.length
      ? myQuizzes.map(function (q) {
          var sub = getQuizSubmissionStatus(q.id);
          var meta = subjectInfo(q.subject);
          var actionHtml = '';
          if (q.isTemplate || (sub && sub.status === 'approved')) {
            actionHtml = '<span class="tag" style="background:#D1FAE5;">Published</span>';
          } else if (sub && sub.status === 'pending') {
            actionHtml = '<span class="tag" style="background:#FFF6D1;">Pending</span>';
          } else {
            actionHtml = '<button type="button" class="btn btn-sm btn-yellow" data-action="teacher-request-quiz" data-id="' + esc(q.id) + '">' + (sub && sub.status === 'rejected' ? 'Resubmit' : 'Request Upload') + '</button>';
          }
          return '<div class="student-row">' +
            '<div>' +
              '<div style="font-weight:900;font-size:0.92rem;">' + esc(q.title) + '</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">' +
                '<span class="tag" style="background:' + meta.soft + ';">' + esc(q.subject) + '</span>' +
                '<span class="tag">Class ' + q.standard + '</span>' +
                '<span class="tag tabular">' + q.questions.length + ' Qs</span>' +
              '</div>' +
            '</div>' +
            actionHtml +
          '</div>';
        }).join('')
      : '<p style="font-size:0.86rem;font-weight:600;color:var(--muted);">Create a quiz first in Create a Quiz to request uploading it to the shared library.</p>';

    var subsHtml = mySubs.length
      ? mySubs.map(function (s) {
          var isQuiz = s.type === 'quiz';
          var isNote = s.type === 'note';
          var bg = s.status === 'approved' ? '#D1FAE5' : (s.status === 'rejected' ? '#FFE4E6' : '#FFF6D1');
          var lbl = s.status === 'approved' ? 'Approved' : (s.status === 'rejected' ? 'Declined' : 'Pending Review');
          return '<div class="card-flat" style="margin-bottom:10px;background:#FFFFFF;">' +
            '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
              '<div>' +
                '<div style="font-weight:900;font-size:1rem;">' + esc(isQuiz ? s.quizTitle : (isNote ? s.noteTitle : s.siteName)) + '</div>' +
                '<div style="font-size:0.8rem;font-weight:700;color:var(--muted);margin-top:2px;">' +
                  (isQuiz || isNote ? esc(s.subject) + ' · Class ' + s.standard : esc(s.siteUrl)) +
                '</div>' +
              '</div>' +
              '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' +
                '<span class="tag" style="background:' + (isQuiz ? '#DBEAFE' : (isNote ? '#FEF3C7' : '#FCE7F3')) + ';">' + (isQuiz ? 'Quiz' : (isNote ? 'Study Note' : 'Website')) + '</span>' +
                '<span class="tag" style="background:' + bg + ';">' + lbl + '</span>' +
                (s.status === 'pending'
                  ? '<button type="button" class="btn btn-sm btn-soft" data-action="teacher-cancel-sub" data-id="' + esc(s.id) + '">Cancel</button>'
                  : '') +
              '</div>' +
            '</div>' +
            (s.adminNote ? '<div style="font-size:0.82rem;font-weight:700;color:var(--ink);margin-top:8px;">Reviewer note: ' + esc(s.adminNote) + '</div>' : '') +
          '</div>';
        }).join('')
      : '<div class="empty-state">You have not submitted any library upload requests yet.</div>';

    return '<div class="section-head">' +
      '<div><h1 class="section-title">Library Requests</h1><p class="section-sub">Ask for your quizzes or helpful study websites to be published to the shared library for all teachers and students.</p></div>' +
    '</div>' +
    '<div class="builder-layout">' +
      '<div style="display:flex;flex-direction:column;gap:18px;">' +
        '<div class="card">' +
          '<h3 style="font-size:1.15rem;font-weight:900;margin-bottom:4px;">Submit a Study Website</h3>' +
          '<p class="section-sub" style="margin-bottom:14px;">Suggest an interactive learning website to be added to Students’ Interactions tab.</p>' +
          '<form data-form="request-website" novalidate>' +
            '<div class="field">' +
              '<label class="field-label" for="req-site-name">Website Name</label>' +
              '<input id="req-site-name" class="input" type="text" placeholder="e.g. Khan Academy" value="' + esc(d.name) + '" data-reqsite="name" />' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="req-site-url">Website URL</label>' +
              '<input id="req-site-url" class="input" type="url" placeholder="https://example.com" value="' + esc(d.url) + '" data-reqsite="url" />' +
            '</div>' +
            '<div class="field">' +
              '<label class="field-label" for="req-site-inst">How to Interact</label>' +
              '<textarea id="req-site-inst" class="textarea" placeholder="Explain how students should explore this website..." data-reqsite="instructions">' + esc(d.instructions) + '</textarea>' +
            '</div>' +
            (ui.siteRequestErr ? '<div class="notice notice-err">' + esc(ui.siteRequestErr) + '</div>' : '') +
            (ui.siteRequestMsg ? '<div class="notice notice-ok">' + esc(ui.siteRequestMsg) + '</div>' : '') +
            '<button type="submit" class="btn btn-yellow btn-lg">Send Website Request</button>' +
          '</form>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="font-size:1.15rem;font-weight:900;margin-bottom:10px;">Request Quiz Upload</h3>' +
          (ui.quizRequestMsg ? '<div class="notice notice-ok">' + esc(ui.quizRequestMsg) + '</div>' : '') +
          quizPickerHtml +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<h3 style="font-size:1.18rem;font-weight:900;margin-bottom:12px;">My Submitted Requests (' + mySubs.length + ')</h3>' +
        subsHtml +
      '</div>' +
    '</div>';
  }

  function renderTeacherTemplates() {
    var myClasses = getTeacherClasses();
    var search = ui.teacherTemplateSearch.trim().toLowerCase();
    var stdFilter = ui.teacherTemplateStd;

    var templates = state.quizzes.filter(function (q) {
      if (q.owner !== 'admin' && !q.isTemplate) return false;
      if (stdFilter !== 'all' && Number(q.standard) !== Number(stdFilter)) return false;
      if (search && q.title.toLowerCase().indexOf(search) === -1 && q.subject.toLowerCase().indexOf(search) === -1) return false;
      return true;
    });

    var stdOpts = '<option value="all">All Classes</option>';
    for (var c = 1; c <= 8; c++) {
      stdOpts += '<option value="' + c + '"' + (String(stdFilter) === String(c) ? ' selected' : '') + '>Class ' + c + '</option>';
    }

    var cards = templates.map(function (q) {
      var meta = subjectInfo(q.subject);
      var selectedCls = ui.teacherAssignTarget[q.id] || (myClasses[0] ? myClasses[0].id : '');
      var clsOpts = myClasses.map(function (cl) {
        return '<option value="' + esc(cl.id) + '"' + (selectedCls === cl.id ? ' selected' : '') + '>' + esc(cl.name) + ' (' + esc(cl.joinCode) + ')</option>';
      }).join('');

      return '<article class="quiz-card">' +
        '<div>' +
          '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
          '<h3 style="font-size:1.12rem;font-weight:900;">' + esc(q.title) + '</h3>' +
          '<div class="quiz-meta">' +
            '<span class="tag" style="background:' + meta.soft + ';">' + esc(q.subject) + '</span>' +
            '<span class="tag">Class ' + q.standard + '</span>' +
            '<span class="tag tabular">' + q.questions.length + ' Qs</span>' +
          '</div>' +
          '<details style="margin-top:12px;">' +
            '<summary style="cursor:pointer;font-weight:800;font-size:0.84rem;color:var(--muted);">Preview questions</summary>' +
            '<ol style="margin:8px 0 0;padding-left:18px;font-size:0.83rem;font-weight:600;display:flex;flex-direction:column;gap:4px;">' +
              q.questions.slice(0, 5).map(function (item) {
                return '<li>' + esc(item.text) + '</li>';
              }).join('') +
              (q.questions.length > 5 ? '<li style="list-style:none;color:var(--muted);">+ ' + (q.questions.length - 5) + ' more questions</li>' : '') +
            '</ol>' +
          '</details>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-sm btn-yellow" style="flex:1;" data-action="clone-template" data-id="' + esc(q.id) + '">Clone to My Quizzes</button>' +
            '<button type="button" class="btn btn-sm btn-soft" data-action="open-export" data-id="' + esc(q.id) + '">Export</button>' +
          '</div>' +
          (myClasses.length
            ? '<div style="display:flex;gap:6px;">' +
                '<select class="select" style="padding:7px 10px;font-size:0.82rem;" data-action-bind="assign-target" data-quiz-id="' + esc(q.id) + '">' + clsOpts + '</select>' +
                '<button type="button" class="btn btn-sm btn-mint" data-action="assign-template" data-id="' + esc(q.id) + '">Assign</button>' +
              '</div>'
            : '<span style="font-size:0.78rem;font-weight:700;color:var(--muted);">Create a class in My Classes to assign directly.</span>') +
        '</div>' +
      '</article>';
    }).join('');

    return '<div class="section-head">' +
      '<div><h1 class="section-title">Template Library</h1><p class="section-sub">Clone ready-made curriculum quizzes or assign them straight to your classes.</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        '<input class="input" style="width:220px;" type="search" placeholder="Search templates..." value="' + esc(ui.teacherTemplateSearch) + '" data-bind="teacherTemplateSearch" />' +
        '<select class="select" style="width:140px;" data-bind="teacherTemplateStd">' + stdOpts + '</select>' +
      '</div>' +
    '</div>' +
    (ui.teacherAssignMsg ? '<div class="notice notice-ok">' + esc(ui.teacherAssignMsg) + '</div>' : '') +
    (templates.length ? '<div class="grid-3">' + cards + '</div>' : '<div class="empty-state">No template quizzes match this filter.</div>');
  }

  /* =====================================================================
     RENDER: STUDENT DASHBOARD (100% PURE — zero Admin elements)
     ===================================================================== */
  function renderStudentDashboard() {
    var student = getCurrentStudent();
    if (!student) {
      state.session.role = null;
      saveState();
      return renderLogin();
    }

    var tab = state.session.studentTab || 'dashboard';
    var topbar = '<header class="topbar"><div class="topbar-inner">' +
      renderBrandMark() +
      '<nav class="nav-pills" aria-label="Student navigation">' +
        '<button type="button" class="nav-pill' + (tab === 'avatar' ? ' active' : '') + '" data-action="student-tab" data-tab="avatar">My Avatar</button>' +
        '<button type="button" class="nav-pill' + (tab === 'dashboard' ? ' active' : '') + '" data-action="student-tab" data-tab="dashboard">My Dashboard</button>' +
        '<button type="button" class="nav-pill' + (tab === 'notes' ? ' active' : '') + '" data-action="student-tab" data-tab="notes">Study Notes</button>' +
        '<button type="button" class="nav-pill' + (tab === 'join' ? ' active' : '') + '" data-action="student-tab" data-tab="join">Join Class</button>' +
        '<button type="button" class="nav-pill' + (tab === 'interactions' ? ' active' : '') + '" data-action="student-tab" data-tab="interactions">Interactions</button>' +
        '<button type="button" class="nav-pill' + (tab === 'classroom' ? ' active' : '') + '" data-action="student-tab" data-tab="classroom">Classroom</button>' +
      '</nav>' +
      '<div class="topbar-actions">' +
        renderSyncChip() +
        '<button type="button" class="btn btn-sm btn-soft" data-action="sign-out">' + iconSvg('logout', 15) + ' Sign Out</button>' +
      '</div>' +
    '</div></header>';

    var body = '';
    if (ui.play.active) {
      body = renderQuizGameplay(student);
    } else if (tab === 'avatar') {
      body = renderStudentAvatar(student);
    } else if (tab === 'notes') {
      body = renderStudyNotesTab('student', student);
    } else if (tab === 'join') {
      body = renderStudentJoinClass(student);
    } else if (tab === 'interactions') {
      body = renderStudentInteractions();
    } else if (tab === 'classroom') {
      body = renderClassroomTab('student');
    } else {
      body = renderStudentHome(student);
    }

    return topbar + '<main class="container">' + body + '</main>';
  }

  function renderStudentHome(student) {
    var diff = student.difficulty || 'medium';
    var accuracy = getStudentAccuracy(student);

    var diffRow = ['easy', 'medium', 'hard'].map(function (dk) {
      var d = DIFFICULTIES[dk];
      return '<button type="button" class="diff-btn' + (diff === dk ? ' active' : '') + '" data-diff="' + dk + '" data-action="set-difficulty" data-val="' + dk + '">' +
        d.label + '<span>' + d.seconds + 's</span>' +
      '</button>';
    }).join('');

    var lockedStd = Number(student.standard);
    var joinedClasses = state.classes.filter(function (cl) {
      return student.joinedClassCodes.indexOf(cl.joinCode) !== -1 && Number(cl.standard) === lockedStd;
    });

    var sidebar = '<aside class="sidebar-sticky">' +
      '<div class="card" style="text-align:center;">' +
        renderAvatarSvg(student.avatar, 'avatar-mini') +
        '<h2 style="font-size:1.3rem;font-weight:900;">' + esc(student.name) + '</h2>' +
        '<div style="display:inline-flex;align-items:center;gap:6px;margin:6px 0 14px;padding:4px 12px;border-radius:999px;background:#DBEAFE;font-size:0.82rem;font-weight:800;color:var(--navy);">Standard ' + lockedStd + '</div>' +
        '<div class="stat-grid">' +
          '<div class="stat-box" style="background:#FFF6D1;"><div class="stat-num">' + (student.points || 0) + '</div><div class="stat-lbl">Points</div></div>' +
          '<div class="stat-box" style="background:#D1FAE5;"><div class="stat-num">' + accuracy + '%</div><div class="stat-lbl">Accuracy</div></div>' +
          '<div class="stat-box" style="background:#DBEAFE;"><div class="stat-num">' + (student.bestStreak || 0) + '</div><div class="stat-lbl">Best Streak</div></div>' +
        '</div>' +
        '<hr class="divider" />' +
        '<div style="text-align:left;">' +
          '<div class="field-label" style="margin-bottom:6px;">Difficulty</div>' +
          '<div class="diff-row">' + diffRow + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card card-tint-blue">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
          '<h3 style="font-size:0.98rem;font-weight:900;">Joined Classes</h3>' +
          '<button type="button" class="btn btn-sm btn-yellow" data-action="student-tab" data-tab="join">+ Join</button>' +
        '</div>' +
        (joinedClasses.length
          ? joinedClasses.map(function (cl) {
              return '<div style="font-size:0.84rem;font-weight:800;padding:6px 0;border-top:1.5px dashed rgba(30,30,30,0.2);display:flex;justify-content:space-between;">' +
                '<span>' + esc(cl.name) + '</span>' +
                '<span class="tabular" style="color:var(--navy);">' + esc(cl.joinCode) + '</span>' +
              '</div>';
            }).join('')
          : '<p style="font-size:0.82rem;font-weight:600;color:var(--muted);">No Class ' + lockedStd + ' class joined yet. Use a teacher’s 6-character code to unlock class quizzes.</p>') +
      '</div>' +
    '</aside>';

    /* Build deduplicated list of quizzes available strictly to this student's locked class */
    var classQuizMap = {};
    state.quizzes.forEach(function (q) {
      if ((q.owner === 'admin' || q.isTemplate) && Number(q.standard) === lockedStd) {
        classQuizMap[q.id] = q;
      }
    });
    joinedClasses.forEach(function (cl) {
      (cl.assignedQuizIds || []).forEach(function (qid) {
        var qObj = state.quizzes.find(function (q) { return q.id === qid; });
        if (qObj && Number(qObj.standard) === lockedStd) {
          classQuizMap[qObj.id] = qObj;
        }
      });
    });
    var availableClassQuizzes = Object.keys(classQuizMap).map(function (id) { return classQuizMap[id]; });

    var subjectCardsHtml = SUBJECT_CARDS.map(function (s) {
      var count = availableClassQuizzes.filter(function (q) { return quizMatchesSubjectCard(q, s.key); }).length;
      var selected = ui.studentSubjectFilter === s.key;
      return '<button type="button" class="subject-card' + (selected ? ' selected' : '') + '" style="background:' + s.bg + ';color:' + s.text + ';" data-action="filter-subject" data-val="' + esc(s.key) + '">' +
        '<div>' +
          '<div class="subject-card-title">' + esc(s.label) + '</div>' +
          '<div class="subject-card-meta">' + esc(s.desc) + '</div>' +
          '<div class="subject-card-meta tabular" style="margin-top:6px;font-weight:900;">' + count + ' quiz' + (count === 1 ? '' : 'zes') + '</div>' +
        '</div>' +
        '<span class="subject-icon-box">' + iconSvg(s.icon, 22) + '</span>' +
      '</button>';
    }).join('');

    var showingPool = state.quizzes.filter(function (q) {
      if (q.owner !== 'admin' && !q.isTemplate) return false;
      if (Number(q.standard) !== lockedStd) return false;
      if (!quizMatchesSubjectCard(q, ui.studentSubjectFilter)) return false;
      return true;
    });

    var practiceHtml = showingPool.map(function (q) {
      var meta = subjectInfo(q.subject);
      return '<article class="quiz-card">' +
        '<div>' +
          '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
          '<h4 style="font-size:1.1rem;font-weight:900;">' + esc(q.title) + '</h4>' +
          '<div class="quiz-meta">' +
            '<span class="tag" style="background:' + meta.soft + ';">' + esc(q.subject) + '</span>' +
            '<span class="tag">Class ' + q.standard + '</span>' +
            '<span class="tag tabular">' + q.questions.length + ' Qs</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-yellow btn-sm" style="flex:1;" data-action="start-quiz" data-id="' + esc(q.id) + '">' + iconSvg('play', 14) + ' Play Quiz</button>' +
          '<button type="button" class="btn btn-soft btn-sm" data-action="open-export" data-id="' + esc(q.id) + '">Save</button>' +
        '</div>' +
      '</article>';
    }).join('');

    var teacherClassSections = '';
    if (joinedClasses.length > 0) {
      teacherClassSections = '<div style="margin-top:28px;">' +
        '<div class="section-head">' +
          '<div><h2 class="section-title">Quizzes from Joined Classes</h2><p class="section-sub">Class ' + lockedStd + ' quizzes assigned directly by your teachers.</p></div>' +
        '</div>' +
        joinedClasses.map(function (cl) {
          var qList = (cl.assignedQuizIds || []).map(function (id) {
            return state.quizzes.find(function (q) { return q.id === id; });
          }).filter(function (q) {
            return q && Number(q.standard) === lockedStd && quizMatchesSubjectCard(q, ui.studentSubjectFilter);
          });

          return '<div class="card card-tint-mint" style="margin-bottom:16px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">' +
              '<h3 style="font-size:1.14rem;font-weight:900;">' + esc(cl.name) + '</h3>' +
              '<div style="display:flex;gap:6px;"><span class="tag">Class ' + cl.standard + '</span><span class="tag" style="background:var(--sun);">' + esc(cl.joinCode) + '</span></div>' +
            '</div>' +
            (qList.length
              ? '<div class="grid-2">' + qList.map(function (q) {
                  var meta = subjectInfo(q.subject);
                  return '<article class="quiz-card">' +
                    '<div>' +
                      '<div class="quiz-stripe" style="background:' + meta.color + ';"></div>' +
                      '<h4 style="font-size:1.05rem;font-weight:900;">' + esc(q.title) + '</h4>' +
                      '<div class="quiz-meta">' +
                        '<span class="tag" style="background:' + meta.soft + ';">' + esc(q.subject) + '</span>' +
                        '<span class="tag tabular">' + q.questions.length + ' Qs</span>' +
                      '</div>' +
                    '</div>' +
                    '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                      '<button type="button" class="btn btn-mint btn-sm" style="flex:1;" data-action="start-quiz" data-id="' + esc(q.id) + '">' + iconSvg('play', 14) + ' Play Quiz</button>' +
                      '<button type="button" class="btn btn-soft btn-sm" data-action="open-export" data-id="' + esc(q.id) + '">Save</button>' +
                    '</div>' +
                  '</article>';
                }).join('') + '</div>'
              : '<p style="font-size:0.88rem;font-weight:700;color:var(--muted);">No matching Class ' + lockedStd + ' quizzes assigned to this class yet.</p>') +
          '</div>';
        }).join('') +
      '</div>';
    }

    var classNoteCount = (state.studyNotes || []).filter(function (n) {
      return (n.isTemplate || n.owner === 'admin') && Number(n.standard) === lockedStd;
    }).length;

    var main = '<section>' +
      '<div class="card card-tint-sun" style="margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
        '<div>' +
          '<h2 style="font-size:1.18rem;font-weight:900;">Study Notes &amp; Flashcards</h2>' +
          '<p class="section-sub">' + (classNoteCount ? classNoteCount + ' Class ' + lockedStd + ' study deck' + (classNoteCount === 1 ? '' : 's') + ' ready with summaries, definitions, and flip cards.' : 'Review topic summaries and flip cards before taking quizzes.') + '</p>' +
        '</div>' +
        '<button type="button" class="btn btn-sm btn-yellow" data-action="student-tab" data-tab="notes">Open Study Notes</button>' +
      '</div>' +
      '<div class="section-head">' +
        '<div><h1 class="section-title">Explore Subjects</h1><p class="section-sub">Click a subject card to filter Class ' + lockedStd + ' quizzes below.</p></div>' +
        (ui.studentSubjectFilter !== 'all'
          ? '<button type="button" class="btn btn-sm btn-soft" data-action="filter-subject" data-val="all">Show All Subjects</button>'
          : '') +
      '</div>' +
      '<div class="subject-grid" style="margin-bottom:28px;">' + subjectCardsHtml + '</div>' +
      '<div class="section-head">' +
        '<div><h2 class="section-title">Practice Quizzes' + (ui.studentSubjectFilter !== 'all' ? ' — ' + esc(ui.studentSubjectFilter) : '') + '</h2>' +
          '<p class="section-sub">Showing practice quizzes for Class ' + lockedStd + ' only.</p>' +
        '</div>' +
      '</div>' +
      (showingPool.length
        ? '<div class="grid-2">' + practiceHtml + '</div>'
        : '<div class="empty-state">' +
            '<p>No practice quizzes available for Class ' + lockedStd + (ui.studentSubjectFilter !== 'all' ? ' in ' + esc(ui.studentSubjectFilter) : '') + ' yet.</p>' +
          '</div>') +
      teacherClassSections +
    '</section>';

    return '<div class="student-layout">' + sidebar + main + '</div>';
  }

  function renderQuizGameplay(student) {
    var p = ui.play;
    var quiz = state.quizzes.find(function (q) { return q.id === p.quizId; });
    if (!quiz || !quiz.questions.length || Number(quiz.standard) !== Number(student.standard)) {
      stopTimer();
      p.active = false;
      return renderStudentHome(student);
    }

    if (p.finished) {
      var total = quiz.questions.length;
      var runAcc = total ? Math.round((p.runCorrect / total) * 100) : 0;
      var reviewRows = p.answers.map(function (ans, idx) {
        return '<div class="card-flat" style="margin-bottom:10px;background:' + (ans.isCorrect ? '#ECFDF5' : '#FFF1F2') + ';">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">' +
            '<span style="font-weight:900;font-size:0.9rem;">Q' + (idx + 1) + '. ' + esc(ans.questionText) + '</span>' +
            '<span class="tag" style="background:' + (ans.isCorrect ? '#A7F3D0' : '#FECDD3') + ';">' + (ans.isCorrect ? 'Correct' : (ans.selectedOption === null ? 'Time Up' : 'Wrong')) + '</span>' +
          '</div>' +
          '<div style="font-size:0.84rem;font-weight:700;color:var(--ink);">Answer: ' + esc(ans.options[ans.correctIndex]) +
            (ans.selectedOption !== null && !ans.isCorrect ? ' · You picked: ' + esc(ans.options[ans.selectedOption]) : '') +
          '</div>' +
          (ans.explanation ? '<div style="font-size:0.82rem;color:var(--muted);margin-top:4px;font-weight:600;">' + esc(ans.explanation) + '</div>' : '') +
        '</div>';
      }).join('');

      return '<div class="play-shell">' +
        '<div class="card card-lg" style="text-align:center;margin-bottom:20px;background:#FFF6D1;">' +
          renderAvatarSvg(student.avatar, 'avatar-mini') +
          '<h1 style="font-size:2rem;font-weight:900;">' + (runAcc >= 80 ? 'Awesome Work!' : (runAcc >= 50 ? 'Great Effort!' : 'Keep Practicing!')) + '</h1>' +
          '<p class="section-sub" style="margin-bottom:18px;">' + esc(quiz.title) + ' completed</p>' +
          '<div class="grid-4" style="margin-bottom:20px;">' +
            '<div class="stat-box" style="background:#FFFFFF;"><div class="stat-num">' + p.runCorrect + '/' + total + '</div><div class="stat-lbl">Score</div></div>' +
            '<div class="stat-box" style="background:#D1FAE5;"><div class="stat-num">' + runAcc + '%</div><div class="stat-lbl">Run Accuracy</div></div>' +
            '<div class="stat-box" style="background:#DBEAFE;"><div class="stat-num">+' + p.runPoints + '</div><div class="stat-lbl">Points Earned</div></div>' +
            '<div class="stat-box" style="background:#FCE7F3;"><div class="stat-num">' + p.runBestStreak + '</div><div class="stat-lbl">Run Streak</div></div>' +
          '</div>' +
          '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-yellow" data-action="start-quiz" data-id="' + esc(quiz.id) + '">Play Again</button>' +
            '<button type="button" class="btn btn-soft" data-action="exit-quiz">Back to Dashboard</button>' +
          '</div>' +
        '</div>' +
        '<div class="card">' +
          '<h2 style="font-size:1.25rem;font-weight:900;margin-bottom:12px;">Answer Review</h2>' +
          reviewRows +
        '</div>' +
      '</div>';
    }

    var q = quiz.questions[p.index];
    var pct = Math.max(0, Math.min(100, Math.round((p.timeLeft / p.timeTotal) * 100)));
    var timerColor = pct > 50 ? '#10B981' : (pct > 25 ? '#F59E0B' : '#F43F5E');
    var letters = ['A', 'B', 'C', 'D'];
    var meta = subjectInfo(quiz.subject);

    var optsHtml = q.options.map(function (opt, oi) {
      var cls = 'option-btn';
      var status = '';
      if (p.answered) {
        if (oi === q.correctIndex) {
          cls += ' opt-correct';
          status = '<span class="option-status">Correct</span>';
        } else if (oi === p.selectedOption) {
          cls += ' opt-wrong';
          status = '<span class="option-status">Wrong</span>';
        }
      }
      return '<button type="button" class="' + cls + '" data-action="answer-option" data-oi="' + oi + '"' + (p.answered ? ' disabled' : '') + '>' +
        '<span class="option-letter">' + letters[oi] + '</span>' +
        '<span>' + esc(opt) + '</span>' +
        status +
      '</button>';
    }).join('');

    var feedbackHtml = '';
    if (p.answered) {
      var isRight = p.selectedOption === q.correctIndex;
      var diffInfo = DIFFICULTIES[student.difficulty || 'medium'];
      feedbackHtml = '<div class="notice ' + (isRight ? 'notice-ok' : 'notice-err') + '" style="margin-top:16px;margin-bottom:0;">' +
        (isRight
          ? 'Correct! +' + (diffInfo.points + (p.runStreak >= 3 ? 5 : 0)) + ' points' + (p.runStreak >= 3 ? ' (includes +5 streak bonus!)' : '.')
          : (p.selectedOption === null ? 'Time is up! ' : 'Not quite! ') + 'Correct answer: ' + esc(q.options[q.correctIndex]) + '.') +
        (q.explanation ? '<div style="margin-top:4px;font-weight:600;">' + esc(q.explanation) + '</div>' : '') +
      '</div>' +
      '<div style="display:flex;justify-content:flex-end;margin-top:14px;">' +
        '<button type="button" class="btn btn-yellow" data-action="next-question">' +
          (p.index + 1 >= quiz.questions.length ? 'See Results' : 'Next Question') +
        '</button>' +
      '</div>';
    }

    return '<div class="play-shell">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px;">' +
        '<button type="button" class="btn btn-sm btn-soft" data-action="exit-quiz">' + iconSvg('back', 15) + ' Exit Quiz</button>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<span class="tag tabular" style="background:#FFF6D1;">Points: ' + (student.points || 0) + '</span>' +
          '<span class="tag tabular" style="background:#D1FAE5;">Accuracy: ' + getStudentAccuracy(student) + '%</span>' +
          '<span class="tag tabular" style="background:#DBEAFE;">Streak: ' + p.runStreak + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="card card-lg">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
          '<div>' +
            '<div class="quiz-meta" style="margin-top:0;margin-bottom:6px;">' +
              '<span class="tag" style="background:' + meta.soft + ';">' + esc(quiz.subject) + '</span>' +
              '<span class="tag tabular">Question ' + (p.index + 1) + ' of ' + quiz.questions.length + '</span>' +
            '</div>' +
            '<h1 style="font-size:1.3rem;font-weight:900;">' + esc(quiz.title) + '</h1>' +
          '</div>' +
          '<div class="code-badge" id="play-timer-num" style="background:' + (pct <= 25 ? '#FECDD3' : 'var(--sun)') + ';letter-spacing:0.04em;">' + p.timeLeft + 's</div>' +
        '</div>' +
        '<div class="timer-track"><div id="play-timer-bar" class="timer-fill" style="width:' + pct + '%;background:' + timerColor + ';"></div></div>' +
        '<h2 style="font-size:1.38rem;font-weight:900;line-height:1.32;margin-top:16px;">' + esc(q.text) + '</h2>' +
        '<div class="option-list">' + optsHtml + '</div>' +
        feedbackHtml +
      '</div>' +
    '</div>';
  }

  function renderStudentJoinClass(student) {
    var lockedStd = Number(student.standard);
    var joinedClasses = state.classes.filter(function (cl) {
      return student.joinedClassCodes.indexOf(cl.joinCode) !== -1 && Number(cl.standard) === lockedStd;
    });

    var joinedHtml = joinedClasses.map(function (cl) {
      var qCount = (cl.assignedQuizIds || []).filter(function (id) {
        return state.quizzes.some(function (q) { return q.id === id && Number(q.standard) === lockedStd; });
      }).length;
      return '<div class="card card-tint-mint" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
        '<div>' +
          '<h3 style="font-size:1.14rem;font-weight:900;">' + esc(cl.name) + '</h3>' +
          '<div class="quiz-meta">' +
            '<span class="tag">Class ' + cl.standard + '</span>' +
            '<span class="tag">Teacher: ' + esc(cl.teacherName) + '</span>' +
            '<span class="tag tabular">' + qCount + ' Quiz' + (qCount === 1 ? '' : 'zes') + '</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span class="code-badge" style="font-size:0.95rem;">' + esc(cl.joinCode) + '</span>' +
          '<button type="button" class="btn btn-sm btn-yellow" data-action="student-tab" data-tab="dashboard">View Quizzes</button>' +
          '<button type="button" class="btn btn-sm btn-soft" data-action="leave-class" data-code="' + esc(cl.joinCode) + '">Leave</button>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div style="max-width:740px;margin:0 auto;">' +
      '<div class="card card-lg card-tint-sun" style="margin-bottom:24px;">' +
        '<h1 style="font-size:1.7rem;font-weight:900;">Join a Teacher’s Class</h1>' +
        '<p class="section-sub" style="margin-bottom:18px;">Enter the 6-character Join Code for a Class ' + lockedStd + ' teacher class to unlock its quizzes.</p>' +
        '<form data-form="join-class" novalidate style="display:flex;gap:12px;flex-wrap:wrap;align-items:stretch;">' +
          '<input class="input" type="text" maxlength="6" placeholder="e.g. AB4K9P" value="' + esc(ui.joinCodeInput) + '" data-bind="joinCodeInput" style="flex:1;min-width:200px;text-transform:uppercase;font-family:ui-monospace,monospace;font-weight:900;font-size:1.25rem;letter-spacing:0.18em;text-align:center;" />' +
          '<button type="submit" class="btn btn-yellow" style="min-height:48px;padding:0 28px;">Join Class</button>' +
        '</form>' +
        (ui.joinErr ? '<div class="notice notice-err" style="margin-top:14px;margin-bottom:0;">' + esc(ui.joinErr) + '</div>' : '') +
        (ui.joinMsg ? '<div class="notice notice-ok" style="margin-top:14px;margin-bottom:0;">' + esc(ui.joinMsg) + '</div>' : '') +
      '</div>' +
      '<h2 class="section-title" style="margin-bottom:14px;">My Joined Classes (' + joinedClasses.length + ')</h2>' +
      '<div style="display:flex;flex-direction:column;gap:12px;">' +
        (joinedClasses.length ? joinedHtml : '<div class="empty-state">You have not joined any teacher classes yet.</div>') +
      '</div>' +
    '</div>';
  }

  function renderStudentAvatar(student) {
    var a = Object.assign({}, DEFAULT_AVATAR, student.avatar || {});

    function swatchGroup(label, prop, colors) {
      return '<div class="field">' +
        '<span class="field-label">' + label + '</span>' +
        '<div class="swatch-row">' +
          colors.map(function (col) {
            return '<button type="button" class="swatch' + (a[prop] === col ? ' active' : '') + '" style="background:' + col + ';" data-action="avatar-set" data-prop="' + prop + '" data-val="' + col + '" aria-label="' + label + ' ' + col + '"></button>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    function pillGroup(label, prop, items) {
      return '<div class="field">' +
        '<span class="field-label">' + label + '</span>' +
        '<div class="choice-pills">' +
          items.map(function (it) {
            var val = typeof it === 'string' ? it : it.key;
            var lbl = typeof it === 'string' ? it : it.label;
            return '<button type="button" class="choice-pill' + (a[prop] === val ? ' active' : '') + '" data-action="avatar-set" data-prop="' + prop + '" data-val="' + esc(val) + '">' + esc(lbl) + '</button>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    return '<div class="section-head">' +
      '<div><h1 class="section-title">My Avatar</h1><p class="section-sub">Customize your study avatar. Every change saves automatically to your browser.</p></div>' +
      '<button type="button" class="btn btn-sm btn-pink" data-action="avatar-randomize">' + iconSvg('shuffle', 15) + ' Randomize</button>' +
    '</div>' +
    '<div class="avatar-layout">' +
      '<div class="card" style="text-align:center;">' +
        renderAvatarSvg(a, 'avatar-frame') +
        '<h2 style="font-size:1.35rem;font-weight:900;">' + esc(student.name) + '</h2>' +
        '<p class="section-sub" style="margin-bottom:14px;">Standard ' + student.standard + ' · ' + (student.points || 0) + ' pts</p>' +
        (ui.avatarSavedMsg ? '<div class="notice notice-ok" style="margin-bottom:10px;">' + esc(ui.avatarSavedMsg) + '</div>' : '') +
        '<button type="button" class="btn btn-yellow btn-lg" data-action="avatar-save">Save Avatar</button>' +
      '</div>' +
      '<div class="card">' +
        swatchGroup('Skin', 'skin', SKIN_TONES) +
        swatchGroup('Hair Colour', 'hairColor', HAIR_COLORS) +
        swatchGroup('Outfit Colour', 'outfitColor', OUTFIT_COLORS) +
        '<hr class="divider" />' +
        pillGroup('Orbit', 'orbit', ORBITS) +
        pillGroup('Hair Style', 'hairStyle', HAIR_STYLES) +
        pillGroup('Dress / Outfit', 'outfit', OUTFIT_STYLES) +
        pillGroup('Accessory', 'accessory', ACCESSORIES) +
        pillGroup('Background', 'bg', BG_THEMES) +
      '</div>' +
    '</div>';
  }

  function renderStudentInteractions() {
    var cards = state.interactions.map(function (site, idx) {
      var accentPalette = ['#3B82F6', '#10B981', '#F59E0B', '#F43F5E', '#F472B6', '#1E3A8A'];
      var stripe = accentPalette[idx % accentPalette.length];
      return '<article class="quiz-card">' +
        '<div>' +
          '<div class="quiz-stripe" style="background:' + stripe + ';"></div>' +
          '<h3 style="font-size:1.25rem;font-weight:900;">' + esc(site.name) + '</h3>' +
          '<p style="font-size:0.82rem;font-weight:700;color:#1D4ED8;word-break:break-all;margin:4px 0 12px;">' + esc(site.url) + '</p>' +
          '<div class="card-flat">' +
            '<div style="font-weight:900;font-size:0.82rem;margin-bottom:6px;">How to Interact</div>' +
            '<div style="font-size:0.9rem;font-weight:600;white-space:pre-line;">' + esc(site.instructions) + '</div>' +
          '</div>' +
        '</div>' +
        '<a class="btn btn-yellow" style="width:100%;" href="' + esc(site.url) + '" target="_blank" rel="noopener noreferrer">Open Website ' + iconSvg('ext', 16) + '</a>' +
      '</article>';
    }).join('');

    return '<div class="section-head">' +
      '<div><h1 class="section-title">Interactive Study Websites</h1><p class="section-sub">Explore hands-on simulations and visual tools to boost your understanding.</p></div>' +
    '</div>' +
    (state.interactions.length ? '<div class="grid-2">' + cards + '</div>' : '<div class="empty-state">No interactive websites have been added yet.</div>');
  }

  /* =====================================================================
     ROOT RENDERER
     ===================================================================== */
  function render() {
    var root = document.getElementById('app');
    var html = '';
    var s = state.session;

    if (!s.role) {
      html = renderLogin();
    } else if (s.role === 'admin' && s.adminAuthenticated && !s.demoMode) {
      html = state.admin.setupComplete ? renderAdminDashboard() : renderAdminSetup();
    } else if (s.role === 'teacher') {
      html = renderTeacherDashboard();
    } else if (s.role === 'student') {
      html = renderStudentDashboard();
    } else {
      html = renderLogin();
    }

    root.innerHTML = html + renderCloudModal() + renderExportModal() + renderDriveModal() + renderClassroomConfirmModal();
  }

  /* =====================================================================
     GAMEPLAY TIMER LOGIC
     ===================================================================== */
  function startQuiz(quizId) {
    stopTimer();
    var student = getCurrentStudent();
    var quiz = state.quizzes.find(function (q) { return q.id === quizId; });
    if (!student || !quiz || !quiz.questions.length || Number(quiz.standard) !== Number(student.standard)) return;

    var diffKey = student.difficulty || 'medium';
    var totalSec = (DIFFICULTIES[diffKey] || DIFFICULTIES.medium).seconds;

    ui.play = {
      active: true,
      quizId: quiz.id,
      index: 0,
      timeLeft: totalSec,
      timeTotal: totalSec,
      answered: false,
      selectedOption: null,
      runCorrect: 0,
      runPoints: 0,
      runBestStreak: 0,
      runStreak: 0,
      answers: [],
      finished: false,
      timerId: null
    };
    render();
    startQuestionTimer();
  }

  function startQuestionTimer() {
    stopTimer();
    ui.play.timerId = setInterval(function () {
      if (!ui.play.active || ui.play.finished || ui.play.answered) {
        stopTimer();
        return;
      }
      ui.play.timeLeft -= 1;
      var numEl = document.getElementById('play-timer-num');
      var barEl = document.getElementById('play-timer-bar');
      var pct = Math.max(0, Math.min(100, Math.round((ui.play.timeLeft / ui.play.timeTotal) * 100)));
      if (numEl) {
        numEl.textContent = Math.max(0, ui.play.timeLeft) + 's';
        numEl.style.background = pct <= 25 ? '#FECDD3' : 'var(--sun)';
      }
      if (barEl) {
        barEl.style.width = pct + '%';
        barEl.style.background = pct > 50 ? '#10B981' : (pct > 25 ? '#F59E0B' : '#F43F5E');
      }
      if (ui.play.timeLeft <= 0) {
        submitAnswer(null);
      }
    }, 1000);
  }

  function submitAnswer(optionIdx) {
    if (ui.play.answered || ui.play.finished) return;
    stopTimer();

    var student = getCurrentStudent();
    var quiz = state.quizzes.find(function (q) { return q.id === ui.play.quizId; });
    if (!student || !quiz) return;
    var q = quiz.questions[ui.play.index];
    var isCorrect = optionIdx === q.correctIndex;
    var diffInfo = DIFFICULTIES[student.difficulty || 'medium'] || DIFFICULTIES.medium;

    ui.play.answered = true;
    ui.play.selectedOption = optionIdx;

    student.totalAnswered = (student.totalAnswered || 0) + 1;
    if (isCorrect) {
      student.totalCorrect = (student.totalCorrect || 0) + 1;
      student.currentStreak = (student.currentStreak || 0) + 1;
      ui.play.runStreak += 1;
      ui.play.runCorrect += 1;
      var earned = diffInfo.points + (ui.play.runStreak >= 3 ? 5 : 0);
      student.points = (student.points || 0) + earned;
      ui.play.runPoints += earned;
      if (student.currentStreak > (student.bestStreak || 0)) student.bestStreak = student.currentStreak;
      if (ui.play.runStreak > ui.play.runBestStreak) ui.play.runBestStreak = ui.play.runStreak;
    } else {
      student.currentStreak = 0;
      ui.play.runStreak = 0;
    }

    ui.play.answers.push({
      questionText: q.text,
      options: q.options.slice(),
      correctIndex: q.correctIndex,
      selectedOption: optionIdx,
      isCorrect: isCorrect,
      explanation: q.explanation || ''
    });

    saveState();
    queueStudentSync(state.session.studentKey, student);
    render();
  }

  function nextQuestion() {
    var student = getCurrentStudent();
    var quiz = state.quizzes.find(function (q) { return q.id === ui.play.quizId; });
    if (!student || !quiz) return;

    if (ui.play.index + 1 >= quiz.questions.length) {
      stopTimer();
      ui.play.finished = true;
      if (!Array.isArray(student.quizHistory)) student.quizHistory = [];
      student.quizHistory.unshift({
        quizId: quiz.id,
        title: quiz.title,
        correct: ui.play.runCorrect,
        total: quiz.questions.length,
        points: ui.play.runPoints,
        playedAt: new Date().toISOString()
      });
      if (student.quizHistory.length > 30) student.quizHistory.length = 30;
      saveState();
      queueStudentSync(state.session.studentKey, student, true);
      render();
      return;
    }

    var totalSec = (DIFFICULTIES[student.difficulty || 'medium'] || DIFFICULTIES.medium).seconds;
    ui.play.index += 1;
    ui.play.timeLeft = totalSec;
    ui.play.timeTotal = totalSec;
    ui.play.answered = false;
    ui.play.selectedOption = null;
    render();
    startQuestionTimer();
  }

  /* =====================================================================
     EVENT DELEGATION — CLICK, INPUT, CHANGE, SUBMIT
     ===================================================================== */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');

    /* Login */
    if (action === 'login-tab') {
      ui.loginTab = el.getAttribute('data-tab');
      ui.loginError = '';
      render();
    } else if (action === 'login-pick-class') {
      ui.loginStudentClass = Number(el.getAttribute('data-val'));
      render();
    } else if (action === 'toggle-login-pw') {
      ui.loginPwVisible = !ui.loginPwVisible;
      render();
    } else if (action === 'toggle-setup-pw') {
      ui.setupPwVisible = !ui.setupPwVisible;
      render();
    } else if (action === 'toggle-prof-pw') {
      ui.adminProfilePwVisible = !ui.adminProfilePwVisible;
      render();
    }

    /* Sign Out */
    else if (action === 'sign-out') {
      stopTimer();
      ui.play.active = false;
      ui.confirmDeleteId = null;
      ui.loginError = '';
      ui.loginTeacherPassword = '';
      state.session.role = null;
      state.session.adminAuthenticated = false;
      state.session.demoMode = null;
      saveState();
      render();
    }

    /* Admin Tabs & Demo Modes */
    else if (action === 'admin-tab') {
      state.session.adminTab = el.getAttribute('data-tab');
      ui.confirmDeleteId = null;
      ui.adminProfileMsg = '';
      ui.adminProfileErr = '';
      ui.interactionMsg = '';
      ui.interactionErr = '';
      ui.adminReqMsg = '';
      ui.notes.activeNoteId = null;
      ui.notes.cardFlipped = false;
      ui.notes.msg = '';
      if (state.session.adminTab === 'quiz' && ui.builder.target !== 'admin') {
        resetBuilder('admin', null);
      }
      saveState();
      render();
    } else if (action === 'admin-req-filter') {
      ui.adminReqFilter = el.getAttribute('data-val');
      ui.adminReqMsg = '';
      render();
    } else if (action === 'admin-approve-sub') {
      var appId = el.getAttribute('data-id');
      var appSub = state.submissions.find(function (s) { return s.id === appId; });
      if (appSub && appSub.status === 'pending') {
        var appNote = (ui.adminReqNotes[appId] || '').trim();
        appSub.status = 'approved';
        appSub.reviewedAt = new Date().toISOString();
        appSub.adminNote = appNote;
        if (appSub.type === 'quiz') {
          var existingQuiz = state.quizzes.find(function (q) { return q.id === appSub.quizId; });
          if (existingQuiz) {
            existingQuiz.isTemplate = true;
            existingQuiz.title = appSub.quizTitle;
            existingQuiz.subject = appSub.subject;
            existingQuiz.standard = Number(appSub.standard);
            existingQuiz.questions = (appSub.questions || []).map(function (q) {
              return { text: q.text, options: q.options.slice(), correctIndex: q.correctIndex, explanation: q.explanation || '' };
            });
          } else {
            state.quizzes.unshift({
              id: appSub.quizId || uid('quiz'),
              title: appSub.quizTitle,
              subject: appSub.subject,
              standard: Number(appSub.standard),
              owner: 'admin',
              ownerName: appSub.teacherName || 'Curriculum Library',
              isTemplate: true,
              createdAt: new Date().toISOString(),
              questions: (appSub.questions || []).map(function (q) {
                return { text: q.text, options: q.options.slice(), correctIndex: q.correctIndex, explanation: q.explanation || '' };
              })
            });
          }
          ui.adminReqMsg = 'Approved quiz "' + appSub.quizTitle + '" — now published in Templates & Class ' + appSub.standard + ' Practice Quizzes!';
          var pubQuiz = state.quizzes.find(function (q) { return q.id === (appSub.quizId || ''); });
          if (pubQuiz) cloudSafe('saveQuiz', pubQuiz);
        } else if (appSub.type === 'note') {
          var noteIdTarget = appSub.noteId || uid('note');
          if (!Array.isArray(state.studyNotes)) state.studyNotes = [];
          var existingNote = state.studyNotes.find(function (n) { return n.id === noteIdTarget; });
          var cleanDefs = (appSub.definitions || []).map(function (d) {
            return { term: d.term || '', definition: d.definition || '' };
          }).filter(function (d) { return d.term.trim() && d.definition.trim(); });
          var cleanCards = (appSub.flashcards || []).map(function (c) {
            return { front: c.front || '', back: c.back || '' };
          }).filter(function (c) { return c.front.trim() && c.back.trim(); });
          if (existingNote) {
            existingNote.isTemplate = true;
            existingNote.owner = 'admin';
            existingNote.title = appSub.noteTitle;
            existingNote.subject = appSub.subject;
            existingNote.standard = Number(appSub.standard);
            existingNote.summary = appSub.summary || '';
            existingNote.definitions = cleanDefs;
            existingNote.flashcards = cleanCards;
            existingNote.updatedAt = new Date().toISOString();
          } else {
            existingNote = {
              id: noteIdTarget,
              title: appSub.noteTitle,
              subject: appSub.subject,
              standard: Number(appSub.standard),
              owner: 'admin',
              ownerName: appSub.teacherName || 'Curriculum Library',
              isTemplate: true,
              summary: appSub.summary || '',
              definitions: cleanDefs,
              flashcards: cleanCards,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            };
            state.studyNotes.unshift(existingNote);
          }
          ui.adminReqMsg = 'Approved study note "' + appSub.noteTitle + '" — now published for Class ' + appSub.standard + '!';
          cloudSafe('saveStudyNote', existingNote);
        } else {
          var dupSite = state.interactions.some(function (it) {
            return it.url.toLowerCase() === appSub.siteUrl.toLowerCase();
          });
          if (!dupSite) {
            var newSite = {
              id: uid('int'),
              name: appSub.siteName,
              url: appSub.siteUrl,
              instructions: appSub.instructions
            };
            state.interactions.push(newSite);
            cloudSafe('saveInteraction', newSite);
          }
          ui.adminReqMsg = 'Approved website "' + appSub.siteName + '" — now live in every Student’s Interactions tab!';
        }
        delete ui.adminReqNotes[appId];
        cloudSafe('updateSubmissionStatus', appId, 'approved', appNote);
        saveState();
        render();
      }
    } else if (action === 'admin-reject-sub') {
      var rejId = el.getAttribute('data-id');
      var rejSub = state.submissions.find(function (s) { return s.id === rejId; });
      if (rejSub && rejSub.status === 'pending') {
        var rejNote = (ui.adminReqNotes[rejId] || '').trim();
        rejSub.status = 'rejected';
        rejSub.reviewedAt = new Date().toISOString();
        rejSub.adminNote = rejNote;
        var rejLabel = rejSub.type === 'quiz' ? rejSub.quizTitle : (rejSub.type === 'note' ? rejSub.noteTitle : rejSub.siteName);
        ui.adminReqMsg = 'Declined request "' + rejLabel + '".';
        delete ui.adminReqNotes[rejId];
        cloudSafe('updateSubmissionStatus', rejId, 'rejected', rejNote);
        saveState();
        render();
      }
    } else if (action === 'enter-demo') {
      stopTimer();
      ui.play.active = false;
      var mode = el.getAttribute('data-demo');
      state.session.adminAuthenticated = true;
      state.session.demoMode = mode;
      if (mode === 'teacher') {
        state.session.role = 'teacher';
        state.session.teacherTab = 'classes';
        state.session.teacherName = state.session.teacherName || 'Ms. Clara';
      } else {
        state.session.role = 'student';
        state.session.studentTab = 'dashboard';
        var demoKey = ensureStudentProfile('Alex Rivera', 5);
        state.session.studentKey = demoKey;
      }
      saveState();
      render();
    } else if (action === 'admin-edit-quiz') {
      var aq = state.quizzes.find(function (q) { return q.id === el.getAttribute('data-id'); });
      if (aq) {
        resetBuilder('admin', aq);
        state.session.adminTab = 'quiz';
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    /* Quiz Builder */
    else if (action === 'builder-pick-class') {
      ui.builder.standard = Number(el.getAttribute('data-val'));
      render();
    } else if (action === 'builder-add-q') {
      ui.builder.questions.push(emptyQuestion());
      render();
    } else if (action === 'builder-remove-q') {
      var rqi = Number(el.getAttribute('data-qi'));
      if (ui.builder.questions.length > 1) {
        ui.builder.questions.splice(rqi, 1);
        render();
      }
    } else if (action === 'builder-set-correct') {
      var qi = Number(el.getAttribute('data-qi'));
      var oi = Number(el.getAttribute('data-oi'));
      if (ui.builder.questions[qi]) {
        ui.builder.questions[qi].correctIndex = oi;
        render();
      }
    } else if (action === 'builder-cancel-edit') {
      resetBuilder(ui.builder.target || 'admin', null);
      render();
    }

    /* Confirm Delete Helpers */
    else if (action === 'ask-delete') {
      ui.confirmDeleteId = el.getAttribute('data-key');
      render();
    } else if (action === 'cancel-delete') {
      ui.confirmDeleteId = null;
      render();
    } else if (action === 'delete-quiz-confirm') {
      var delId = el.getAttribute('data-id');
      state.quizzes = state.quizzes.filter(function (q) { return q.id !== delId; });
      state.classes.forEach(function (cl) {
        var prevLen = (cl.assignedQuizIds || []).length;
        cl.assignedQuizIds = (cl.assignedQuizIds || []).filter(function (id) { return id !== delId; });
        if (cl.assignedQuizIds.length !== prevLen) cloudSafe('saveClass', cl);
      });
      if (ui.builder.editingId === delId) resetBuilder(ui.builder.target || 'admin', null);
      ui.confirmDeleteId = null;
      cloudSafe('deleteQuiz', delId);
      saveState();
      render();
    } else if (action === 'delete-interaction-confirm') {
      var intId = el.getAttribute('data-id');
      state.interactions = state.interactions.filter(function (it) { return it.id !== intId; });
      if (ui.interactionDraft.id === intId) {
        ui.interactionDraft = { id: null, name: '', url: '', instructions: '' };
      }
      ui.confirmDeleteId = null;
      cloudSafe('deleteInteraction', intId);
      saveState();
      render();
    } else if (action === 'edit-interaction') {
      var found = state.interactions.find(function (it) { return it.id === el.getAttribute('data-id'); });
      if (found) {
        ui.interactionDraft = { id: found.id, name: found.name, url: found.url, instructions: found.instructions };
        ui.interactionMsg = '';
        ui.interactionErr = '';
        render();
      }
    } else if (action === 'cancel-interaction') {
      ui.interactionDraft = { id: null, name: '', url: '', instructions: '' };
      ui.interactionMsg = '';
      ui.interactionErr = '';
      render();
    }

    /* Teacher Actions */
    else if (action === 'teacher-tab') {
      state.session.teacherTab = el.getAttribute('data-tab');
      ui.teacherAssignMsg = '';
      ui.quizRequestMsg = '';
      ui.siteRequestMsg = '';
      ui.siteRequestErr = '';
      ui.confirmDeleteId = null;
      ui.notes.activeNoteId = null;
      ui.notes.cardFlipped = false;
      ui.notes.msg = '';
      if (state.session.teacherTab === 'create' && ui.builder.target !== 'teacher') {
        resetBuilder('teacher', null);
      }
      if (state.session.teacherTab === 'classroom' && ui.cloud.signedIn && ui.cloud.hasAccessToken && !ui.classroom.courses.length) {
        loadClassroomCourses(true);
      }
      saveState();
      render();
    } else if (action === 'teacher-request-quiz') {
      var rqId = el.getAttribute('data-id');
      var rqObj = state.quizzes.find(function (q) { return q.id === rqId; });
      if (rqObj) {
        var alreadyPending = state.submissions.some(function (s) {
          return s.type === 'quiz' && s.quizId === rqId && s.status === 'pending';
        });
        if (!alreadyPending) {
          var newQuizSub = {
            id: uid('sub'),
            type: 'quiz',
            teacherName: state.session.teacherName || 'Teacher',
            status: 'pending',
            createdAt: new Date().toISOString(),
            reviewedAt: null,
            adminNote: '',
            quizId: rqObj.id,
            quizTitle: rqObj.title,
            subject: rqObj.subject,
            standard: Number(rqObj.standard),
            questions: rqObj.questions.map(function (q) {
              return { text: q.text, options: q.options.slice(), correctIndex: q.correctIndex, explanation: q.explanation || '' };
            })
          };
          state.submissions.unshift(newQuizSub);
          cloudSafe('saveSubmission', newQuizSub);
          ui.quizRequestMsg = 'Sent upload request for "' + rqObj.title + '"!';
          saveState();
          render();
        }
      }
    } else if (action === 'teacher-cancel-sub') {
      var cSubId = el.getAttribute('data-id');
      state.submissions = state.submissions.filter(function (s) {
        return !(s.id === cSubId && s.status === 'pending');
      });
      cloudSafe('deleteSubmission', cSubId);
      saveState();
      render();
    } else if (action === 'teacher-class-std') {
      ui.teacherClassStd = Number(el.getAttribute('data-val'));
      render();
    } else if (action === 'copy-code') {
      var code = el.getAttribute('data-code');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(function () {});
      }
      ui.teacherCopiedCode = code;
      render();
      setTimeout(function () {
        if (ui.teacherCopiedCode === code) {
          ui.teacherCopiedCode = '';
          render();
        }
      }, 1600);
    } else if (action === 'manage-class-quizzes') {
      var cid = el.getAttribute('data-id');
      ui.teacherManageClassId = ui.teacherManageClassId === cid ? null : cid;
      render();
    } else if (action === 'close-manage-class') {
      ui.teacherManageClassId = null;
      render();
    } else if (action === 'delete-class-confirm') {
      var dcid = el.getAttribute('data-id');
      var removed = state.classes.find(function (c) { return c.id === dcid; });
      state.classes = state.classes.filter(function (c) { return c.id !== dcid; });
      if (removed) {
        Object.keys(state.students).forEach(function (sk) {
          var prevCodes = state.students[sk].joinedClassCodes || [];
          state.students[sk].joinedClassCodes = prevCodes.filter(function (c) { return c !== removed.joinCode; });
          if (state.students[sk].joinedClassCodes.length !== prevCodes.length) {
            queueStudentSync(sk, state.students[sk], true);
          }
        });
      }
      cloudSafe('deleteClass', dcid);
      ui.confirmDeleteId = null;
      saveState();
      render();
    } else if (action === 'teacher-edit-quiz') {
      var tq = state.quizzes.find(function (q) { return q.id === el.getAttribute('data-id'); });
      if (tq) {
        resetBuilder('teacher', tq);
        state.session.teacherTab = 'create';
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (action === 'clone-template') {
      var src = state.quizzes.find(function (q) { return q.id === el.getAttribute('data-id'); });
      if (src) {
        var clone = {
          id: uid('quiz'),
          title: src.title + ' (Copy)',
          subject: src.subject,
          standard: src.standard,
          owner: 'teacher',
          ownerName: state.session.teacherName || 'Teacher',
          isTemplate: false,
          createdAt: new Date().toISOString(),
          questions: src.questions.map(function (q) {
            return { text: q.text, options: q.options.slice(), correctIndex: q.correctIndex, explanation: q.explanation || '' };
          })
        };
        state.quizzes.push(clone);
        cloudSafe('saveQuiz', clone);
        saveState();
        resetBuilder('teacher', clone);
        ui.builder.msg = 'Template cloned to your quizzes. You can customize or save it right away.';
        state.session.teacherTab = 'create';
        saveState();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (action === 'assign-template') {
      var qid = el.getAttribute('data-id');
      var myClasses = getTeacherClasses();
      var targetClsId = ui.teacherAssignTarget[qid] || (myClasses[0] ? myClasses[0].id : '');
      var clsObj = state.classes.find(function (c) { return c.id === targetClsId; });
      var qObj = state.quizzes.find(function (q) { return q.id === qid; });
      if (clsObj && qObj) {
        if (!Array.isArray(clsObj.assignedQuizIds)) clsObj.assignedQuizIds = [];
        if (clsObj.assignedQuizIds.indexOf(qid) === -1) {
          clsObj.assignedQuizIds.push(qid);
          cloudSafe('saveClass', clsObj);
          saveState();
          ui.teacherAssignMsg = '"' + qObj.title + '" assigned to ' + clsObj.name + ' (' + clsObj.joinCode + ').';
        } else {
          ui.teacherAssignMsg = '"' + qObj.title + '" is already assigned to ' + clsObj.name + '.';
        }
        render();
      }
    }

    /* Student Actions */
    else if (action === 'student-tab') {
      stopTimer();
      ui.play.active = false;
      state.session.studentTab = el.getAttribute('data-tab');
      ui.joinMsg = '';
      ui.joinErr = '';
      ui.avatarSavedMsg = '';
      ui.notes.activeNoteId = null;
      ui.notes.cardFlipped = false;
      ui.notes.msg = '';
      if (state.session.studentTab === 'classroom' && ui.cloud.signedIn && ui.cloud.hasAccessToken && !ui.classroom.courses.length) {
        loadClassroomCourses(false);
      }
      saveState();
      render();
    } else if (action === 'set-difficulty') {
      var st = getCurrentStudent();
      if (st) {
        st.difficulty = el.getAttribute('data-val');
        saveState();
        queueStudentSync(state.session.studentKey, st, true);
        render();
      }
    } else if (action === 'filter-subject') {
      var sval = el.getAttribute('data-val');
      ui.studentSubjectFilter = (ui.studentSubjectFilter === sval && sval !== 'all') ? 'all' : sval;
      render();
    } else if (action === 'start-quiz') {
      startQuiz(el.getAttribute('data-id'));
    } else if (action === 'exit-quiz') {
      stopTimer();
      ui.play.active = false;
      render();
    } else if (action === 'answer-option') {
      submitAnswer(Number(el.getAttribute('data-oi')));
    } else if (action === 'next-question') {
      nextQuestion();
    } else if (action === 'leave-class') {
      var stLeave = getCurrentStudent();
      var lCode = el.getAttribute('data-code');
      if (stLeave) {
        stLeave.joinedClassCodes = stLeave.joinedClassCodes.filter(function (c) { return c !== lCode; });
        saveState();
        queueStudentSync(state.session.studentKey, stLeave, true);
        render();
      }
    } else if (action === 'avatar-set') {
      var stAv = getCurrentStudent();
      if (stAv) {
        if (!stAv.avatar) stAv.avatar = Object.assign({}, DEFAULT_AVATAR);
        stAv.avatar[el.getAttribute('data-prop')] = el.getAttribute('data-val');
        ui.avatarSavedMsg = '';
        saveState();
        render();
      }
    } else if (action === 'avatar-randomize') {
      var stR = getCurrentStudent();
      if (stR) {
        stR.avatar = {
          skin: SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)],
          hairColor: HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)],
          outfitColor: OUTFIT_COLORS[Math.floor(Math.random() * OUTFIT_COLORS.length)],
          orbit: ORBITS[Math.floor(Math.random() * ORBITS.length)],
          hairStyle: HAIR_STYLES[Math.floor(Math.random() * HAIR_STYLES.length)],
          outfit: OUTFIT_STYLES[Math.floor(Math.random() * OUTFIT_STYLES.length)],
          accessory: ACCESSORIES[Math.floor(Math.random() * ACCESSORIES.length)],
          bg: BG_THEMES[Math.floor(Math.random() * BG_THEMES.length)].key
        };
        ui.avatarSavedMsg = 'New random look saved!';
        saveState();
        queueStudentSync(state.session.studentKey, stR, true);
        render();
      }
    } else if (action === 'avatar-save') {
      var stSave = getCurrentStudent();
      saveState();
      if (stSave) queueStudentSync(state.session.studentKey, stSave, true);
      ui.avatarSavedMsg = ui.cloud.signedIn ? 'Avatar saved & syncing to cloud!' : 'Avatar saved to browser storage!';
      render();
    }

    /* Cloud Sync, Google Drive Export & Google Classroom Actions */
    else if (action === 'open-cloud-modal') {
      ui.cloudModalOpen = true;
      render();
    } else if (action === 'close-cloud-modal') {
      ui.cloudModalOpen = false;
      render();
    } else if (action === 'close-modal-backdrop') {
      if (e.target === el) {
        var mType = el.getAttribute('data-modal');
        if (mType === 'cloud') ui.cloudModalOpen = false;
        else if (mType === 'export') ui.exportModal.open = false;
        else if (mType === 'drive') ui.driveModal.open = false;
        else if (mType === 'classroom-confirm') ui.classroom.confirmAction = null;
        render();
      }
    } else if (action === 'cloud-sign-in') {
      handleCloudSignIn(false);
    } else if (action === 'cloud-connect-apis') {
      handleConnectGoogleApis();
    } else if (action === 'cloud-sign-out') {
      handleCloudSignOut();
    } else if (action === 'cloud-sync-now') {
      if (window.StudyCraftCloud && ui.cloud.signedIn) {
        ui.cloud.syncStatus = 'syncing';
        ui.cloud.syncMsg = 'Syncing...';
        ui.cloud.authErr = '';
        render();
        window.StudyCraftCloud.syncInitialMerge(state, true).catch(function () {});
      }
    } else if (action === 'open-export') {
      var exId = el.getAttribute('data-id');
      var exQuiz = state.quizzes.find(function (q) { return q.id === exId; });
      if (exQuiz && (state.session.role !== 'student' || Number(exQuiz.standard) === Number((getCurrentStudent() || {}).standard))) {
        ui.exportModal = {
          open: true,
          quizId: exId,
          format: 'json',
          includeAnswerKey: state.session.role !== 'student',
          busy: false,
          err: '',
          msg: '',
          driveLink: '',
          fileName: ''
        };
        render();
      }
    } else if (action === 'close-export-modal') {
      ui.exportModal.open = false;
      render();
    } else if (action === 'export-pick-format') {
      ui.exportModal.format = el.getAttribute('data-val') || 'json';
      ui.exportModal.msg = '';
      ui.exportModal.err = '';
      ui.exportModal.driveLink = '';
      render();
    } else if (action === 'export-toggle-key') {
      ui.exportModal.includeAnswerKey = Boolean(el.checked);
    } else if (action === 'export-download-local') {
      var dlQuiz = state.quizzes.find(function (q) { return q.id === ui.exportModal.quizId; });
      if (dlQuiz) {
        if (window.StudyCraftCloud && window.StudyCraftCloud.downloadQuizLocal) {
          var dlRes = window.StudyCraftCloud.downloadQuizLocal(dlQuiz, ui.exportModal.format, ui.exportModal.includeAnswerKey);
          ui.exportModal.msg = 'Downloaded ' + dlRes.fileName + '!';
        } else {
          downloadQuizFallback(dlQuiz, ui.exportModal.format, ui.exportModal.includeAnswerKey);
          ui.exportModal.msg = 'Downloaded quiz file!';
        }
        ui.exportModal.err = '';
        render();
      }
    } else if (action === 'export-to-drive') {
      handleExportToDrive();
    } else if (action === 'open-drive-modal') {
      ui.cloudModalOpen = false;
      ui.driveModal.open = true;
      ui.driveModal.err = '';
      ui.driveModal.msg = '';
      ui.driveModal.confirmDeleteId = null;
      render();
      if (ui.cloud.signedIn && ui.cloud.hasAccessToken) loadDriveFiles();
    } else if (action === 'close-drive-modal') {
      ui.driveModal.open = false;
      render();
    } else if (action === 'drive-refresh') {
      loadDriveFiles();
    } else if (action === 'drive-import-file') {
      handleImportDriveFile(el.getAttribute('data-id'));
    } else if (action === 'drive-delete-ask') {
      ui.driveModal.confirmDeleteId = el.getAttribute('data-id');
      ui.driveModal.confirmDeleteName = el.getAttribute('data-name') || '';
      render();
    } else if (action === 'drive-delete-cancel') {
      ui.driveModal.confirmDeleteId = null;
      ui.driveModal.confirmDeleteName = '';
      render();
    } else if (action === 'drive-delete-confirm') {
      handleDeleteDriveFile(el.getAttribute('data-id'));
    } else if (action === 'cr-refresh-courses') {
      loadClassroomCourses(state.session.role === 'teacher');
    } else if (action === 'cr-feed-tab') {
      ui.classroom.feedTab = el.getAttribute('data-val') || 'feed';
      if (ui.classroom.feedTab === 'share' && !ui.classroom.shareQuizId && state.quizzes[0]) {
        ui.classroom.shareQuizId = state.quizzes[0].id;
      }
      if (ui.classroom.feedTab === 'share' && !ui.classroom.shareSiteId && state.interactions[0]) {
        ui.classroom.shareSiteId = state.interactions[0].id;
      }
      render();
    } else if (action === 'cr-load-subs') {
      handleLoadCourseSubmissions(el.getAttribute('data-id'));
    } else if (action === 'cr-ask-publish') {
      prepareClassroomConfirm();
    } else if (action === 'cr-cancel-confirm') {
      ui.classroom.confirmAction = null;
      render();
    } else if (action === 'cr-execute-confirm') {
      executeClassroomConfirm();
    }

    /* Study Notes & Flashcards Actions */
    else if (action === 'note-open-deck') {
      openStudyNoteDeck(el.getAttribute('data-id'));
    } else if (action === 'note-close-deck') {
      ui.notes.activeNoteId = null;
      ui.notes.cardFlipped = false;
      render();
    } else if (action === 'note-section') {
      ui.notes.activeSection = el.getAttribute('data-val') || 'summary';
      ui.notes.cardFlipped = false;
      render();
    } else if (action === 'note-flip-card') {
      ui.notes.cardFlipped = !ui.notes.cardFlipped;
      render();
    } else if (action === 'note-prev-card' || action === 'note-next-card') {
      var navNote = (state.studyNotes || []).find(function (n) { return n.id === ui.notes.activeNoteId; });
      var navLen = navNote && navNote.flashcards ? navNote.flashcards.length : 0;
      if (navLen > 0) {
        var step = action === 'note-next-card' ? 1 : -1;
        ui.notes.cardIndex = ((ui.notes.cardIndex || 0) + step + navLen) % navLen;
        ui.notes.cardFlipped = false;
        render();
      }
    } else if (action === 'note-toggle-known') {
      var knId = ui.notes.activeNoteId;
      var knCi = Number(el.getAttribute('data-ci'));
      if (knId && !isNaN(knCi)) {
        if (!ui.notes.knownMap[knId]) ui.notes.knownMap[knId] = {};
        ui.notes.knownMap[knId][knCi] = !ui.notes.knownMap[knId][knCi];
        render();
      }
    } else if (action === 'note-shuffle-cards') {
      var shNote = (state.studyNotes || []).find(function (n) { return n.id === ui.notes.activeNoteId; });
      var shLen = shNote && shNote.flashcards ? shNote.flashcards.length : 0;
      if (shLen > 1) {
        var arr = [];
        for (var si = 0; si < shLen; si++) arr.push(si);
        for (var sj = arr.length - 1; sj > 0; sj--) {
          var sr = Math.floor(Math.random() * (sj + 1));
          var tmp = arr[sj];
          arr[sj] = arr[sr];
          arr[sr] = tmp;
        }
        ui.notes.cardOrder = arr;
        ui.notes.cardIndex = 0;
        ui.notes.cardFlipped = false;
        render();
      }
    } else if (action === 'note-edit') {
      var editNote = (state.studyNotes || []).find(function (n) { return n.id === el.getAttribute('data-id'); });
      if (editNote) {
        resetNoteBuilder(editNote);
        ui.notes.msg = '';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (action === 'note-cancel-edit') {
      resetNoteBuilder(null, 5);
      render();
    } else if (action === 'note-delete-confirm') {
      var delNoteId = el.getAttribute('data-id');
      state.studyNotes = (state.studyNotes || []).filter(function (n) { return n.id !== delNoteId; });
      if (ui.notes.builder.editingId === delNoteId) resetNoteBuilder(null, 5);
      if (ui.notes.activeNoteId === delNoteId) ui.notes.activeNoteId = null;
      ui.confirmDeleteId = null;
      ui.notes.msg = 'Study note deleted.';
      cloudSafe('deleteStudyNote', delNoteId);
      saveState();
      render();
    } else if (action === 'note-builder-std') {
      ui.notes.builder.standard = Number(el.getAttribute('data-val')) || 5;
      render();
    } else if (action === 'note-add-def') {
      ui.notes.builder.definitions.push({ term: '', definition: '' });
      render();
    } else if (action === 'note-remove-def') {
      var rdIdx = Number(el.getAttribute('data-idx'));
      if (ui.notes.builder.definitions.length > 1) {
        ui.notes.builder.definitions.splice(rdIdx, 1);
        render();
      }
    } else if (action === 'note-add-card') {
      ui.notes.builder.flashcards.push({ front: '', back: '' });
      render();
    } else if (action === 'note-remove-card') {
      var rcIdx = Number(el.getAttribute('data-idx'));
      if (ui.notes.builder.flashcards.length > 1) {
        ui.notes.builder.flashcards.splice(rcIdx, 1);
        render();
      }
    } else if (action === 'teacher-request-note') {
      var rnId = el.getAttribute('data-id');
      var rnObj = (state.studyNotes || []).find(function (n) { return n.id === rnId; });
      if (rnObj) {
        var alreadyNotePending = state.submissions.some(function (s) {
          return s.type === 'note' && s.noteId === rnId && s.status === 'pending';
        });
        if (!alreadyNotePending) {
          var cleanSubDefs = (rnObj.definitions || []).filter(function (d) { return d.term.trim() && d.definition.trim(); });
          var cleanSubCards = (rnObj.flashcards || []).filter(function (c) { return c.front.trim() && c.back.trim(); });
          var newNoteSub = {
            id: uid('sub'),
            type: 'note',
            teacherName: state.session.teacherName || 'Teacher',
            status: 'pending',
            createdAt: new Date().toISOString(),
            reviewedAt: null,
            adminNote: '',
            noteId: rnObj.id,
            noteTitle: rnObj.title,
            subject: rnObj.subject,
            standard: Number(rnObj.standard),
            summary: rnObj.summary || '',
            definitions: cleanSubDefs.map(function (d) { return { term: d.term, definition: d.definition }; }),
            flashcards: cleanSubCards.map(function (c) { return { front: c.front, back: c.back }; })
          };
          state.submissions.unshift(newNoteSub);
          cloudSafe('saveSubmission', newNoteSub);
          ui.notes.msg = 'Sent upload request for "' + rnObj.title + '"!';
          saveState();
          render();
        }
      }
    }
  });

  /* Two-way input binding without losing focus */
  document.addEventListener('input', function (e) {
    var el = e.target;
    var bind = el.getAttribute('data-bind');
    if (bind) {
      ui[bind] = bind === 'joinCodeInput' ? el.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) : el.value;
      if (bind === 'joinCodeInput') el.value = ui[bind];
      if (bind === 'adminQuizSearch' || bind === 'teacherTemplateSearch') {
        var pos = el.selectionStart;
        render();
        var nextEl = document.querySelector('[data-bind="' + bind + '"]');
        if (nextEl) { nextEl.focus(); try { nextEl.setSelectionRange(pos, pos); } catch (err) {} }
      }
      return;
    }

    var bField = el.getAttribute('data-builder');
    if (bField) {
      ui.builder[bField] = el.value;
      return;
    }

    var qField = el.getAttribute('data-qfield');
    if (qField) {
      var qi = Number(el.getAttribute('data-qi'));
      if (!ui.builder.questions[qi]) return;
      if (qField === 'text') ui.builder.questions[qi].text = el.value;
      else if (qField === 'explanation') ui.builder.questions[qi].explanation = el.value;
      else if (qField === 'option') ui.builder.questions[qi].options[Number(el.getAttribute('data-oi'))] = el.value;
      return;
    }

    var intField = el.getAttribute('data-int');
    if (intField) {
      ui.interactionDraft[intField] = el.value;
      return;
    }

    var reqSiteField = el.getAttribute('data-reqsite');
    if (reqSiteField) {
      ui.siteRequestDraft[reqSiteField] = el.value;
      return;
    }

    var reqNoteId = el.getAttribute('data-reqnote');
    if (reqNoteId) {
      ui.adminReqNotes[reqNoteId] = el.value;
      return;
    }

    var crField = el.getAttribute('data-cr');
    if (crField && crField !== 'selectedCourseId' && crField !== 'shareType' && crField !== 'shareQuizId' && crField !== 'shareSiteId') {
      ui.classroom[crField] = el.value;
      return;
    }

    var noteFilter = el.getAttribute('data-note-filter');
    if (noteFilter === 'search') {
      ui.notes.search = el.value;
      var nfPos = el.selectionStart;
      render();
      var nextNf = document.querySelector('[data-note-filter="search"]');
      if (nextNf) { nextNf.focus(); try { nextNf.setSelectionRange(nfPos, nfPos); } catch (err) {} }
      return;
    }

    var nbField = el.getAttribute('data-nb');
    if (nbField && nbField !== 'subject') {
      ui.notes.builder[nbField] = el.value;
      return;
    }

    var nbDef = el.getAttribute('data-nbdef');
    if (nbDef) {
      var di = Number(el.getAttribute('data-idx'));
      if (ui.notes.builder.definitions[di]) ui.notes.builder.definitions[di][nbDef] = el.value;
      return;
    }

    var nbCard = el.getAttribute('data-nbcard');
    if (nbCard) {
      var ci = Number(el.getAttribute('data-idx'));
      if (ui.notes.builder.flashcards[ci]) ui.notes.builder.flashcards[ci][nbCard] = el.value;
    }
  });

  document.addEventListener('change', function (e) {
    var el = e.target;
    var bind = el.getAttribute('data-bind');
    if (bind === 'adminQuizStdFilter' || bind === 'teacherTemplateStd') {
      ui[bind] = el.value;
      render();
      return;
    }

    var bField = el.getAttribute('data-builder');
    if (bField) {
      ui.builder[bField] = el.value;
      return;
    }

    var noteSel = el.getAttribute('data-note-filter');
    if (noteSel === 'subjectFilter' || noteSel === 'stdFilter') {
      ui.notes[noteSel] = el.value;
      render();
      return;
    }

    var nbSel = el.getAttribute('data-nb');
    if (nbSel === 'subject') {
      ui.notes.builder.subject = el.value;
      return;
    }

    if (el.getAttribute('data-action') === 'toggle-class-quiz') {
      var clsId = el.getAttribute('data-class-id');
      var qId = el.getAttribute('data-quiz-id');
      var cl = state.classes.find(function (c) { return c.id === clsId; });
      if (cl) {
        if (!Array.isArray(cl.assignedQuizIds)) cl.assignedQuizIds = [];
        if (el.checked) {
          if (cl.assignedQuizIds.indexOf(qId) === -1) cl.assignedQuizIds.push(qId);
        } else {
          cl.assignedQuizIds = cl.assignedQuizIds.filter(function (id) { return id !== qId; });
        }
        cloudSafe('saveClass', cl);
        saveState();
        render();
      }
      return;
    }

    var crSel = el.getAttribute('data-cr');
    if (crSel) {
      ui.classroom[crSel] = el.value;
      if (crSel === 'selectedCourseId') {
        loadClassroomCourseDetails(el.value, state.session.role === 'teacher');
      }
      render();
      return;
    }

    if (el.getAttribute('data-action-bind') === 'assign-target') {
      ui.teacherAssignTarget[el.getAttribute('data-quiz-id')] = el.value;
    }
  });

  /* Form submissions */
  document.addEventListener('submit', function (e) {
    var form = e.target.closest('[data-form]');
    if (!form) return;
    e.preventDefault();
    var type = form.getAttribute('data-form');

    if (type === 'student-login') {
      var sName = ui.loginStudentName.trim();
      if (!sName) {
        ui.loginError = 'Please enter your Student Name to start studying.';
        render();
        return;
      }
      var key = ensureStudentProfile(sName, ui.loginStudentClass);
      state.session.role = 'student';
      state.session.adminAuthenticated = false;
      state.session.demoMode = null;
      state.session.studentKey = key;
      state.session.studentTab = 'dashboard';
      ui.loginError = '';
      ui.studentSubjectFilter = 'all';
      saveState();
      queueStudentSync(key, state.students[key], true);
      render();
    }

    else if (type === 'teacher-login') {
      var tName = ui.loginTeacherName.trim();
      var tPass = ui.loginTeacherPassword;
      if (!tName || !tPass.trim()) {
        ui.loginError = 'Please enter both Name and Password.';
        render();
        return;
      }
      ui.loginError = '';
      ui.loginTeacherPassword = '';

      /* Stealth Admin Check — exact match with stored Admin account */
      if (tName === state.admin.name && tPass === state.admin.password) {
        state.session.role = 'admin';
        state.session.adminAuthenticated = true;
        state.session.demoMode = null;
        state.session.adminTab = 'home';
        ui.setupName = state.admin.name;
        ui.setupPass = '';
        ui.setupPassConfirm = '';
        ui.setupError = '';
        saveState();
        render();
        return;
      }

      /* Regular Teacher Login */
      state.session.role = 'teacher';
      state.session.adminAuthenticated = false;
      state.session.demoMode = null;
      state.session.teacherName = tName;
      state.session.teacherTab = 'classes';
      saveState();
      render();
    }

    else if (type === 'admin-setup') {
      var newName = ui.setupName.trim();
      var newPass = ui.setupPass;
      var confirmPass = ui.setupPassConfirm;
      if (!newName) {
        ui.setupError = 'Please choose a custom Admin Name.';
        render();
        return;
      }
      if (newPass.length < 4) {
        ui.setupError = 'Please choose a password of at least 4 characters.';
        render();
        return;
      }
      if (newPass !== confirmPass) {
        ui.setupError = 'Passwords do not match. Please re-enter carefully.';
        render();
        return;
      }
      state.admin.name = newName;
      state.admin.password = newPass;
      state.admin.setupComplete = true;
      ui.setupError = '';
      ui.setupPass = '';
      ui.setupPassConfirm = '';
      state.session.adminTab = 'home';
      saveState();
      render();
    }

    else if (type === 'admin-profile') {
      var pNameEl = document.getElementById('prof-name');
      var pPassEl = document.getElementById('prof-pass');
      var pPass2El = document.getElementById('prof-pass2');
      var pName = (pNameEl ? pNameEl.value : '').trim();
      var pPass = pPassEl ? pPassEl.value : '';
      var pPass2 = pPass2El ? pPass2El.value : '';
      ui.adminProfileMsg = '';
      ui.adminProfileErr = '';

      if (!pName) {
        ui.adminProfileErr = 'Admin Name cannot be empty.';
        render();
        return;
      }
      if (pPass || pPass2) {
        if (pPass.length < 4) {
          ui.adminProfileErr = 'New password must be at least 4 characters.';
          render();
          return;
        }
        if (pPass !== pPass2) {
          ui.adminProfileErr = 'New password and confirmation do not match.';
          render();
          return;
        }
        state.admin.password = pPass;
      }
      state.admin.name = pName;
      ui.adminProfileMsg = 'Profile updated and saved successfully.';
      saveState();
      render();
    }

    else if (type === 'quiz-builder') {
      var mode = form.getAttribute('data-mode') || 'admin';
      var b = ui.builder;
      b.err = '';
      b.msg = '';
      if (!b.title.trim()) {
        b.err = 'Please enter a Quiz Title.';
        render();
        return;
      }
      var cleanQuestions = [];
      for (var i = 0; i < b.questions.length; i++) {
        var q = b.questions[i];
        if (!q.text.trim()) {
          b.err = 'Question ' + (i + 1) + ' is missing question text.';
          render();
          return;
        }
        var opts = q.options.map(function (o) { return o.trim(); });
        if (opts.some(function (o) { return !o; })) {
          b.err = 'Question ' + (i + 1) + ' must have all 4 options filled in.';
          render();
          return;
        }
        cleanQuestions.push({
          text: q.text.trim(),
          options: opts,
          correctIndex: q.correctIndex,
          explanation: (q.explanation || '').trim()
        });
      }

      var savedQuizId = b.editingId || uid('quiz');
      if (b.editingId) {
        var existingIdx = state.quizzes.findIndex(function (qz) { return qz.id === b.editingId; });
        if (existingIdx !== -1) {
          state.quizzes[existingIdx] = Object.assign({}, state.quizzes[existingIdx], {
            title: b.title.trim(),
            subject: b.subject,
            standard: Number(b.standard),
            questions: cleanQuestions
          });
        }
      } else {
        state.quizzes.unshift({
          id: savedQuizId,
          title: b.title.trim(),
          subject: b.subject,
          standard: Number(b.standard),
          owner: mode === 'admin' ? 'admin' : 'teacher',
          ownerName: mode === 'admin' ? 'Curriculum Library' : (state.session.teacherName || 'Teacher'),
          isTemplate: mode === 'admin',
          createdAt: new Date().toISOString(),
          questions: cleanQuestions
        });
      }

      if (mode === 'teacher' && b.assignClassId) {
        var clsTarget = state.classes.find(function (c) { return c.id === b.assignClassId; });
        if (clsTarget) {
          if (!Array.isArray(clsTarget.assignedQuizIds)) clsTarget.assignedQuizIds = [];
          if (clsTarget.assignedQuizIds.indexOf(savedQuizId) === -1) {
            clsTarget.assignedQuizIds.push(savedQuizId);
            cloudSafe('saveClass', clsTarget);
          }
        }
      }

      var savedQuizObj = state.quizzes.find(function (qz) { return qz.id === savedQuizId; });
      if (savedQuizObj) cloudSafe('saveQuiz', savedQuizObj);
      saveState();
      var msg = b.editingId ? 'Quiz updated and saved!' : (mode === 'admin' ? 'Quiz published to Teachers & Students!' : 'Quiz saved successfully!');
      resetBuilder(mode, null);
      ui.builder.msg = msg;
      render();
    }

    else if (type === 'interaction-save') {
      var d = ui.interactionDraft;
      ui.interactionErr = '';
      ui.interactionMsg = '';
      var wName = d.name.trim();
      var wUrl = safeUrl(d.url);
      var wInst = d.instructions.trim();
      if (!wName) {
        ui.interactionErr = 'Please enter a Website Name.';
        render();
        return;
      }
      if (!wUrl) {
        ui.interactionErr = 'Please enter a valid http/https Website URL.';
        render();
        return;
      }
      if (!wInst) {
        ui.interactionErr = 'Please add brief How to Interact instructions.';
        render();
        return;
      }

      var savedSite;
      if (d.id) {
        var idx = state.interactions.findIndex(function (it) { return it.id === d.id; });
        savedSite = { id: d.id, name: wName, url: wUrl, instructions: wInst };
        if (idx !== -1) state.interactions[idx] = savedSite;
        ui.interactionMsg = 'Interactive website updated!';
      } else {
        savedSite = { id: uid('int'), name: wName, url: wUrl, instructions: wInst };
        state.interactions.push(savedSite);
        ui.interactionMsg = 'Interactive website added and synced to Students!';
      }
      cloudSafe('saveInteraction', savedSite);
      ui.interactionDraft = { id: null, name: '', url: '', instructions: '' };
      saveState();
      render();
    }

    else if (type === 'create-class') {
      ui.teacherClassErr = '';
      ui.teacherClassMsg = '';
      var cName = ui.teacherClassName.trim();
      if (!cName) {
        ui.teacherClassErr = 'Please enter a Class Name.';
        render();
        return;
      }
      var joinCode = generateJoinCode();
      var newCls = {
        id: uid('cls'),
        name: cName,
        standard: Number(ui.teacherClassStd) || 5,
        joinCode: joinCode,
        teacherName: state.session.teacherName || 'Teacher',
        assignedQuizIds: [],
        createdAt: new Date().toISOString()
      };
      state.classes.unshift(newCls);
      cloudSafe('saveClass', newCls);
      ui.teacherClassName = '';
      ui.teacherClassMsg = 'Class "' + cName + '" created with Join Code ' + joinCode + '!';
      saveState();
      render();
    }

    else if (type === 'join-class') {
      var student = getCurrentStudent();
      ui.joinErr = '';
      ui.joinMsg = '';
      var code = ui.joinCodeInput.trim().toUpperCase();
      if (code.length !== 6) {
        ui.joinErr = 'Please enter a valid 6-character Join Code.';
        render();
        return;
      }
      var match = state.classes.find(function (c) { return c.joinCode.toUpperCase() === code; });
      if (!match) {
        ui.joinErr = 'No class found with Join Code "' + code + '". Please double-check with your teacher.';
        render();
        return;
      }
      if (Number(match.standard) !== Number(student.standard)) {
        ui.joinErr = 'This class code is for Class ' + match.standard + ', but your account is locked to Class ' + student.standard + '.';
        render();
        return;
      }
      if (student.joinedClassCodes.indexOf(match.joinCode) !== -1) {
        ui.joinMsg = 'You are already joined in ' + match.name + '.';
        ui.joinCodeInput = '';
        render();
        return;
      }
      student.joinedClassCodes.push(match.joinCode);
      ui.joinCodeInput = '';
      var qCnt = (match.assignedQuizIds || []).filter(function (id) {
        return state.quizzes.some(function (q) { return q.id === id && Number(q.standard) === Number(student.standard); });
      }).length;
      ui.joinMsg = 'Joined "' + match.name + '"! ' + qCnt + ' assigned quiz' + (qCnt === 1 ? '' : 'zes') + ' unlocked on your dashboard.';
      saveState();
      queueStudentSync(state.session.studentKey, student, true);
      render();
    }

    else if (type === 'request-website') {
      ui.siteRequestErr = '';
      ui.siteRequestMsg = '';
      var rName = ui.siteRequestDraft.name.trim();
      var rUrl = safeUrl(ui.siteRequestDraft.url);
      var rInst = ui.siteRequestDraft.instructions.trim();
      if (!rName) {
        ui.siteRequestErr = 'Please enter a Website Name.';
        render();
        return;
      }
      if (!rUrl) {
        ui.siteRequestErr = 'Please enter a valid http/https Website URL.';
        render();
        return;
      }
      if (!rInst) {
        ui.siteRequestErr = 'Please add brief How to Interact instructions.';
        render();
        return;
      }
      var newSiteSub = {
        id: uid('sub'),
        type: 'website',
        teacherName: state.session.teacherName || 'Teacher',
        status: 'pending',
        createdAt: new Date().toISOString(),
        reviewedAt: null,
        adminNote: '',
        siteName: rName,
        siteUrl: rUrl,
        instructions: rInst
      };
      state.submissions.unshift(newSiteSub);
      cloudSafe('saveSubmission', newSiteSub);
      ui.siteRequestDraft = { name: '', url: '', instructions: '' };
      ui.siteRequestMsg = 'Website request "' + rName + '" sent for library review!';
      saveState();
      render();
    }

    else if (type === 'note-builder') {
      var nb = ui.notes.builder;
      nb.err = '';
      nb.msg = '';
      var mode = form.getAttribute('data-mode') === 'admin' ? 'admin' : 'teacher';
      var titleVal = (nb.title || '').trim();
      var summaryVal = (nb.summary || '').trim();
      var cleanDefs = (nb.definitions || []).map(function (d) {
        return { term: (d.term || '').trim(), definition: (d.definition || '').trim() };
      }).filter(function (d) { return d.term && d.definition; });
      var cleanCards = (nb.flashcards || []).map(function (c) {
        return { front: (c.front || '').trim(), back: (c.back || '').trim() };
      }).filter(function (c) { return c.front && c.back; });

      if (!titleVal) {
        nb.err = 'Please enter a Topic Title for this study note deck.';
        render();
        return;
      }
      if (!summaryVal && !cleanDefs.length && !cleanCards.length) {
        nb.err = 'Please add a topic summary, at least one definition, or at least one flashcard.';
        render();
        return;
      }

      if (!Array.isArray(state.studyNotes)) state.studyNotes = [];
      var nowIso = new Date().toISOString();
      var savedNote = null;
      if (nb.editingId) {
        savedNote = state.studyNotes.find(function (n) { return n.id === nb.editingId; });
        if (savedNote) {
          savedNote.title = titleVal;
          savedNote.subject = nb.subject || 'General Science';
          savedNote.standard = Number(nb.standard) || 5;
          savedNote.summary = summaryVal;
          savedNote.definitions = cleanDefs;
          savedNote.flashcards = cleanCards;
          savedNote.updatedAt = nowIso;
        }
      }
      if (!savedNote) {
        savedNote = {
          id: uid('note'),
          title: titleVal,
          subject: nb.subject || 'General Science',
          standard: Number(nb.standard) || 5,
          owner: mode === 'admin' ? 'admin' : 'teacher',
          ownerName: mode === 'admin' ? (state.admin.name || 'Curriculum Library') : (state.session.teacherName || 'Teacher'),
          isTemplate: mode === 'admin',
          summary: summaryVal,
          definitions: cleanDefs,
          flashcards: cleanCards,
          createdAt: nowIso,
          updatedAt: nowIso
        };
        state.studyNotes.unshift(savedNote);
      }

      cloudSafe('saveStudyNote', savedNote);
      ui.notes.msg = (nb.editingId ? 'Updated "' : (mode === 'admin' ? 'Published "' : 'Saved "')) + savedNote.title + '"!';
      resetNoteBuilder(null, savedNote.standard);
      saveState();
      render();
    }
  });

  /* Silent Return to Admin Helper — ONLY triggers when an authenticated
     Admin session is currently inside a Demo Mode. */
  function isAdminInDemo() {
    return state.session.adminAuthenticated === true && state.session.demoMode !== null;
  }

  function returnToAdminFromDemo() {
    if (!isAdminInDemo()) return;
    stopTimer();
    ui.play.active = false;
    state.session.demoMode = null;
    state.session.role = 'admin';
    state.session.adminTab = 'home';
    saveState();
    render();
  }

  /* Desktop Keyboard Shortcut: Ctrl + A (Demo exit) & Flashcard Controls */
  window.addEventListener('keydown', function (e) {
    if (
      e.ctrlKey &&
      !e.altKey &&
      !e.metaKey &&
      (e.key === 'a' || e.key === 'A') &&
      isAdminInDemo()
    ) {
      e.preventDefault();
      returnToAdminFromDemo();
      return;
    }

    if (!ui.notes.activeNoteId || ui.notes.activeSection !== 'flashcards') return;
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    var fcNote = (state.studyNotes || []).find(function (n) { return n.id === ui.notes.activeNoteId; });
    var fcLen = fcNote && fcNote.flashcards ? fcNote.flashcards.length : 0;
    if (!fcLen) return;
    if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      ui.notes.cardFlipped = !ui.notes.cardFlipped;
      render();
    } else if (e.key === 'ArrowRight' && fcLen > 1) {
      e.preventDefault();
      ui.notes.cardIndex = ((ui.notes.cardIndex || 0) + 1) % fcLen;
      ui.notes.cardFlipped = false;
      render();
    } else if (e.key === 'ArrowLeft' && fcLen > 1) {
      e.preventDefault();
      ui.notes.cardIndex = ((ui.notes.cardIndex || 0) - 1 + fcLen) % fcLen;
      ui.notes.cardFlipped = false;
      render();
    }
  });

  /* Mobile / Touch Gestures on StudyCraft Logo (.brand):
     1) 5 rapid taps within 2.5 seconds
     2) Press-and-hold for 1.1 seconds
     Zero visible UI or toast notifications in Demo Mode. */
  var brandTapCount = 0;
  var brandTapTimer = null;
  var brandHoldTimer = null;

  function clearBrandHold() {
    if (brandHoldTimer !== null) {
      clearTimeout(brandHoldTimer);
      brandHoldTimer = null;
    }
  }

  document.addEventListener('click', function (e) {
    if (!isAdminInDemo()) return;
    var brand = e.target.closest('.brand');
    if (!brand) {
      brandTapCount = 0;
      if (brandTapTimer !== null) { clearTimeout(brandTapTimer); brandTapTimer = null; }
      return;
    }
    brandTapCount += 1;
    if (brandTapTimer !== null) clearTimeout(brandTapTimer);
    if (brandTapCount >= 5) {
      brandTapCount = 0;
      brandTapTimer = null;
      returnToAdminFromDemo();
      return;
    }
    brandTapTimer = setTimeout(function () {
      brandTapCount = 0;
      brandTapTimer = null;
    }, 2500);
  });

  document.addEventListener('pointerdown', function (e) {
    if (!isAdminInDemo()) return;
    if (!e.target.closest('.brand')) return;
    clearBrandHold();
    brandHoldTimer = setTimeout(function () {
      brandHoldTimer = null;
      brandTapCount = 0;
      returnToAdminFromDemo();
    }, 1100);
  });

  document.addEventListener('pointerup', clearBrandHold);
  document.addEventListener('pointercancel', clearBrandHold);
  document.addEventListener('pointermove', function (e) {
    if (brandHoldTimer !== null && !e.target.closest('.brand')) {
      clearBrandHold();
    }
  });

  /* =====================================================================
     CLOUD SYNC, GOOGLE DRIVE & CLASSROOM BRIDGE HELPERS
     ===================================================================== */
  var studentSyncTimers = {};

  function cloudSafe(methodName) {
    if (!window.StudyCraftCloud || !ui.cloud.signedIn) return;
    var args = Array.prototype.slice.call(arguments, 1);
    try {
      var res = window.StudyCraftCloud[methodName].apply(window.StudyCraftCloud, args);
      if (res && typeof res.catch === 'function') {
        res.catch(function (err) {
          console.warn('Cloud sync deferred (' + methodName + '):', err);
        });
      }
    } catch (err) {
      console.warn('Cloud sync skipped (' + methodName + '):', err);
    }
  }

  function queueStudentSync(studentKey, studentObj, immediate) {
    if (!studentKey || !studentObj || !window.StudyCraftCloud || !ui.cloud.signedIn) return;
    if (studentSyncTimers[studentKey]) {
      clearTimeout(studentSyncTimers[studentKey]);
      delete studentSyncTimers[studentKey];
    }
    if (immediate) {
      cloudSafe('saveStudent', studentKey, studentObj);
      return;
    }
    studentSyncTimers[studentKey] = setTimeout(function () {
      delete studentSyncTimers[studentKey];
      cloudSafe('saveStudent', studentKey, studentObj);
    }, 900);
  }

  function mergeRemotePatch(patch) {
    var changed = false;
    if (Array.isArray(patch.quizzes) && patch.quizzes.length) {
      var qMap = {};
      state.quizzes.forEach(function (q) { qMap[q.id] = q; });
      patch.quizzes.forEach(function (q) { qMap[q.id] = q; });
      state.quizzes = Object.keys(qMap).map(function (k) { return qMap[k]; });
      changed = true;
    }
    if (Array.isArray(patch.interactions) && patch.interactions.length) {
      var iMap = {};
      state.interactions.forEach(function (it) { iMap[it.id] = it; });
      patch.interactions.forEach(function (it) { iMap[it.id] = it; });
      state.interactions = Object.keys(iMap).map(function (k) { return iMap[k]; });
      changed = true;
    }
    if (Array.isArray(patch.classes)) {
      var cMap = {};
      state.classes.forEach(function (c) { cMap[c.id] = c; });
      patch.classes.forEach(function (c) { cMap[c.id] = c; });
      state.classes = Object.keys(cMap).map(function (k) { return cMap[k]; });
      changed = true;
    }
    if (Array.isArray(patch.studyNotes) && patch.studyNotes.length) {
      var nMap = {};
      (state.studyNotes || []).forEach(function (n) { nMap[n.id] = n; });
      patch.studyNotes.forEach(function (n) { nMap[n.id] = n; });
      state.studyNotes = Object.keys(nMap).map(function (k) { return nMap[k]; });
      changed = true;
    }
    if (Array.isArray(patch.submissions)) {
      var sMap = {};
      state.submissions.forEach(function (s) { sMap[s.id] = s; });
      patch.submissions.forEach(function (s) { sMap[s.id] = s; });
      state.submissions = Object.keys(sMap).map(function (k) { return sMap[k]; });
      changed = true;
    }
    if (patch.students && typeof patch.students === 'object') {
      Object.keys(patch.students).forEach(function (sk) {
        var rem = patch.students[sk];
        var loc = state.students[sk];
        if (!loc) {
          state.students[sk] = rem;
        } else {
          var lockedStd = loc.standard || rem.standard || 5;
          var totalAns = Math.max(Number(loc.totalAnswered) || 0, Number(rem.totalAnswered) || 0);
          var totalCor = Math.min(totalAns, Math.max(Number(loc.totalCorrect) || 0, Number(rem.totalCorrect) || 0));
          var codesSet = {};
          (loc.joinedClassCodes || []).concat(rem.joinedClassCodes || []).forEach(function (c) { codesSet[c] = true; });
          state.students[sk] = Object.assign({}, rem, loc, {
            standard: lockedStd,
            points: Math.max(Number(loc.points) || 0, Number(rem.points) || 0),
            totalAnswered: totalAns,
            totalCorrect: totalCor,
            bestStreak: Math.max(Number(loc.bestStreak) || 0, Number(rem.bestStreak) || 0),
            joinedClassCodes: Object.keys(codesSet)
          });
        }
        changed = true;
      });
    }
    if (changed) {
      saveState();
      render();
    }
  }

  function downloadQuizFallback(quiz, format, includeKey) {
    var content = JSON.stringify(quiz, null, 2);
    var ext = format || 'json';
    var blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = (quiz.title || 'quiz').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.' + ext;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function handleCloudSignIn(includeGoogleApis) {
    if (!window.StudyCraftCloud) {
      ui.cloud.syncStatus = 'error';
      ui.cloud.syncMsg = 'Cloud service is loading — please try again in a second.';
      ui.cloud.authErr = ui.cloud.syncMsg;
      render();
      return;
    }
    ui.cloud.authErr = '';
    ui.cloud.syncStatus = 'syncing';
    ui.cloud.syncMsg = 'Opening Google sign-in...';
    render();
    window.StudyCraftCloud.signInWithGoogle(state, { includeGoogleApis: Boolean(includeGoogleApis) }).then(function (res) {
      if (!res.ok) {
        ui.cloud.authErr = res.error || 'Could not complete Google Sign-In.';
        if (!res.redirected) {
          ui.cloud.syncStatus = res.code === 'auth/unauthorized-domain' ? 'error' : 'offline';
          ui.cloud.syncMsg = ui.cloud.authErr;
        }
        if (!ui.cloudModalOpen && !ui.driveModal.open && state.session.teacherTab !== 'classroom' && state.session.studentTab !== 'classroom') {
          ui.cloudModalOpen = true;
        }
      } else {
        ui.cloud.authErr = '';
        if (ui.driveModal.open) {
          loadDriveFiles();
        } else if (state.session.teacherTab === 'classroom' || state.session.studentTab === 'classroom') {
          loadClassroomCourses(state.session.role === 'teacher');
        }
      }
      render();
    }).catch(function (err) {
      ui.cloud.syncStatus = 'error';
      ui.cloud.authErr = (err && err.message) ? err.message : 'Could not sign in with Google.';
      ui.cloud.syncMsg = ui.cloud.authErr;
      ui.cloudModalOpen = true;
      render();
    });
  }

  function handleConnectGoogleApis() {
    if (!window.StudyCraftCloud) {
      handleCloudSignIn(true);
      return;
    }
    if (!ui.cloud.signedIn) {
      handleCloudSignIn(true);
      return;
    }
    ui.cloud.authErr = '';
    render();
    window.StudyCraftCloud.connectGoogleApis().then(function (res) {
      if (!res.ok) {
        ui.cloud.authErr = res.error || 'Could not connect Google Drive & Classroom.';
      } else {
        ui.cloud.authErr = '';
        if (ui.driveModal.open) {
          loadDriveFiles();
        } else if (state.session.teacherTab === 'classroom' || state.session.studentTab === 'classroom') {
          loadClassroomCourses(state.session.role === 'teacher');
        }
      }
      render();
    }).catch(function (err) {
      ui.cloud.authErr = (err && err.message) ? err.message : 'Could not connect Google Drive & Classroom.';
      render();
    });
  }

  function handleCloudSignOut() {
    if (!window.StudyCraftCloud) return;
    window.StudyCraftCloud.signOutGoogle().then(function () {
      ui.cloud.authErr = '';
      ui.classroom.courses = [];
      ui.classroom.selectedCourseId = '';
      ui.driveModal.files = [];
      render();
    }).catch(function () {});
  }

  function handleExportToDrive() {
    var em = ui.exportModal;
    var quiz = state.quizzes.find(function (q) { return q.id === em.quizId; });
    if (!quiz || !window.StudyCraftCloud) return;
    em.busy = true;
    em.err = '';
    em.msg = '';
    em.driveLink = '';
    render();
    window.StudyCraftCloud.saveQuizToDrive(quiz, em.format, em.includeAnswerKey).then(function (res) {
      em.busy = false;
      if (res.ok && res.file) {
        em.msg = 'Saved "' + (res.file.name || 'quiz') + '" to Google Drive!';
        em.driveLink = res.file.webViewLink || '';
      } else if (res.reauthRequired) {
        em.err = res.error || 'Please reconnect Google to save to Drive.';
      } else {
        em.err = res.error || 'Could not save quiz to Google Drive.';
      }
      render();
    }).catch(function (err) {
      em.busy = false;
      em.err = String(err && err.message ? err.message : err);
      render();
    });
  }

  function loadDriveFiles() {
    if (!window.StudyCraftCloud) return;
    ui.driveModal.busy = true;
    ui.driveModal.err = '';
    ui.driveModal.msg = '';
    render();
    window.StudyCraftCloud.listDriveQuizFiles().then(function (res) {
      ui.driveModal.busy = false;
      if (res.ok) {
        ui.driveModal.files = res.files || [];
      } else {
        ui.driveModal.err = res.error || 'Could not load Google Drive files.';
      }
      render();
    }).catch(function () {
      ui.driveModal.busy = false;
      ui.driveModal.err = 'Could not reach Google Drive.';
      render();
    });
  }

  function handleImportDriveFile(fileId) {
    if (!window.StudyCraftCloud || !fileId) return;
    ui.driveModal.busy = true;
    ui.driveModal.err = '';
    ui.driveModal.msg = '';
    render();
    window.StudyCraftCloud.importDriveQuizFile(fileId).then(function (res) {
      ui.driveModal.busy = false;
      if (res.ok && res.quiz) {
        res.quiz.ownerName = state.session.teacherName || ui.cloud.displayName || 'Teacher';
        state.quizzes.unshift(res.quiz);
        cloudSafe('saveQuiz', res.quiz);
        saveState();
        ui.driveModal.msg = 'Imported "' + res.quiz.title + '" into your quizzes!';
      } else {
        ui.driveModal.err = res.error || 'Could not import quiz file.';
      }
      render();
    }).catch(function () {
      ui.driveModal.busy = false;
      ui.driveModal.err = 'Import failed.';
      render();
    });
  }

  function handleDeleteDriveFile(fileId) {
    if (!window.StudyCraftCloud || !fileId) return;
    ui.driveModal.busy = true;
    ui.driveModal.err = '';
    ui.driveModal.msg = '';
    render();
    window.StudyCraftCloud.deleteDriveQuizFile(fileId).then(function (res) {
      ui.driveModal.busy = false;
      ui.driveModal.confirmDeleteId = null;
      ui.driveModal.confirmDeleteName = '';
      if (res.ok) {
        ui.driveModal.files = ui.driveModal.files.filter(function (f) { return f.id !== fileId; });
        ui.driveModal.msg = 'Deleted file from Google Drive.';
      } else {
        ui.driveModal.err = res.error || 'Could not delete Drive file.';
      }
      render();
    }).catch(function () {
      ui.driveModal.busy = false;
      ui.driveModal.err = 'Delete failed.';
      render();
    });
  }

  function loadClassroomCourses(teacherOnly) {
    if (!window.StudyCraftCloud) return;
    ui.classroom.loading = true;
    ui.classroom.err = '';
    ui.classroom.msg = '';
    render();
    window.StudyCraftCloud.listClassroomCourses(teacherOnly).then(function (res) {
      ui.classroom.loading = false;
      if (!res.ok) {
        ui.classroom.err = res.error || 'Could not load Google Classroom courses.';
        render();
        return;
      }
      ui.classroom.courses = res.courses || [];
      if (ui.classroom.courses.length) {
        var firstId = ui.classroom.selectedCourseId && ui.classroom.courses.some(function (c) { return c.id === ui.classroom.selectedCourseId; })
          ? ui.classroom.selectedCourseId
          : ui.classroom.courses[0].id;
        ui.classroom.selectedCourseId = firstId;
        loadClassroomCourseDetails(firstId, teacherOnly);
      } else {
        ui.classroom.selectedCourseId = '';
      }
      render();
    }).catch(function () {
      ui.classroom.loading = false;
      ui.classroom.err = 'Could not reach Google Classroom.';
      render();
    });
  }

  function loadClassroomCourseDetails(courseId, includeRoster) {
    if (!window.StudyCraftCloud || !courseId) return;
    ui.classroom.activeWorkId = '';
    ui.classroom.submissions = [];
    window.StudyCraftCloud.listCourseFeed(courseId).then(function (res) {
      if (res.ok) {
        ui.classroom.announcements = res.announcements || [];
        ui.classroom.courseWork = res.courseWork || [];
        ui.classroom.materials = res.materials || [];
      } else if (res.error) {
        ui.classroom.err = res.error;
      }
      render();
    }).catch(function () {});
    if (includeRoster) {
      window.StudyCraftCloud.getCourseRoster(courseId).then(function (res) {
        if (res.ok) {
          ui.classroom.rosterStudents = res.students || [];
          ui.classroom.rosterTeachers = res.teachers || [];
          render();
        }
      }).catch(function () {});
    }
  }

  function handleLoadCourseSubmissions(courseWorkId) {
    if (!window.StudyCraftCloud || !ui.classroom.selectedCourseId || !courseWorkId) return;
    ui.classroom.activeWorkId = courseWorkId;
    ui.classroom.submissions = [];
    render();
    window.StudyCraftCloud.listCourseSubmissions(ui.classroom.selectedCourseId, courseWorkId).then(function (res) {
      if (res.ok) ui.classroom.submissions = res.submissions || [];
      else ui.classroom.err = res.error || 'Could not load submissions.';
      render();
    }).catch(function () {});
  }

  function prepareClassroomConfirm() {
    var cr = ui.classroom;
    cr.err = '';
    cr.msg = '';
    var course = cr.courses.find(function (c) { return c.id === cr.selectedCourseId; });
    if (!course) {
      cr.err = 'Select an active Google Classroom course first.';
      render();
      return;
    }
    if (cr.shareType === 'material') {
      var site = state.interactions.find(function (s) { return s.id === cr.shareSiteId; }) || state.interactions[0];
      if (!site) {
        cr.err = 'No interactive study website available to share.';
        render();
        return;
      }
      cr.confirmAction = {
        kind: 'material',
        courseId: course.id,
        courseName: course.name,
        title: site.name,
        description: cr.shareNote.trim() || site.instructions,
        url: site.url
      };
    } else {
      var quiz = state.quizzes.find(function (q) { return q.id === cr.shareQuizId; }) || state.quizzes[0];
      if (!quiz) {
        cr.err = 'No quiz available to share.';
        render();
        return;
      }
      var desc = cr.shareNote.trim() || (quiz.subject + ' · Class ' + quiz.standard + ' · ' + quiz.questions.length + ' questions');
      cr.confirmAction = {
        kind: cr.shareType === 'announcement' ? 'announcement' : 'coursework',
        courseId: course.id,
        courseName: course.name,
        title: quiz.title,
        description: desc,
        url: cr.attachDriveLink.trim(),
        maxPoints: Number(cr.sharePoints) || 100
      };
    }
    render();
  }

  function executeClassroomConfirm() {
    var ca = ui.classroom.confirmAction;
    if (!ca || !window.StudyCraftCloud) return;
    ui.classroom.confirmAction = null;
    ui.classroom.loading = true;
    ui.classroom.err = '';
    ui.classroom.msg = '';
    render();

    var promise;
    if (ca.kind === 'material') {
      promise = window.StudyCraftCloud.shareWebsiteMaterial(ca.courseId, ca.title, ca.description, ca.url);
    } else if (ca.kind === 'announcement') {
      promise = window.StudyCraftCloud.postQuizAnnouncement(ca.courseId, ca.title + '\n' + ca.description, ca.url || undefined);
    } else {
      promise = window.StudyCraftCloud.createQuizCourseWork(ca.courseId, ca.title, ca.description, ca.maxPoints, ca.url || undefined);
    }

    promise.then(function (res) {
      ui.classroom.loading = false;
      if (res.ok) {
        ui.classroom.msg = 'Published "' + ca.title + '" to ' + ca.courseName + '!';
        ui.classroom.shareNote = '';
        ui.classroom.attachDriveLink = '';
        ui.classroom.feedTab = 'feed';
        loadClassroomCourseDetails(ca.courseId, state.session.role === 'teacher');
      } else {
        ui.classroom.err = res.error || 'Could not publish to Google Classroom.';
      }
      render();
    }).catch(function () {
      ui.classroom.loading = false;
      ui.classroom.err = 'Publishing to Google Classroom failed.';
      render();
    });
  }

  function initCloudBridge() {
    if (!window.StudyCraftCloud) {
      setTimeout(initCloudBridge, 180);
      return;
    }
    window.StudyCraftCloud.init({
      onAuthChange: function (info) {
        var prevSigned = ui.cloud.signedIn;
        ui.cloud = Object.assign({}, ui.cloud, info);
        if (info.signedIn) {
          ui.cloud.authErr = '';
          if (!prevSigned) {
            cloudSafe('syncInitialMerge', state);
          }
        }
        render();
      },
      onSyncStatus: function (status, msg) {
        ui.cloud.syncStatus = status;
        ui.cloud.syncMsg = msg || '';
        if (status === 'error' && msg) {
          ui.cloud.authErr = msg;
        }
        render();
      },
      onRemoteUpdate: function (patch) {
        mergeRemotePatch(patch || {});
      }
    });
  }

  /* Initial Boot */
  render();
  initCloudBridge();
})();
