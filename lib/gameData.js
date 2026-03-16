export function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export const ALPHABET = [
  { letter:'A', word:'Apple',      emoji:'🍎', color:'#E53935' },
  { letter:'B', word:'Ball',       emoji:'⚽', color:'#1565C0' },
  { letter:'C', word:'Cat',        emoji:'🐱', color:'#F57C00' },
  { letter:'D', word:'Dog',        emoji:'🐶', color:'#6D4C41' },
  { letter:'E', word:'Egg',        emoji:'🥚', color:'#F9A825' },
  { letter:'F', word:'Fish',       emoji:'🐟', color:'#0288D1' },
  { letter:'G', word:'Grapes',     emoji:'🍇', color:'#7B1FA2' },
  { letter:'H', word:'Hat',        emoji:'🎩', color:'#37474F' },
  { letter:'I', word:'Ice Cream',  emoji:'🍦', color:'#E91E63' },
  { letter:'J', word:'Jellyfish',  emoji:'🪼', color:'#1976D2' },
  { letter:'K', word:'Kite',       emoji:'🪁', color:'#2E7D32' },
  { letter:'L', word:'Lion',       emoji:'🦁', color:'#E65100' },
  { letter:'M', word:'Moon',       emoji:'🌙', color:'#37474F' },
  { letter:'N', word:'Nest',       emoji:'🪺', color:'#5D4037' },
  { letter:'O', word:'Owl',        emoji:'🦉', color:'#E65100' },
  { letter:'P', word:'Penguin',    emoji:'🐧', color:'#263238' },
  { letter:'Q', word:'Queen',      emoji:'👑', color:'#F9A825' },
  { letter:'R', word:'Rainbow',    emoji:'🌈', color:'#E53935' },
  { letter:'S', word:'Sun',        emoji:'☀️', color:'#F9A825' },
  { letter:'T', word:'Tiger',      emoji:'🐯', color:'#E65100' },
  { letter:'U', word:'Umbrella',   emoji:'☂️', color:'#1565C0' },
  { letter:'V', word:'Volcano',    emoji:'🌋', color:'#B71C1C' },
  { letter:'W', word:'Whale',      emoji:'🐳', color:'#0277BD' },
  { letter:'X', word:'X-Ray',      emoji:'🦴', color:'#455A64' },
  { letter:'Y', word:'Yak',        emoji:'🐂', color:'#5D4037' },
  { letter:'Z', word:'Zebra',      emoji:'🦓', color:'#37474F' },
];

export const ANIMALS = [
  { id:'cat',      name:'Cat',      emoji:'🐱', sound:'Meow',    home:'Home'   },
  { id:'dog',      name:'Dog',      emoji:'🐶', sound:'Woof',    home:'Home'   },
  { id:'cow',      name:'Cow',      emoji:'🐮', sound:'Moo',     home:'Farm'   },
  { id:'horse',    name:'Horse',    emoji:'🐴', sound:'Neigh',   home:'Farm'   },
  { id:'pig',      name:'Pig',      emoji:'🐷', sound:'Oink',    home:'Farm'   },
  { id:'sheep',    name:'Sheep',    emoji:'🐑', sound:'Baa',     home:'Farm'   },
  { id:'duck',     name:'Duck',     emoji:'🦆', sound:'Quack',   home:'Pond'   },
  { id:'chicken',  name:'Chicken',  emoji:'🐔', sound:'Cluck',   home:'Farm'   },
  { id:'frog',     name:'Frog',     emoji:'🐸', sound:'Ribbit',  home:'Pond'   },
  { id:'fish',     name:'Fish',     emoji:'🐟', sound:'Splash',  home:'Ocean'  },
  { id:'lion',     name:'Lion',     emoji:'🦁', sound:'Roar',    home:'Safari' },
  { id:'tiger',    name:'Tiger',    emoji:'🐯', sound:'Growl',   home:'Jungle' },
  { id:'elephant', name:'Elephant', emoji:'🐘', sound:'Trumpet', home:'Safari' },
  { id:'giraffe',  name:'Giraffe',  emoji:'🦒', sound:'Hum',     home:'Safari' },
  { id:'monkey',   name:'Monkey',   emoji:'🐒', sound:'Ooh Ooh', home:'Jungle' },
  { id:'penguin',  name:'Penguin',  emoji:'🐧', sound:'Squawk',  home:'Arctic' },
  { id:'bear',     name:'Bear',     emoji:'🐻', sound:'Growl',   home:'Forest' },
  { id:'rabbit',   name:'Rabbit',   emoji:'🐰', sound:'...',     home:'Forest' },
  { id:'fox',      name:'Fox',      emoji:'🦊', sound:'Bark',    home:'Forest' },
  { id:'owl',      name:'Owl',      emoji:'🦉', sound:'Hoot',    home:'Forest' },
];

export const SHAPES = [
  { id:'circle',    name:'Circle',    color:'#E53935' },
  { id:'square',    name:'Square',    color:'#1565C0' },
  { id:'triangle',  name:'Triangle',  color:'#F9A825' },
  { id:'star',      name:'Star',      color:'#7B1FA2' },
  { id:'heart',     name:'Heart',     color:'#E91E63' },
  { id:'diamond',   name:'Diamond',   color:'#0288D1' },
  { id:'rectangle', name:'Rectangle', color:'#2E7D32' },
  { id:'oval',      name:'Oval',      color:'#FF8F00' },
  { id:'pentagon',  name:'Pentagon',  color:'#5D4037' },
  { id:'hexagon',   name:'Hexagon',   color:'#455A64' },
  { id:'crescent',  name:'Crescent',  color:'#1A237E' },
  { id:'cross',     name:'Cross',     color:'#B71C1C' },
];

export const COLORS = [
  { id:'red',    name:'Red',    hex:'#E53935', light:'#FFCDD2', objects:[
    { emoji:'🍎', label:'Apple' }, { emoji:'🍓', label:'Strawberry' }, { emoji:'🌹', label:'Rose' },
    { emoji:'🍅', label:'Tomato' }, { emoji:'🚒', label:'Fire Truck' },
  ]},
  { id:'blue',   name:'Blue',   hex:'#1565C0', light:'#BBDEFB', objects:[
    { emoji:'🫐', label:'Blueberry' }, { emoji:'🔵', label:'Circle' }, { emoji:'🐟', label:'Fish' },
    { emoji:'💧', label:'Water Drop' }, { emoji:'🎽', label:'Shirt' },
  ]},
  { id:'yellow', name:'Yellow', hex:'#F9A825', light:'#FFF9C4', objects:[
    { emoji:'🌟', label:'Star' }, { emoji:'🍌', label:'Banana' }, { emoji:'☀️', label:'Sun' },
    { emoji:'🌻', label:'Sunflower' }, { emoji:'🍋', label:'Lemon' },
  ]},
  { id:'green',  name:'Green',  hex:'#2E7D32', light:'#C8E6C9', objects:[
    { emoji:'🐸', label:'Frog' }, { emoji:'🍃', label:'Leaf' }, { emoji:'🥦', label:'Broccoli' },
    { emoji:'🐢', label:'Turtle' }, { emoji:'🌵', label:'Cactus' },
  ]},
  { id:'orange', name:'Orange', hex:'#E65100', light:'#FFE0B2', objects:[
    { emoji:'🍊', label:'Orange' }, { emoji:'🎃', label:'Pumpkin' }, { emoji:'🦊', label:'Fox' },
    { emoji:'🥕', label:'Carrot' }, { emoji:'🍑', label:'Peach' },
  ]},
  { id:'purple', name:'Purple', hex:'#7B1FA2', light:'#E1BEE7', objects:[
    { emoji:'🍇', label:'Grapes' }, { emoji:'🟣', label:'Circle' }, { emoji:'🌂', label:'Umbrella' },
    { emoji:'🦄', label:'Unicorn' }, { emoji:'🫐', label:'Eggplant' },
  ]},
  { id:'pink',   name:'Pink',   hex:'#E91E63', light:'#FCE4EC', objects:[
    { emoji:'🌸', label:'Blossom' }, { emoji:'🦩', label:'Flamingo' }, { emoji:'🐷', label:'Pig' },
    { emoji:'🌷', label:'Tulip' }, { emoji:'🩰', label:'Ballet Shoe' },
  ]},
  { id:'brown',  name:'Brown',  hex:'#6D4C41', light:'#EFEBE9', objects:[
    { emoji:'🐻', label:'Bear' }, { emoji:'🍫', label:'Chocolate' }, { emoji:'🦔', label:'Hedgehog' },
    { emoji:'🌰', label:'Chestnut' }, { emoji:'🐕', label:'Dog' },
  ]},
  { id:'white',  name:'White',  hex:'#90A4AE', light:'#ECEFF1', objects:[
    { emoji:'☁️', label:'Cloud' }, { emoji:'🐑', label:'Sheep' }, { emoji:'❄️', label:'Snowflake' },
    { emoji:'🦢', label:'Swan' }, { emoji:'🌕', label:'Moon' },
  ]},
  { id:'black',  name:'Black',  hex:'#263238', light:'#CFD8DC', objects:[
    { emoji:'🐧', label:'Penguin' }, { emoji:'🕷️', label:'Spider' }, { emoji:'🐦‍⬛', label:'Crow' },
    { emoji:'🎱', label:'Ball' }, { emoji:'🦇', label:'Bat' },
  ]},
];

// 20-day activity rotation: letters + numbers + shapes featured each day
export const DAILY_PACKS = Array.from({ length: 20 }, (_, i) => {
  const day = i + 1;
  const aStart = (i * 2) % 26;
  const nStart = (i * 1) % 20;
  const shapeIdx = i % 12;
  const colorIdx = i % 10;
  const animalIdx = i % 20;
  return {
    day,
    letters: [ALPHABET[aStart].letter, ALPHABET[(aStart+1)%26].letter],
    number: nStart + 1,
    shape: SHAPES[shapeIdx].name,
    color: COLORS[colorIdx].name,
    animal: ANIMALS[animalIdx].name,
  };
});
