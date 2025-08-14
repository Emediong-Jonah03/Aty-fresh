import { Truck, Shield, Leaf, Globe } from "lucide-react"

export function TrustBadges() {
  const badges = [
    {
      icon: Truck,
      title: "Free Worldwide Shipping",
      description: "On orders over $50",
    },
    {
      icon: Leaf,
      title: "100% Natural",
      description: "No artificial preservatives",
    },
    {
      icon: Shield,
      title: "Secure Checkout",
      description: "SSL encrypted payments",
    },
    {
      icon: Globe,
      title: "Global Delivery",
      description: "Ships to 50+ countries",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                <badge.icon className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 font-serif">{badge.title}</h3>
              <p className="text-gray-600">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
