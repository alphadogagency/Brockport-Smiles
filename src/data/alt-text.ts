// Descriptions for carried-over images that arrived without one. Keyed by image address.
// No patient names here: testimonial videos are described without the patient's first name.
const office = {
  treatmentRoom: 'A treatment room with a dental chair at the Brockport Smiles State Street office',
  frontDesk: 'The front desk and hallway at the Brockport Smiles State Street office',
  team: 'The Brockport Smiles team standing together outdoors',
  welcome: 'The welcome room with a stone fireplace at the Brockport Smiles State Street office',
  treatmentRoom2: 'A treatment room beside a window at the Brockport Smiles State Street office',
  building: 'The Brockport Smiles building and entrance at 133 State Street',
};
const foodDrive = 'Canned and boxed food collected at the Brockport Smiles office for a food drive';
const backpacks = 'Backpacks collected at Brockport Smiles for a back-to-school program';
const artFestival = 'Brockport Smiles team members at their table at the Brockport Art Festival';
const iceCream = 'Patients lined up at an ice cream truck outside the Brockport Smiles office';
const suction = 'A team member tries a dental suction device used for safer care during the pandemic';

export const altText: Record<string, string> = {
  '/images/state-street-treatment-room.webp': office.treatmentRoom,
  '/images/state-street-front-desk.webp': office.frontDesk,
  '/images/brockport-smiles-team.webp': office.team,
  '/images/state-street-welcome.webp': office.welcome,
  '/images/state-street-treatment-room-2.webp': office.treatmentRoom2,
  '/images/state-street-building.webp': office.building,
  '/images/blog/blog-uq2gn0wvgo7dfbwa.jpeg': 'The Brockport Smiles building seen from the parking lot',
  '/images/blog/blog-qd6hhzma8uhhwgpp.jpeg': 'Brockport Smiles Tailgate Giveaway graphic showing football fan prizes',
  '/images/blog/blog-ccqzqlxbr62itbeg.jpeg': 'Brockport Smiles Tailgate Giveaway graphic showing a grill and football fan prizes',
  '/images/blog/pashboursmv1gluq.jpeg': foodDrive,
  '/images/blog/blog-xcn5hobinymgreoy.jpeg': backpacks,
  '/images/blog/blog-hpqn5rlmhbpk4oty.jpeg': artFestival,
  '/images/blog/blog-hzybjfzlgpllumze.jpeg': 'Graphic reading CEREC Crowns For People With Limited PTO At Brockport Smiles',
  '/images/blog/blog-wonxulzulw0ipd6k.jpeg': 'People dressed as an elf and Santa Claus sitting at a table in the office',
  '/images/blog/blog-2vqedlyaxwdw4coy.jpeg': suction,
  '/images/blog/blog-icjtd7zbd9udamqm.jpeg': iceCream,
  '/images/blog/blog-i9thjeuokf8uonii.jpeg': 'Graphic reading Your Journey To A Beautiful Smile with the Brockport Smiles logo',
  '/images/blog/0quzru3.png': 'Tailgate Giveaway graphic showing a prize table and a football player cutout',
  '/images/blog/kiw52zx.jpg': 'Tailgate Giveaway graphic showing a cooler and fan gear, with entries open September 6 to October 31',
  '/images/blog/img.jpg': 'Water bottles labeled Brockport Art Festival on a table',
  '/images/blog/28vmjwk.jpg': 'Dr. Thaney and team members at a mouthguard sign-up table outside the office',
  '/images/blog/iggabwe.jpg': 'A team member stands beside a student athlete in a dental chair',
  '/images/blog/8a7j5ac.jpg': 'A team member fits a mouthguard for a student athlete in a dental chair',
  '/images/blog/klmxkdo.jpg': 'Flyer announcing that Brockport Smiles turns 10 and welcomes Dr. Lindsey Barber, with local business coupons',
  '/images/blog/carecredit-button-pmp-280x100-c-v1.png': 'CareCredit Pay Now',
  '/custom/images/tabs/ice-cream.jpg': iceCream,
  '/custom/images/tabs/elf.jpg': 'A person dressed as an elf with a group of young hockey players',
  '/custom/images/tabs/comedy.jpg': "Invitation graphic for Dr. Thaney's 40th Birthday Bash comedy night",
  '/custom/images/tabs/movie.jpg': 'Invitation graphic for a Brockport Smiles patient appreciation movie night',
  '/custom/images/tabs/health.jpg': suction,
  '/custom/images/blog1.jpg': foodDrive,
  '/custom/images/blog2.jpg': backpacks,
  '/custom/images/blog3.jpg': artFestival,
  '/custom/images/tabs/kinder.jpg': 'Team members teaching a classroom of young students about dental health',
  '/custom/images/tabs/arms.jpg': 'A gym full of elementary students raising their arms during a school visit',
  '/custom/images/tabs/sport3.jpg': 'Dr. Thaney with a student athlete in a treatment room',
  '/custom/images/tabs/sport1.jpg': 'A team member with a student athlete in a dental chair',
  '/custom/images/tabs/sport2.jpg': 'Dr. Thaney and a team member with a student athlete',
  '/custom/images/tabs/candy.jpg': 'A team member holding cash beside a man with a bucket of candy at the candy buyback',
  '/custom/images/tabs/wine.jpg': 'Four team members in black dresses and hats at a community gala',
  '/custom/images/services/trialsmile3.jpg': 'A dental team member in a mask and a patient looking at a preview together',
  '/custom/images/services/trialsmile1.jpg': 'A smiling patient in a dental chair looking at a tablet held by a dentist',
  '/custom/images/services/trialsmile4.jpg': 'A patient smiling at her reflection in a hand mirror',
  '/custom/images/invisalign.png': 'Gold Plus Invisalign Provider 2019 badge',
  '/custom/images/team-wo-bg.png': 'The Brockport Smiles team in blue scrubs',
};

const videoTitles: Record<string, string> = {
  '7TotH-SNW0M': 'Making Mouthguards at Brockport Smiles',
  FUG3MsYUZf8: 'What Is Sedation Dentistry?',
  FcD2NktsV7Q: 'Brockport Smiles Sportsguard',
  Fwtw77GhBqg: 'Wearing Invisalign Aligners',
  NOMPwSjRgrQ: 'Dental Implants',
  SDUwekHAtFs: 'Invisalign Treatment Time',
  bTzkM6BE41s: 'CEREC Dental Restorations',
  'd-f2GJiTBHA': 'Invisalign Explained',
  eWlIxJURXdc: 'Getting Started With Invisalign',
  g6BFQjRtFXU: 'Invisalign Cost',
  'h-3Ji3cTmY8': 'Benefits of Sedation Dentistry',
  'v-w79g-BeuA': 'Join the Brockport Smiles Team',
};
// Every other embedded video is a patient testimonial.
export const videoAlt = (id: string) => `Video preview: ${videoTitles[id] ?? 'Brockport Smiles patient testimonial'}`;

/** Fill in the description on any image that has none and is listed above. */
export const describeImages = (html: string) =>
  html.replace(/<img\b[^>]*\balt=""[^>]*>/g, tag => {
    const text = altText[tag.match(/\bsrc="([^"]+)"/)?.[1] ?? ''];
    return text ? tag.replace('alt=""', `alt="${text.replace(/"/g, '&quot;')}"`) : tag;
  });
