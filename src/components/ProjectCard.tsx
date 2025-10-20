import styled from "styled-components";
import React from "react";

interface ProjectCardProps {
  title: string;
  link?: string;
  descriptions?: string[];
  children?: React.ReactNode;
}

const StyledProjectDiv = styled.div`
  padding: 1vh 0;
  max-width: 90%;
  margin: 0 auto;

  @media screen and (max-width: 750px) {
    max-width: 95;
  }
`;

const StyledProjectUl = styled.ul`
  list-style-type: none;

  @media screen and (max-width: 750px) {
    padding: 0;
  }
`;

const StyledProjectLi = styled.li`
  font-size: calc(4px + 1.5vh);
  color: #adb6c4;
  margin: 1vh 0;
  padding: 1vh 2vw;
  background-color: #001b2e;
  border-radius: 10px;
`;

const StyledProjectCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StyledProjectCardDetails = styled.div`
  max-width: 95%;
  margin-top: 1vh;
`;

const StyledTitle = styled.h3`
  font-size: calc(2px + 2vh);
`;

const StyledLink = styled.a`
  text-decoration: none;
  font-size: calc(2px + 1.75vh);
  padding: 0;
  color: #adb6c4;

  &:hover {
    color: #adb6c469;
    text-decoration: none;
  }
`;

const StyledDescriptionLi = styled.li`
  font-size: calc(4px + 1.5vh);
  padding: 0.5vh 0;
`;

export default function ProjectCard({
  title,
  link,
  descriptions,
  children,
}: ProjectCardProps) {
  return (
    <StyledProjectDiv>
      <StyledProjectUl>
        <StyledProjectLi>
          <StyledProjectCardHeader>
            <div>
              <StyledLink href={link} target="_blank">
                <StyledTitle>{title}</StyledTitle>
              </StyledLink>
            </div>
          </StyledProjectCardHeader>

          <StyledProjectCardDetails>
            <ul>
              {descriptions?.map((description, index) => (
                <StyledDescriptionLi key={index}>
                  {description}
                </StyledDescriptionLi>
              ))}
            </ul>
            {children}
          </StyledProjectCardDetails>
        </StyledProjectLi>
      </StyledProjectUl>
    </StyledProjectDiv>
  );
}
