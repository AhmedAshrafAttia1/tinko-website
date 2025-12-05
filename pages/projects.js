import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'

const projects = [
  { title: 'Line Follower Robot', short: 'Autonomous robot that follows a track.', category: 'Robotics', image: '/projects/line.jpg' },
  { title: 'Light Control App', short: 'Control lights using smartphone.', category: 'Mobile App', image: '/projects/light.jpg' },
  { title: 'Smoke Detection', short: 'Safety sensor with alert system.', category: 'IoT', image: '/projects/smoke.jpg' }
]

export default function Projects(){
  return (
    <>
      <Head>
        <title>Projects — Tinko</title>
      </Head>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container py-12">
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="text-gray-400 mt-2">Browse student projects and learn how they were built.</p>

          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {projects.map(p => <ProjectCard key={p.title} project={p} />)}
          </div>

        </main>
        <Footer />
      </div>
    </>
  )
}
