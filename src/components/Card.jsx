export default function Card({ title, statistics }) {
  return (
    <div className="border-[var(--border-color)] border-1 p-[1em] rounded-[8px]">
      <p className="pb-[0.5em] tracking-wider">{title}</p>
      <h1>{statistics}</h1>
    </div>
  );
}
