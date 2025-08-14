export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-serif">About AquaFresh Seafood</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              For over two decades, we've been sourcing the finest seafood from pristine African waters, carefully
              processing and preserving them using traditional methods passed down through generations.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our commitment to quality means every product is naturally dried, free from artificial preservatives, and
              packed with the authentic flavors that make African cuisine so special. From our family to yours, we bring
              you the taste of home, no matter where you are in the world.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-2xl font-bold text-blue-900 mb-2">20+</h4>
                <p className="text-gray-600">Years of Experience</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-blue-900 mb-2">50+</h4>
                <p className="text-gray-600">Countries Served</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="w-full h-96 rounded-lg shadow-lg"
              style={{
                backgroundImage: `url('/placeholder-umju2.png')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  )
}
