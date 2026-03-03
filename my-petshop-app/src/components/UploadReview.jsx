import { useState } from "react";
import { submitReview, uploadImage } from "../firebase";

export default function UploadReview() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    if (!file) return;
    const imageUrl = await uploadImage(file, `reviews/${file.name}`);
    await submitReview({ text, imageUrl });
    alert("Review submitted!");
  };

  return (
    <div className="text-center p-6">
      <h3 className="text-xl font-semibold">Share Your Pet</h3>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} className="my-3"/>
      <textarea onChange={(e) => setText(e.target.value)} placeholder="Review"></textarea>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}