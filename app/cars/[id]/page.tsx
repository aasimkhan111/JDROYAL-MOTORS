import CarDetailsClient from "./CarDetailsClient";

export function generateStaticParams() {
  return [
    { id: "1" },
    { id: "2" },
    { id: "3" },
    { id: "4" }
  ];
}

export default function CarDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  return <CarDetailsClient params={params} />;
}
