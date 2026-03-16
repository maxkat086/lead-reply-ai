import ReplyForm from "@/components/ReplyForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      {/* Header */}
      <div className="max-w-3xl mx-auto mb-8 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-500 mb-4">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 22V12h6v10"
            />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-slate-800">
          Real Estate Lead Reply Assistant
        </h1>
        <p className="mt-2 text-slate-500 text-sm">
          Paste a buyer enquiry, fill in the property details, and generate a
          professional reply in seconds.
        </p>
      </div>

      {/* Main form */}
      <ReplyForm />
    </main>
  );
}
