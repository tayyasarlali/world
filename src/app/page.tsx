export default function TravelPage() {
  return (
    <main className="p-8 mx-auto max-w-4xl font-sans space-y-16">

      {/* Home Section */}
      <section className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Explore the World</h1>
        <p className="mb-4 text-gray-600">
          Discover beautiful destinations and travel experiences.
        </p>
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
          alt="Hero Travel"
          className="mx-auto rounded-xl shadow-lg"
        />
      </section>

      {/* Destinations Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Top Destinations</h2>
        <p className="text-gray-600">
          Explore some of the most beautiful places around the globe.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400"
            alt="Destination 1"
            className="rounded-xl shadow-lg"
          />
          <img
            src="https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=400"
            alt="Destination 2"
            className="rounded-xl shadow-lg"
          />
          <img
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=400"
            alt="Destination 3"
            className="rounded-xl shadow-lg"
          />
          <img
            src="https://images.unsplash.com/photo-1508923567004-3a6b8004f3d2?w=400"
            alt="Destination 4"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <form className="max-w-md space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 w-full border rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-2 w-full border rounded"
          />
          <textarea
            placeholder="Your Message"
            className="p-2 w-full border rounded"
          ></textarea>
          <button
            type="submit"
            className="px-4 py-2 text-white bg-indigo-600 rounded"
          >
            Send
          </button>
        </form>
      </section>
    </main>
  );
}
