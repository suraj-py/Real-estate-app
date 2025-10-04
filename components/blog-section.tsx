import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function BlogSection() {
  const articles = [
    {
      id: 1,
      image: "/modern-kitchen.png",
      title: "The Ultimate Guide to Staging Your Home for Sale",
      excerpt:
        "Learn the best practices for staging your home to attract buyers and get the best price. From decluttering to lighting, we cover it all.",
    },
    {
      id: 2,
      image: "/cozy-living-room-with-sofa.jpg",
      title: "How to Choose the Perfect Neighborhood",
      excerpt:
        "Discover what to look for when choosing a neighborhood that fits your lifestyle. We'll help you find the perfect community for your family.",
    },
    {
      id: 3,
      image: "/minimalist-bedroom-interior.jpg",
      title: "What to Know Before Investing in Rental Properties",
      excerpt:
        "Thinking about investing in rental properties? Here's everything you need to know about financing, property management, and more.",
    },
  ]

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-bold text-balance">Insights & Tips for Homebuyers and Investors</h2>
          <Button className="bg-gray-900 hover:bg-gray-800 whitespace-nowrap">View all</Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className="overflow-hidden">
              <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-48 object-cover" />
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-balance">{article.title}</h3>
                <p className="text-gray-600 text-sm text-pretty leading-relaxed">{article.excerpt}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
