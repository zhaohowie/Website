export const site = {
  name: 'Ware Therapeutic Massage & Acupuncture',
  shortName: 'Ware Massage',
  tagline: 'Therapeutic Massage & Acupuncture in Windermere, Edmonton',
  address: '#203 – 6055 Andrews Way SW, Edmonton, AB T6W 3S9',
  phones: ['780-566-0136', '780-758-6699'],
  email: 'ware@waremassage.com',
  hours: 'Open 7 days a week · 9 AM – 9 PM',
  bookingUrl: 'https://toosar.com/book/t/kxjnksbulmj6rl9g8omaipmv',
  facebookUrl: 'https://www.facebook.com/waremassage',
  mapsUrl:
    'https://www.google.com/maps?q=6055+Andrews+Way+SW,+Edmonton,+AB+T6W+3S9',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=6055+Andrews+Way+SW,+Edmonton,+AB+T6W+3S9&output=embed',
};

// Prices in CAD, GST applies unless noted otherwise.
export const services = [
  {
    name: 'Therapeutic Massage',
    slug: 'therapeutic-massage',
    featured: true,
    description:
      'Targeted treatment for pain, injury recovery and everyday tension, tailored to your needs by a registered massage therapist.',
    prices: [
      { duration: '30 min', price: 80 },
      { duration: '45 min', price: 95 },
      { duration: '60 min', price: 110 },
      { duration: '75 min', price: 145 },
      { duration: '90 min', price: 170 },
      { duration: '120 min', price: 220 },
    ],
  },
  {
    name: 'Deep Tissue Massage',
    slug: 'deep-tissue-massage',
    featured: true,
    description:
      'Focused pressure on chronic pain and tension in problem areas, always adjusted to your comfort level.',
    prices: [
      { duration: '30 min', price: 80 },
      { duration: '45 min', price: 95 },
      { duration: '60 min', price: 110 },
      { duration: '75 min', price: 145 },
      { duration: '90 min', price: 170 },
      { duration: '120 min', price: 220 },
    ],
  },
  {
    name: 'Swedish Massage',
    slug: 'swedish-massage',
    featured: false,
    description:
      'A full-body relaxation technique using light pressure to soothe your body and mind into a tranquil state.',
    prices: [
      { duration: '30 min', price: 80 },
      { duration: '45 min', price: 95 },
      { duration: '60 min', price: 110 },
      { duration: '75 min', price: 145 },
      { duration: '90 min', price: 170 },
      { duration: '120 min', price: 220 },
    ],
  },
  {
    name: 'Acupuncture',
    slug: 'acupuncture',
    featured: true,
    description:
      'Traditional acupuncture by an Alberta Registered Acupuncturist for pain management, stress, insomnia, digestive and gynecological concerns.',
    prices: [
      { duration: '60 min', price: 110 },
      { duration: '90 min (first visit)', price: 150 },
    ],
  },
  {
    name: 'Manual Osteopathy',
    slug: 'manual-osteopathy',
    featured: true,
    description:
      'A hands-on, whole-body approach examining joints, soft tissue and fluid dynamics to resolve dysfunction and pain.',
    prices: [
      { duration: '30 min', price: 95 },
      { duration: '45 min', price: 120 },
      { duration: '60 min', price: 140 },
      { duration: '90 min', price: 195 },
      { duration: '120 min', price: 275 },
    ],
  },
  {
    name: 'Hot Stone Massage',
    slug: 'hot-stone-massage',
    featured: true,
    description:
      'Warm stones combined with traditional massage techniques to melt tension and induce deep relaxation.',
    prices: [
      { duration: '30 min', price: 90 },
      { duration: '45 min', price: 110 },
      { duration: '60 min', price: 140 },
      { duration: '90 min', price: 185 },
      { duration: '120 min', price: 240 },
    ],
  },
  {
    name: 'Fire Cupping with Massage',
    slug: 'fire-cupping',
    featured: true,
    description:
      'Fire cupping and Gua Sha combined with massage therapy to release deep muscle tension and improve circulation.',
    prices: [
      { duration: '60 min', price: 140 },
      { duration: '90 min', price: 195 },
      { duration: '120 min', price: 250 },
      { duration: '150 min', price: 305 },
    ],
  },
  {
    name: 'Maternity Massage',
    slug: 'maternity-massage',
    featured: false,
    description:
      'Gentle prenatal care with comfortable side-lying positioning, adapted to every stage of pregnancy.',
    prices: [
      { duration: '30 min', price: 85 },
      { duration: '45 min', price: 105 },
      { duration: '60 min', price: 120 },
      { duration: '90 min', price: 175 },
      { duration: '120 min', price: 225 },
    ],
  },
  {
    name: 'Foot Reflexology',
    slug: 'foot-reflexology',
    featured: false,
    description:
      'Pressure-point therapy for the feet that promotes relaxation and supports whole-body wellness.',
    prices: [
      { duration: '60 min', price: 120 },
      { duration: '90 min', price: 175 },
    ],
  },
  {
    name: 'Lymphatic Drainage Massage',
    slug: 'lymphatic-drainage',
    featured: false,
    description:
      'Light, rhythmic strokes that encourage lymph flow, reduce swelling and support your immune system.',
    prices: [
      { duration: '60 min', price: 140 },
      { duration: '90 min', price: 195 },
    ],
  },
  {
    name: 'Hot Oil Scalp Massage',
    slug: 'hot-oil-scalp-massage',
    featured: false,
    description:
      'A warm oiled scalp treatment that relieves tension and hydrates while massaging the scalp, jawline and neck.',
    prices: [
      { duration: '30 min', price: 80 },
      { duration: '30 min add-on', price: 75, note: 'starting from' },
    ],
  },
  {
    name: 'Thai Massage',
    slug: 'thai-massage',
    featured: false,
    description:
      'Assisted stretching and rhythmic compression along energy lines to restore flexibility and flow.',
    prices: [{ duration: '75 min', price: 145 }],
  },
  {
    name: 'Couples Massage (Same Room)',
    slug: 'couples-massage',
    featured: false,
    description:
      'Relax side by side. Each person can customize pressure and add-ons such as hot stones.',
    prices: [
      { duration: '30 min', price: 160, note: '$80/person' },
      { duration: '45 min', price: 190, note: '$95/person' },
      { duration: '60 min', price: 220, note: '$110/person' },
      { duration: '90 min', price: 340, note: '$170/person' },
      { duration: '120 min', price: 440, note: '$220/person' },
    ],
  },
  {
    name: 'MVA Treatment',
    slug: 'mva-treatment',
    featured: false,
    description:
      'Deep and medium-pressure massage for motor vehicle accident recovery, billed through MVA insurance claims.',
    prices: [
      { duration: '60 min', price: 135 },
      { duration: '90 min', price: 190 },
    ],
  },
];

export const therapists = [
  {
    name: 'Lijun C.',
    credentials: 'RMT / MOT',
    female: true,
    bio: 'Born in China, Lijun is a registered massage therapist and manual osteopathic therapist with over 10 years of hands-on experience. She is a master at finding your problem spots — often setting clients on the road to recovery in just a few sessions — and also offers traditional Chinese Tuina massage. Her wide-ranging skill set lets her tailor every treatment to your body’s specific needs.',
    specialties: [
      'Deep tissue',
      'Therapeutic & sports massage',
      'Tuina (traditional Chinese massage)',
      'Prenatal / postnatal',
      'Cupping & hot stones',
      'Foot reflexology',
      'Lymphatic drainage',
      'Myofascial release',
      'Craniosacral therapy',
      'Osteopathic manual therapy',
      'TMJ massage',
      'Fire cupping',
      'Guasha',
    ],
  },
  {
    name: 'Dr. Maggie Zhao',
    credentials: 'R.Ac. / MOT',
    female: true,
    bio: 'An Alberta Registered Acupuncturist with a Master’s degree in medical science, Dr. Zhao brings an accepting, caring presence and deep medical knowledge to treating a wide range of health concerns.',
    specialties: ['Acupuncture', 'Manual osteopathy', 'Pain management'],
  },
  {
    name: 'Dr. Yueli W.',
    credentials: 'R.Ac.',
    female: true,
    bio: 'Raised in a family of medical practitioners in China, Dr. Yueli specializes in pain management, gynecological issues, digestive disorders, stress and insomnia. She is known for dynamic cupping in combination with needles and moxibustion.',
    specialties: [
      'Acupuncture',
      'Electrostimulation',
      'Cupping & moxibustion',
      'Guasha & tuina',
      'Scalp and ear acupuncture',
    ],
  },
  {
    name: 'Dr. Yin W.',
    credentials: 'R.Ac.',
    female: true,
    bio: 'Dr. Yin W. brings more than 30 years of clinical experience in Traditional Chinese Medicine in hospital settings, with a strong foundation in TCM theory and extensive hands-on practice in acupuncture, Chinese internal medicine, therapeutic massage and rehabilitation care. She specializes in acupuncture and integrated TCM therapies to help manage acute and chronic pain, neurological symptoms and a variety of chronic health concerns. Dr. Yin develops an individualized treatment plan for each patient based on their condition, symptoms, constitution and wellness goals — committed to relieving discomfort, improving physical function and supporting overall well-being.',
    specialties: [
      'Acupuncture',
      'Chinese internal medicine',
      'Therapeutic massage',
      'Rehabilitation care',
      'Acute & chronic pain',
      'Neurological symptoms',
      'Chronic health concerns',
    ],
  },
  {
    name: 'Joy M.',
    credentials: 'RMT',
    female: true,
    bio: 'A graduate of MaKami College’s 3,000-hour advanced program, Joy delivers relaxing and effective treatments with a warm, attentive approach.',
    specialties: [
      'Swedish massage',
      'Deep tissue',
      'Maternity massage',
      'Lymphatic drainage',
      'Hot stone',
      'Hot oil scalp massage',
    ],
  },
  {
    name: 'Tony C. L.',
    credentials: 'RMT',
    bio: 'A MaKami 3,000-hour program graduate known for strong client communication, Tony quickly identifies problem areas and builds personalized treatment plans.',
    specialties: [
      'Swedish & deep tissue',
      'Therapeutic massage',
      'Reflexology (feet, hands, ears, face)',
      'Hot stone',
      'Prenatal / postnatal',
      'Traditional Chinese meridian massage',
    ],
  },
  {
    name: 'Jean R.',
    credentials: 'RMT',
    female: true,
    bio: 'A MaKami College graduate with 3,000 training hours, Jean provides relaxing and therapeutic treatments tailored to each client. She blends relaxation and deep tissue work with hot stone, lymphatic drainage and a soothing hot oil scalp massage, and offers prenatal and postnatal care for expecting and new parents. Attentive and caring in her approach, Jean takes the time to understand each client’s concerns and adjusts her pressure and techniques to keep every session comfortable and effective.',
    specialties: [
      'Relaxation massage',
      'Hot stone',
      'Lymphatic drainage',
      'Hot oil scalp massage',
      'Prenatal / postnatal',
      'Deep tissue & therapeutic massage',
    ],
  },
  {
    name: 'Maria F.',
    credentials: 'RMT',
    female: true,
    bio: 'Maria is a caring and dedicated registered massage therapist with over three years of hands-on experience. She provides personalized treatments built around each client’s comfort level, health goals and areas of concern — adjusting her pressure and techniques to keep every session comfortable and effective. Whether you’re managing muscle tension, everyday stress, discomfort from physical activity, or simply need time to unwind, Maria’s friendly, professional approach helps clients feel relaxed, refreshed and supported throughout their wellness journey.',
    specialties: [
      'Deep tissue',
      'Therapeutic massage',
      'Relaxation massage',
      'Hot stone',
      'Pregnancy / prenatal massage',
    ],
  },
  {
    name: 'Marivic',
    credentials: 'RMT',
    female: true,
    bio: 'A graduate of MaKami College with 3,000 hours of professional training, Marivic brings a strong understanding of muscle tension, pain patterns and therapeutic technique to every session. She takes a personalized approach — listening carefully to each client’s concerns and adjusting pressure and technique to their comfort level — to help relieve pain, ease tension, improve mobility and reduce everyday stress. Known for her caring, attentive and professional manner, she creates a welcoming space where every client feels relaxed and well cared for.',
    specialties: [
      'Deep tissue',
      'Therapeutic massage',
      'Relaxation massage',
      'Hot stone',
      'Prenatal massage',
      'Neck, shoulder & back tension',
      'Stress relief & mobility',
    ],
  },
  {
    name: 'Sherry',
    credentials: 'R.Ac.',
    female: true,
    bio: 'An experienced Registered Acupuncturist with 10 years of clinical practice, Sherry is skilled across a range of Traditional Chinese Medicine techniques — acupuncture, electroacupuncture, cupping and moxibustion. She takes the time to understand each client’s individual needs and tailors her approach to their condition and wellness goals, helping with acute and chronic pain, muscle tension, stress, sleep difficulties and digestive concerns. Her goal is to reduce discomfort, restore balance and support the body’s natural healing process.',
    specialties: [
      'Acupuncture',
      'Electroacupuncture',
      'Cupping',
      'Moxibustion',
      'Pain management',
      'Stress & sleep',
      'Digestive concerns',
    ],
  },
  {
    name: 'Shekina H.',
    credentials: 'RMT',
    female: true,
    bio: 'A registered massage therapist trained at MaKami College, Shekina has a strong passion for therapeutic massage and helping clients achieve relaxation and pain relief. Through assisted stretching she helps release joint and muscle tension to support overall health and well-being. An avid skier, climber, swimmer and hiker, she believes a consistent exercise routine is key to lasting physical health.',
    specialties: [
      'Therapeutic massage',
      'Assisted stretching',
      'Deep tissue',
      'Relaxation massage',
      'Prenatal massage',
      'Sports massage',
      'Pediatric massage',
    ],
  },
  {
    name: 'Merle A.',
    credentials: 'RMT / MOT',
    female: true,
    bio: 'Merle graduated as a registered massage therapist from MaKami College in 2021 and, in 2026, completed her manual osteopathic therapist (MOT) training at the Manual Osteopathic College of Canada. She blends hands-on massage with a whole-body osteopathic approach — rather than treating only the spot that hurts, she looks at how your joints, muscles and soft tissue move together to find the real source of your discomfort, then tailors each treatment to your body, from firm deep tissue and therapeutic work to gentle osteopathic techniques. Caring and attentive, Merle checks in throughout every session and adjusts her pressure and methods to keep you comfortable and getting results.',
    specialties: [
      'Deep tissue',
      'Therapeutic massage',
      'Osteopathic manual therapy',
      'Myofascial release',
      'Relaxation massage',
      'Prenatal / postnatal',
    ],
  },
];
