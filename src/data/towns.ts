// Town pages. Geography is limited to county and direction. Practice facts come from the shared site data.
export type Town = { slug: string; name: string; county: string; where: string; from: string; intro: string; note?: string };
export const towns: Town[] = [
  { slug: 'spencerport', name: 'Spencerport', county: 'Monroe County', where: 'east of Brockport', from: 'west',
    intro: 'Families in Spencerport and the town of Ogden are a short trip from our State Street office, where two dentists care for children, adults and grandparents under one roof.' },
  { slug: 'hamlin', name: 'Hamlin', county: 'Monroe County', where: 'north of Brockport', from: 'south',
    intro: 'Hamlin families have a family dentist close by. Our State Street office in Brockport offers everything from cleanings to dental implants in one place.' },
  { slug: 'hilton', name: 'Hilton', county: 'Monroe County', where: 'northeast of Brockport', from: 'southwest',
    intro: 'Patients from Hilton and the town of Parma come to our Brockport office for preventive, cosmetic and restorative dental care from one familiar team.' },
  { slug: 'kendall', name: 'Kendall', county: 'Orleans County', where: 'northwest of Brockport', from: 'southeast',
    intro: 'Kendall families have long been part of our practice. Our Brockport office provides complete dental care for every age.',
    note: 'kendall' },
  { slug: 'albion', name: 'Albion', county: 'Orleans County', where: 'west of Brockport', from: 'east',
    intro: 'Patients from Albion and across Orleans County visit our Brockport office for family dentistry, same-day crowns, implants and comfortable sedation options.' },
  { slug: 'holley', name: 'Holley', county: 'Orleans County', where: 'west of Brockport', from: 'east',
    intro: 'Our Holley office has merged with our Brockport location, so Holley patients now see the same team at 133 State Street in Brockport.' },
];
