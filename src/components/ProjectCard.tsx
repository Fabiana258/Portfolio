type Props = {
  title: string
  description: string
  tech: string[]
  link: string
}

function ProjectCard({ title, description, tech, link }: Props) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-indigo-500 transition-all duration-300 hover:scale-[1.02]">
      
      <h3 className="text-xl font-semibold text-white mb-2">
        {title}
      </h3>

      <p className="text-slate-400 mb-4">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((t) => (
          <span
            key={t}
            className="text-xs bg-slate-700 px-2 py-1 rounded"
          >
            {t}
          </span>
        ))}
      </div>

      <a
        href={link}
        className="text-indigo-400 hover:underline text-sm"
      >
        Ver proyecto →
      </a>

    </div>
  )
}

export default ProjectCard