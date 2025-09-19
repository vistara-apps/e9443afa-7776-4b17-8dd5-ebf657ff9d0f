// Seed data for PitchBridge

import { Database } from './db';

export async function seedDatabase() {
  try {
    // Seed investors
    const investors = [
      {
        investorId: 'inv-1',
        name: 'Sarah Chen',
        firm: 'Accel Partners',
        investmentFocus: ['SaaS', 'Fintech', 'AI/ML'],
        stageFocus: ['Seed', 'Series A'],
        geographicFocus: ['North America', 'Europe'],
        bio: 'Partner at Accel with 10+ years investing in early-stage B2B software companies. Passionate about helping founders scale their businesses.',
        imageUrl: '/investors/sarah-chen.jpg',
      },
      {
        investorId: 'inv-2',
        name: 'Michael Rodriguez',
        firm: 'Sequoia Capital',
        investmentFocus: ['Healthcare', 'Biotech', 'Digital Health'],
        stageFocus: ['Series A', 'Series B'],
        geographicFocus: ['North America'],
        bio: 'Healthcare-focused investor with deep expertise in digital therapeutics and medical devices. Former healthcare executive.',
        imageUrl: '/investors/michael-rodriguez.jpg',
      },
      {
        investorId: 'inv-3',
        name: 'Emily Watson',
        firm: 'Andreessen Horowitz',
        investmentFocus: ['Consumer', 'E-commerce', 'Social'],
        stageFocus: ['Pre-seed', 'Seed'],
        geographicFocus: ['Global'],
        bio: 'Early-stage investor passionate about consumer products that create meaningful connections. Background in consumer internet.',
        imageUrl: '/investors/emily-watson.jpg',
      },
      {
        investorId: 'inv-4',
        name: 'David Kim',
        firm: 'GV (Google Ventures)',
        investmentFocus: ['AI/ML', 'Enterprise Software', 'Developer Tools'],
        stageFocus: ['Seed', 'Series A', 'Series B'],
        geographicFocus: ['North America', 'Asia Pacific'],
        bio: 'Technical investor with background in machine learning and enterprise software. Loves working with technical founders.',
        imageUrl: '/investors/david-kim.jpg',
      },
      {
        investorId: 'inv-5',
        name: 'Lisa Thompson',
        firm: 'Lightspeed Venture Partners',
        investmentFocus: ['Fintech', 'Insurtech', 'Proptech'],
        stageFocus: ['Seed', 'Series A'],
        geographicFocus: ['North America', 'Europe'],
        bio: 'Fintech specialist with 15+ years in financial services. Helps founders navigate regulatory challenges.',
        imageUrl: '/investors/lisa-thompson.jpg',
      },
      {
        investorId: 'inv-6',
        name: 'James Park',
        firm: 'Index Ventures',
        investmentFocus: ['SaaS', 'Marketplace', 'Consumer Tech'],
        stageFocus: ['Series A', 'Series B'],
        geographicFocus: ['Europe', 'North America'],
        bio: 'Experienced in scaling marketplace businesses. Former entrepreneur who built and sold a successful SaaS company.',
        imageUrl: '/investors/james-park.jpg',
      },
    ];

    // Seed mentors
    const mentors = [
      {
        mentorId: 'men-1',
        name: 'Alex Johnson',
        expertise: ['Product Strategy', 'Go-to-Market', 'Fundraising'],
        availability: 'available',
        bio: 'Former VP of Product at a unicorn startup. Helped 50+ founders raise $200M+ in funding.',
      },
      {
        mentorId: 'men-2',
        name: 'Maria Garcia',
        expertise: ['Marketing', 'Growth Hacking', 'User Acquisition'],
        availability: 'available',
        bio: 'Growth marketing expert who scaled multiple startups from 0 to 100K users. Specializes in B2C growth strategies.',
      },
      {
        mentorId: 'men-3',
        name: 'Robert Chen',
        expertise: ['Technical Architecture', 'Engineering Leadership', 'Scalability'],
        availability: 'available',
        bio: 'CTO of multiple high-growth startups. Deep expertise in building scalable technical foundations.',
      },
      {
        mentorId: 'men-4',
        name: 'Jennifer Liu',
        expertise: ['Financial Modeling', 'Unit Economics', 'Fundraising Preparation'],
        availability: 'available',
        bio: 'Former investment banker turned startup advisor. Helps founders build compelling financial narratives.',
      },
    ];

    // Add investors to database
    for (const investor of investors) {
      await Database.create('investors', investor);
    }

    // Add mentors to database
    for (const mentor of mentors) {
      await Database.create('mentors', mentor);
    }

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

