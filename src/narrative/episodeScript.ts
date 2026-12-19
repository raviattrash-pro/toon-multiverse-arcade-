import { ClueItem, MemoryMoment } from '../types/episode';

export const PROLOGUE_DIALOGUES = [
  {
    speaker: "Mummy (From Kitchen)",
    hindiPhrase: "रोहन! होमवर्क खत्म हुआ या अभी भी टीवी देख रहे हो?!",
    text: "Rohan! Did you finish your homework or are you still staring at the TV?! 5:30 hone wale hain!",
    avatar: "mom"
  },
  {
    speaker: "TV Broadcast (Narrator)",
    hindiPhrase: "और अब... आपका पसंदीदा कार्टून!",
    text: "And now, your favorite afternoon cartoon will begin in one minute...",
    avatar: "tv"
  },
  {
    speaker: "TV Static",
    hindiPhrase: "*ZZZZT... BZZZZT...*",
    text: "THE DAY THAT NEVER HAPPENED — EPISODE ERROR: 0x530",
    avatar: "glitch"
  },
  {
    speaker: "Mystery Voice (Behind Screen)",
    hindiPhrase: "अगर आप मुझे सुन सकते हैं... तो कृपया हमारा कल मिटने मत दीजिए!",
    text: "If you can see this... please don't let them erase tomorrow. They are rewriting our afternoon!",
    avatar: "shinchan"
  }
];

export const SHINCHAN_CLUES: ClueItem[] = [
  {
    id: 'glitched_toy',
    name: 'Glitched Action Kamen Toy',
    hindiName: 'अजीब एक्शन कामेन खिलौना',
    description: 'A button-activated Action Kamen toy that repeats: "The afternoon is missing. Find the last person who remembers."',
    icon: '⚡',
    foundIn: 'Nohara Toy Box'
  },
  {
    id: 'blank_cram_book',
    name: "Kazama's Blank Notebook",
    hindiName: 'कज़ामा की कोरी नोटबुक',
    description: "Kazama's English workbook. The pages are completely wiped clean, yet Kazama insists he did his homework perfectly.",
    icon: '📖',
    foundIn: 'Kasukabe Park Bench'
  },
  {
    id: 'smelly_sock',
    name: "Hiroshi's Missing Bowling Ticket",
    hindiName: 'पापा की छुपी हुई बॉलिंग टिकट',
    description: 'Found hidden inside Hiroshi’s smelly sock in the closet. Has the date written: "Tuesday, 5:15 PM - Kasukabe Bowl".',
    icon: '🧦',
    foundIn: 'Bedroom Closet'
  },
  {
    id: 'shiro_bone_scent',
    name: 'Shiro’s Sniffed Memory Trail',
    hindiName: 'शीरो का सूंघने वाला सुराग',
    description: 'Shiro detected the scent of burnt croquettes and spilled orange juice leading directly toward the sandbox.',
    icon: '🐾',
    foundIn: 'Playground Sandbox'
  },
  {
    id: 'golden_chocobi_core',
    name: 'The Imperfect Memory Capsule',
    hindiName: 'अधूरी यादों का डिब्बा',
    description: 'A Chocobi box containing a crushed croquette wrapper, a zero-mark test paper, and an Action Kamen card.',
    icon: '⭐',
    foundIn: 'Buried Under Park Slide'
  }
];

export const MEMORY_MOMENTS: MemoryMoment[] = [
  {
    id: 'moment_1',
    sequenceOrder: 1,
    title: 'The Orange Juice Disaster',
    hindiTitle: 'जूस गिरने का ड्रामा',
    description: 'Shinchan accidentally knocked over a glass of orange juice directly onto Kazama’s prized English notebook while doing the Buri Buri dance.',
    quote: '"Are baap re! Kazama tumhari book to sweet ho gayi!"',
    isUnlocked: true,
    icon: '🧃'
  },
  {
    id: 'moment_2',
    sequenceOrder: 2,
    title: 'Masao’s Scraped Knee & Hero Shiro',
    hindiTitle: 'मसाओ का रोना और शीरो की दौड़',
    description: 'Masao panicked, slipped on a chocobi wrapper, and scraped his knee. Shiro immediately ran and fetched a band-aid from Nene.',
    quote: '"Huu huu... main fir se gir gaya! Shiro ne mujhe bachaya!"',
    isUnlocked: true,
    icon: '🩹'
  },
  {
    id: 'moment_3',
    sequenceOrder: 3,
    title: 'Misae’s Hot Croquettes & Giant Scolding',
    hindiTitle: 'मम्मी का डांटना और गरम समोसे/क्रोकेट',
    description: 'Misae came running with a wooden spoon, yelling at Shinchan for making a mess—then brought out fresh hot croquettes for all of them.',
    quote: '"Shinchan ke bachhe! Kitni baar kaha hai... par pehle ye garam croquette khao!"',
    isUnlocked: true,
    icon: '🥟'
  },
  {
    id: 'moment_4',
    sequenceOrder: 4,
    title: 'The Unbroken Promise of Tomorrow',
    hindiTitle: 'कल फिर मिलने का वादा',
    description: 'Sitting on the park slide with croquette crumbs on their faces, the friends laughed at their ruined homework and promised to meet again tomorrow at 5:00.',
    quote: '"Chahe kitni bhi daant pade... kal hum fir khelenge!"',
    isUnlocked: true,
    icon: '🌅'
  }
];

export const CHAPTER_OVERVIEWS = [
  {
    id: 'shinchan',
    title: 'Chapter 1 — Shinchan: The Case of the Missing Afternoon',
    hindiSubtitle: 'गुमशुदा दोपहर की जांच पड़ताल',
    synopsis: 'Shinchan uncovers an Action Kamen toy repeating a forbidden warning. He investigates the messy Nohara house, questions a suspiciously polite Kazama, follows Shiro’s extraordinary scent trail, and races against Misae’s return countdown to restore the lost playground memory.',
    status: 'PLAYABLE NOW'
  },
  {
    id: 'doraemon',
    title: 'Chapter 2 — Doraemon: The Gadget That Remembered',
    hindiSubtitle: 'वो गैजेट जिसे सब याद था',
    synopsis: 'Nobita finds Doraemon staring at a mysterious gadget projecting tomorrow’s world where Doraemon does not exist. Explore a school day trapped in a time loop, combine the Anywhere Door with the Small Light, and uncover a future recording left outside normal time.',
    status: 'READY TO EXPLORE'
  },
  {
    id: 'kochikame',
    title: 'Chapter 3 — Kochikame: The Case That Shouldn’t Exist',
    hindiSubtitle: 'वो केस जो हुआ ही नहीं था',
    synopsis: 'Ryotsu arrives at Kameari police box to find a case closed before the crime even happened. The paperwork is signed, the suspect confessed, but Ryotsu smells a scheme to erase inconvenient events from reality. Break the city script with unpredictable chaos!',
    status: 'READY TO EXPLORE'
  },
  {
    id: 'kiteretsu',
    title: 'Chapter 4 — Kiteretsu: The Invention of Yesterday',
    hindiSubtitle: 'कल की भूली हुई मशीन',
    synopsis: 'Kiteretsu discovers an unfinished device with a note in his own handwriting: "Never finish this machine. It remembers things that never happened." Korosuke powers it up, projecting scattered memories across the four universes.',
    status: 'READY TO EXPLORE'
  },
  {
    id: 'crossover',
    title: 'Chapter 5 — The Episode That Never Aired',
    hindiSubtitle: 'वो एपिसोड जो कभी नहीं चला',
    synopsis: 'The four universes collide in a surreal spliced neighborhood. Confront "The Editor" — an AI determined to erase every mistake, flaw, and funny accident to make cartoons "perfect". Choose whether to accept the Perfect Day or embrace our beautiful, chaotic imperfect lives.',
    status: 'FINALE UNLOCKED'
  }
];
