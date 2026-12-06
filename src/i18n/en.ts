import type { Content } from './types'

/**
 * English. Translated from ja.ts (do not add facts that are not in the Japanese text).
 */
export const en: Content = {
  meta: {
    title: 'Pension Stream | Private open-air hot springs in the heart of Nasu Kogen (sample site)',
    description:
      'A sample website for Pension Stream in the heart of Nasu Kogen, Nasu, Tochigi. A Western-style pension with private open-air baths of natural hot spring water, open 24 hours, and rooms with their own open-air baths.',
  },
  demo: {
    notice: 'This is a sample website created for a proposal.',
  },
  innName: 'Pension Stream',
  area: 'NASU KOGEN',
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    onsen: 'Hot spring',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Guide',
    news: 'News',
  },
  pages: {
    rooms: { title: 'Rooms', lead: 'Western, Japanese, Japanese-Western and loft rooms. Six of them have their own open-air rock bath.' },
    onsen: { title: 'Hot spring', lead: 'Natural hot spring water from Nasu Kogen Yumoto Onsen. The private garden baths are open 24 hours.' },
    cuisine: { title: 'Dining', lead: 'Dinner and a Japanese-Western breakfast buffet in the high-ceilinged dining room.' },
    facilities: { title: 'Facilities', lead: 'A relaxed Western-style house for families and guests with pets.' },
    plans: { title: 'Plans', lead: '' },
    access: { title: 'Access', lead: 'About 7 km from Nasu IC on the Tohoku Expressway, and a 5-minute walk from the Moriko-zaka bus stop.' },
    sightseeing: { title: 'Sightseeing', lead: 'In the middle of Nasu Kogen, convenient for going anywhere.' },
    guide: { title: 'Guide & FAQ', lead: 'Check-in and check-out, payment, cancellation policy and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['Private hot spring baths', 'in the heart of Nasu Kogen.'],
    lead: 'Two private open-air garden baths open 24 hours, and six rooms with their own open-air bath. A Western-style pension about 600 m up in Nasu Kogen.',
    introHeading: 'A hot spring pension in the middle of Nasu',
    cardsHeading: 'More about Stream',
  },
  about: {
    concept: {
      body: [
        'Stream is a pension that opened in Nasu Kogen in April 1995. The Western-style house, with red-brick interiors and a high-ceilinged dining room, has two private open-air baths of natural hot spring water and six rooms with their own open-air bath. Families and pets are welcome.',
      ],
    },
    story: {
      episodes: [
        {
          kind: 'early',
          label: 'Beginnings',
          title: 'A homemade website and all-you-can-eat desserts',
          body: [
            'In April 1996, the year after opening, we published a website we made ourselves. That November we started all-you-can-eat homemade cakes, ice cream and anmitsu.',
          ],
        },
        {
          kind: 'craft',
          label: 'Our care',
          title: 'Stone baths and loft rooms',
          body: [
            'In August 1998, the loft Japanese-Western rooms in the new wing and the open-air stone baths were completed. Today six rooms have their own open-air bath.',
          ],
        },
        {
          kind: 'land',
          label: 'This land',
          title: 'Showing you around Nasu Kogen',
          body: [
            'We make and update our own website of sightseeing information for Nasu Kogen. The inn is a 5-minute walk from the bus stop, so coming by train and bus is also a good choice.',
          ],
        },
        {
          kind: 'future',
          label: 'Looking ahead',
          title: 'For a fulfilling holiday',
          body: ['We hope we can help you spend a fulfilling holiday.'],
        },
      ],
    },
    local: {
      heading: 'Nasu Kogen',
      lead: 'About 600 m up, in the middle of Nasu Kogen.',
      items: [
        { title: 'Local ingredients', text: 'Our rice is reduced-pesticide organic rice from a farm in the next town, and our vegetables come from local farmers.' },
        { title: 'Nasu Kogen', text: 'Nasu Safari Park is a 5-minute walk away, and Minamigaoka Farm 3 minutes by car.' },
        { title: 'Ski areas', text: 'Mount Jeans, Nasu Family and Akazurayama ski areas are about 20 minutes by car.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Beds', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'roten',
        name: 'Rooms with an open-air bath (6)',
        text: 'Rooms with their own open-air rock bath: Western, Japanese, Japanese-Western, Japanese-Western loft and Japanese-Western deluxe rooms.',
        size: '6–12 tatami mats',
        beds: 'Beds or futons, depending on the room',
        capacity: '2–6 guests',
        view: '',
        facilities: ['Private open-air rock bath', 'Bath and toilet', 'TV', 'Heating and cooling', 'Free internet'],
      },
      {
        type: 'standard',
        name: 'Western, Japanese and Japanese-Western rooms (8)',
        text: 'Western rooms have a semi-double and a single bed. The wide Japanese room, Japanese-Western rooms and cabin-style loft rooms suit families and groups.',
        size: '7.5–12 tatami mats',
        beds: 'Beds or futons, depending on the room',
        capacity: '2–6 guests',
        view: '',
        facilities: ['Bath, toilet and washbasin', 'TV', 'Heating and cooling', 'Free internet'],
      },
    ],
    amenities: {
      heading: 'About the rooms',
      items: [
        'Every room has a bath, toilet, washbasin and hair dryer',
        'Towels, toothbrushes, soap and shampoo are provided',
        'Yukata can be rented for a fee',
        'Every room has a PlayStation 2',
      ],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Private open-air garden baths (2)',
        hours: '24 hours',
        text: 'Private open-air stone baths with a garden. No booking needed: if one is free, lock it from the inside. They are roofed, so you can bathe even when it rains.',
      },
      {
        name: 'In-room open-air rock baths (6 rooms)',
        hours: '',
        text: 'Rooms with an open-air bath have their own open-air rock bath.',
      },
    ],
    spring: {
      heading: 'The water',
      items: [
        { label: 'Hot spring', value: 'Nasu Kogen Yumoto Onsen (natural hot spring)' },
        { label: 'Type', value: 'Sulfur-containing calcium-magnesium-sulfate spring' },
        { label: 'Said to help with', value: 'Neuroses, frozen shoulder, fatigue, poor circulation and more' },
      ],
      note: '',
    },
    rules: {
      heading: 'Bathing',
      items: ['The private open-air baths are open 24 hours, free of charge, with no booking needed.', 'Please lock the door from the inside and use the bath privately.'],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'In the high-ceilinged dining room',
        time: '18:00',
        text: 'Mainly pork from Tochigi, with Japanese, Western and Chinese dishes and a salad bar. Homemade cakes are all-you-can-eat. On busy days dinner is served as a buffet.',
      },
      {
        name: 'Breakfast',
        style: 'Japanese-Western buffet',
        time: '8:00',
        text: 'A Japanese-Western buffet with warm bread, rice, scrambled eggs, grilled fish, miso soup, fruit and Nasu milk.',
      },
    ],
    menu: {
      heading: 'All-you-can-eat desserts',
      note: '',
      items: [
        'Homemade cakes are all-you-can-eat',
        'Some rooms can have meals served in the room (¥1,000 extra per person)',
        'Birthday celebrations (flowers and champagne) from ¥3,600',
      ],
    },
    allergy: {
      heading: 'Allergies',
      text: 'If there is anything you cannot eat, please contact us before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Red-brick Western house', hours: '', text: 'Red-brick interiors, a high-ceilinged dining room and a deck.' },
      { name: 'High-ceilinged dining room', hours: '', text: 'Dinner and the breakfast buffet are served in the high-ceilinged dining room.' },
      { name: 'For families', hours: '', text: 'There is a play corner, picture books and manga. Children’s chairs, hot water for milk (24 hours) and a microwave are available.' },
      { name: 'With your pet', hours: '', text: 'If you bring a cage, your pet can stay with you in the room and the lounge.' },
    ],
    activities: {
      heading: 'Enjoying Nasu Kogen',
      items: [
        { name: 'Mountain bikes', text: 'Mountain bikes are lent free of charge.', note: 'Free' },
        { name: 'Skiing', text: 'Mount Jeans, Nasu Family and Akazurayama ski areas are about 20 minutes by car.', note: 'Winter' },
        { name: 'Massage', text: 'Foot and full-body massages can be requested when you book.', note: 'Booking required' },
      ],
    },
  },
  plans: {
    note: 'Prices are per adult per night for two people sharing a room, including tax. Prices vary by date and number of guests.',
    perPerson: 'per adult',
    empty: 'There are no plans available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '766 Yumoto, Nasu-machi, Nasu-gun, Tochigi 325-0301',
    map: 'Map',
    mapQuery: '栃木県那須郡那須町湯本766',
    routes: [
      { label: 'By car', value: 'About 7 km along the Nasu Kaido from Nasu IC on the Tohoku Expressway. Turn left at the FamilyMart; the inn is on the right 400 m ahead.' },
      { label: 'By train and bus', value: '30 minutes by bus from JR Nasushiobara Station (20 minutes from Kuroiso Station). Get off at Moriko-zaka and walk 5 minutes.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking is available.' },
    shuttle: { heading: 'Coming in winter', text: 'The inn is about 600 m up. In winter the main roads and the road in front of the inn are cleared, but a little snow may remain in the shade.' },
  },
  sightseeing: {
    spots: [
      { name: 'Nasu Safari Park', distance: '5 min on foot', text: 'Within walking distance of the inn.' },
      { name: 'Minamigaoka Farm', distance: '3 min by car', text: 'A farm in Nasu Kogen.' },
      { name: 'Nasu Highland Park', distance: '5 min by car', text: 'For a family day out.' },
      { name: 'Rindoko Family Farm', distance: '10 min by car', text: 'A farm by a lake.' },
      { name: 'Nasu Animal Kingdom', distance: '20 min by car', text: 'Meet the animals.' },
    ],
    course: {
      heading: 'A day in Nasu Kogen',
      lead: 'A 5-minute walk from the bus stop, in the middle of Nasu: convenient for going anywhere.',
      steps: [
        { time: 'From 15:00', title: 'Check-in', text: 'Check-in is unstaffed. When you arrive, head first to the private open-air bath.' },
        { time: '18:00', title: 'Dinner', text: 'In the high-ceilinged dining room, with all-you-can-eat homemade cakes.' },
        { time: 'Night', title: 'Back to the hot spring', text: 'The private open-air baths are open 24 hours.' },
        { time: '8:00', title: 'Breakfast', text: 'After the Japanese-Western buffet, Nasu Safari Park is a 5-minute walk away.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Guide',
      items: [
        { label: 'Check-in', value: 'From 15:00 (last 25:00 / 1 a.m.). Check-in is unstaffed' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Payment', value: 'Online card payment when booking (cards cannot be used at the inn)' },
        { label: 'Pets', value: 'Allowed in rooms and the lounge if you bring a cage' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [
        { label: 'From 14 days before', value: '20% of the room charge' },
        { label: 'From 3 days before', value: '50% of the room charge' },
        { label: 'On the day', value: '80% of the room charge' },
        { label: 'No-show', value: '100% of the room charge' },
      ],
      note: '',
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        { q: 'Is it a natural hot spring?', a: 'Yes. It is natural hot spring water from Nasu Kogen Yumoto Onsen.' },
        { q: 'Do I need to book the private open-air baths?', a: 'No booking is needed. They are open 24 hours; if one is free, lock it from the inside.' },
        { q: 'Can I stay with my pet?', a: 'If you bring a cage, your pet can stay with you in the room and the lounge.' },
        { q: 'Is it all right to arrive late?', a: 'Check-in is unstaffed, so you can arrive until 25:00 (1 a.m.).' },
      ],
    },
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also contact us by phone or email.',
    phoneLabel: 'Phone',
    phone: '+81-287-76-2882',
    hours: 'Email: stream@mua.biglobe.ne.jp',
    online: 'Check availability online',
    onlineNote: 'This is a sample site, so bookings made here will not reach the inn.',
  },
  news: {
    heading: 'News',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
