const entries = [
 ['collectagain','Collect Again','The collectibles marketplace for collectors, traders, and fans across generations.'],
 ['tradebowl','Tradebowl','A trading and competition platform for collectors, players, and fandom communities.'],
 ['the-daddy-stores','The Daddy Stores','A retail destination for dads and the families they love.'],
 ['sibz','Sibz','Creating original characters, stories, brands, and worlds.'],
 ['wee-workers','Wee Workers','Tools, toys, and learning experiences that build skills and creativity.'],
 ['beautiful-repair','Beautiful Repair','Restoring people, homes, and communities through practical care.'],
 ['handsy','Handsy','Practical projects, instruction, and help for everyday hands-on work.'],
 ['dumppass','DumpPass','Simplifying municipal waste programs, resident dump passes, and community cleanups.'],
];
const placeholder = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
export const ventures = entries.map(([slug,name,description])=>({slug,name,description,logo:`/images/brand-logos/${slug}.webp`,overview:[placeholder,placeholder],mission:placeholder,status:'Coming Soon',website:null,image:null}));
export const cleave = {slug:'cleave',name:'Cleave',description:'A platform for building meaningful relationships.',logo:'/images/venture-cleave-logo.webp',overview:[placeholder],mission:placeholder,status:'Coming Soon',website:null,image:null};
export const allVentures=[...ventures,cleave];
