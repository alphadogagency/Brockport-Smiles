// Pages written for the new site that never existed on the old one. Kept apart from pages.json,
// which is generated from the old site, so a fresh migration run cannot drop them.
// Curodont (December 22, 2026): the practice told us it now offers Curodont. Product statements
// restate the maker's own published descriptions (vVARDIS). No prices, ages, staff roles or result claims.
import type { LegacyPage } from '../lib/content';

const curodont = `<h2>Drill-Free Care For Early Cavities</h2><p>Brockport Smiles now offers Curodont®, a treatment for early-stage cavities that does not use a drill or a needle. When tooth decay is found early, before a hole has formed in the tooth, Curodont can treat the spot and help preserve your natural tooth structure.</p><h3>How Curodont Works</h3><p>Curodont® Repair Fluoride Plus is a liquid that is applied to the tooth here in our office. According to its maker, vVARDIS, the fluoride moves below the surface of the tooth and works with the calcium and phosphate already in your saliva to rebuild mineral through the early cavity over the following weeks.</p><h3>What To Expect At Your Visit</h3><ul><li>We clean and prepare the tooth.</li><li>The liquid is applied to the spot with a small sponge. The maker describes an application that takes as little as three minutes.</li><li>No drilling and no injections are involved.</li><li>Afterward, do not eat, drink or rinse for 30 minutes.</li></ul><h3>Is Curodont Right For You?</h3><p>Curodont is made for early decay, such as white spots on a tooth or early cavities between teeth that show up on an X-ray. A cavity that has already formed a hole still needs a filling or another restoration. Results vary from person to person, and an exam is the only way to know which treatment fits your tooth.</p><p>Early cavities are found at regular check-ups, which is one more reason to keep up with your <a href="/dental-care/familygeneral-dentistry/">cleanings and exams</a>.</p>`;

export const addedPages: Record<string, LegacyPage> = {
  '/dental-care/curodont/': {
    path: '/dental-care/curodont/',
    title: 'Curodont Drill-Free Cavity Treatment in Brockport, NY | Brockport Smiles',
    description: 'Brockport Smiles offers Curodont, a drill-free, needle-free treatment for early-stage cavities in Brockport, NY. Request an appointment to see if it is right for you.',
    robots: 'index, follow',
    h1: 'Curodont®',
    html: curodont,
    words: curodont.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length,
    hasForm: false,
  },
};
