import { Brain, Globe, Music, Image as ImageIcon, Zap, Target } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: "AI-Powered Scripts",
    description: "Generate engaging scripts automatically with advanced AI technology"
  },
  {
    icon: Globe,
    title: "Multilingual Support", 
    description: "Create content in multiple languages to reach global audiences"
  },
  {
    icon: Music,
    title: "Music & Sound",
    description: "Access thousands of royalty-free tracks and sound effects"
  },
  {
    icon: ImageIcon,
    title: "Smart Image Selection",
    description: "AI selects the perfect visuals to match your content"
  },
  {
    icon: Zap,
    title: "One-Click Generation",
    description: "Create professional videos instantly with just one click"
  },
  {
    icon: Target,
    title: "Viral Optimization",
    description: "Built-in optimization for maximum engagement and reach"
  }
];

export default function Features() {
  return (
    <div id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything you need to create viral content
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powered by cutting-edge AI technology to help you create content that performs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
              <div className="bg-indigo-100 rounded-lg w-12 h-12 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}