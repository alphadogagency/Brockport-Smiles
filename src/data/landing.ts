// Ad landing pages (/ppc/*). Each campaign has its own tracked phone number: change it here and the whole page follows.
export type Phone = { tel: string; display: string };
const shared: Phone = { tel: 'tel:+15852995488', display: '(585) 299-5488' };
export const phones: Record<'implants' | 'invisalign' | 'cosmetic' | 'fullArch', Phone> = {
  implants: shared,
  invisalign: shared,
  cosmetic: shared,
  fullArch: shared,
};
export const GTM_ID = 'GTM-WM3V4GZN';
export const CONSENT_KEY = 'brockport-smiles-cookie-preference-v1';
export const HOURS_LINE = 'Mon 8am-5pm | Tue-Thu 7:30am-4:30pm';
export const ADDRESS_LINE = '133 State Street, Brockport, NY 14420';

// Word for word from the practice's Google reviews, including the patients' own spelling. Do not edit, shorten or combine.
export const googleReviews: Record<string, string> = {
  'Katt': 'I have only had a good experience with Brockport Smiles. The people here are phenomenal! Friendly, kind, understanding, and Dr. Thaney is excellent at explaining everything in a chill, non-judgemental and non-patronising way. They make me feel more at home here than Ive ever felt at a dentist office ever.',
  'Andrea R.': 'I used to get such bad anxiety about going to the dentist. Every time I go I have the best experience. Kristina usually does my 6 month cleanings and she remembers the littlest details, it makes me feel comfortable and excited to go! Love it here!! 10/10 especially the new location it is super accommodating!',
  'Janine C.': "Wow! Just had my first appointment to establish dental care at Brockport Smiles. From the moment Sara greeted me at the front desk I felt instantly at ease and welcome. Sam, my hygienist, was amazing at explaining everything that we had to accomplish all while doing it with a smile, and made me feel so comfortable and cared for. Dr. Barber spent time getting to know me and my goals of care. This was an exceptional experience! If I worked in this field, Brockport Smiles would be a place I would love to work at. I can't thank them enough.",
  'Shelley M.': 'Terrific staff! The staff is always helpful, patient and listen to your concerns. They make sure you are comfortable while doing any procedure. Beautiful new office as well.',
};
