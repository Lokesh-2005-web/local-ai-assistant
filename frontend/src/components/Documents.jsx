import { useEffect, useState } from "react";
import API from "../api";

export default function Documents({ selected, setSelected }) {
  const [docs, setDocs] = useState([]);

  const load = async () => {
    try {
      const res = await API.get("/documents");
      setDocs(res.data.documents || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-3">
      <button
        onClick={load}
        className="bg-slate-700 px-3 py-2 rounded"
      >
        Refresh
      </button>

      {docs.map((doc) => (
        <button
          key={doc}
          onClick={() => {
            alert(doc);          // <-- TEMPORARY
            setSelected(doc);
          }}
          className={`w-full text-left p-3 rounded-lg ${
            selected === doc
              ? "bg-blue-600"
              : "bg-slate-800 hover:bg-slate-700"
          }`}
        >
          {doc}
        </button>
      ))}
    </div>
  );
}