import { useEffect, useState } from "react";
import { fetchReviews } from "../firebase";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    fetchReviews().then((res) => {
      const list = res.docs.map(doc => doc.data());
      setReviews(list);
    });
  }, []);

  return (
    <section id="reviews" className="p-10 text-center">
      <h2 className="text-2xl font-semibold">Customer Reviews</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {reviews.map((r, i) => (
          <div key={i} className="review-card">
            <img src={r.imageUrl} alt=""/>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}