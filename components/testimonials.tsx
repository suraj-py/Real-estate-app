export function Testimonials() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-balance">Hear from Our Happy Clients</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-600 mb-6 text-pretty leading-relaxed">
              We're happy to share a few testimonials from our valued clients who have found their dream homes through
              our services.
            </p>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <p className="text-gray-700 mb-4 italic text-pretty leading-relaxed">
                "We had an amazing experience working with NewsPulse. From the first consultation to finding our dream
                home, the entire process was smooth and stress-free. The team was professional, knowledgeable, and
                helped us find a property that fits our budget and lifestyle perfectly. We couldn't be happier!"
              </p>
              <div className="font-semibold">Sarah & John H.</div>
            </div>
          </div>

          <div>
            <img
              src="/happy-family-with-child-outdoors.jpg"
              alt="Happy family"
              className="w-full h-[500px] object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
