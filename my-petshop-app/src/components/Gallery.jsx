export default function Gallery() {
  return (
    <section id="gallery" className="p-10 bg-gray-100">
      <h2 className="text-2xl font-semibold text-center">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <img src="https://source.unsplash.com/300x300/?pet" alt=""/>
        <img src="https://source.unsplash.com/300x300/?fish" alt=""/>
        <img src="https://source.unsplash.com/300x300/?birds" alt=""/>
        <img src="https://source.unsplash.com/300x300/?aquarium" alt=""/>
      </div>
    </section>
  );
}