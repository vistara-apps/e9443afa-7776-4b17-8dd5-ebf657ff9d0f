# PitchBridge - Bridge Your Startup's Credibility Gap

PitchBridge is a Base Mini App that empowers early-stage founders by providing tailored mentorship, feedback, and investor connections, enhancing founder readiness and investor confidence.

## Features

- **Founder Profile & Credibility Builder**: Comprehensive profiles showcasing traction, team, and market validation
- **AI-Powered Pitch Feedback**: Actionable feedback on pitch decks and elevator pitches
- **Curated Investor Matching**: Smart matching engine connecting founders with aligned investors
- **Mentor Network & Guidance**: Access to experienced mentors for strategic guidance

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via MiniKit and OnchainKit)
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety
- **AI**: OpenAI API for pitch feedback

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pitchbridge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
   - `OPENAI_API_KEY`: Your OpenAI API key for AI feedback

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   ├── profile/           # Profile management
│   ├── feedback/          # AI pitch feedback
│   └── investors/         # Investor matching
├── components/            # Reusable UI components
│   ├── AppShell.tsx       # Main app layout
│   ├── Navigation.tsx     # Navigation component
│   ├── UserProfile.tsx    # User profile management
│   ├── PitchDeckUploader.tsx # Pitch deck upload
│   ├── AIReviewPanel.tsx  # AI feedback display
│   └── InvestorSelector.tsx # Investor matching
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   └── constants.ts       # App constants
└── public/                # Static assets
```

## Key Components

### MiniKit Integration
- Uses MiniKitProvider for Base blockchain integration
- Supports Farcaster authentication
- OnchainKit components for wallet functionality

### AI Feedback System
- OpenAI integration for pitch analysis
- Comprehensive feedback on clarity, persuasiveness, and completeness
- Actionable suggestions for improvement

### Investor Matching
- Smart filtering by industry, stage, and geography
- Match scoring algorithm
- Direct connection capabilities

## Subscription Tiers

- **Free**: Basic profile, limited AI feedback, community access
- **Pro ($29/month)**: Advanced analytics, direct mentor access, unlimited AI feedback
- **Premium ($49/month)**: Guaranteed investor intros, premium pitch deck review, personal success manager

## Development

### Adding New Features
1. Create components in the `components/` directory
2. Add new pages in the `app/` directory
3. Update types in `lib/types.ts`
4. Follow the existing design system patterns

### Design System
- Colors: Primary (hsl(220 50% 50%)), Accent (hsl(160 60% 45%))
- Typography: Display, H1, H2, Body styles
- Components: Cards, buttons, forms with consistent styling
- Mobile-first responsive design

## Deployment

The app is designed to be deployed as a Base Mini App. Ensure all environment variables are properly configured in your deployment environment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
