import { useState } from "react";
import API from "../api";

export default function Upload({ refresh }) {
  const [file, setFile] = useState(null);

  const upload = async () => {
    if (!file) return;

    const form = new FormData();
    form.append("file", file);

    await API.post("/upload", form);

    alert("Uploaded!");

    refresh();
  };

  return (
    <div className="space-y-4">

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        onClick={upload}
        className="bg-blue-600 px-4 py-2 rounded-xl"
      >
        Upload PDF
      </button>

    </div>
  );
}