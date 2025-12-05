import React from "react";

const levels = [
  {
    name: "Sparks",
    age: "7–10 years",
    description:
      "The first spark! Kids explore the world of robotics and electronics in a fun and interactive way, developing logical thinking and teamwork through small, exciting projects.",
    color: "bg-blue-500",
    image: "/public/hero-students.jpg",
  },
  {
    name: "Builders",
    age: "10–13 years",
    description:
      "Students start building their first projects using Arduino, sensors, and motors. They learn programming basics, design thinking, and problem-solving in team settings.",
    color: "bg-green-500",
    image: "/public/hero-robot.png",
  },
  {
    name: "Innovators",
    age: "13–16 years",
    description:
      "The true innovation stage! Students work on bigger and more complex projects, combining electronics, robotics, and entrepreneurship for practical applications.",
    color: "bg-orange-500",
    image: "/public/hero-innovation.jpg",
  },
  {
    name: "Leaders",
    age: "16–18 years",
    description:
      "Leadership stage! Students learn to manage teams and execute complete projects, applying soft skills and entrepreneurial thinking. They prepare projects ready for competition or real-world use.",
    color: "bg-red-500",
    image: "/public/hero-leaders.jpg",
  },
  {
    name: "Pro",
    age: "18–22 years",
    description:
      "Professional level for university students or those developing real-world projects. Advanced systems, programming, robotics control, and integrated IoT and app design are covered.",
    color: "bg-purple-500",
    image: "/public/hero-pro.jpg",
  },
];

export default function TinkoLevels() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          The TINKO Learning Pathway
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {levels.map((level, index) => (
            <div
              key={index}
              className={`relative rounded-xl overflow-hidden shadow-lg ${level.color} text-white`}
            >
              <img
                src={level.image}
                alt={level.name}
                className="w-full h-56 object-cover opacity-30"
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-2xl font-bold">{level.name}</h3>
                <p className="text-sm mb-2">{level.age}</p>
                <p className="text-base">{level.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
