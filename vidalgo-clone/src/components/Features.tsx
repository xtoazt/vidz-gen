const features = [
  {
    title: "ai scripts",
    description: "generate engaging scripts with advanced ai"
  },
  {
    title: "instant creation", 
    description: "create professional content in one click"
  },
  {
    title: "viral optimization",
    description: "built for maximum engagement and reach"
  },
  {
    title: "smart visuals",
    description: "ai selects perfect images for your content"
  },
  {
    title: "trending hashtags",
    description: "get the latest hashtags for your niche"
  },
  {
    title: "multi-format",
    description: "optimized for tiktok, youtube, instagram"
  }
];

export default function Features() {
  return (
    <div id="features" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-6">
            everything you need
          </h2>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            powered by cutting-edge ai to help you create content that performs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-8 hover:border-gray-300 transition-all duration-200">
              <h3 className="text-xl font-medium text-black mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}