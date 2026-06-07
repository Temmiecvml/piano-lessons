import { notFound } from "next/navigation";
import { WeekContent } from "@/components/WeekContent";
import { curriculum } from "@/data";

export function generateStaticParams() {
  return curriculum.map((week) => ({ id: String(week.id) }));
}

export default async function WeekPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const week = curriculum.find((item) => item.id === Number(id));
  if (!week) notFound();

  return (
    <div className="page">
      <WeekContent week={week} />
    </div>
  );
}
