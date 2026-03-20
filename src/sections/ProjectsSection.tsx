import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

function ProjectsSection() {
  return (
    <section className="bg-slate-900 text-white py-20">
      
      <div className="max-w-5xl mx-auto px-4">

        <h2 className="text-3xl font-bold mb-10 text-center">
          Proyectos
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

      </div>

    </section>
  )
}

export default ProjectsSection