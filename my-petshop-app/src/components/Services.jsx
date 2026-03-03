export default function Services() {
  return (
    <section id="services" className="p-10 text-center">
      <h2 className="text-2xl font-semibold">What We Offer</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <div className="card">🐠 Aquarium Fish</div>
        <div className="card">🍲 Pet Food</div>
        <div className="card">🦜 Bird Supplies</div>
        <div className="card">🧰 Accessories</div>
      </div>
    </section>
  );
}