const PAGES = [
    { name: "For when you're feeling...", path: "for-when.html", section: "for-when" },
    { name: "Gallery", path: "gallery.html" },
    { name: "Message", path: "message.html" },
    { name: "Contact", path: "contact.html" },
    { name: "Music", path: "music.html" },
];

const MOODS = [
    { name: "Sad", path: "for-when/sad.html", blurb: "Everything was, is and is going to be okay, mwah" },
    { name: "Lonely", path: "for-when/lonely.html", blurb: "I'm always here for you, just a message or call away" },
    { name: "Anxious", path: "for-when/anxious.html", blurb: "Tell me all about it <3 I'm sure that I miss your voice" },
    // TODO - add more
];

const REASONS = [
    "How freely your laugh escapes",
    "The faith you had in me for the Faro trip",
    "You always believe we are worth a chance",
    "Your smile could light up any room",
    "Your drive and passion for many subjects",
    "The taste you have in music",
    "We have very similar humour",
    "Your confidence",
    "Your beautiful luscious deep brown hair",
    "The food you cook",
    "All of your parts are unique and amazing",
    "You are physically a goddess",
    "You kiss me like you love me",
    "You keep me grounded",
    "Your boundless compassion",
    "You know yourself inside and out, and I like learning",
    "The smiley face in your left eye",
    "All of the hearts you have, all over your body",
    "Your tiny little nose",
    "Your insane work ethic, put towards jobs that you maybe don't even enjoy",
    "Your future plans - even better when they're with me :)",
    "Your eloquence and ability to manipulate the English language",
    "Your willingness to try things",
    "The unquenchable thirst for life that you have",
    "You love me loudly",
    "You allow me to love you loudly",
    "You hold my hand and skip down the road with me",
    "The general joyous disposition you hold",
    "Your fashion sense",
    "The fashion sense you have imparted on to me",
    "The fact you rage against injustice",
    "How you look at me",
    "The gifts you buy me",
    "The enjoyment you find in gifts I buy or make for you",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
];

const SINCE = [
    { label: "The first day we spoke", date: "2024-10-28" },
    { label: "The first day we met", date: "2024-11-02" },
    { label: "The day I asked you to be my girlfriend", date: "2025-01-10" },
];

const ALBUMS = [
    {
        title: "Moments",
        photos: [
            { src: "images/bath_date.jpg", caption: "On our way to the Bath Christmas Market! I miss travelling with you, even just nationally <3" },
            { src: "images/bus.jpg", caption: "On the bus to Portishead - my family and my dog misses you :(" },
            { src: "images/halloween.jpg", caption: "I can't wait for the many Halloweens to come 🎃" },
            { src: "images/isembard.webp", caption: "Isembard getting a bit close, I never knew he was a cuck" },
            { src: "images/library_date.jpg", caption: "Library date, following on from San Carlo. Here's to replacing nasty memories together" },
            { src: "images/matching.jpg", caption: "We should match, even at a distance, some days - I miss it" },
            { src: "images/my_birthday.jpg", caption: "The happiest birthday I have ever had, thanks to my mush" },
            { src: "images/nice_photo1.jpg", caption: "The first photo of myself that I truly loved" },
            { src: "images/oh_no_my_hairline.jpg", caption: "Flattering angle... I suppose it's payback for my inability to take photos :D" },
            { src: "images/post_argument.jpg", caption: "I would rather solve 100 fights with you, than start over with anyone else" },
            { src: "images/superbuff.jpg", caption: "We 'uge!!! Can tell we'd been hitting the gym" },
            { src: "images/phead_xmas_lights.jpg", caption: "My first 'multi'-date, so to speak. We got to hang out with my loser friends and their partners" },
            { src: "images/wimdy.jpg", caption: "Pre-hairline exposal" },
        ]
    },
    {
        title: "Brutally mogged",
        photos: [
            { src: "images/brutally_mogged1.png", caption: "I can't wait to get mogged by you in person again" },
            { src: "images/brutally_mogged2.jpg", caption: "There is genuinely no competition" },
        ]
    },
    {
        title: "Cribbs date",
        photos: [
            { src: "images/cribbs_date1.jpg", caption: "I miss shopping with you" },
            { src: "images/cribbs_date2.jpg", caption: "I would go anywhere with you" },
            { src: "images/cribbs_date3.jpg", caption: "Cribbs Causeway & the Mall are now forever Mush & Goop spots" },
        ]
    },
    {
        title: "Drunk",
        photos: [
            { src: "images/drunk1.jpg", caption: "We were PLASTERED here. I don't remember the occasion, just that I loved being with you" },
            { src: "images/drunk2.jpg", caption: "I'm so glad I begged you to join me on this night out - it wouldn't have even been half the fun without you" },
        ]
    },
    {
        title: "Early mirror",
        photos: [
            { src: "images/early_mirror1.jpg", caption: "I believe this is the first recorded photo of you in my jumper" },
            { src: "images/early_mirror2.jpg", caption: ":O" },
            { src: "images/early_mirror3.jpg", caption: "You're so fucking awesome and cool and beautiful" },
            { src: "images/early_mirror4.jpg", caption: "Big up the Primani" },
            { src: "images/early_mirror5.jpg", caption: "Hey it's the jacket we thrifted!" },
            { src: "images/early_mirror6.jpg", caption: "I love all of these photos from Bellevue" },
        ]
    },
    {
        title: "Faro",
        photos: [
            { src: "images/faro1.jpg", caption: "Thank you for trusting me with our trip" },
            { src: "images/faro2.jpg", caption: "Thank you for allowing me to dig for hermit crabs" },
            { src: "images/faro3.jpg", caption: "Thank you for encouraging the boat trips" },
            { src: "images/faro4.jpg", caption: "Thank you for beaching with me - I'm sorry that you got tumbled" },
        ]
    },
    {
        title: "Graduation",
        photos: [
            { src: "images/graduation1.jpg", caption: "I'm so incredibly proud of you for everything that you have achieved" },
            { src: "images/graduation2.jpg", caption: "Thank you for letting me come along to your graduation - I hope I kept you sane" },
        ]
    },
    {
        title: "Ikea date",
        photos: [
            { src: "images/ikea_date1.jpg", caption: "I've just checked - yes, they have IKEA in New Zealand" },
            { src: "images/ikea_date2.jpg", caption: "Here's to many more IKEA dates" },
            { src: "images/ikea_date3.jpg", caption: "The composition of these mirror photos was insane" },
            { src: "images/ikea_date4.jpg", caption: "I don't think this mirror was for sale, unfortunately" },
            { src: "images/ikea_date5.jpg", caption: "One day, we will have a kitchen like this, with a big ol' mirror to take lots of photos in" },
            { src: "images/ikea_date6.jpg", caption: "I'm so proud to be able to say that I am your boyfriend - I think it shows in this picture" },
            { src: "images/ikea_date7.jpg", caption: "Beautiful, bookworm wife and borzoi boyfriend" },
        ]
    },
    {
        title: "Kiss",
        photos: [
            { src: "images/kiss1.jpg", caption: "Mwah!" },
            { src: "images/kiss2.jpg", caption: "MMMMMMMwah!" },
            { src: "images/kiss3.jpg", caption: "MMMMMMMMMMMMMMWAHH!" },
        ]
    },
    {
        title: "London date",
        photos: [
            { src: "images/london_date1.jpg", caption: "" },
            { src: "images/london_date2.jpg", caption: "" },
            { src: "images/london_date3.jpg", caption: "" },
            { src: "images/london_date4.jpg", caption: "" },
        ]
    },
    {
        title: "Mirror",
        photos: [
            { src: "images/mirror1.jpg", caption: "" },
            { src: "images/mirror2.jpg", caption: "" },
            { src: "images/mirror3.jpg", caption: "" },
            { src: "images/mirror4.jpg", caption: "" },
            { src: "images/mirror5.jpg", caption: "" },
            { src: "images/mirror6.jpg", caption: "" },
            { src: "images/mirror7.jpg", caption: "" },
            { src: "images/mirror8.jpg", caption: "" },
            { src: "images/mirror9.jpg", caption: "" },
            { src: "images/mirror10.jpg", caption: "" },
            { src: "images/mirror11.jpg", caption: "" },
            { src: "images/mirror12.jpg", caption: "" },
            { src: "images/mirror13.jpg", caption: "" },
            { src: "images/mirror14.jpg", caption: "" },
            { src: "images/mirror15.jpg", caption: "" },
            { src: "images/mirror16.jpg", caption: "" },
            { src: "images/mirror17.jpg", caption: "" },
        ]
    },
    {
        title: "Smiley",
        photos: [
            { src: "images/smiley1.jpg", caption: "" },
            { src: "images/smiley2.jpg", caption: "" },
            { src: "images/smiley3.jpg", caption: "" },
            { src: "images/smiley4.jpg", caption: "" },
            { src: "images/smiley5.jpg", caption: "" },
            { src: "images/smiley6.jpg", caption: "" },
            { src: "images/the_smiliest.jpg", caption: "The smiliest" },
            { src: "images/SUPER_smiley.jpg", caption: "Super smiley" },
        ]
    },
    {
        title: "Winestock",
        photos: [
            { src: "images/winestock1.jpg", caption: "" },
            { src: "images/winestock2.jpg", caption: "" },
            { src: "images/winestock3.jpg", caption: "" },
            { src: "images/winestock4.jpg", caption: "" },
            { src: "images/winestock5.jpg", caption: "" },
            { src: "images/winestock6.jpg", caption: "" },
            { src: "images/winestock7.jpg", caption: "" },
        ]
    },
    // TODO - reorganise
];


const TRACKS = [
    { title: "Always, Everytime", artist: "The Wrecks", note: "I remember sitting on your so-called couch, listening to this song, looking into your eyes and knowing that this was the woman I was going to fall head over heels for.", audio: "audio/the-wrecks-always-everytime.mp3" },
    { title: "My Girl", artist: "The Temptations", note: "This song played as we sat in the Cafe Nero at Heathrow - the most recent time I held your hand. I refuse to let it be the last.", audio: "audio/the-temptations-my-girl.mp3" },
    // TODO
];