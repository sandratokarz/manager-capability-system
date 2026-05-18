import { moments, getMomentById } from "@/lib/moments";
import { notFound } from "next/navigation";
import DispatchContent from "./dispatch-content";

export function generateStaticParams() {
  return moments.map((m) => ({ id: m.id }));
}

export default async function DispatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const moment = getMomentById(id);
  if (!moment) notFound();
  return <DispatchContent moment={moment} />;
}
