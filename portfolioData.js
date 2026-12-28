// =====================================================================
//  PORTFOLIO CONTENT
//  This is the file you edit to add or change your work.
//  You should rarely need to touch the other new .js files.
//
//  Text tips:
//  - A blank line (\n\n) inside a description starts a new paragraph.
//  - You can use simple HTML like <b>bold</b> or <i>italic</i>.
//  - If an image path is wrong, the site shows a dark box that says
//    which file is missing, so it's easy to spot and fix.
// =====================================================================


// ---------------------------------------------------------------------
//  SETTINGS
// ---------------------------------------------------------------------
export const settings = {
    // Shape of the 3D gallery tiles: 'square', 'portrait' (3:4) or 'landscape' (16:9)
    threeDTileStyle: 'square',
};


// ---------------------------------------------------------------------
//  ILLUSTRATION PANEL
//  Tiles are always 3:4.
//
//  src            = the artwork (tile + first slide in the pop-up)
//  description    = small paragraph under the title in the pop-up
//  processImages  = extra slides after the artwork, e.g. sketch,
//                   line art, colors. Leave as [] for a single image.
//                   You can also add a timelapse video:
//                   { type: 'video', src: 'img/.../timelapse.mp4', caption: 'Timelapse' }
//  tags           = (optional) small labels, e.g. the software you used
//  focus          = (optional) which part stays visible in the 3:4 tile,
//                   e.g. 'top', 'center', '50% 20%'
// ---------------------------------------------------------------------
export const illustrations = [
    // EXAMPLE: 4 slides (artwork + 3 extra) and two paragraphs.
    // The extra slides reuse other artworks as stand-ins. Replace them
    // with your real process images, e.g. 'img/DIGITAL.ARTIST/process/callisto-sketch.jpg'
    {
        title: "Bust Commission: Samurai Guy",
        src: 'img/DIGITAL.ARTIST/Comms (1).jpg',
        description: 'A commission piece for a client. The process images show the steps I took to create the final artwork, from initial sketches to placing values and polishing the final image.\n\nI used Clip Studio Paint for this piece, focusing on the character and composition.',
        processImages: [
            { src: 'img/DIGITAL.ARTIST/Comms (2).jpg', caption: 'Sketch' },
            { src: 'img/DIGITAL.ARTIST/Comms (3).jpg', caption: 'Sketch' },
            { src: 'img/DIGITAL.ARTIST/Comms (4).jpg', caption: 'Placing Values' },
            { src: 'img/DIGITAL.ARTIST/Comms (5).jpg', caption: 'Placing Values' },
            { src: 'img/DIGITAL.ARTIST/Comms (6).jpg', caption: 'Polishing' },
            { src: 'img/DIGITAL.ARTIST/Comms (7).jpg', caption: 'Reference Image' },
        ],
        tags: ['Clip Studio Paint', 'Character Illustration'],
        focus: 'top',
    },

    // EXAMPLE: 2 slides and one paragraph
    {
        title: 'DITYS Entry: Old Lady',
        src: 'img/DIGITAL.ARTIST/DITYS (1).jpg',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio, praesent libero, sed cursus ante dapibus diam.',
        processImages: [
            { src: 'img/DIGITAL.ARTIST/DITYS (3).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (4).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (5).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (6).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (7).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (8).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (9).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (10).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (11).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (12).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (13).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/DITYS (14).jpg', caption: 'Initial Sketch' },
        ],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },

    // EXAMPLE: 1 slide (no process images) with text.
    // With only one image, the arrows and dots hide automatically.
    {
        title: 'Senku Fanart',
        src: 'img/DIGITAL.ARTIST/senku.png',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet.',
        processImages: [
            { src: 'img/DIGITAL.ARTIST/senkuVid.mp4', caption: 'Initial Sketch', type: 'video' },
        ],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },

    {
        title: 'Queen Bee',
        src: 'img/DIGITAL.ARTIST/QBee.jpg',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet.',
        processImages: [
            { src: 'img/DIGITAL.ARTIST/QBee.mp4', caption: 'Initial Sketch', type: 'video' },
        ],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },
    
    {
        title: 'Arione - Persona',
        src: 'img/DIGITAL.ARTIST/Arione (1).jpg',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet.',
        processImages: [
            { src: 'img/DIGITAL.ARTIST/Arione (2).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/Arione (1).mp4', caption: 'Initial Sketch', type: 'video' },
        ],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },

    {
        title: 'OC Skye Faust',
        src: 'img/DIGITAL.ARTIST/Skye (1).jpg',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet.',
        processImages: [
            { src: 'img/DIGITAL.ARTIST/Skye (2).jpg', caption: 'Initial Sketch' },
            { src: 'img/DIGITAL.ARTIST/Skye (1).mp4', caption: 'Initial Sketch', type: 'video' },
        ],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },
    {
        title: 'GameShowcase Prints',
        src: 'img/DIGITAL.ARTIST/GameShowcase(1).png',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet.',
        processImages: [
        ],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },
    {
        title: 'GameShowcase Prints (2)',
        src: 'img/DIGITAL.ARTIST/GameShowcase.png',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet.',
        processImages: [],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },

];


// ---------------------------------------------------------------------
//  REFERENCE SHEETS (Illustration panel, below the 3:4 artworks)
//  Same fields as illustrations above, and the same pop-up.
//  The only difference: these tiles are landscape (16:9), so wide
//  reference sheets aren't cropped into a tall 3:4 shape.
//  focus = (optional) which part stays visible in the tile, e.g. 'center', 'top'
// ---------------------------------------------------------------------
export const referenceSheets = [
    {
        title: 'RefSheet : Chibis',
        src: 'img/DIGITAL.ARTIST/Wowoshi.png',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla quis sem at nibh elementum imperdiet.',
        processImages: [
            { src: 'img/DIGITAL.ARTIST/Alien.png', caption: 'Initial Sketch' },
        ],
        tags: ['Clip Studio Paint', 'Digital Painting'],
    },
    
    { title: 'Persona Reference Sheet', src: 'img/DIGITAL.ARTIST/refsheet.png', description: '', processImages: [] },
];


// ---------------------------------------------------------------------
//  3D WORK
//  Pictures and videos for this part are in img/work/
//
//  Fields you can use in every project below:
//    title, role, description, tags
//    kind   = what kind of project it is, shown in red above the title
//    status = (optional) bubble in the upper right of the tile:
//             'Released', 'In progress' or 'Prototype' (games only)
//    image  = the tile (and the first picture in the pop-up)
//    video  = (optional) a short video that plays on the tile instead
//    media  = the slides in the pop-up:
//               { type: 'image', src: '...jpg', caption: '' }
//               { type: 'video', src: '...mp4', caption: '' }
//    link   = (optional) { url: '...', label: 'Play the game' }
// ---------------------------------------------------------------------

// Links to the people who designed the characters and concepts
const person = (name, url) => `<a href="${url}" target="_blank" rel="noopener">${name}</a>`;
const panagimpanArtist = person('@resswatchii', 'https://www.instagram.com/resswatchii/');
const scrapArtist = person('Udan001', 'https://udan001.itch.io');
const kerberosDirector = person('edkerberos', 'https://edkerberos.itch.io');
const mySister = person('@fwmii.yu', 'https://www.instagram.com/fwmii.yu/');

// Small helper: turntable, wireframes, UVs and texture of one Panagimpan model
const panagimpanModel = (id, title, triangles, about) => ({
    title,
    subtitle: `${triangles} triangles`,
    image: `img/work/pan-${id}.jpg`,
    video: `img/work/pan-${id}.mp4`,
    description: `${about}\n\nConcept art by ${panagimpanArtist}. 3D model and texture by me.`,
    tags: ['Panagimpan', `${triangles} triangles`, 'Blender'],
    media: [
        { type: 'video', src: `img/work/pan-${id}.mp4`, poster: `img/work/pan-${id}.jpg`, caption: 'Turnaround' },
        { type: 'image', src: `img/work/pan-${id}-wire1.jpg`, caption: 'Wireframe, front' },
        { type: 'image', src: `img/work/pan-${id}-wire2.jpg`, caption: 'Wireframe, back' },
        { type: 'image', src: `img/work/pan-${id}-uv.jpg`, caption: 'UV layout' },
        { type: 'image', src: `img/work/pan-${id}-tex.jpg`, caption: 'Texture' },
    ],
});

// The big project at the top
export const featuredProject = {
    title: 'Panagimpan',
    status: 'Released',
    label: 'Capstone project',
    description: `A game about guessing how your friend feels, played by two people on one phone. It is our capstone project at Kerberos Studios, a team of five.\n\nI am the only 3D artist on the team, so I made every 3D model in the game. Concept art by ${panagimpanArtist}.`,
    tags: ['Sole 3D Artist', 'Kerberos Studios', 'Blender'],
    link: { url: 'https://kerberos-studios.itch.io/panagimpan', label: 'View on itch.io' },
    media: [
        { type: 'video', src: 'img/work/pan-gameplay.mp4', poster: 'img/work/pan-cover.jpg', caption: 'Game video' },
        { type: 'video', src: 'img/work/pan-reel.mp4', poster: 'img/work/pan-reel.jpg', caption: 'The five models' },
        { type: 'image', src: 'img/work/pan-cover.jpg', caption: 'Key art' },
    ],
    models: [
        panagimpanModel('jeepney', 'Jeepney', '5,873', 'A toy-like version of the Filipino jeepney.'),
        panagimpanModel('book', 'School Book', '9,699', 'A pop-up book that opens into a small school and city.'),
        panagimpanModel('tusok', 'Tusok-Tusok', '8,812', 'Filipino street food on sticks, stacked into a little building.'),
        panagimpanModel('house', 'Blanket House', '6,062', 'A tent made of blankets with a front door and a pair of slippers.'),
        panagimpanModel('trumpo', 'Trumpo', '5,179', 'A traditional spinning top with its rope still wrapped around it.'),
    ],
};

// The same five models for the Games pop-up: spinning first, then the wireframes
const panagimpanContributions = [
    ...featuredProject.models.map(model => ({ ...model.media[0], type: 'loop', caption: `${model.title}, ${model.subtitle}`, section: 'My Contributions' })),
    ...featuredProject.models.map(model => ({ ...model.media[1], caption: model.title, section: 'Wireframes' })),
];

// Everything modelled for Scrap & Serve. Used by the 3D tile and by the Games tile.
// "section" starts a new labelled group in the pop-up.
const sns = (name, caption, section) => ({ type: 'image', src: `img/work/sns-${name}.jpg`, caption, section });
const willieClip = (name, caption) => ({ type: 'loop', src: `img/work/sns-willie-${name}.mp4`, poster: `img/work/sns-willie-${name}.jpg`, ratio: 1, caption, section: "Willie's animations" });
const scrapAndServeMedia = [
    { type: 'video', src: 'img/work/sns-willie.mp4', poster: 'img/work/sns-willie.jpg', caption: 'Willie, the player character', section: 'Willie' },
    willieClip('idle', 'Idle'),
    willieClip('walk', 'Walk'),
    willieClip('grab', 'Grab'),
    willieClip('turn', 'Turnaround'),
    sns('willie-grey', 'Untextured model', "Willie's model and hats"),
    sns('willie-wire', 'Wireframe. Body and clothes: 14,919 triangles', "Willie's model and hats"),
    sns('hats', 'Hats', "Willie's model and hats"),
    { type: 'video', src: 'img/work/sns-workshops.mp4', poster: 'img/work/sns-workshops.jpg', caption: 'All five, animated', section: 'Workstations' },
    sns('press', 'Hydraulic press', 'Workstations'),
    sns('molding', 'Molding', 'Workstations'),
    sns('refining', 'Refining', 'Workstations'),
    sns('weaving', 'Weaving', 'Workstations'),
    sns('wiring', 'Wiring', 'Workstations'),
    sns('emptyslot', 'Empty slot', 'Workstations'),
    sns('raw', 'Raw materials', 'Materials and items'),
    sns('processed', 'Processed materials', 'Materials and items'),
    sns('tier12', 'Tier 1 and 2 items', 'Materials and items'),
    sns('tier3', 'Tier 3 items', 'Materials and items'),
    sns('rooms', 'All eight rooms', 'Underground rooms'),
    sns('player', 'Player room', 'Underground rooms'),
    sns('recycler', 'Recycler room', 'Underground rooms'),
    sns('rubber', 'Rubber plant', 'Underground rooms'),
    sns('furnace', 'Furnace room', 'Underground rooms'),
    sns('smelter', 'Smelter room', 'Underground rooms'),
    sns('copper', 'Copper room', 'Underground rooms'),
    sns('plants', 'Plant room', 'Underground rooms'),
    sns('construction', 'Construction site', 'Underground rooms'),
];
// One looping animation of Mr. Raccoon
const raccoonClip = (name, caption) => ({ type: 'loop', src: `img/work/raccoon-${name}.mp4`, poster: `img/work/raccoon-${name}.jpg`, ratio: 1, caption, section: 'Animations' });

// One step of how Mr. Raccoon was made
const raccoonStep = (name, caption, section) => ({ type: 'image', src: `img/work/raccoon-${name}.jpg`, caption, section });

// Two large tiles
export const majorProjects = [
    {
        title: 'Scrap & Serve',
        status: 'In progress',
        subtitle: 'Lead 3D Artist, Likha Forge',
        image: 'img/work/sns-willie.jpg',
        video: ['img/work/sns-willie.mp4', 'img/work/sns-workshops.mp4'], // play one after another, then loop
        description: `Craft fast, meet the quota and survive another day. I led the 3D art for this game with team Likha Forge. I made all the 3D work shown here: Willie, the workstations, the materials and items, and the underground rooms.\n\nConcept art by ${scrapArtist}. We are currently rebuilding the game.`,
        kind: 'Team project',
        tags: ['Lead 3D Artist', 'Likha Forge', 'Blender', 'Unity'],
        link: { url: 'https://mysteryarts.itch.io/scrap-n-serve', label: 'Play the alpha' },
        media: scrapAndServeMedia,
    },
    {
        title: 'Mr. Raccoon',
        subtitle: 'Personal project, 2025',
        image: 'img/work/raccoon.jpg',
        video: 'img/work/raccoon-tile.mp4', // smaller copy for the tile; the pop-up plays the full one
        description: `My first hand-painted character: a very tired raccoon on his way to work. He started as my idea, and my sister, ${mySister}, designed his final look. I took him from the first model to a painted texture, a rig and a set of animations.\n\n15,239 triangles in total: 13,744 for Mr. Raccoon and 1,495 for his briefcase.`,
        kind: 'Personal project',
        tags: ['2025', 'Hand-painted', '15,239 triangles', '49-bone rig', '6 animations', 'Blender'],
        media: [
            { type: 'video', src: 'img/work/raccoon.mp4', poster: 'img/work/raccoon.jpg', caption: 'All animations' },
            raccoonClip('idle', 'Idle'),
            raccoonClip('walk', 'Walk'),
            raccoonClip('run', 'Run'),
            raccoonClip('jump', 'Jump'),
            raccoonClip('push', 'Push'),
            raccoonClip('pull', 'Pull'),
            raccoonStep('model', '1. First sculpt', 'How I made him'),
            raccoonStep('clothes', '2. Body shapes and clothes', 'How I made him'),
            raccoonStep('lowpoly', '3. Low-poly model', 'How I made him'),
            raccoonStep('paint', '4. Hand-painted texture', 'How I made him'),
            raccoonStep('final', '5. Finished model', 'How I made him'),
            raccoonStep('wire-front', 'Wireframe: 13,744 triangles', 'Wireframe, UVs and textures'),
            raccoonStep('wire-back', 'Wireframe, back', 'Wireframe, UVs and textures'),
            raccoonStep('uv-body', 'Head and body: UV layout and hand-painted texture', 'Wireframe, UVs and textures'),
            raccoonStep('uv-clothes', 'Clothes: UV layout and hand-painted texture', 'Wireframe, UVs and textures'),
            raccoonStep('uv-tail', 'Tail: UV layout and hand-painted texture', 'Wireframe, UVs and textures'),
            raccoonStep('bones', '6. Skeleton: 49 bones', 'Getting him ready to move'),
            raccoonStep('weights', '7. Weight painting', 'Getting him ready to move'),
            raccoonStep('rig', '8. Rig controls', 'Getting him ready to move'),
            raccoonStep('faces', '9. Facial expressions', 'Getting him ready to move'),
        ],
    },
];

// Smaller tiles
const pic = (name, caption, section) => ({ type: 'image', src: `img/work/${name}.jpg`, caption, section });
export const moreProjects = [
    {
        title: 'Epic Sword',
        subtitle: 'Prop',
        image: 'img/work/sword-hilt.jpg',
        description: 'A cursed sword with an eye in its guard. I sculpted the bone hilt in Blender, then textured it in Substance Painter with worn bone, dried blood and old metal.',
        kind: 'Personal project',
        tags: ['Blender', 'Substance Painter', '9 texture sets, 2048 px'],
        media: [
            { type: 'image', src: 'img/work/sword-hilt.jpg', caption: 'Hilt' },
            { type: 'image', src: 'img/work/sword-upper.jpg', caption: 'Grip and guard' },
            { type: 'image', src: 'img/work/sword-full.jpg', caption: 'Full sword' },
            { type: 'video', src: 'img/work/sword.mp4', poster: 'img/work/sword.jpg', caption: 'Turnaround' },
            { type: 'image', src: 'img/work/sword-sculpt.jpg', caption: 'Sculpt' },
            { type: 'image', src: 'img/work/sword-substance.jpg', caption: 'Texturing in Substance Painter' },
            { type: 'image', src: 'img/work/sword-blender.jpg', caption: 'In Blender' },
            { type: 'image', src: 'img/work/sword-angle.jpg', caption: 'Side angle' },
        ],
    },
    {
        title: 'Medieval House',
        subtitle: 'Environment',
        image: 'img/work/cottage-corner.jpg',
        description: 'A crooked timber house in a forest clearing. I textured the house in Substance Painter, then built and lit the scene around it in Blender.',
        kind: 'Personal project',
        tags: ['Blender', 'Substance Painter'],
        media: [
            { type: 'image', src: 'img/work/cottage-main.jpg', caption: 'Forest scene' },
            { type: 'image', src: 'img/work/cottage-corner.jpg', caption: 'Corner' },
            { type: 'image', src: 'img/work/cottage-front.jpg', caption: 'Front' },
            { type: 'image', src: 'img/work/cottage-textured.jpg', caption: 'Textured model' },
            { type: 'image', src: 'img/work/cottage-clay.jpg', caption: 'Untextured model' },
            { type: 'image', src: 'img/work/cottage-scene.jpg', caption: 'Untextured scene' },
            { type: 'image', src: 'img/work/cottage-substance.jpg', caption: 'Texturing in Substance Painter' },
        ],
    },
    {
        title: 'Theriac',
        subtitle: 'Stylized environment',
        image: 'img/work/theriac-home-tile.jpg',
        description: 'A small medieval village, a forest and a home inside a giant tree. I modeled and hand-painted them in 3 days for our game Theriac, which won 3rd place at our school in Global Game Jam 2026. The theme was "Mask".',
        kind: 'Game jam project',
        tags: ['Environment', 'Props', 'Stylized', 'Blender'],
        media: [
            pic('theriac-home', 'Inside the tree house'),
            { type: 'loop', src: 'img/work/theriac-village.mp4', poster: 'img/work/theriac-village.jpg', caption: 'The village', section: 'Environments' },
            pic('theriac-forest', 'The forest and tree house', 'Environments'),
            pic('theriac-street', 'The village well', 'Environments'),
            pic('theriac-wire', 'Village wireframe', 'Environments'),
            pic('theriac-townhouse', 'Townhouse', 'Houses and props'),
            pic('theriac-cottage', 'Cottage', 'Houses and props'),
            pic('theriac-storehouse', 'Storehouse', 'Houses and props'),
            pic('theriac-herbhouse', 'Herb house', 'Houses and props'),
            pic('theriac-fruitstall', 'Fruit stall', 'Houses and props'),
            pic('theriac-oven', 'Bread oven', 'Houses and props'),
            pic('theriac-well', 'Well', 'Houses and props'),
            pic('theriac-swing', 'Swing tree', 'Houses and props'),
            pic('theriac-stump', 'Tree stump', 'Houses and props'),
        ],
    },
    {
        title: 'Witch Cat',
        subtitle: 'Sculpted character',
        image: 'img/work/cat-final.jpg',
        description: 'A small cat in a very large hat. Most of the work went into the cloth: the felt brim, the wrapped scarf and the robe.',
        kind: 'Personal project',
        tags: ['Sculpting', 'Blender'],
        media: [
            { type: 'image', src: 'img/work/cat-final.jpg', caption: 'Final' },
            { type: 'image', src: 'img/work/cat-fabric.jpg', caption: 'Fabric textures' },
            { type: 'image', src: 'img/work/cat-trim.jpg', caption: 'Trim and fur' },
            { type: 'image', src: 'img/work/cat-model.jpg', caption: 'First colours' },
        ],
    },
];

// ---------------------------------------------------------------------
//  GAMES: SOLO PROJECTS (side by side, "See more" opens a pop-up)
//    media  = the first one is on the page, the others are screenshots
//    assets = "What I made"
//  The temp-... pictures are TEMPORARY thumbnails. To replace one, put
//  your own picture in img/GameDev/ and change the path here.
// ---------------------------------------------------------------------
export const games = [
    {
        title: 'Seal Splash',
        status: 'Released',
        thumbnail: 'img/GameDev/seal-cover.jpg',
        role: 'Solo developer',
        kind: 'Personal project',
        tools: ['Unity', 'Playable'],
        description: 'The seals are bored, the pool is open, and they picked you as their playmate. Boop each one before it dives, keep your combo going, and watch out for the friend who goes boom.\n\nEndless waves, four kinds of seals, and combos that multiply your score up to x3.',
        link: { url: 'https://mysteryarts.itch.io/seal-splash', label: 'Play now' },
        media: [
            { type: 'video', src: 'img/work/seal-gameplay.mp4', poster: 'img/GameDev/seal-1.jpg', caption: 'Gameplay' },
            { type: 'image', src: 'img/GameDev/seal-3.jpg', caption: 'Later waves mix in seals you should not boop' },
            { type: 'image', src: 'img/GameDev/seal-2.jpg', caption: 'Combo' },
            { type: 'image', src: 'img/GameDev/seal-4.jpg', caption: 'The first wave' },
            { type: 'image', src: 'img/GameDev/seal-types.jpg', caption: 'The four seals' },
        ],
        assets: [
            { type: 'image', src: 'img/GameDev/seal-model-normal.jpg', caption: 'Normal seal' },
            { type: 'image', src: 'img/GameDev/seal-model-tough.jpg', caption: 'Tough seal' },
            { type: 'image', src: 'img/GameDev/seal-model-baby.jpg', caption: 'Baby seal' },
            { type: 'image', src: 'img/GameDev/seal-model-impostor.jpg', caption: 'Impostor seal' },
            { type: 'image', src: 'img/GameDev/seal-floaters.jpg', caption: 'The floaters' },
        ],
    },
    {
        title: 'Woolf Out!!!',
        status: 'Released',
        thumbnail: 'img/GameDev/woolf-cover.jpg',
        role: 'Solo developer',
        kind: 'Personal project',
        tools: ['Unity', 'Playable'],
        description: 'Annie is a wolf who wants to prove she is good, so she dresses up as a sheep. The herd is not convinced.\n\nShe never fights back. Build walls, ring bells and howl to trap the sheep, and let their own bombs do the rest. This was my first solo game.',
        link: { url: 'https://mysteryarts.itch.io/woolf-out', label: 'Play now' },
        media: [
            { type: 'video', src: 'img/work/woolf-gameplay.mp4', poster: 'img/GameDev/woolf-1.jpg', caption: 'Gameplay' },
            { type: 'image', src: 'img/GameDev/woolf-5.jpg', caption: 'A howl freezes the sheep in place' },
            { type: 'image', src: 'img/GameDev/woolf-6.jpg', caption: 'The bombs leave fire behind' },
            { type: 'image', src: 'img/GameDev/woolf-4.jpg', caption: 'Placing walls' },
            { type: 'image', src: 'img/GameDev/woolf-3.jpg', caption: 'How to win' },
        ],
        assets: [
            { type: 'image', src: 'img/GameDev/woolf-art-annie.jpg', caption: 'Annie, sketch' },
            { type: 'image', src: 'img/GameDev/woolf-art-sheep-blue.jpg', caption: 'Sheep, first colors' },
            { type: 'image', src: 'img/GameDev/woolf-art-sheep-orange.jpg', caption: 'Sheep, second colors' },
            { type: 'loop', src: 'img/work/woolf-characters.mp4', poster: 'img/GameDev/woolf-characters.jpg', caption: 'The finished art, animated' },
        ],
    },
];


// ---------------------------------------------------------------------
//  GAMES: TEAM PROJECTS (tiles, click for a pop-up)
//    thumbnail = the tile picture
//    award     = gold label on the tile for game jam results: { place, event }
//    media     = shown in the pop-up. The first one is the large one at the top
// ---------------------------------------------------------------------
export const gameContributions = [
    {
        title: 'Panagimpan',
        status: 'Released',
        thumbnail: 'img/GameDev/pan-tile.jpg',
        role: 'Sole 3D Asset Artist',
        kind: 'Capstone project',
        tools: ['Kerberos Studios'],
        link: { url: 'https://kerberos-studios.itch.io/panagimpan', label: 'View on itch.io' },
        media: [
            { type: 'video', src: 'img/work/pan-play.mp4', poster: 'img/work/pan-play.jpg', caption: 'Gameplay' },
            { type: 'image', src: 'img/GameDev/pan-screens.jpg', caption: 'Screens from the game', section: 'Screenshots' },
            ...panagimpanContributions,
        ],
        description: `One phone. Two friends. Can you guess how they feel? You answer by making the face, and the game reads it through the camera. I made every 3D model in the game.\n\nConcept art by ${panagimpanArtist}.`,
    },
    {
        title: 'Scrap & Serve',
        status: 'In progress',
        thumbnail: 'img/GameDev/scrap-cover.jpg',
        role: 'Lead 3D Asset Artist',
        kind: 'Team project',
        tools: ['Likha Forge', 'Made in Unity'],
        link: { url: 'https://mysteryarts.itch.io/scrap-n-serve', label: 'Play the alpha' },
        media: [
            { type: 'video', src: 'img/work/sns-gameplay.mp4', poster: 'img/GameDev/scrap-cover.jpg', caption: 'Gameplay' },
            { type: 'image', src: 'img/GameDev/scrap-2.jpg', caption: 'Ordering materials', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/scrap-1.jpg', caption: 'The underground rooms', section: 'Screenshots' },
            ...scrapAndServeMedia,
        ],
        description: `Craft fast, meet the quota and survive another day. I led the 3D art and modeled the main character, workstations, items and rooms.\n\nConcept art by ${scrapArtist}.`,
    },
    {
        title: 'Theriac',
        status: 'Prototype',
        thumbnail: 'img/GameDev/theriac-tile.jpg',
        award: { place: '3rd place', event: 'Global Game Jam 2026, CIIT' },
        role: '3D Asset Artist',
        kind: 'Global Game Jam 2026, 3rd place at CIIT',
        tools: ['Kerberos Studios', 'Made in Unity', 'Made in 3 days'],
        media: [
            { type: 'video', src: 'img/work/theriac-gameplay.mp4', poster: 'img/GameDev/theriac-tile.jpg', caption: 'Gameplay' },
            { type: 'image', src: 'img/GameDev/theriac-play-1.jpg', caption: 'Home', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/theriac-play-2.jpg', caption: 'Sneaking past the beasts', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/theriac-play-3.jpg', caption: 'Wearing the mask', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/theriac-play-4.jpg', caption: 'At the bakery', section: 'Screenshots' },
            { type: 'loop', src: 'img/work/theriac-village.mp4', poster: 'img/work/theriac-village.jpg', caption: 'The village', section: 'Environments I made' },
            { type: 'image', src: 'img/work/theriac-home.jpg', caption: 'Inside the tree house', section: 'Environments I made' },
            { type: 'image', src: 'img/work/theriac-forest.jpg', caption: 'The forest and tree house', section: 'Environments I made' },
            { type: 'image', src: 'img/work/theriac-street.jpg', caption: 'The village well', section: 'Environments I made' },
            { type: 'image', src: 'img/work/theriac-wire.jpg', caption: 'Village wireframe', section: 'Environments I made' },
            { type: 'image', src: 'img/work/theriac-townhouse.jpg', caption: 'Townhouse', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-cottage.jpg', caption: 'Cottage', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-storehouse.jpg', caption: 'Storehouse', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-herbhouse.jpg', caption: 'Herb house', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-fruitstall.jpg', caption: 'Fruit stall', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-oven.jpg', caption: 'Bread oven', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-well.jpg', caption: 'Well', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-swing.jpg', caption: 'Swing tree', section: 'Houses and props I made' },
            { type: 'image', src: 'img/work/theriac-stump.jpg', caption: 'Tree stump', section: 'Houses and props I made' },
        ],
        description: 'Panacea needs ingredients for a cure, but beasts roam the town. She hides in bushes and wears her father\'s mask to slip past them. We made this prototype in 3 days for Global Game Jam 2026, where the theme was "Mask", and it won 3rd place at our school.\n\nI made the 3D environments: the village and its houses, the trees, the forest, and the home inside the tree.',
    },
    {
        title: 'Snap! Polteroid',
        status: 'Prototype',
        thumbnail: 'img/work/polteroid-tile.jpg',
        role: '3D Asset Artist',
        kind: 'Class project',
        tools: ['Kerberos Studios', 'Made in Unity'],
        media: [
            { type: 'video', src: 'img/work/polteroid.mp4', poster: 'img/work/polteroid.jpg', caption: 'Prototype gameplay' },
        ],
        contributionImages: [
            { src: 'img/work/room-pink.jpg', caption: 'Pink bedroom' },
            { src: 'img/work/room-living.jpg', caption: 'Living room' },
            { src: 'img/work/room-bedroom.jpg', caption: 'Bedroom' },
            { src: 'img/work/room-kitchen.jpg', caption: 'Kitchen' },
            { src: 'img/work/room-all.jpg', caption: 'All four rooms together' },
            { src: 'img/work/prop-camera.jpg', caption: 'Instant camera' },
            { src: 'img/work/prop-camera-stickers.jpg', caption: 'Camera with stickers' },
            { src: 'img/work/prop-set.jpg', caption: 'Quill, book and pouch' },
            { src: 'img/work/prop-key.jpg', caption: 'Key' },
        ],
        description: 'Explore dollhouse rooms and catch a ghost on camera. We made this prototype for school, so the characters are still early sketches. I made all the 3D rooms and the small props.',
    },
    {
        title: 'The Circus',
        status: 'Released',
        thumbnail: 'img/GameDev/circus-cover.jpg',
        award: { place: '#16 of 81 entries', event: 'IndieCritical Summer Jam 2025' },
        role: '2D Asset Artist, backgrounds',
        kind: 'IndieCritical Summer Jam 2025, #16 of 81 entries',
        tools: ['Kerberos Studios'],
        link: { url: 'https://kerberos-studios.itch.io/the-circus', label: 'Play now' },
        media: [
            { type: 'video', src: 'img/work/circus.mp4', poster: 'img/GameDev/circus4.webp', caption: 'Gameplay' },
            { type: 'image', src: 'img/GameDev/circus-play-2.jpg', caption: 'Round 1', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/circus-play-1.jpg', caption: 'Round 2', section: 'Screenshots' },
        ],
        contributionImages: [
            { src: 'img/GameDev/circus4.webp', caption: 'Stage background' },
            { src: 'img/GameDev/circus5.webp', caption: 'Curtain' },
            { src: 'img/GameDev/circus-sign.jpg', caption: 'Round sign (UI)' },
        ],
        description: 'Shoot up some monsters in this carnival-stall style shooter. I painted the 2D backgrounds and the wooden round sign.',
    },
    {
        title: "Lily's Dramaturgy",
        status: 'Released',
        thumbnail: 'img/GameDev/lily-tile.jpg',
        role: '2D Asset Artist, props',
        kind: 'Class project',
        tools: ['Kerberos Studios'],
        link: { url: 'https://kerberos-studios.itch.io/lilys-dramaturgy', label: 'View on itch.io' },
        media: [
            { type: 'video', src: 'img/work/lily-gameplay.mp4', poster: 'img/GameDev/lily-play-2.jpg', caption: 'Gameplay' },
            { type: 'image', src: 'img/GameDev/lily-play-1.jpg', caption: 'Cleaning up the trash', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/lily-play-2.jpg', caption: 'Running for the jeepney', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/lily-play-3.jpg', caption: 'Washing the dishes', section: 'Screenshots' },
            { type: 'image', src: 'img/GameDev/lily-jeepney.jpg', caption: 'Jeepney', section: 'My Contributions' },
            { type: 'image', src: 'img/GameDev/lily-jeepney-big.jpg', caption: 'Jeepney, close up', section: 'My Contributions' },
            { type: 'image', src: 'img/GameDev/lily-kwekkwek.jpg', caption: 'Kwek-kwek', section: 'My Contributions' },
            { type: 'image', src: 'img/GameDev/lily-sponge.jpg', caption: 'Sponge', section: 'My Contributions' },
            { type: 'image', src: 'img/GameDev/lily-plate-1.jpg', caption: 'Plate', section: 'My Contributions' },
            { type: 'image', src: 'img/GameDev/lily-plate-2.jpg', caption: 'Second plate', section: 'My Contributions' },
            { type: 'image', src: 'img/GameDev/lily-trash.jpg', caption: 'Soda cans and trash', section: 'My Contributions' },
            { type: 'image', src: 'img/GameDev/lily-bin.jpg', caption: 'Garbage can', section: 'My Contributions' },
        ],
        description: 'Help shy Lily get through a stressful week of chores, errands and meeting people, told as a paper stage play. I drew the props: the jeepney, kwek-kwek, sponge, plates, soda cans, trash and garbage can.',
    },
];
