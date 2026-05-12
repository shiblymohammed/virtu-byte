type Props = {
  params: Promise<{
    qrCode: string;
  }>;
};

async function getMenu(qrCode: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu/public/${qrCode}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to load menu: ${text}`);
  }

  return res.json();
}

export default async function MenuPage({ params }: Props) {
  const { qrCode } = await params;

  console.log("QR CODE FROM URL:", qrCode);

  const data = await getMenu(qrCode);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <h1 className="text-3xl font-bold mb-2">{data.restaurant.name}</h1>

      <p className="text-gray-500 mb-8">Table {data.tableNumber}</p>

      <a
        href={`/menu/${qrCode}/ar`}
        className="bg-black text-white px-8 py-4 rounded-xl text-lg font-semibold"
      >
        View in AR
      </a>
    </main>
  );
}
