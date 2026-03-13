# Neural Pulse - Real-time AI News Summarization 📰⚡

Neural Pulse is a beautiful, intelligent web service that fetches the latest news using the Naver Search API and analyzes it using OpenAI's `gpt-4o` model to provide comprehensive, real-time insights. 

## ✨ Features
- **Real-time News Fetching**: Uses Naver Search API to get the latest news articles based on keywords or time presets ("Today", "This Week").
- **AI-Powered Summarization**: Condenses multiple news articles into a cohesive 3-4 sentence executive summary.
- **Sentiment Analysis**: Evaluates the overall sentiment (Positive, Negative, Neutral) with confidence scoring and reasoning.
- **Keyword Extraction**: Identifies and weighs the importance of key entities and topics.
- **Trend Insights**: Provides analytical insights into emerging trends based on the context of the articles.
- **Dynamic UI**: Built with Next.js, Framer Motion, and TailwindCSS for a seamless, visually stunning experience.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Naver Developers API Keys (Client ID & Secret)
- OpenAI API Key

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file in the root directory and add your API keys:
   ```env
   NAVER_CLIENT_ID=your_naver_client_id
   NAVER_CLIENT_SECRET=your_naver_client_secret
   OPENAI_API_KEY=your_openai_api_key
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Built With
- **[Next.js](https://nextjs.org/)** (App Router)
- **[Tailwind CSS](https://tailwindcss.com/)** + TailwindCSS V4 (`@theme` syntax)
- **[Framer Motion](https://www.framer.com/motion/)** for fluid animations
- **[Lucide React](https://lucide.dev/)** for icons
- **Naver Search API** (News)
- **OpenAI API** (`gpt-4o`)

## 📄 License
This project is for demonstration and personal use.
