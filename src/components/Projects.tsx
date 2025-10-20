import MainTemplate from "./MainTemplate";
import ProjectCard from "./ProjectCard";
import Calculator from "./Calculator";

const projectData = {
  one: {
    title: "StuMoov",
    link: "localhost:3000",
    descriptions: [
      "Built backend modules for StuMoov (student storage rental app) using .NET 8 and C#, including API development for user authentication, secure payment processing, and rental management.",
      "Applied agile methodology with weekly sprints and rotating Scrum Masters; effectively integrated Supabase",
      "Tools Used: .NET 8, C#, Supabase, Firebase Auth, Stripe.",
    ],
  },
  two: {
    title: "Candidates - Dell Young Leaders",
    link: "https://candidates.dellyoungleaders.org/",
    descriptions: [
      "Rebuilt an existing web application by implementing TypeScript and migrating from Next.js v13 to Next.js v14 with the app router.",
      "Tools Used: Next.js v14, TypeScript.",
    ],
  },
};

export default function Projects() {
  return (
    <MainTemplate title="Projects">
      {Object.values(projectData).map((project, index) => (
        <ProjectCard key={index} {...project} />
      ))}
      <ProjectCard title="Calculator">
        <Calculator />
      </ProjectCard>
    </MainTemplate>
  );
}
