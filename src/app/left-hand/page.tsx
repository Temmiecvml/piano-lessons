import { LeftHandSelector } from "@/components/LeftHandSelector";

export default function LeftHandPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Left-hand pattern library</h1>
        <p className="lead">Choose a chord pattern and see the exact pattern and use.</p>
      </section>
      <LeftHandSelector />
    </div>
  );
}
