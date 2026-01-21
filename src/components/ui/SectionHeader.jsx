export default function SectionHeader({ eyebrow, title, desc }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <div className="badge">{eyebrow}</div> : null}
      <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
      {desc ? <p className="mt-3 text-skola-muted leading-relaxed">{desc}</p> : null}
    </div>
  )
}
