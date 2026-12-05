/* Англійські тексти проєктів (лише для /en/). Ключ - id з CASES у cases.js.
   Поля перекривають українські; caps - підписи галереї по порядку. Глосарій - content/en/glosariy.md.
   Американська англійська, лапки “ ”, апостроф ’, без довгого тире. */
const ENR = (document.documentElement.dataset.root || '') + 'assets/projects/finansy/';   /* Clearbook - англійські скріни й відео */
window.CASES_EN = {
  ui: {
    species: 'Species', gloss: 'Eng.', study: ', practice project', task: 'The task', decisions: 'Decisions, and why',
    refused: 'What I decided against', result: 'The outcome', projects: 'Projects', prev: 'Previous project', next: 'Next project',
    close: 'Close', top: 'Back to top', dialog: 'Project', open: (n) => `Open project “${n}”`, q: ['“', '”'],
    by: '— ',   /* підпис під цитатою: довге тире - єдиний виняток, погоджено Діаною 5.12 */
  },
  cases: {
    zaklady: {
      name: 'Turnkey Restaurants', ua: 'Culinary key', type: 'Landing page',
      who: 'for a chef-consultant who launches turnkey restaurants across Ukraine',
      task: 'The chef’s clients have an idea, the drive, and the money. What they fear is pouring money and months into redoing things, or hiring someone inexperienced and then having to pay even more.',
      decisions: [
        ['First screen: restaurants on a serving tray.', 'It’s a list of formats, like a menu. And the tray means “served on a silver platter”: everything is done turnkey and handed over ready.'],
        ['Next: “Where are you starting from?”', 'Four short situations: a first restaurant, a space already rented, a restaurant that isn’t working, one more location. People recognize themselves, and the inquiry already shows which stage they’re at.'],
        ['Then the chef, and services layer by layer.', 'First people see who is responsible for the result, then how a restaurant comes together, stage by stage.'],
        ['A calculator before the inquiry.', 'When the chef calls back, he already knows the space, the format, and the services needed, so he comes prepared with a proposal.'],
      ],
      result: 'The brief was short, and the result is a website that removes the main fear: wasting money and time on redoing things.\nPeople come to the call already knowing their space, format, and list of services, so the chef talks about their restaurant right away instead of explaining everything from scratch.',
      link: { href: 'https://dididods.github.io/zaklady-pid-kliuch/', label: 'Open website' },
      caps: [
        'First screen: the cloche lifts, the restaurants are served on a tray, and each one is clickable',
        '“Where are you starting from?”: four situations, people recognize themselves',
        'Mobile version',
        'The chef comes first: the person responsible for the result',
        'Services in layers: from an empty space to launch, the restaurant “builds up”',
        'Calculator: space, format, and services before the call',
        'The inquiry starts with choosing a restaurant',
      ],
    },
    finansy: {
      ua: 'Numerical clarity', type: 'Website concept',
      who: 'accounting support for sole proprietors and LLCs in Ukraine',
      task: 'People are anxious when choosing an accountant: they fear fines and boilerplate replies instead of real help. There are no reviews or prices, so trust has to be earned without them.',
      decisions: [
        ['First screen: a “C” mark split into blue and white.', 'The mark is also the Clearbook logo, so the brand sticks from the first glance. Chaos and order in one sign: the idea of “clarity” comes across before any text.'],
        ['Next, “Who we work with”: sole proprietors, LLCs, and businesses that need change.', 'Each card names the pain in the client’s own words, like “I don’t understand what to pay and when.” People recognize themselves.'],
        ['Right after that, a quiz with a “clarity index.”', 'There are no prices, so the first step isn’t “order now” but a 7-question self-check.'],
        ['A tax calendar and a “desk, before and after.”', 'The calendar counts the days until the next payment, and the slider clears the chaos of receipts. Real value and proof instead of “we’re professionals.”'],
      ],
      result: 'Clients trust Clearbook before the first call and come with an inquiry\nthat already shows what isn’t working.',
      link: { href: 'https://dididods.github.io/clearbook/', label: 'Open website' },
      show: { k: 'dp', desk: ENR + 'finansy-en-blok-hero-kartka.webp', phone: ENR + 'finansy-en-phone-1-kartka.webp' },
      gallery: [
        { t: 'video', src: ENR + 'finansy-en-intro.mp4', poster: ENR + 'finansy-en-intro-poster.webp', cap: 'First screen: the “C” mark assembles from chaos into order' },
        { t: 'wide', src: ENR + 'finansy-en-v-who.webp', cap: 'Entry by situation: sole proprietor, LLC, change, with pain points in the client’s words' },
        { t: 'wide', src: ENR + 'finansy-en-v-kviz.webp', cap: 'A quiz with a “clarity index” instead of “order now”' },
        { t: 'phones', src: [ENR + 'finansy-en-t-hero.webp', ENR + 'finansy-en-t-kviz.webp', ENR + 'finansy-en-t-kalendar.webp'], cap: 'Mobile version' },
        { t: 'wide', src: ENR + 'finansy-en-v-kalendar.webp', cap: 'The tax calendar counts the days until the next payment' },
        { t: 'wide', src: ENR + 'finansy-en-v-stil.webp', cap: '“Desk, before and after”: the slider clears away the chaos' },
      ],
    },
    tobi: {
      name: 'Tobi', ua: 'Pink ribbon', type: 'Web app',
      who: 'booking for a nail artist who used to keep everything in her notes',
      task: 'Make it simpler than notes, or the app won’t stick.',
      decisions: [
        ['Booking in 4 steps, no sign-up.', 'Taken slots disappear on their own, so no two clients get the same hour.'],
        ['A dashboard made for one thumb.', 'Quick booking from a Viber chat: name, date, time, done.'],
        ['The nail artist decides who gets offered a free slot.', 'No mass messages to everyone.'],
      ],
      result: 'Less back-and-forth and fewer missed appointments, and clients book on their own, even at night.',
      quote: { text: 'For ten years I kept my bookings in notes. Convenient, but it looked like a Christmas Eve shopping list. Now the app finds free time by itself, even for clients I set aside extra time for. It’s a breath of fresh air.', who: 'nail artist' },
      caps: [
        'The app for clients and for the nail artist',
        'Client booking: service → date and time',
        'Nail artist’s dashboard: day, week, requests',
      ],
    },
    zarizh: {
      name: 'What are we cutting today?', ua: 'Dangerous chick', type: 'Interactive',
      who: 'a game for Stories · Interactive concepts #1',
      taskTitle: 'What’s behind it',
      task: 'You type what annoys you, a fluffy chick slices the word in half, and you get a card for your Stories.',
      decisions: [
        ['A cute form for a sharp action.', 'Funny, not aggressive.'],
        ['The client’s pains, not the designer’s.', '“The idea has been sitting in my notes for three years” brings in clients, “revisions” brings in fellow designers.'],
        ['The game ends with an offer.', 'Card → “Let’s cut the rest of your problems together” → Telegram.'],
      ],
      result: 'Ads people share on their own: the card is about them, the username on it is mine.',
      link: { href: 'https://dididods.github.io/zarizh/', label: 'Play the game' },
      caps: [
        'You type → the chick cuts → you take the card',
        'Cards for Stories',
        'Desktop version',
      ],
    },
    buket: {
      name: 'Handmade Bouquet', ua: 'Handmade bouquet', type: 'Landing page',
      who: 'a floristry workshop for beginners',
      task: 'Remove the fear of “I won’t be able to do it.”',
      decisions: [
        ['Three doubts answered in the headline:', 'no experience needed, you make it yourself, you take it home.'],
        ['The program follows the flow of the class.', 'By the time they sign up, people have already been through the class in their heads.'],
        ['Packages by situation:', '“Just try,” “With a friend,” “As a gift.” People pick the one that fits them, not a price tag.'],
      ],
      result: 'People who were hesitating sign up, and the “with a friend” package sells two seats at once.',
      caps: [
        'First screen: three doubts answered at once',
        'The program follows the flow of the class',
        'Mobile version',
        'Packages by situation: “Just try,” “With a friend,” “As a gift”',
        'Who leads the workshop',
      ],
    },
    chystota: {
      name: 'Clean in an Hour', ua: 'Swift cleanliness', type: 'Landing page',
      who: 'apartment and office cleaning',
      task: 'Answer “how much, how fast, and can I trust them” before people leave to compare.',
      decisions: [
        ['Prices right after the first screen.', 'The first question is always “how much.”'],
        ['A before/after slider.', 'Proof beats “we clean really well.”'],
        ['The cleaners’ faces before the form.', 'People are letting strangers into their home and want to know who’s coming.'],
      ],
      result: 'A short path from price to inquiry, plus a separate entry (“6 tips”) for those still thinking it over.',
      caps: [
        'First screen',
        'Prices right after the first screen',
        'Mobile version',
        'A before/after slider instead of “we clean really well”',
        'The cleaners’ faces before the form',
      ],
    },
    gaid: {
      name: 'Astro Gifts', ua: 'Starry gift', type: 'Guide',
      who: 'how to choose a gift using a birth chart',
      task: 'Present a complex topic so people can use it in 5 minutes.',
      decisions: [
        ['Instructions instead of a lecture:', 'how to look it up → what it means → a bonus on colors.'],
        ['The complex parts can be skipped.', 'The reader’s time matters more than theory.'],
        ['A friend’s voice, not a textbook’s.', 'That’s why people read to the end.'],
      ],
      caps: [
        'A spread from the guide',
        'Instructions instead of a lecture',
        'Cover and first page',
        'How to look it up → what it means',
      ],
    },
    kreatyvy: {
      name: 'Creatives', ua: 'Not-so-simple watermelon · Night balloon', type: 'Visual studies',
      who: 'first screens and illustration',
      parts: [
        { name: 'Watermelon', latin: 'Citrullus non simplex', type: 'First screen concept', text: 'An ordinary watermelon presented as a premium product. One idea, several layouts, and three typefaces: I explore how presentation changes the tone.' },
        { name: 'Hot air balloon', latin: 'Aerostatus nocturnus', type: 'Illustration', text: 'Mountains and clouds break out of the frame, and that’s where the depth comes from. One picture on four backgrounds: the mood changes the color, not the details.' },
      ],
      caps: [
        'A watermelon as a premium product',
        'One idea, different layouts',
        'A hot air balloon on four backgrounds',
      ],
    },
  },
};
