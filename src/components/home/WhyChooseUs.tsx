import { CheckCircle } from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const items = [
    {
      title: "Local Experts",
      text: "Guides with deep local knowledge for authentic experiences.",
    },
    {
      title: "Custom Itineraries",
      text: "Tailor-made trips to match your pace and interests.",
    },
    {
      title: "Small Groups",
      text: "Intimate trips with focus on quality and connection.",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-8">
        <h2 className="text-3xl font-extrabold">Why travelers choose FirstDrip</h2>
        <p className="text-gray-600 mt-2">Personalized experiences, safety-first operations, and unforgettable memories.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {items.map((it) => (
          <div key={it.title} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <div className="flex items-center mb-4">
              <CheckCircle className="text-green-500 mr-3" />
              <h3 className="text-xl font-semibold">{it.title}</h3>
            </div>
            <p className="text-gray-600">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
