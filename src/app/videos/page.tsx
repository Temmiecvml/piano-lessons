import { VideoLibrary } from "@/components/VideoLibrary";

export default function VideosPage() {
  return (
    <div className="page stack">
      <section className="card stack">
        <h1>Video resource library</h1>
        <p className="lead">Search and filter the exact resource library from the prompt.</p>
      </section>
      <VideoLibrary />
    </div>
  );
}
