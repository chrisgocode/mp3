import styled from "styled-components";
import MainTemplate from "./MainTemplate";
import SkillsCard from "./SkillsCard";

const skillsData = {
  one: {
    title: "Technologies",
    skills: [
      "Next.js",
      "Docker",
      "AWS Lambda",
      "AWS EC2",
      "Stripe",
      ".NET",
      "PostgreSQL",
    ],
  },

  two: {
    title: "Languages",
    skills: [
      "JavaScript",
      "TypeScript",
      "Python",
      "C#",
      "Java",
      "Kotlin",
      "SQL",
    ],
  },
};

const StyledDiv = styled.div`
  display: flex;
  flex-direction: row;
  padding: 2vw;
  justify-content: space-between;

  @media screen and (max-width: 750px) {
    flex-direction: column;
  }
`;

export default function Skills() {
  return (
    <MainTemplate title="Skills">
      <StyledDiv>
        {Object.values(skillsData).map((skill, index) => {
          return (
            <SkillsCard key={index} title={skill.title} skills={skill.skills} />
          );
        })}
      </StyledDiv>
    </MainTemplate>
  );
}
