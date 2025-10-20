import styled from "styled-components";

interface SkillsCardProps {
  title: string;
  skills: string[];
}

const StyledSkillsCard = styled.div`
  border-radius: 10px;
  background-color: #001b2e;
  padding: 1.5%;
  flex: 1;
  text-align: center;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
  margin: 5vh calc(2px + 2vw);

  @media screen and (max-width: 750px) {
    width: 90%;
    margin-bottom: 2vh;
    margin-left: auto;
    margin-right: auto;
  }
`;

const StyledTitle = styled.h3`
  color: #adb6c4;
  font-size: calc(4px + 2vh);
  margin-bottom: 1vh;
  border-bottom: 2px solid #adb6c4;
  padding-bottom: 0.5vh;
  display: inline-block;
`;

const StyledSkillsList = styled.ul`
  list-style-type: none;
  margin-top: 1vh;
  display: block;
  flex-wrap: wrap;
  text-align: center;
  padding: 0;

  @media screen and (max-width: 750px) {
    margin: 0;
  }
`;

const StyledSkill = styled.li`
  color: #adb6c4;
  font-size: calc(2px + 2vh);
  transition: transform 0.2s ease-in-out;
  display: flex;
  justify-content: center;
  padding: 0.5vh 0;

  &:hover {
    transform: translateX(5px);
    color: #fff;
  }
`;

export default function SkillsCard({ title, skills }: SkillsCardProps) {
  return (
    <StyledSkillsCard>
      <StyledTitle>{title}</StyledTitle>
      <StyledSkillsList>
        {skills.map((skill, index) => (
          <StyledSkill key={index}>{skill}</StyledSkill>
        ))}
      </StyledSkillsList>
    </StyledSkillsCard>
  );
}
