export function Stats() {
  const stats = [
    { value: "100+", label: "Properties Available" },
    { value: "10,000+", label: "Happy Clients" },
    { value: "$500M+", label: "properties listed and sold" },
    { value: "98%", label: "Customer Satisfaction" },
  ]

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
