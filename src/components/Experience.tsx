import ExperienceCard from "./ExperienceCard";
import MainTemplate from "./MainTemplate";

const experienceData = {
  one: {
    position: "Software Engineer Intern",
    company: "Capital One",
    location: "Plano, TX",
    duration: "Jun 2025 - Aug 2025",
    descriptions: [
      "Migrated 6 legacy .NET 4.7 microservices to a modern .NET 8 architecture. Wrote over 300+ unit tests, component tests, live dependency tests and performance tests using XUnit and JMeter Apache",
      "Gained hands-on experience with AWS, specifically observing and deploying a .NET 8 microservice on AWS Fargate through a CI/CD pipeline.",
      "Automated structured log integration with Splunk, Snowflake, and AWS CloudWatch Logs to improve observability and streamline debugging.",
    ],
  },
  two: {
    position: "Technical Contractor",
    company: "Michael & Susan Dell Foundation",
    location: "Remote",
    duration: "Aug 2024 - May 2025",
    descriptions: [
      "Migrated 200+ technical documents from Confluence to a self-hosted Docusaurus solution, establishing improved content structure and automated deployment pipelines.",
      "Developed documentation standards that reduced support tickets related to documentation by 35%.",
    ],
  },
  three: {
    position: "Technical Intern",
    company: "Michael & Susan Dell Foundation",
    location: "Austin, TX",
    duration: "Jun 2024 - Aug 2024",
    descriptions: [
      "Developed 20+ unit tests using Pytest, improving code reliability and maintainability.",
      "Designed and implemented a Python-based repository action scanner, replacing a legacy PowerShell solution, to automatically parse yaml files in pull requests and enforce an approved list of GitHub Actions for enhanced pipeline integrity.",
    ],
  },
};

export default function Experience() {
  return (
    <MainTemplate title="Experience">
      {Object.values(experienceData).map((experience, index) => (
        <ExperienceCard key={index} {...experience} />
      ))}
    </MainTemplate>
  );
}
