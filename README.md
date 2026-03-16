# Real Estate Lead Reply Assistant

Generate professional replies to property enquiries instantly using Claude AI.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Copy the example env file and add your Anthropic API key:

```bash
cp .env.example .env.local
```

Open `.env.local` and replace `your_key_here` with your actual key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

Get your API key at: https://console.anthropic.com

### 3. Run the development server

```bash
npm run dev
```

### 4. Open the app

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to use

1. Fill in the **Property Information** fields (address, price guide, inspection time, agent and agency name).
2. Paste the **buyer enquiry** into the message box.
3. Click **Generate Reply**.
4. Review and edit the AI-generated reply.
5. Click **Copy Reply** to copy it to your clipboard.

---

## Project Structure

```
/
├── app/
│   ├── globals.css          # Tailwind base styles
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── api/
│       └── generate-reply/
│           └── route.ts     # API endpoint
├── components/
│   └── ReplyForm.tsx        # Main form component
├── lib/
│   └── claude.ts            # Anthropic Claude API client
├── .env.example             # Environment variable template
├── next.config.js
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── package.json
```

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Anthropic Claude API** (`claude-sonnet-4-6`)
