import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Message({
  text,
  user,
  sources = [],
}) {
  return (
    <div
      className={`mb-6 flex ${
        user ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-3xl rounded-2xl px-5 py-4 shadow-lg ${
          user
            ? "bg-blue-600 text-white"
            : "bg-slate-800 text-gray-100"
        }`}
      >
        {user ? (
          <div className="whitespace-pre-wrap">
            {text}
          </div>
        ) : (
          <>
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {text}
              </ReactMarkdown>
            </div>

            {sources.length > 0 && (
              <div className="mt-6 border-t border-slate-600 pt-4">
                <h3 className="font-semibold text-blue-300 mb-2">
                  📄 Sources
                </h3>

                <ul className="list-disc ml-5 text-sm text-gray-300">
                  {sources.map((source, index) => (
                    <li key={index}>
                      {source}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}