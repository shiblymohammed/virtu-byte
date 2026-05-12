import ARInterface from "@/components/customer/ARInterface";

type Props = {
  params: Promise<{
    qrCode: string;
  }>;
};

async function getMenu(qrCode: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/menu/public/${qrCode}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to load menu");
  }

  return res.json();
}

export default async function ARPage({ params }: Props) {
  const { qrCode } = await params;
  const data = await getMenu(qrCode);

  return (
    <ARInterface
      categories={data.restaurant.categories}
      qrCode={qrCode}
    />

  );
}
