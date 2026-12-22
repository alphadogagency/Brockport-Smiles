// Questions and answers for service pages. Every answer restates what the practice already says on that page
// or on its payment, new-patient and technology pages. Nothing here adds a new claim, price or credential.
export type Faq = [question: string, answer: string];
const consult = 'Call (585) 637-6884 or request an appointment online and our team will find a time that works for you.';
const cost = 'We review your options and the costs with you before any treatment begins. We accept most dental insurance, submit claims on your behalf, and offer financing through CareCredit and Compassionate Finance, plus our in-house savings plan. Our office does not participate with Medicaid.';
const anxious = 'Yes. We offer nitrous oxide and oral conscious sedation, and every sedated patient is monitored throughout the visit. Tell us how you feel about dental care and we will plan around it, without judgment.';

export const faqs: Record<string, Faq[]> = {
  // Curodont answers restate the maker's published descriptions (vVARDIS) and the practice's note that it now offers the treatment.
  '/dental-care/curodont/': [
    ['What Is Curodont?', 'Curodont is a drill-free, needle-free treatment for early-stage cavities. A liquid is applied to the tooth in our office to treat early decay before a filling is needed.'],
    ['Does Curodont Use A Drill Or A Needle?', 'No. The maker describes Curodont as a drill-free and needle-free treatment. The liquid is applied to the tooth with a small sponge.'],
    ['Can Curodont Treat Any Cavity?', 'No. Curodont is made for early decay, such as white spots or early cavities seen on an X-ray. A cavity that has already formed a hole still needs a filling or another restoration.'],
    ['How Long Does Curodont Take?', 'The maker describes an application that takes as little as three minutes. Your visit also includes the exam and preparing the tooth.'],
    ['What Should I Do After Curodont Treatment?', 'Do not eat, drink or rinse for 30 minutes afterward. Then keep up your normal brushing and flossing.'],
    ['How Do I Find Out If Curodont Is Right For Me?', `An exam is the only way to know. ${consult}`],
  ],
  '/dental-care/familygeneral-dentistry/': [
    ['Do You See Both Children And Adults?', 'Yes. Brockport Smiles provides dental care for every member of the family, adults and children alike, at our office at 133 State Street in Brockport.'],
    ['What Happens At A Dental Check-Up?', 'A check-up includes a professional cleaning, a dental exam and digital imaging when needed. We take time to listen to your concerns, assess your teeth and gums, and help you make informed decisions about your care.'],
    ['Why Are Regular Check-Ups Important?', 'Prevention is the best way to protect your teeth and gums. Good care at home plus regular cleanings and exams helps us find problems while they are small, and keeps your breath fresh and your smile healthy.'],
    ['How Do I Become A New Patient?', consult],
  ],
  '/dental-care/dental-implants/': [
    ['What Is A Dental Implant?', 'A dental implant replaces a missing tooth with three parts: a titanium post that acts like the tooth root, an abutment that connects the pieces, and a dental crown that replaces the visible tooth.'],
    ['Am I A Candidate For Dental Implants?', 'Most people who are healthy enough for a tooth extraction are likely candidates. We offer complimentary consultations and evaluations to see whether implants are right for you.'],
    ['What Do Dental Implants Cost?', 'Cost depends on how many implants you need and the type of implant. ' + cost],
    ['What If I Am Missing All Of My Teeth?', 'Implants can also support a full set of teeth. We offer implant supported dentures and the All-on-4 and All-on-6 full-arch treatments, and we will help you compare them at your consultation.'],
    ['Can I Be Sedated For Implant Treatment?', anxious],
  ],
  '/services/all-on-6/': [
    ['What Is All-On-6?', 'All-on-6 replaces a full upper or lower set of teeth with fixed replacement teeth supported by six strategically placed dental implants in that jaw.'],
    ['How Is All-On-6 Different From Dentures?', 'Conventional dentures are removable. All-on-6 teeth are fixed in place, so there are no denture adhesives and you do not take them out to clean them. You care for them much like natural teeth.'],
    ['Will I Have Teeth Right Away?', 'Temporary teeth can often be placed right away. The permanent set follows within a few months, once the implants have fully integrated with the surrounding bone.'],
    ['How Do I Know Which Full-Arch Option Fits Me?', 'The right choice depends on your mouth, your health and your goals. We will examine you and walk through All-on-4, All-on-6 and implant supported dentures together. ' + consult],
  ],
  '/dental-care/dentures/': [
    ['What Kinds Of Dentures Do You Offer?', 'We offer full dentures, both immediate and conventional, removable partial dentures held in place with clasps, and implant supported dentures.'],
    ['Can Dental Implants Keep My Denture From Slipping?', 'Yes. Dental implants can secure a denture and improve its fit, so you can eat and speak with confidence without worrying about it moving.'],
    ['What If I Am Only Missing A Few Teeth?', 'A removable partial denture may be a good fit. It comes in and out easily and is held in position with clasps. We will also explain other options, such as bridges and implants.'],
    ['How Do I Get Started?', consult],
  ],
  '/dental-care/one-visit-dentistry/': [
    ['What Is CEREC One-Visit Dentistry?', 'CEREC is digital CAD/CAM technology that lets us design, create and place a custom ceramic restoration in our office, without messy impressions, a temporary crown or a second appointment.'],
    ['How Long Does A Same-Day Crown Take?', 'We can design, create and place a custom restoration in about two hours while you wait in the dental chair.'],
    ['What Can CEREC Be Used For?', 'We use CEREC for crowns, fillings, inlays and onlays, veneers, and the crowns and abutments that complete dental implants. Its digital impressions also support Invisalign treatment planning.'],
    ['Will A Same-Day Crown Look Natural?', 'Yes. CEREC restorations are tooth-colored and made from high quality ceramic, so they are natural-looking and long-lasting.'],
  ],
  '/dental-care/crowns-bridges/': [
    ['When Is A Dental Crown Needed?', 'A crown strengthens a damaged or badly decayed tooth. It can also improve a tooth’s appearance, shape or alignment.'],
    ['Can I Get A Crown In One Appointment?', 'Yes. With CEREC technology we create and place custom crowns in a single visit, with no temporary crown and no second appointment.'],
    ['What Is A Dental Bridge?', 'A bridge is a replacement tooth or teeth that fill the space left by one or more missing teeth, literally bridging the gap.'],
    ['What Are Your Crowns And Bridges Made Of?', 'Our CEREC restorations use high quality ceramic, chosen to complement your natural smile and to last.'],
  ],
  '/improve/restorative-care/': [
    ['What Is Restorative Dentistry?', 'Restorative dentistry replaces missing teeth or repairs teeth that are damaged, decayed or broken. It often overlaps with cosmetic care that improves how your smile looks.'],
    ['Which Restorative Treatments Do You Offer?', 'We offer fillings, inlays and onlays, dental crowns, dental bridges and dental implants. Many restorations can be made in our office in one visit with CEREC.'],
    ['Can I Have Several Treatments Done In One Visit?', 'Often, yes. With sedation dentistry, many patients complete care they have put off for years in as little as one or two comfortable visits.'],
    ['How Do I Pay For Restorative Care?', cost],
  ],
  '/dental-care/cosmetic-dentistry/': [
    ['What Can Cosmetic Dentistry Fix?', 'Cosmetic care can help with chipped, discolored, crooked or missing teeth. We aim to improve the health, function and beauty of your smile together.'],
    ['Which Cosmetic Treatments Do You Offer?', 'Our cosmetic care includes veneers, teeth whitening, Invisalign, dental crowns, dental implants, dental bonding and complete smile makeovers.'],
    ['Can I See Results Before I Commit?', 'You can view our before and after gallery, and our Trial Smile experience lets you preview your new smile before treatment begins.'],
    ['How Do I Start?', 'Start with a consultation to talk through what you would like to change. ' + consult],
  ],
  '/improve/veneers/': [
    ['What Are Dental Veneers?', 'Veneers are wafer-thin, custom-made porcelain shells bonded to the front of your teeth to change their color, shape, size or length.'],
    ['What Can Veneers Correct?', 'Veneers are a good option for teeth that are misaligned, or when you want to change tooth shape, size or color.'],
    ['Do Veneers Stain?', 'Veneers are made from high quality modern materials that resist coffee and tea stains and cigarette smoke.'],
    ['Can I Preview My Veneers First?', 'Yes. With Trial Smile you can preview a personalized smile design and share your feedback before any permanent change is made.'],
  ],
  '/improve/smile-makeovers/': [
    ['What Is A Smile Makeover?', 'A smile makeover combines cosmetic and restorative treatments to improve the look of your smile and your oral health. It can be one subtle change or a full-mouth transformation.'],
    ['What Treatments Can Be Part Of A Smile Makeover?', 'A makeover may include tooth-colored fillings, dental crowns, dental bonding, veneers, teeth whitening, Invisalign and dental implants, depending on your goals.'],
    ['How Do You Plan A Smile Makeover?', 'We begin with a comprehensive exam and consider your facial structure, oral and overall health, budget, and what you want from your smile.'],
    ['Are Payment Plans Available?', 'Yes. We offer financing options and payment plans to help you reach your smile goals. ' + cost],
  ],
  '/dental-care/trial-smile/': [
    ['What Is Trial Smile?', 'Trial Smile lets you preview your new smile before cosmetic treatment begins. We create a personalized design with 3D digital smile technology and a master ceramist.'],
    ['Who Is Trial Smile For?', 'It is for anyone considering porcelain veneers, cosmetic dentistry or a complete smile makeover who wants to see the look first.'],
    ['Can I Ask For Changes To The Design?', 'Yes. You preview your customized smile design and share your feedback before treatment begins, so the final result feels like you.'],
    ['How Do I Schedule A Trial Smile Visit?', consult],
  ],
  '/improve/invisalign/': [
    ['What Can Invisalign Treat?', 'Invisalign can treat a wide variety of cases, including crowding, spacing, crossbite, overbite and underbite. A free smile assessment will show whether it is right for you.'],
    ['What Does Invisalign Cost?', 'The cost of Invisalign is comparable to traditional braces. Some insurance plans and FSA accounts can help cover treatment, and we offer payment plans and financing.'],
    ['Can I Eat Normally During Treatment?', 'Yes. The aligners are removable, so you take them out to eat and to brush and floss.'],
    ['Who Provides Invisalign At Brockport Smiles?', 'Dr. Maxwell Thaney provides Invisalign treatment at our Brockport office.'],
  ],
  '/improve/teeth-whitening/': [
    ['What Whitening Options Do You Offer?', 'We offer professional take-home whitening kits and in-office whitening.'],
    ['How Long Does In-Office Whitening Take?', 'In-office whitening takes about an hour and can brighten your teeth up to 10 shades in a single appointment.'],
    ['Is Professional Whitening Safe?', 'Yes. Professional whitening is safe and effective, and take-home systems are properly fitted for the best result.'],
    ['Which Option Is Right For Me?', 'Take-home kits are affordable and convenient, and in-office whitening is the fastest. We will help you choose at your visit.'],
  ],
  '/dental-care/sedation-dentistry/': [
    ['What Types Of Sedation Do You Offer?', 'We offer nitrous oxide sedation, also known as laughing gas, and oral conscious sedation, a prescribed medication taken to help you relax during your appointment.'],
    ['Is Sedation Dentistry Safe?', 'Safety is our priority. We are licensed to perform sedation dentistry and every sedated patient is continuously monitored.'],
    ['Can I Catch Up On Years Of Dental Work?', 'Often, yes. With sedation, care you have been putting off can be completed in as little as one visit.'],
    ['Will I Be Judged For Putting Off Care?', 'No. We take a no-judgment approach and have helped many patients overcome their fear of the dentist.'],
  ],
  '/dental-care/sleep-apnea/': [
    ['What Is Obstructive Sleep Apnea?', 'Obstructive sleep apnea is a sleep disorder in which the soft tissues of the throat close during sleep and cause repeated pauses in breathing.'],
    ['What Are Common Signs Of Sleep Apnea?', 'Common signs include loud snoring, gasping or choking during sleep, severe daytime fatigue, insomnia and chronic heartburn.'],
    ['How Can A Dentist Help With Sleep Apnea?', 'We offer a custom-fit oral appliance that gently repositions your jaw while you sleep. Oral appliance therapy can be used in place of CPAP for patients with mild to moderate sleep apnea.'],
    ['How Do I Find Out If An Oral Appliance Fits My Needs?', 'Schedule a free consultation. ' + consult],
  ],
  '/dental-care/body-mouth-connection/': [
    ['How Is Oral Health Connected To Overall Health?', 'Conditions affecting your teeth, gums and jaws can affect your whole body. Research links poor oral health to conditions such as cardiovascular disease, stroke and diabetes.'],
    ['Can A Dental Exam Reveal Other Health Problems?', 'It can. Many diseases elsewhere in the body show signs in the mouth, such as dry mouth, bad breath, gum problems or lesions, and we look for them at your check-up.'],
    ['What Do You Check For During A Check-Up?', 'We look for tooth decay, gum disease, alignment problems, TMJ disorders, lesions and signs of oral cancer.'],
    ['How Can I Protect My Health At Home?', 'Brush and floss effectively, make healthy dietary choices, and keep up with routine check-ups. We provide guidance on all three.'],
  ],
  '/dental-care/dental-emergencies/': [
    ['What Should I Do In A Dental Emergency?', 'Call us at (585) 637-6884. We plan each day’s schedule so we can work in unplanned emergency care.'],
    ['What Do I Do If A Tooth Is Knocked Out?', 'Keep the tooth moist. If you can, place it back in the socket without touching the root. If not, put it in milk, then call our office right away.'],
    ['What Should I Do For A Cracked Tooth Or Toothache?', 'Rinse your mouth with warm water. For a cracked tooth, hold a cold compress to your face to limit swelling. For a toothache, gently floss to remove trapped food. Then call us.'],
    ['How Can I Avoid Dental Emergencies?', 'Wear a mouthguard for sports, never use your teeth to cut things, and avoid chewing hard foods such as popcorn kernels and hard candy.'],
  ],
};
