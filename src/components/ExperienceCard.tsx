import styled from "styled-components";

interface ExperienceCardProps {
  position: string;
  company: string;
  location: string;
  duration: string;
  descriptions: string[];
}

const StyledExperienceDiv = styled.div`
  padding: 1vh 0;
  max-width: 90%;
  margin: 0 auto;

  @media screen and (max-width: 750px) {
    max-width: 95%;
  }
`;

const StyledExperienceUl = styled.ul`
  list-style-type: none;

  @media screen and (max-width: 750px) {
    padding: 0;
  }
`;

const StyledExperienceLi = styled.li`
  font-size: calc(4px + 1.5vh);
  color: #adb6c4;
  margin: 1vh 0;
  padding: 1vh 2vw;
  background-color: #001b2e;
  border-radius: 10px;
`;
const StyledExperienceCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StyledExperienceCardDetails = styled.div`
  max-width: 95%;
  margin-top: 1vh;
`;

const StyledPosition = styled.h3`
  font-size: calc(2px + 2vh);
`;

const StyledCompany = styled.p`
  font-size: calc(2px + 1.75vh);
  padding: 0;
`;

const StyledHeaderEnd = styled.p`
  text-align: end;
  font-size: calc(2px + 1.75vh);
  padding: 0;
`;
const StyledDescriptionLi = styled.li`
  font-size: calc(4px + 1.5vh);
  padding: 0.5vh 0;
`;

export default function ExperienceCard({
  position,
  company,
  location,
  duration,
  descriptions,
}: ExperienceCardProps) {
  return (
    <StyledExperienceDiv>
      <StyledExperienceUl>
        <StyledExperienceLi>
          <StyledExperienceCardHeader>
            <div>
              <StyledPosition>{position}</StyledPosition>
              <StyledCompany>{company}</StyledCompany>
            </div>
            <div>
              <StyledHeaderEnd>
                <em>{location}</em>
              </StyledHeaderEnd>
              <StyledHeaderEnd>
                <em>{duration}</em>
              </StyledHeaderEnd>
            </div>
          </StyledExperienceCardHeader>
          <StyledExperienceCardDetails>
            <ul>
              {descriptions.map((description, index) => {
                return (
                  <StyledDescriptionLi key={index}>
                    {description}
                  </StyledDescriptionLi>
                );
              })}
            </ul>
          </StyledExperienceCardDetails>
        </StyledExperienceLi>
      </StyledExperienceUl>
    </StyledExperienceDiv>
  );
}
