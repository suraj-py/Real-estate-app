import { Bed, Bath, Maximize } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function PropertyListings() {
  const properties = [
    {
      id: 1,
      image: "/modern-white-house.png",
      price: "$5,000",
      type: "Smart Home",
      location: "Los Angeles, CA",
      beds: 3,
      baths: 2,
      sqft: 2000,
    },
    {
      id: 2,
      image: "/luxury-white-mansion.jpg",
      price: "$8,500",
      type: "Villa",
      location: "Miami, FL",
      beds: 5,
      baths: 4,
      sqft: 4500,
    },
    {
      id: 3,
      image: "/white-residential-house.jpg",
      price: "$3,200",
      type: "Single-Family Residence",
      location: "Austin, TX",
      beds: 4,
      baths: 3,
      sqft: 2800,
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4 text-balance">Discover Your Perfect Property</h2>
            <p className="text-gray-600 max-w-2xl text-pretty">
              Browse through our curated properties available for rent or purchase. Each listing is carefully selected
              to meet your expectations and lifestyle. Whether you're looking for a cozy home or a luxury estate, we
              have the perfect property for you.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {properties.map((property) => (
            <Card key={property.id} className="overflow-hidden">
              <img
                src={property.image || "/placeholder.svg"}
                alt={property.type}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-2xl font-bold mb-1">{property.price}</div>
                    <div className="text-sm text-gray-600">{property.type}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-4 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {property.location}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600 border-t pt-4">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    {property.beds} Bed
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    {property.baths} Bathroom
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    {property.sqft} sqft
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-gray-900 hover:bg-gray-800">Explore</Button>
        </div>
      </div>
    </section>
  )
}
