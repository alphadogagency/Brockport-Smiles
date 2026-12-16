// Question pages ("AI landing pages"): indexable, linked from the site map and related pages, not in the main menu.
// Topics set by Kyle on December 10, 2026. Every practice fact here comes from the practice's own pages
// (services, payment, new patients, emergencies). No prices are stated because the practice publishes none.
import type { Faq } from './faqs';
export type Answer = {
  slug: string; heading: string; title: string; description: string; lead: string; answer: string;
  table?: { caption: string; cols: [string, string, string]; rows: [string, string, string][] };
  sections: { heading: string; html: string }[];
  faqs: Faq[]; faqHeading: string; related: [string, string][];
};
const PHONE = '(585) 637-6884';
const pay = 'We accept most dental insurance and submit claims on your behalf. Our office does not participate with Medicaid. Financing is available through CareCredit and Compassionate Finance, and we offer the Brockport Smiles in-house savings plan.';
const hoursLine = 'Monday 8:00 AM to 5:00 PM. Tuesday through Thursday 7:30 AM to 4:30 PM. Closed Friday through Sunday.';

export const answers: Answer[] = [
  {
    slug: 'all-on-4-vs-dentures',
    heading: 'All-on-4 Vs. Dentures',
    title: 'All-on-4 Vs. Dentures In Brockport, NY | Brockport Smiles',
    description: 'How All-on-4 implant teeth compare with full dentures and implant-supported dentures at Brockport Smiles in Brockport, NY. Call (585) 637-6884.',
    lead: 'Two ways to replace a full set of teeth, and how to decide between them with our dentists.',
    answer: 'Dentures are removable replacement teeth. All-on-4 is a full set of upper or lower replacement teeth supported by four dental implants, so the teeth stay securely in place. Brockport Smiles provides both, along with implant-supported dentures and All-on-6, at 133 State Street in Brockport, NY.',
    table: {
      caption: 'All-on-4 compared with full dentures',
      cols: ['', 'Full Dentures', 'All-on-4'],
      rows: [
        ['What It Is', 'A removable replacement for all of the upper or lower teeth.', 'A full set of upper or lower teeth supported by four strategically placed dental implants.'],
        ['Stability', 'Can slip. Dental implants can be added to secure a denture.', 'Held securely by the implants, so the teeth feel stable.'],
        ['Teeth On The First Day', 'Immediate full dentures are available, depending on your needs.', 'A working set of temporary teeth is placed the same day as the procedure.'],
        ['Who It Suits', 'Patients who have lost all of their teeth and want a removable option.', 'Patients who wear complete dentures now, or who are scheduled to have their remaining teeth removed.'],
        ['Surgery', 'None for the denture itself.', 'Implant placement, with sedation options for comfort.'],
      ],
    },
    sections: [
      { heading: 'When Dentures Are The Right Fit', html: '<p>We offer immediate full dentures and conventional full dentures, and removable partial dentures when only a few teeth are missing. A partial denture comes in and out with ease and is held in position with clasps. We work with you to find the most comfortable, functional and natural-looking option. <a href="/dental-care/dentures/">Read about our dentures</a>.</p>' },
      { heading: 'When All-on-4 Is The Right Fit', html: '<p>If you currently wear complete upper or lower dentures, or are scheduled to have your remaining teeth removed, you may be a candidate for All-on-4. Four implants support a full set of teeth, and you leave with a set of temporary teeth the same day. Your permanent teeth are placed once healing is complete. <a href="/services/all-on-4/">Read about All-on-4</a>.</p>' },
      { heading: 'The Options In Between', html: '<p>The choice is not only one or the other. <a href="/dental-care/dentures/">Implant-supported dentures</a> use dental implants to secure a denture so it does not slip. <a href="/services/all-on-6/">All-on-6</a> uses six implants per jaw for a fixed set of teeth that is cared for in much the same way as natural teeth. Our dentists explain which of these suits your mouth at a consultation.</p>' },
      { heading: 'Cost And Comfort', html: `<p>Before any treatment begins, we review your options and the costs with you. ${pay} If dental visits make you anxious, we are certified in oral sedation and nitrous oxide sedation. <a href="/about-us/payment/">See payment options</a> or <a href="/dental-care/sedation-dentistry/">read about sedation</a>.</p>` },
    ],
    faqHeading: 'Questions About All-on-4 And Dentures',
    faqs: [
      ['Is All-on-4 Better Than Dentures?', 'It depends on your goals and your mouth. Dentures are removable. All-on-4 teeth are supported by four dental implants and stay securely in place. Our dentists review both with you at a consultation.'],
      ['Can I Switch From Dentures To All-on-4?', 'If you currently wear complete upper or lower dentures, you may be a candidate for All-on-4. We offer complimentary implant consultations and evaluations to see if the treatment is right for you.'],
      ['Will I Go Without Teeth During All-on-4 Treatment?', 'No. A working set of temporary teeth is placed the same day as your procedure. Your permanent teeth are placed once healing is complete.'],
      ['Can Implants Hold My Existing Style Of Denture?', 'Yes. Implant-supported dentures use dental implants to secure a denture so it does not slip when you eat or speak.'],
      ['Do You Accept Insurance For Dentures Or Implants?', pay],
    ],
    related: [['All-on-4', '/services/all-on-4/'], ['All-on-6', '/services/all-on-6/'], ['Dentures', '/dental-care/dentures/'], ['Dental Implants', '/dental-care/dental-implants/']],
  },
  {
    slug: 'full-mouth-dental-implants-cost-rochester-ny',
    heading: 'What Full Mouth Dental Implants Cost Near Rochester, NY',
    title: 'Full Mouth Dental Implants Cost Near Rochester, NY | Brockport Smiles',
    description: 'What affects the cost of full mouth dental implants, and how Brockport Smiles in Brockport, NY helps with insurance, financing and a savings plan. Call (585) 637-6884.',
    lead: 'What shapes the cost of a full set of implant teeth, and the ways our office helps you plan for it.',
    answer: 'There is no single price for full mouth dental implants. The cost depends on the number of implants needed and the type of implants used. At Brockport Smiles in Brockport, NY, in Monroe County west of Rochester, we offer complimentary implant consultations and review your options and the costs with you before any treatment begins.',
    sections: [
      { heading: 'What Affects The Cost', html: '<ul><li><strong>The number of implants.</strong> <a href="/services/all-on-4/">All-on-4</a> supports a full set of upper or lower teeth on four implants. <a href="/services/all-on-6/">All-on-6</a> uses six implants per jaw.</li><li><strong>The type of implants and teeth.</strong> A fixed set of teeth and an <a href="/dental-care/dentures/">implant-supported denture</a> are different treatments.</li><li><strong>One jaw or both.</strong> Treatment can replace the upper teeth, the lower teeth or both.</li><li><strong>Care needed first.</strong> Some patients need teeth removed or other care before implants. All-on-6 may reduce the need for preliminary bone grafting.</li></ul>' },
      { heading: 'How We Help You Pay For Care', html: `<p>${pay}</p><ul><li>Where insurance is involved, we can estimate in advance how much your plan may cover and what your portion would be. A check of your benefits is complimentary.</li><li><a href="/about-us/payment/">Payment plans and financing</a> are available through CareCredit and Compassionate Finance.</li><li>The <a href="/savings-plan/">Brockport Smiles savings plan</a> is open to patients without insurance, and to some patients whose coverage is limited.</li></ul>` },
      { heading: 'Getting A Real Number', html: '<p>The only accurate price is one based on your own mouth. At a complimentary implant consultation, one of our dentists evaluates whether implants are right for you, explains the options and reviews the costs so you can make an informed decision. <a href="/contact/appointment-form/">Request a consultation</a> or call <a href="tel:+15856376884">(585) 637-6884</a>.</p>' },
    ],
    faqHeading: 'Questions About Implant Costs',
    faqs: [
      ['How Much Do Full Mouth Dental Implants Cost?', 'The cost depends on the number of implants needed and the type of implants used, so it differs from patient to patient. We review your options and the costs with you before any treatment begins.'],
      ['Is The Implant Consultation Free?', 'Yes. We offer complimentary consultations and evaluations to see if dental implants are right for you.'],
      ['Does Dental Insurance Cover Dental Implants?', 'Each plan uses different percentages, deductibles and maximums. We can estimate in advance how much your insurance may cover and your portion of the treatment. Our office does not participate with Medicaid.'],
      ['Do You Offer Financing For Dental Implants?', 'Yes. Payment plans and financing are available through CareCredit and Compassionate Finance, and we offer the Brockport Smiles in-house savings plan.'],
      ['How Far Is Brockport Smiles From Rochester?', 'Our office is at 133 State Street in Brockport, NY, in Monroe County west of Rochester.'],
    ],
    related: [['Dental Implants', '/dental-care/dental-implants/'], ['All-on-4', '/services/all-on-4/'], ['All-on-6', '/services/all-on-6/'], ['Payment Options', '/about-us/payment/'], ['Savings Plan', '/savings-plan/']],
  },
  {
    slug: 'veneers-vs-invisalign',
    heading: 'Veneers Vs. Invisalign For A Smile Makeover',
    title: 'Veneers Vs. Invisalign For A Smile Makeover | Brockport Smiles',
    description: 'How porcelain veneers and Invisalign compare for a smile makeover at Brockport Smiles in Brockport, NY, and when the two are combined. Call (585) 637-6884.',
    lead: 'One changes how your teeth look. The other changes where they sit. Many makeovers use both.',
    answer: 'Veneers are thin, custom-made porcelain shells bonded to the front of the teeth to change their color, shape, size or length. Invisalign straightens the teeth themselves with clear, removable aligners. Brockport Smiles in Brockport, NY provides both, and a smile makeover can combine them.',
    table: {
      caption: 'Veneers compared with Invisalign',
      cols: ['', 'Veneers', 'Invisalign'],
      rows: [
        ['What It Changes', 'The color, shape, size and length of the teeth.', 'The position of the teeth.'],
        ['How It Works', 'Porcelain shells are bonded to the front surface of the teeth.', 'A series of clear, removable aligners moves the teeth.'],
        ['Good For', 'Gaps, and stained, misshaped or crooked-looking teeth.', 'Crowding, spacing, crossbite, overbite and underbite.'],
        ['Your Natural Teeth', 'Covered by the veneer, with minimal preparation.', 'Kept as they are and moved into place.'],
        ['How It Looks', 'Nearly impossible to tell from a natural tooth.', 'Aligners are virtually invisible while you wear them.'],
        ['First Step', 'A <a href="/dental-care/trial-smile/">Trial Smile</a> lets you preview the result before treatment.', 'A free smile assessment shows whether it is the right choice.'],
      ],
    },
    sections: [
      { heading: 'When Veneers Make Sense', html: '<p>Veneers suit patients who want to change the color, shape or size of their teeth, or cover gaps and staining. We craft veneers in our office using modern dental technology, and they resist coffee, tea and smoke stains. <a href="/improve/veneers/">Read about veneers</a>.</p>' },
      { heading: 'When Invisalign Makes Sense', html: '<p>Invisalign suits patients whose teeth are crowded, spaced or out of line. The aligners are removable, so you can eat what you like and clean your teeth normally. Brockport Smiles is a Gold Invisalign Provider. <a href="/improve/invisalign/">Read about Invisalign</a>.</p>' },
      { heading: 'Using Both In One Makeover', html: '<p>A <a href="/improve/smile-makeovers/">smile makeover</a> can combine several cosmetic and restorative treatments. We start with a comprehensive exam and take into account your facial structure, oral health, budget and goals before recommending a plan.</p>' },
      { heading: 'Cost', html: `<p>The cost of Invisalign is comparable to traditional braces, and some insurance plans and FSA accounts can help cover treatment. For any makeover, we review your options and the costs with you before treatment begins. ${pay}</p>` },
    ],
    faqHeading: 'Questions About Veneers And Invisalign',
    faqs: [
      ['Should I Get Veneers Or Invisalign?', 'Veneers change the color, shape and size of teeth. Invisalign moves teeth into a straighter position. The right choice depends on what you want to change, and our dentists review both with you after an exam.'],
      ['Can Veneers Fix Crooked Teeth?', 'Veneers can cover teeth that look crooked or misshaped and can close gaps. Invisalign treats crowding, spacing, crossbite, overbite and underbite by moving the teeth.'],
      ['Can I See My New Smile Before I Commit?', 'Yes. With Trial Smile, we design a preview of your new smile so you can see it and give feedback before treatment begins.'],
      ['Can I Have Invisalign And Veneers Together?', 'Yes. A smile makeover can combine several cosmetic and restorative treatments to improve one or several aspects of your teeth.'],
      ['Does Insurance Cover Invisalign?', 'Some insurance plans and FSA accounts can help cover Invisalign treatment. We also offer payment plans and financing options. Our office does not participate with Medicaid.'],
    ],
    related: [['Veneers', '/improve/veneers/'], ['Invisalign', '/improve/invisalign/'], ['Smile Makeovers', '/improve/smile-makeovers/'], ['Trial Smile', '/dental-care/trial-smile/'], ['Cosmetic Dentistry', '/dental-care/cosmetic-dentistry/']],
  },
  {
    slug: 'dentist-accepting-new-patients-brockport-ny',
    heading: 'Dentist Accepting New Patients In Brockport, NY',
    title: 'Dentist Accepting New Patients In Brockport, NY | Brockport Smiles',
    description: 'Brockport Smiles is accepting new patients at 133 State Street in Brockport, NY. Most dental insurance accepted. The office does not participate with Medicaid. Call (585) 637-6884.',
    lead: 'Yes, we are welcoming new patients. Here is what to know about insurance and your first visit.',
    answer: 'Yes. Brockport Smiles is accepting new patients, children and adults, at 133 State Street in Brockport, NY. We accept most dental insurance and submit claims on your behalf. Our office does not participate with Medicaid. Call (585) 637-6884 or request an appointment online.',
    sections: [
      { heading: 'Insurance And Medicaid', html: '<p>We accept most dental insurance and work with your provider by submitting claims on your behalf. Our office does not participate with Medicaid. We can estimate in advance how much your insurance may cover, and a check of your benefits is complimentary. <a href="/about-us/payment/">See payment and insurance information</a>.</p>' },
      { heading: 'If You Do Not Have Insurance', html: '<p>The <a href="/savings-plan/">Brockport Smiles savings plan</a> is our in-house plan for patients without insurance. Payment plans and financing are also available through CareCredit and Compassionate Finance.</p>' },
      { heading: 'What Happens At Your First Visit', html: '<ol><li>We review your health history and take dental x-rays.</li><li>A dental hygienist cleans your teeth.</li><li>One of our dentists examines your teeth and answers your questions.</li></ol><p>It is a get-acquainted visit, so please share any dental problems you are having. You can <a href="/about-us/forms/">complete your patient forms</a> ahead of time. <a href="/about-us/new-patients/">Read more about your first visit</a>.</p>' },
      { heading: 'If It Has Been A While', html: '<p>Our office is a no judgment zone. If anxiety has kept you away, we take the time to find solutions, and we offer <a href="/dental-care/sedation-dentistry/">sedation dentistry</a> so you can get the care you need comfortably.</p>' },
    ],
    faqHeading: 'Questions From New Patients',
    faqs: [
      ['Is Brockport Smiles Accepting New Patients?', `Yes. New patients of all ages are welcome. Call ${PHONE} or request an appointment online.`],
      ['Does Brockport Smiles Accept Medicaid?', 'No. Our office does not participate with Medicaid. We accept most other dental insurance and offer an in-house savings plan and financing options.'],
      ['Which Dental Insurance Do You Accept?', 'We accept most dental insurance and submit claims on your behalf. Contact our office for a complimentary check of your benefits.'],
      ['What Are Your Office Hours?', hoursLine],
      ['Who Are The Dentists?', 'Dr. Maxwell Thaney and Dr. Lindsey Barber care for patients of all ages.'],
      ['Do You See Children?', 'Yes. We care for children and adults.'],
    ],
    related: [['New Patients', '/about-us/new-patients/'], ['Patient Forms', '/about-us/forms/'], ['Payment Options', '/about-us/payment/'], ['Savings Plan', '/savings-plan/'], ['Meet The Doctors', '/staff/']],
  },
  {
    slug: 'emergency-dentist-brockport-ny',
    heading: 'Same-Day And Emergency Dental Care In Brockport, NY',
    title: 'Same-Day And Emergency Dental Care In Brockport, NY | Brockport Smiles',
    description: 'Dental emergency in Brockport, NY? Call Brockport Smiles at (585) 637-6884. We plan each day to work in unplanned emergency care. 133 State Street.',
    lead: 'If you are hurting, call us. We plan every day with room for patients who need to be seen right away.',
    answer: 'For a dental emergency in Brockport, NY, call Brockport Smiles at (585) 637-6884. We set up our schedule each day so we can accommodate unplanned emergency care, and we will work you in. The office is at 133 State Street in Brockport.',
    sections: [
      { heading: 'When To Call', html: `<p>Call <a href="tel:+15856376884">${PHONE}</a> during office hours. ${hoursLine} For a life-threatening emergency, call 911.</p>` },
      { heading: 'What To Do Until You Are Seen', html: '<ul><li><strong>Knocked-out tooth.</strong> Keep an adult tooth moist at all times. If you can, place it back in the socket without touching the root. If not, place it in milk or a tooth preservation product with the ADA Seal of Acceptance, then call us right away.</li><li><strong>Cracked tooth.</strong> Rinse your mouth with warm water and put a cold compress on your face to keep swelling down. Call us as soon as possible.</li><li><strong>Toothache.</strong> Rinse your mouth with warm water and gently floss to remove any food caught between your teeth. Call us as soon as you can.</li></ul><p><a href="/dental-care/dental-emergencies/">Read more about emergency dental care</a>.</p>' },
      { heading: 'Same-Day Treatment', html: '<p>With CEREC technology, we can restore a tooth with a crown in a single appointment instead of several visits. <a href="/dental-care/one-visit-dentistry/">Read about one visit dentistry</a>. If you are anxious, we are certified in oral sedation and nitrous oxide sedation. <a href="/dental-care/sedation-dentistry/">Read about sedation</a>.</p>' },
      { heading: 'After Your Emergency Visit', html: '<p>Once you are comfortable, we help you get into a pattern of regular preventive care so you can avoid further emergency visits.</p>' },
    ],
    faqHeading: 'Questions About Emergency Dental Care',
    faqs: [
      ['Can I Be Seen The Same Day For A Dental Emergency?', `Call ${PHONE}. We set up our schedule each day to accommodate unplanned emergency care and will work you into our schedule.`],
      ['Do You See New Patients For Emergencies?', `Yes. New patients can call ${PHONE} or request an appointment online.`],
      ['What Should I Do If A Tooth Is Knocked Out?', 'Keep the tooth moist at all times. Try placing it back in the socket without touching the root, or place it in milk, and contact our office right away.'],
      ['Can I Get A Crown In One Day?', 'With CEREC technology, we can restore your smile in a single appointment.'],
      ['Do You Accept Insurance For Emergency Visits?', pay],
    ],
    related: [['Dental Emergencies', '/dental-care/dental-emergencies/'], ['One Visit Dentistry', '/dental-care/one-visit-dentistry/'], ['Sedation Dentistry', '/dental-care/sedation-dentistry/'], ['Directions', '/directions/']],
  },
];
