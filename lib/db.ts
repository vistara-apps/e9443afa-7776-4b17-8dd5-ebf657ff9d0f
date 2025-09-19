// Database utilities for PitchBridge
// Using a simple in-memory store for development - replace with real database in production

interface DatabaseCollections {
  users: Record<string, any>;
  startups: Record<string, any>;
  mentors: Record<string, any>;
  investors: Record<string, any>;
  pitchSessions: Record<string, any>;
  investorMatches: Record<string, any>;
}

// In-memory database for development
let db: DatabaseCollections = {
  users: {},
  startups: {},
  mentors: {},
  investors: {},
  pitchSessions: {},
  investorMatches: {},
};

// Initialize with sample data
function initializeSampleData() {
  // Sample mentors
  db.mentors = {
    'mentor-1': {
      mentorId: 'mentor-1',
      name: 'Sarah Chen',
      expertise: ['Product Development', 'Go-to-Market', 'Fundraising'],
      availability: 'available',
      bio: 'Former VP of Product at a Series C fintech company. Helped 15+ startups raise $50M+.',
      imageUrl: '/avatars/sarah.jpg',
      sessionsCompleted: 45,
      rating: 4.9,
    },
    'mentor-2': {
      mentorId: 'mentor-2',
      name: 'Marcus Rodriguez',
      expertise: ['Fundraising', 'Team Building', 'Operations'],
      availability: 'available',
      bio: 'Serial entrepreneur with 3 successful exits. Expert in early-stage fundraising.',
      imageUrl: '/avatars/marcus.jpg',
      sessionsCompleted: 67,
      rating: 4.8,
    },
  };

  // Sample investors
  db.investors = {
    'investor-1': {
      investorId: 'investor-1',
      name: 'Jennifer Walsh',
      firm: 'Greenfield Ventures',
      investmentFocus: ['SaaS', 'Fintech', 'Healthcare'],
      stageFocus: ['Seed', 'Series A'],
      geographicFocus: ['North America', 'Europe'],
      bio: 'Partner at Greenfield Ventures. Invested in 20+ companies, 5 unicorns.',
      imageUrl: '/avatars/jennifer.jpg',
      portfolioSize: 25,
    },
    'investor-2': {
      investorId: 'investor-2',
      name: 'David Kim',
      firm: 'TechFlow Capital',
      investmentFocus: ['AI/ML', 'Blockchain', 'SaaS'],
      stageFocus: ['Pre-seed', 'Seed'],
      geographicFocus: ['North America', 'Asia Pacific'],
      bio: 'Managing Partner at TechFlow Capital. Former CTO of a $2B company.',
      imageUrl: '/avatars/david.jpg',
      portfolioSize: 18,
    },
  };
}

// Initialize sample data
initializeSampleData();

// Database operations
export class Database {
  static async get<T>(collection: keyof DatabaseCollections, id: string): Promise<T | null> {
    return db[collection][id] || null;
  }

  static async getAll<T>(collection: keyof DatabaseCollections): Promise<T[]> {
    return Object.values(db[collection]);
  }

  static async create<T extends { id: string }>(
    collection: keyof DatabaseCollections,
    data: Omit<T, 'id'> & { id?: string }
  ): Promise<T> {
    const id = data.id || `${collection.slice(0, -1)}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const item = { ...data, id } as T;
    db[collection][id] = item;
    return item;
  }

  static async update<T>(
    collection: keyof DatabaseCollections,
    id: string,
    data: Partial<T>
  ): Promise<T | null> {
    if (!db[collection][id]) return null;
    db[collection][id] = { ...db[collection][id], ...data };
    return db[collection][id];
  }

  static async delete(collection: keyof DatabaseCollections, id: string): Promise<boolean> {
    if (!db[collection][id]) return false;
    delete db[collection][id];
    return true;
  }

  static async query<T>(
    collection: keyof DatabaseCollections,
    filter: (item: T) => boolean
  ): Promise<T[]> {
    const items = Object.values(db[collection]) as T[];
    return items.filter(filter);
  }

  static async findOne<T>(
    collection: keyof DatabaseCollections,
    filter: (item: T) => boolean
  ): Promise<T | null> {
    const items = Object.values(db[collection]) as T[];
    return items.find(filter) || null;
  }
}

// Export collections for direct access
export const collections = db;

