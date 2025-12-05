export default function ProjectCard({project}){
  return (
    <div className="bg-[#0b0b0d] border border-gray-800 rounded-2xl p-4">
      <img src={project.image} alt={project.title} className="w-full h-44 object-cover rounded-lg mb-3"/>
      <h3 className="font-semibold">{project.title}</h3>
      <p className="text-sm text-gray-300 mt-2">{project.short}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-400">{project.category}</span>
        <a href="#" className="text-xs neon font-semibold">View</a>
      </div>
    </div>
  )
}