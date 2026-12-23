import weddingPortfolioImage from '../../gallary/1.jpeg';
import corporateCardImage from '../../gallary/13.jpeg';
import socialCelebrationImage from '../../gallary/12.jpeg';
import privateEventImage from '../../gallary/15.jpeg';

export const serviceHighlights = [
  {
    id: 'weddings',
    category: 'Weddings',
    title: 'Weddings Crafted with Love',
    description: 'Thoughtful planning and elevated styling for celebrations that feel deeply personal.',
    image: weddingPortfolioImage,
    offerings: [
      'Wedding Planning',
      'Venue Selection',
      'Theme and Décor',
      'Floral Decoration',
      'Mehendi and Sangeet Planning',
      'Haldi Ceremony Setup',
      'Guest Hospitality',
      'Vendor Coordination',
      'Entertainment',
      'Wedding Day Coordination',
    ],
  },
  {
    id: 'corporate',
    category: 'Corporate Events',
    title: 'Professional Events, Perfectly Executed',
    description: 'From brand launches to executive dinners, every detail is planned with precision.',
    image: null,
    offerings: [
      'Conferences',
      'Product Launches',
      'Seminars',
      'Corporate Parties',
      'Award Ceremonies',
      'Team Celebrations',
      'Branding and Stage Setup',
      'Audio-Visual Arrangements',
      'Catering Coordination',
      'Event Management',
    ],
  },
  {
    id: 'social',
    category: 'Social Gatherings',
    title: 'Celebrate Life\'s Beautiful Moments',
    description: 'Warm, joyful gatherings that turn special occasions into treasured memories.',
    image: null,
    offerings: [
      'Birthday Celebrations',
      'Anniversary Parties',
      'Engagement Celebrations',
      'Baby Showers',
      'Festive Celebrations',
      'Family Gatherings',
      'Theme Decoration',
      'Entertainment',
      'Catering Coordination',
      'Photography',
    ],
  },
  {
    id: 'private',
    category: 'Private Events',
    title: 'Intimate Moments, Exceptional Experiences',
    description: 'Curated, intimate experiences with a focus on atmosphere, personal touches, and ease.',
    image: null,
    offerings: [
      'Private Dinners',
      'Surprise Celebrations',
      'Proposal Setups',
      'Luxury House Parties',
      'Romantic Celebrations',
      'Personalised Décor',
      'Private Venue Arrangements',
      'Special Occasion Planning',
    ],
  },
]

export const homeServices = [
  { id: 'weddings', title: 'Weddings', image: weddingPortfolioImage },
  { id: 'corporate', title: 'Corporate', image: corporateCardImage },
  { id: 'social', title: 'Social', image: socialCelebrationImage },
  { id: 'private', title: 'Private', image: privateEventImage },
]
