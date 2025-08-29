export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-12 px-4">
      <h2 className="text-4xl font-bold text-green-700 text-center">About Us</h2>

      <p className="text-lg text-gray-700">
        We are committed to bringing fresh, organic produce straight from our farms to your table.
        Our mission is to support sustainable farming and healthy lifestyles. Every product we offer is carefully selected to ensure the highest quality and freshness.
      </p>

      <p className="text-lg text-gray-700">
        Organic Shop was founded with a vision: to make fresh, organic food accessible to everyone.
        We partner directly with trusted farms, eliminating middlemen, so that you get the freshest vegetables, spices, and other farm-grown ingredients.
        Sustainability, quality, and transparency are at the heart of everything we do. Every product you buy supports responsible farming practices and helps you enjoy wholesome, nutritious food.
      </p>

      <div>
        <h3 className="text-2xl font-semibold text-green-700 mb-4">Why Choose Organic Shop?</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700 text-lg">
          <li><strong>Fresh from the Farm:</strong> Straight from local farms to your kitchen.</li>
          <li><strong>100% Organic:</strong> No chemicals, no compromises.</li>
          <li><strong>Variety You’ll Love:</strong> From vegetables to spices, all under one roof.</li>
          <li><strong>Sustainable Practices:</strong> Supporting farmers and the environment.</li>
        </ul>
      </div>

      <p className="text-lg text-gray-700 font-semibold mt-4">
        Experience the taste of freshness with every order.
      </p>
    </div>
  )
}
