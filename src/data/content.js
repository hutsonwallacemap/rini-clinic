/*
  All clinic details live in this one file.
  To turn the demo into a real client's website, change the values below.
  Everything here is SAMPLE content for a demo clinic.
*/

const clinic = {
  name: 'Harbourline Dental Clinic',
  shortName: 'Harbourline',
  tagline: 'Family dental care in Sri Vijaya Puram',
  // Phone: placeholder until the team's own number is added.
  phoneDisplay: '+91 00000 00000',
  phoneLink: '+910000000000',
  // WhatsApp number in international format, digits only.
  whatsapp: '910000000000',
  whatsappGreeting: 'Hello Harbourline Dental Clinic, I would like to book an appointment.',
  email: 'appointments@harbourline.example',
  addressLines: [
    'First Floor, 12 MG Road',
    'Middle Point, Sri Vijaya Puram (Port Blair)',
    'Andaman & Nicobar Islands 744101',
  ],
  landmark: 'Opposite the Middle Point bus stop',
  mapQuery: 'Middle Point, Sri Vijaya Puram, Andaman and Nicobar Islands',
  // Opening hours. Day numbers: 0 = Sunday … 6 = Saturday. Times are 24h, IST.
  schedule: {
    0: [['10:00', '13:00']],
    1: [['10:00', '13:30'], ['17:00', '20:30']],
    2: [['10:00', '13:30'], ['17:00', '20:30']],
    3: [['10:00', '13:30'], ['17:00', '20:30']],
    4: [['10:00', '13:30'], ['17:00', '20:30']],
    5: [['10:00', '13:30'], ['17:00', '20:30']],
    6: [['10:00', '13:30'], ['17:00', '20:30']],
  },
  hoursSummary: [
    { days: 'Monday to Saturday', time: '10:00 am – 1:30 pm, 5:00 pm – 8:30 pm' },
    { days: 'Sunday', time: '10:00 am – 1:00 pm, appointments only' },
  ],
};

export const whatsappLink = (text = clinic.whatsappGreeting) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapQuery)}`;

const doctors = [
  {
    name: 'Dr. Meera Nair',
    role: 'Lead dentist',
    qualification: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    registration: 'Dental Council Reg. No. 0000-A (sample)',
    experience: '11 years in practice',
    bio: 'Dr. Meera handles root canal treatment, fillings and tooth-coloured restorations. She trained in Chennai and has practised in Sri Vijaya Puram since 2019. Patients often mention that she explains every step before she starts.',
    languages: 'English, Hindi, Malayalam, Tamil',
  },
  {
    name: 'Dr. Arjun Das',
    role: 'General & implant dentist',
    qualification: 'BDS, Fellowship in Oral Implantology',
    registration: 'Dental Council Reg. No. 0000-B (sample)',
    experience: '7 years in practice',
    bio: 'Dr. Arjun looks after extractions, implants, crowns and dentures, and sees most of our older patients. He grew up in Garacharma and runs the clinic’s monthly school check-up camp.',
    languages: 'English, Hindi, Bengali',
  },
];

const treatments = [
  {
    id: 'checkup',
    title: 'Check-up and cleaning',
    summary: 'A full examination, scaling and polishing, and a plain-language report on what needs attention now and what can wait.',
    duration: '30–45 min',
    priceFrom: 600,
    visits: '1 visit',
  },
  {
    id: 'fillings',
    title: 'Tooth-coloured fillings',
    summary: 'Composite fillings matched to the shade of your tooth, for cavities and chipped edges.',
    duration: '30 min per tooth',
    priceFrom: 1200,
    visits: '1 visit',
  },
  {
    id: 'root-canal',
    title: 'Root canal treatment',
    summary: 'Done under local anaesthesia with rotary instruments and an apex locator. Most front teeth finish in a single sitting.',
    duration: '60–90 min',
    priceFrom: 4500,
    visits: '1–2 visits',
    image: '/service_root_canal.png',
  },
  {
    id: 'crowns',
    title: 'Crowns and bridges',
    summary: 'Metal-ceramic and zirconia crowns to protect a weak tooth or replace a missing one. Shade is matched chair-side.',
    duration: '2 visits, 5 days apart',
    priceFrom: 5500,
    visits: '2 visits',
    image: '/service_whitening.png',
  },
  {
    id: 'implants',
    title: 'Dental implants',
    summary: 'A titanium implant and crown to replace a missing tooth, planned from a 3D scan. We explain the full cost before starting.',
    duration: '3–4 months, start to finish',
    priceFrom: 28000,
    visits: '3–4 visits',
    image: '/service_implants.png',
  },
  {
    id: 'extraction',
    title: 'Extractions and wisdom teeth',
    summary: 'Simple and surgical extractions, including impacted wisdom teeth, with written after-care instructions.',
    duration: '30–60 min',
    priceFrom: 800,
    visits: '1 visit + review',
    image: '/service_surgery.png',
  },
  {
    id: 'kids',
    title: 'Children’s dentistry',
    summary: 'Gentle first visits, fluoride application and pit-and-fissure sealants for children from age 3.',
    duration: '20–30 min',
    priceFrom: 500,
    visits: '1 visit',
  },
  {
    id: 'braces',
    title: 'Braces and aligners',
    summary: 'Metal, ceramic and clear aligner options. Orthodontic consultations every second Saturday.',
    duration: '12–24 months',
    priceFrom: 35000,
    visits: 'Monthly reviews',
  },
  {
    id: 'dentures',
    title: 'Dentures',
    summary: 'Complete and partial dentures, including flexible partials, with follow-up adjustments included.',
    duration: '4–5 visits',
    priceFrom: 9000,
    visits: '4–5 visits',
  },
];

const firstVisit = [
  { title: 'Book a time', text: 'Call, WhatsApp, or use the form. We confirm your slot on WhatsApp within working hours.' },
  { title: 'Examination', text: 'The dentist checks your teeth and gums, and takes an X-ray only if it is needed.' },
  { title: 'Your treatment plan', text: 'You get a written plan with the options, number of visits and the cost of each.' },
  { title: 'Treatment', text: 'Start the same day if it is simple, or book the next visit at the front desk.' },
];

const reviews = [
  { name: 'Priya S.', area: 'Aberdeen Bazaar', text: 'I was nervous about my root canal. Dr. Meera explained each step and it was over in one sitting with no pain afterwards.' },
  { name: 'Mohammed R.', area: 'Haddo', text: 'Clear pricing before the treatment started. The final bill was exactly what they told me on the first day.' },
  { name: 'Lakshmi K.', area: 'Delanipur', text: 'My father got his dentures here. They called him for two free adjustments until the fit was right.' },
];

const faqs = [
  { q: 'Do I need an appointment?', a: 'Appointments are recommended so you do not have to wait. Walk-ins are seen between booked patients, and dental pain is always seen the same day.' },
  { q: 'How much does a consultation cost?', a: 'A consultation with examination is ₹300. If you go ahead with treatment the same day, the consultation fee is adjusted in the bill.' },
  { q: 'Is root canal treatment painful?', a: 'The tooth is numbed with local anaesthesia, so most patients feel pressure rather than pain. Mild soreness for a day or two afterwards is normal.' },
  { q: 'Which payment methods do you accept?', a: 'Cash, UPI (Google Pay, PhonePe, Paytm) and debit or credit cards. For implants and braces, payment can be split across visits.' },
  { q: 'Do you accept insurance?', a: 'We give a detailed bill and treatment notes that you can submit to your insurer for reimbursement. We do not offer cashless claims at present.' },
  { q: 'What is the right age for a child’s first dental visit?', a: 'Around the first birthday, or when the first teeth appear. Early visits are short and mostly about getting comfortable.' },
  { q: 'Is there parking?', a: 'Two-wheeler parking is available in front of the building. Car parking is on the side lane behind MG Road.' },
];

const gallery = [
  { src: '/clinic_interior.png', caption: 'Consultation room' },
  { src: '/service_surgery.png', caption: 'Treatment room 1' },
  { src: '/hero_home.png', caption: 'Reception and waiting area' },
  { src: '/service_root_canal.png', caption: 'Root canal under magnification' },
  { src: '/service_implants.png', caption: 'Implant planning model' },
  { src: '/service_whitening.png', caption: 'Shade matching for crowns' },
];

const facts = [
  { value: '2019', label: 'Serving Sri Vijaya Puram since' },
  { value: '2', label: 'Dentists on the team' },
  { value: '₹300', label: 'Consultation fee' },
  { value: '7 days', label: 'Open, Sunday mornings included' },
];

const content = { clinic, doctors, treatments, firstVisit, reviews, faqs, gallery, facts };
export default content;
