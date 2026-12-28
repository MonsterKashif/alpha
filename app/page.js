import Particles from "./Particles";
const projects = [
  {
    name: "RAG Paper Chat",
    about: "Ask questions about research papers and get cited answers.",
    link: "https://rag-paper-chat-hjddxjy9gakwjzyp5et8kap.streamlit.app",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-6">
      <Particles />
      <section className="min-h-screen flex flex-col justify-center max-w-3xl mx-auto">
        <p className="text-cyan-400">Bengaluru, India · Open to relocate</p>
        <h1 className="text-6xl font-bold mt-4">Kashif</h1>
        <p className="text-2xl text-gray-300 mt-4">AI/ML Engineer. I live for my goals.</p>
      </section>

      <section className="max-w-3xl mx-auto py-24">
        <h2 className="text-3xl font-bold">My Goal</h2>
        <p className="text-gray-300 mt-4">
          To become one of the best machine learning engineers in the world.
          This site is where I show the work.
        </p>
      </section>

      <section className="max-w-3xl mx-auto py-24">
        <h2 className="text-3xl font-bold">Projects</h2>
        {projects.map((p) => (
          <a key={p.name} href={p.link} target="_blank" className="block mt-6 border border-gray-700 rounded-xl p-6 hover:border-cyan-400">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="text-gray-400 mt-2">{p.about}</p>
          </a>
        ))}
      </section>

      <footer className="max-w-3xl mx-auto py-24 flex gap-6 text-cyan-400">
        <a href="https://github.com/MonsterKashif">GitHub</a>
        <a href="https://www.linkedin.com/in/kashif-nalbandla-236306264">LinkedIn</a>
        <a href="mailto:kashif.nalband@gmail.com">Email</a>
      </footer>
    </main>
  );
}