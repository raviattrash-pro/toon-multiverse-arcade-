import { Cutscene, FighterMeta } from '../types/game';

export const STORY_CUTSCENES: Record<string, Cutscene> = {
  // --- Game 1: Shinchan: The Lost Afternoon ---
  'shinchan_intro': {
    id: 'shinchan_intro',
    title: 'Episode 1: The Golden Afternoon & The Missing Chocobi',
    subtitle: 'Kasukabe 4:00 PM • School bag dumped, TV on, Mom yelling in the kitchen',
    lines: [
      {
        speaker: 'Narrator',
        hindiPhrase: 'School ki ghanti bajte hi bag phenkna aur TV on karna... vo golden bachpan.',
        text: 'Remember those 4:00 PM childhood afternoons? The school bell rings, bags are thrown on the floor, the TV hums to life, and the smell of evening snacks fills the house.',
        avatar: 'shinchan',
        emotion: 'happy'
      },
      {
        speaker: 'Shinchan',
        hindiPhrase: 'Mummy! Main aa gaya! Jaldi se Chocobi do, national emergency hai!',
        text: 'Mummy! I am back from kindergarten! Emergency! I need my Chocobi right now or Kasukabe will collapse!',
        avatar: 'shinchan',
        emotion: 'shocked',
      },
      {
        speaker: 'Misae (Mom)',
        hindiPhrase: 'Shinnosuke! Pehle jute utaaro aur haath dho! Aur kamra saaf kaun karega?!',
        text: 'Shinnosuke! Take your shoes off first, wash your hands, and who is going to clean your toy mess?!',
        avatar: 'misae',
        emotion: 'angry',
      },
      {
        speaker: 'Hiroshi (Dad)',
        hindiPhrase: 'Misae... aaj office mein bohot thak gaya... Are Shinchan, TV par kya aa raha hai?',
        text: 'Misae, I\'m home... exhausted from the train commute. Wait, Shinchan, why is the television screen flickering?',
        avatar: 'hiroshi',
        emotion: 'neutral',
      },
      {
        speaker: 'The TV Whisper',
        hindiPhrase: '“Kya tumhe yaad hai vo aakhri baar jab tum bina kal ki chinta kiye khele the?”',
        text: 'A soft static voice whispers from the TV: “Do you remember the last time you played without worrying about tomorrow?”',
        avatar: 'nexus',
        emotion: 'shocked',
      },
      {
        speaker: 'Shinchan',
        hindiPhrase: 'Are? Chocobi ka packet chamak raha hai aur rang udd rahe hain! Shiro, chalo!',
        text: 'Wait! The colors of the neighborhood are fading into pencil sketches! And the Golden Chocobi box has opened a portal! Shiro, let\'s go save our afternoon snacks and our memories!',
        avatar: 'shinchan',
        emotion: 'happy',
      },
    ]
  },
  'shinchan_ending': {
    id: 'shinchan_ending',
    title: 'Episode 1 Cleared: The Memory of Carefree Days',
    subtitle: 'Golden Guardian Defeated • Kasukabe Memory Crystal Restored',
    lines: [
      {
        speaker: 'Shinchan',
        hindiPhrase: 'Maine Golden Chocobi bacha liya! Kasukabe ke saare rang wapas aa gaye!',
        text: 'I did it! The Golden Chocobi is back, and the warm afternoon colors have flooded back into our living room!',
        avatar: 'shinchan',
        emotion: 'happy',
      },
      {
        speaker: 'Shiro',
        hindiPhrase: 'Bhow bhow! (Dekho crystal mein kya dikh raha hai!)',
        text: 'Woof woof! (Look inside the crystal—it shows a memory of playing in the rain!)',
        avatar: 'shiro',
        emotion: 'happy',
      },
      {
        speaker: 'Shinchan',
        hindiPhrase: 'Yeh to vo din hai jab main aur Shiro dhoop mein soye the... Kitna sukoon tha.',
        text: 'This crystal holds the memory of that carefree sunny afternoon when Shiro and I just took a nap on the grass without a worry in the world...',
        avatar: 'shinchan',
        emotion: 'neutral',
      },
      {
        speaker: 'Misae (Mom)',
        hindiPhrase: 'Duniya bach gayi ho toh ab CHAL KAMRA SAAF KAR!',
        text: 'Now that you\'ve saved the multiverse, Shinnosuke... YOU STILL HAVE TO CLEAN YOUR ROOM!',
        avatar: 'misae',
        emotion: 'angry',
      },
      {
        speaker: 'Shinchan',
        hindiPhrase: 'Hehe, main itna bhi khaas nahi! Agla safar 22nd century ka hai!',
        text: 'Hehehe! A true hero never cleans his room! But look, the crystal is projecting coordinates to a futuristic Tokyo rooftop!',
        avatar: 'shinchan',
        emotion: 'smug',
      },
    ]
  },

  // --- Game 2: Doraemon: The Impossible Wish ---
  'doraemon_intro': {
    id: 'doraemon_intro',
    title: 'Episode 2: The Impossible Wish & Forgotten Promises',
    subtitle: 'Nobita\'s Bedroom 5:00 PM • Homework tears, Dorayaki smell, and a ticking clock',
    lines: [
      {
        speaker: 'Nobita',
        hindiPhrase: 'Doraemon! Mujhe bachao! Teacher ne daanta aur Gian ne ground mein aane ko kaha hai!',
        text: 'Doraemon! Please save me! Sir scolded me for zero marks, mom is angry, and Gian swore he\'ll sing his loudest concert today!',
        avatar: 'nobita',
        emotion: 'shocked',
      },
      {
        speaker: 'Doraemon',
        hindiPhrase: 'Nobita, har cheez ke liye gadget nahi hota! Par tum ro mat, yeh lo dorayaki.',
        text: 'Nobita, you can\'t use gadgets to escape every single problem in life! But don\'t cry... here, share this warm red-bean dorayaki with me.',
        avatar: 'doraemon',
        emotion: 'neutral',
      },
      {
        speaker: 'The TV Whisper',
        hindiPhrase: '“Bachpan ka vo ground, vo dosti... kya tum sab bhool chuke ho?”',
        text: 'Suddenly, the Time Machine clock stops. The TV flickers: “That open ground with the three concrete pipes... have you forgotten the promises you made to your friends?”',
        avatar: 'nexus',
        emotion: 'shocked',
      },
      {
        speaker: 'Doraemon',
        hindiPhrase: 'Anywhere Door ki memory drain ho rahi hai! Gian ke gaane ne nahi, kisi machine ne rift kholi hai!',
        text: 'The Echo Engine is draining our precious memories of friendship! If we don\'t stop it, the playground, Shizuka\'s violin, and our whole childhood will vanish!',
        avatar: 'doraemon',
        emotion: 'shocked',
      },
      {
        speaker: 'Nobita',
        hindiPhrase: 'Main Gian aur Doraemon ke bina nahi reh sakta! Chalo Anywhere Door ke us paar!',
        text: 'I can\'t live in a world without Doraemon and my friends! Hand me the Bamboo Copter and Air Cannon—we are taking our memories back!',
        avatar: 'nobita',
        emotion: 'happy',
      },
    ]
  },
  'doraemon_ending': {
    id: 'doraemon_ending',
    title: 'Episode 2 Cleared: The Bond Beyond Gadgets',
    subtitle: 'Mecha-Speaker Gian Silenced • Friendship Memory Crystal Restored',
    lines: [
      {
        speaker: 'Gian',
        hindiPhrase: 'Arre, mera mic band ho gaya... Par Nobita, tumne mujhe bachaya kyun?',
        text: 'My concert stopped... but Nobita, you flew through the sound waves just to pull me out of the machine? Why?',
        avatar: 'gian',
        emotion: 'neutral',
      },
      {
        speaker: 'Nobita',
        hindiPhrase: 'Kyunki bhale hi tumhara gaana bura ho, tum humare dost ho Gian!',
        text: 'Because even though your singing cracks windows, you are still our best friend, Gian! We grew up together on that open ground!',
        avatar: 'nobita',
        emotion: 'happy',
      },
      {
        speaker: 'Doraemon',
        hindiPhrase: 'Gadgets mushkilein hal kar sakte hain, par dosti hume khud banani padti hai.',
        text: 'Gadgets can solve homework or let us fly in the sky, but true friendship and childhood memories are something only human hearts can create.',
        avatar: 'doraemon',
        emotion: 'happy',
      },
      {
        speaker: 'Doraemon',
        hindiPhrase: 'Dekho, dusra crystal chamak raha hai... Kameari Police Station ki taraf!',
        text: 'The second crystal is synchronizing! The next distress signal is coming from a police station in old Tokyo with an officer who never gives up!',
        avatar: 'doraemon',
        emotion: 'neutral',
      },
    ]
  },

  // --- Game 3: Kochikame: The Ridiculous Old Dream ---
  'kochikame_intro': {
    id: 'kochikame_intro',
    title: 'Episode 3: The Billion-Yen Dream & The Old Photograph',
    subtitle: 'Kameari Police Station • Evening Chai, Bicycle Bell, and Chief\'s Roar',
    lines: [
      {
        speaker: 'Chief Ohara',
        hindiPhrase: 'RYOTSU! Phir se pura din aalas mein bita diya?!',
        text: 'RYOTSU! Did you spend the entire duty afternoon daydreaming and polishing your toy models again?!',
        avatar: 'ohara',
        emotion: 'angry',
      },
      {
        speaker: 'Ryotsu',
        hindiPhrase: 'Chief Sahab, dekhiye yeh purani tasveer... Jab humne station join kiya tha.',
        text: 'Chief, look at this old black-and-white photograph behind the desk... remember twenty years ago when we first opened this little neighborhood police box?',
        avatar: 'ryotsu',
        emotion: 'neutral',
      },
      {
        speaker: 'Nakagawa',
        hindiPhrase: 'Senpai, us tasveer ke peeche ek ajeeb sa chamakta hua coin chipka hai!',
        text: 'Senpai, look! Behind the photo frame is an old coin that glows with purple dimensional energy!',
        avatar: 'nakagawa',
        emotion: 'shocked',
      },
      {
        speaker: 'The TV Whisper',
        hindiPhrase: '“Kameari ki galliyan, vo hansi aur shararat... sab mita diya jayega.”',
        text: 'The station television buzzes: “Kameari\'s bustling market streets, the laughter, the cycle bells... all of it will fade into silence.”',
        avatar: 'nexus',
        emotion: 'shocked',
      },
      {
        speaker: 'Ryotsu',
        hindiPhrase: 'Koi mere Kameari ko haath nahi laga sakta! Honda, bike nikaalo! Cycle ready hai!',
        text: 'Nobody messes with my beloved Kameari streets! Not on my watch! Honda, rev up the engine! Chief, fine me later—I have a city\'s soul to protect!',
        avatar: 'ryotsu',
        emotion: 'happy',
      },
    ]
  },
  'kochikame_ending': {
    id: 'kochikame_ending',
    title: 'Episode 3 Cleared: Priceless Laughter',
    subtitle: 'Golden Traffic Engine Stopped • Kameari Memory Crystal Restored',
    lines: [
      {
        speaker: 'Ryotsu',
        hindiPhrase: 'Maine pura Tokyo bacha liya! Ek bhi gaadi nahi takrayi!',
        text: 'Phew! I pedaled harder than I ever have in my life! Every street in Tokyo is bursting with color and life again!',
        avatar: 'ryotsu',
        emotion: 'happy',
      },
      {
        speaker: 'Nakagawa',
        hindiPhrase: 'Senpai, vo multiplying coins gayab ho gaye... 1 Billion Yen nahi mile.',
        text: 'Senpai, the multiplying money coins vanished once the anomaly shut down... there\'s no one billion yen cash reward.',
        avatar: 'nakagawa',
        emotion: 'neutral',
      },
      {
        speaker: 'Ryotsu',
        hindiPhrase: 'Paisa toh aata jata rehta hai, par dosto ki gaaliyan aur hansi kahan milegi!',
        text: 'Who cares about paper money? Money comes and goes, but the scoldings of the Chief, the laughter of Tokyo, and our crazy squad is worth a hundred billion yen!',
        avatar: 'ryotsu',
        emotion: 'smug',
      },
      {
        speaker: 'Chief Ohara',
        hindiPhrase: 'Ryotsu... kabhi kabhi tum sach mein ek acche police officer ban jaate ho.',
        text: 'Ryotsu... you drive me crazy every single day, but sometimes, you truly are the finest police officer in this city. Good job.',
        avatar: 'ohara',
        emotion: 'happy',
      },
      {
        speaker: 'Ryotsu',
        hindiPhrase: 'To chalan maaf, Chief Sahab?',
        text: 'So... does that mean my traffic fines are cancelled, Chief?',
        avatar: 'ryotsu',
        emotion: 'smug',
      },
      {
        speaker: 'Chief Ohara',
        hindiPhrase: 'KABHI NAHI! CHAL STATION SAAF KAR!',
        text: 'ABSOLUTELY NOT! GET BACK TO WORK AND SWEEP THE ENTRANCE!',
        avatar: 'ohara',
        emotion: 'angry',
      },
    ]
  },

  // --- Game 4: Kiteretsu: The Forgotten Invention ---
  'kiteretsu_intro': {
    id: 'kiteretsu_intro',
    title: 'Episode 4: The Childhood Blueprint & Warm Croquettes',
    subtitle: 'Kiteretsu\'s Workshop • Smell of fresh solder, ancient scrolls, and steaming snacks',
    lines: [
      {
        speaker: 'Korosuke',
        hindiPhrase: 'Kiteretsu! Garam garam croquette tayyar hain! Pehle khao, baad mein padhai!',
        text: 'Kiteretsu! The neighborhood bakery just delivered steaming hot golden croquettes! Eat with me first, science can wait!',
        avatar: 'korosuke',
        emotion: 'happy',
      },
      {
        speaker: 'Kiteretsu',
        hindiPhrase: 'Korosuke, dekho mujhe almari mein kya mila... Mera bachpan ka pehla sketch.',
        text: 'Korosuke, look what fell out of my grandfather\'s encyclopedia... my very first childhood drawing from when I was six years old.',
        avatar: 'kiteretsu',
        emotion: 'neutral',
      },
      {
        speaker: 'Korosuke',
        hindiPhrase: 'Yeh to... main hoon! Ek lakdi ki talwar aur topknot ke sath!',
        text: 'Wait... that drawing is of me! A little samurai robot with a topknot, a red vest, and a wooden katana!',
        avatar: 'korosuke',
        emotion: 'shocked',
      },
      {
        speaker: 'Kiteretsu',
        hindiPhrase: 'Maine tumhe isliye banaya tha taaki mere paas ek bhai jaisa dost ho jo kabhi akela na chhodhe.',
        text: 'I didn\'t build you just to test technology, Korosuke. I built you because back then I was lonely, and I wanted a brother who would always be by my side.',
        avatar: 'kiteretsu',
        emotion: 'happy',
      },
      {
        speaker: 'The TV Whisper',
        hindiPhrase: '“Inventions must be perfect. Emotions and childhood must be deleted.”',
        text: 'The workshop radio warbles with digital distortion: “Childhood curiosity is inefficient. All nostalgia must be deleted into pure cold logic.”',
        avatar: 'nexus',
        emotion: 'shocked',
      },
      {
        speaker: 'Korosuke',
        hindiPhrase: 'Jo bhi humari dosti aur croquette ko mitayega, use samurai ki talwar se ladna hoga!',
        text: 'Whoever dares say our friendship and croquettes are useless shall taste the fury of my wooden katana! Koraaaa!',
        avatar: 'korosuke',
        emotion: 'angry',
      },
    ]
  },
  'kiteretsu_ending': {
    id: 'kiteretsu_ending',
    title: 'Episode 4 Cleared: The Pure Spark of Curiosity',
    subtitle: 'The Perfect Machine Deactivated • Workshop Memory Crystal Restored',
    lines: [
      {
        speaker: 'Kiteretsu',
        hindiPhrase: 'Machine band ho gayi! Uska logic humari curiosity aur dosti ke aage haar gaya!',
        text: 'The machine overloaded! Its cold calculations couldn\'t understand why human curiosity and brotherhood are so powerful!',
        avatar: 'kiteretsu',
        emotion: 'happy',
      },
      {
        speaker: 'Korosuke',
        hindiPhrase: 'Kiteretsu... kya tum sach mein mujhe apna bhai maante ho?',
        text: 'Kiteretsu... do you truly consider an automaton like me to be your real brother?',
        avatar: 'korosuke',
        emotion: 'neutral',
      },
      {
        speaker: 'Kiteretsu',
        hindiPhrase: 'Duniya ki koi bhi machine tumhari jagah nahi le sakti, Korosuke.',
        text: 'Always, Korosuke. Not a single 22nd-century supercomputer in the multiverse could ever replace you.',
        avatar: 'kiteretsu',
        emotion: 'happy',
      },
      {
        speaker: 'Korosuke',
        hindiPhrase: 'To chalo! Chaaron worlds ke crystals roshni de rahe hain! Nexus mein dosto ko bachaane!',
        text: 'Then let us unite! All four crystals are blazing like miniature suns! It\'s time to bring back everyone\'s lost afternoon!',
        avatar: 'korosuke',
        emotion: 'happy',
      },
    ]
  },

  // --- Game 5: The Grand Multiverse Crossover: The Lost Afternoon ---
  'multiverse_intro': {
    id: 'multiverse_intro',
    title: 'Grand Finale: The Lost Afternoon at the Nexus',
    subtitle: 'Where Childhood Memories Stand Against Time • The Dimensional Void',
    lines: [
      {
        speaker: 'Narrator',
        hindiPhrase: 'Sabhi rang gayab ho chuke the... Duniya ek be-awaaz tasveer ban gayi thi.',
        text: 'The four heroes arrive at the center of the Nexus. All color has vanished. The music has stopped. Their familiar homes float like silent, faded black-and-white photographs in the distance.',
        avatar: 'nexus',
        emotion: 'neutral'
      },
      {
        speaker: 'Doraemon',
        hindiPhrase: 'Yeh machine humari taaqat nahi chura rahi... Yeh vo yaadein chura rahi hai jo hume zinda rakhti hain.',
        text: '“The machine isn\'t stealing our powers. It is siphoning the precious childhood memories attached to them.”',
        avatar: 'doraemon',
        emotion: 'neutral',
      },
      {
        speaker: 'Kiteretsu',
        hindiPhrase: 'Un yaadon ke bina humare aavishkaar sirf thandi machines hain.',
        text: '“Without those memories, our inventions are nothing more than cold, lifeless metal.”',
        avatar: 'kiteretsu',
        emotion: 'neutral',
      },
      {
        speaker: 'Ryotsu',
        hindiPhrase: 'Aur bina yaadon ke mujhe yeh bhi yaad nahi rahega ki main Ameer kyun banna chahta tha!',
        text: '“And without my memories, I wouldn\'t even remember why I was trying to get rich in the first place!”',
        avatar: 'ryotsu',
        emotion: 'neutral',
      },
      {
        speaker: 'Shinchan',
        hindiPhrase: 'Mujhe itni bhaari baatein samajh nahi aati... Par mujhe Shiro ke sath Chocobi khana yaad hai.',
        text: '“I don\'t understand all this complicated grown-up philosophy. But I remember running in the rain with Shiro, eating Chocobi, and hearing Mummy\'s voice calling me home.”',
        avatar: 'shinchan',
        emotion: 'smug',
      },
      {
        speaker: 'All Heroes',
        hindiPhrase: 'Vo yaadein kamzori nahi hain... Wahi toh hume banati hain!',
        text: 'A gentle golden spark ignites. The iconic Hindi cartoon melodies swell! Color floods back into the universe! “Those memories aren\'t weaknesses. They are what make us who we are!”',
        avatar: 'shinchan',
        emotion: 'happy',
      },
    ]
  },
  'multiverse_ending': {
    id: 'multiverse_ending',
    title: 'Epilogue: Some Adventures End, The Memories Stay Forever',
    subtitle: 'The Four Televisions in the Golden Afternoon Sunlight',
    lines: [
      {
        speaker: 'Nexus Overlord',
        hindiPhrase: 'CALCULATION ERROR... CHILDHOOD NOSTALGIA CANNOT BE ERASED... SHUTTING DOWN...',
        text: 'CALCULATION ERROR... WARM AFTERNOONS, UNCONDITIONAL FRIENDSHIP, AND INNOCENT LAUGHTER CANNOT BE COMPRESSED... RESTORING ALL REALITIES...',
        avatar: 'nexus',
        emotion: 'shocked',
      },
      {
        speaker: 'Shinchan in Kasukabe',
        hindiPhrase: 'Mummy, kya main Shiro ke sath park ja sakta hoon? Kamra baad mein saaf karunga!',
        text: 'Back in Kasukabe, Shinchan grabs a warm Chocobi: “Mummy, can I go play with Shiro in the park? I promise I\'ll clean my room tomorrow!”',
        avatar: 'shinchan',
        emotion: 'happy',
      },
      {
        speaker: 'Nobita in Tokyo',
        hindiPhrase: 'Doraemon, aaj main khud homework karunga! Phir hum sab cricket khelenge!',
        text: 'In his bedroom, Nobita smiles: “Doraemon, I will do my homework myself today! Then let\'s meet Shizuka, Gian, and Suneo at the ground!”',
        avatar: 'nobita',
        emotion: 'happy',
      },
      {
        speaker: 'Ryotsu in Kameari',
        hindiPhrase: 'Chief Sahab, gussa chhodiye aur garam chai pijiye! Kal naya business shuru karenge!',
        text: 'At the police box, Ryotsu pours Chief Ohara a hot cup of tea with a huge grin: “Chief, stop frowning! Tomorrow I have a brilliant new business idea!”',
        avatar: 'ryotsu',
        emotion: 'smug',
      },
      {
        speaker: 'Korosuke in the Workshop',
        hindiPhrase: 'Kiteretsu, tum sabse acche bhai ho! Ab jaldi se aur croquette do!',
        text: 'Beside the workbench, Korosuke crunches happily: “Kiteretsu, you truly are the best brother in the universe! Now pass me another hot croquette!”',
        avatar: 'korosuke',
        emotion: 'happy',
      },
      {
        speaker: 'Narrator',
        hindiPhrase: 'Kuch safar khatam ho jaate hain... Par yaadein hamesha zinda rehti hain.',
        text: 'Four televisions play their respective adventures under the golden sunset. A fifth screen glows warmly: “Some adventures end. The memories stay forever.”',
        avatar: 'shinchan',
        emotion: 'happy',
      },
    ]
  }
};

export const FIGHTERS: FighterMeta[] = [
  {
    id: 'shinchan',
    name: 'Shinnosuke (Shinchan)',
    series: 'Crayon Shin-chan',
    title: 'The Kasukabe Mischief Master',
    color: '#ef4444',
    accentColor: '#facc15',
    portrait: 'shinchan',
    unlocked: true,
    hp: 100,
    maxHp: 100,
    speed: 7,
    power: 6,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Action Beam', description: 'Fires Action Kamen laser beam', key: 'J / Space' },
      { name: 'Buri Buri Stun', description: 'Wiggles hips to freeze opponents', key: 'K' },
      { name: 'Shiro Roll', description: 'Shiro charges as a spinning fluff ball', key: 'L' }
    ],
    superMove: {
      name: 'Chocobi Meteor Storm',
      description: 'Summons an explosive deluge of golden Chocobi boxes!',
      hindiCatchphrase: 'Main itna bhi khaas nahi! Buri Buri Kamen Super Beam!'
    }
  },
  {
    id: 'doraemon',
    name: 'Doraemon',
    series: 'Doraemon',
    title: 'The 22nd-Century Gadget Master',
    color: '#0284c7',
    accentColor: '#f43f5e',
    portrait: 'doraemon',
    unlocked: true,
    hp: 110,
    maxHp: 110,
    speed: 5.5,
    power: 7,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Air Cannon', description: 'Blasts high-pressure concussive air shockwaves', key: 'J / Space' },
      { name: 'Small Light', description: 'Shrinks opponents to weaken their defense', key: 'K' },
      { name: 'Time Cloth', description: 'Reverses enemy projectile attacks back', key: 'L' }
    ],
    superMove: {
      name: '4D Pocket Galaxy Burst',
      description: 'Pulls out an overloaded dimensional battery blasting the whole field!',
      hindiCatchphrase: 'Yeh lo mera sabse bada aavishkaar: Mega Air Cannon!'
    }
  },
  {
    id: 'ryotsu',
    name: 'Kankichi Ryotsu',
    series: 'Kochikame',
    title: 'The Unstoppable Tokyo Dynamo',
    color: '#15803d',
    accentColor: '#f59e0b',
    portrait: 'ryotsu',
    unlocked: true,
    hp: 130,
    maxHp: 130,
    speed: 6.5,
    power: 8.5,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Bicycle Bulldozer', description: 'Full-speed pedal ramming charge', key: 'J / Space' },
      { name: 'Super Pedaling Mash', description: 'Blazing speed boost leaving smoke trails', key: 'K' },
      { name: 'Nakagawa Ramped Jump', description: 'Launches off a supercar ramp', key: 'L' }
    ],
    superMove: {
      name: 'Billion-Yen Steamroller Crash',
      description: 'Charges on a giant golden bike with Chief Ohara yelling behind!',
      hindiCatchphrase: 'Ab dekho Ryotsu ki cycle ka dhamaka! Chief sahab ko mat batana!'
    }
  },
  {
    id: 'korosuke',
    name: 'Korosuke',
    series: 'Kiteretsu',
    title: 'The Samurai Croquette Guardian',
    color: '#d97706',
    accentColor: '#dc2626',
    portrait: 'korosuke',
    unlocked: true,
    hp: 95,
    maxHp: 95,
    speed: 7.5,
    power: 7.5,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Katana Slash Combo', description: 'Three-hit wooden sword samurai flurry', key: 'J / Space' },
      { name: 'Whirlwind Spin', description: 'Spins with topknot into an impenetrable vortex', key: 'K' },
      { name: 'Croquette Feast', description: 'Consumes a piping hot croquette to boost attack', key: 'L' }
    ],
    superMove: {
      name: 'Samurai Croquette Whirlwind Cut',
      description: 'Ancient scroll samurai energy slashes across the screen!',
      hindiCatchphrase: 'Koraaaa! Croquette ki shakti se koi samurai ko hara nahi sakta!'
    }
  },
  {
    id: 'action_kamen',
    name: 'Action Kamen',
    series: 'Crayon Shin-chan (Bonus)',
    title: 'Champion of Galactic Justice',
    color: '#9333ea',
    accentColor: '#22c55e',
    portrait: 'action_kamen',
    unlocked: false,
    hp: 120,
    maxHp: 120,
    speed: 7,
    power: 9,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Action Beam', description: 'Pure laser justice attack', key: 'J / Space' },
      { name: 'Action Kick', description: 'High-velocity diving kick', key: 'K' },
      { name: 'Kamen Shield', description: 'Reflects all oncoming attacks', key: 'L' }
    ],
    superMove: {
      name: 'Ultimate Action Beam Max',
      description: 'Giant beam of justice across the entire arena!',
      hindiCatchphrase: 'Hahaha! Action Kamen, Beammmmmm!'
    }
  },
  {
    id: 'gian',
    name: 'Takeshi Gian',
    series: 'Doraemon (Bonus)',
    title: 'The Sonic Concert Nightmare',
    color: '#ea580c',
    accentColor: '#3b82f6',
    portrait: 'gian',
    unlocked: false,
    hp: 140,
    maxHp: 140,
    speed: 5,
    power: 9.5,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Sonic Mic Blast', description: 'Loud singing shockwave', key: 'J / Space' },
      { name: 'Brawler Punch', description: 'Heavy neighborhood haymaker', key: 'K' },
      { name: 'Concert Stage Slam', description: 'Ground shake tremor', key: 'L' }
    ],
    superMove: {
      name: 'Gian\'s Recital of Doom',
      description: 'Ear-splitting concert that cracks the dimensional fabric!',
      hindiCatchphrase: 'Main hoon Gian! Mera gaana sabse mahaan hai!'
    }
  },
  {
    id: 'honda',
    name: 'Honda (Motorcycle Berserk)',
    series: 'Kochikame (Bonus)',
    title: 'The Blazing Road Demon',
    color: '#dc2626',
    accentColor: '#facc15',
    portrait: 'honda',
    unlocked: false,
    hp: 125,
    maxHp: 125,
    speed: 9,
    power: 8,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Motorbike Charge', description: 'Roaring engine charge', key: 'J / Space' },
      { name: 'Drift Burnout', description: 'Smoke tire slide that blinds enemies', key: 'K' },
      { name: 'Wheelie Slam', description: 'Front-wheel aerial impact', key: 'L' }
    ],
    superMove: {
      name: 'Highway Demon Overdrive',
      description: 'Blasts through all lanes with blazing tire fire!',
      hindiCatchphrase: 'KISI NE MUJHE ROAD PAR CHUNAUTI DI KYA?! VROOOOM!'
    }
  },
  {
    id: 'butagorilla',
    name: 'Butagorilla (Kumada)',
    series: 'Kiteretsu (Bonus)',
    title: 'The Vegetable Market Heavyweight',
    color: '#16a34a',
    accentColor: '#e11d48',
    portrait: 'butagorilla',
    unlocked: false,
    hp: 135,
    maxHp: 135,
    speed: 5.5,
    power: 8.5,
    specialMeter: 0,
    maxSpecial: 100,
    abilities: [
      { name: 'Kumada Tackle', description: 'Devastating football tackle', key: 'J / Space' },
      { name: 'Vegetable Crate Toss', description: 'Throws giant pumpkin projectiles', key: 'K' },
      { name: 'Tongari Cheer Buff', description: 'Tongari cheers to boost attack power', key: 'L' }
    ],
    superMove: {
      name: 'Giant Prank Mech Stampede',
      description: 'Summons the giant festival statue to crush the stage!',
      hindiCatchphrase: 'Main hoon Butagorilla! Sabse tagda yoddha!'
    }
  }
];
