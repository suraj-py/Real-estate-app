import { Button } from "@/components/ui/button"

export function TrustedExperts() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-balance">Trusted Experts in Real Estate</h2>
            <p className="text-gray-600 mb-6 text-pretty leading-relaxed">
              With over 25 years of experience, we are proud to be a leading real estate agency committed to helping you
              find your dream home. Our team of dedicated professionals is dedicated to providing personalized services
              tailored to your unique needs and preferences.
            </p>
            <Button className="bg-gray-900 hover:bg-gray-800">Read More</Button>
          </div>
          <div>
            <p className="text-gray-600 text-pretty leading-relaxed">
              Whether you're buying, selling, or renting, we are here to guide you every step of the way. Our extensive
              knowledge of the local market, combined with our commitment to excellence, ensures that you receive the
              best possible service.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="col-span-2 row-span-2">
            <img
              src="/modern-living-room-with-wood-accent-wall.jpg"
              alt="Modern living room"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div className="col-span-2">
            <img
              src="/bright-living-room-with-fireplace.jpg"
              alt="Living room with fireplace"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div>
            <img
              src="/modern-staircase-interior.jpg"
              alt="Modern staircase"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
          <div>
            <img
              src="/kitchen-with-bar-stools.jpg"
              alt="Kitchen with bar"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
