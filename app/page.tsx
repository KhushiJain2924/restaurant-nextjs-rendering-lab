interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
}

async function getMenu(): Promise<MenuItem[]> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/menu`, {
  cache: "no-store",
});

  if (!response.ok) {
    throw new Error("Failed to fetch menu");
  }

  return response.json();
}

export default async function Home() {
  const menu = await getMenu();

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          Restaurant Management System
        </h1>

        <p className="mb-8 text-center text-gray-600">
          Restaurant Menu — Server-Side Rendering
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-white p-6 shadow-md"
            >
              <h2 className="mb-2 text-xl font-bold text-gray-900">
                {item.name}
              </h2>

              <p className="mb-2 text-sm font-medium text-gray-500">
                {item.category}
              </p>

              <p className="mb-4 text-gray-600">
                {item.description}
              </p>

              <p className="text-lg font-bold text-green-600">
                ₹{item.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}