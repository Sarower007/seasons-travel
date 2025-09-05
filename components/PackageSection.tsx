type Package = {
  id: string | number;
  title: string;
  duration?: string;
  price: string | number;
};

type Section = {
  title: string;
  items: Package[];
};

export default function PackageSection({ section }: { section: Section }) {
  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {section.items.map(pkg => (
          <div key={pkg.id} className="border rounded p-4 hover:shadow-lg">
            <h3 className="font-semibold">{pkg.title}</h3>
            {pkg.duration && <p className="text-sm">{pkg.duration}</p>}
            <p className="mt-2 font-bold">{pkg.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
