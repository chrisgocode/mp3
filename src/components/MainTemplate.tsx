import styled from "styled-components";
import React, { useEffect } from "react";
import Nav from "./Nav.tsx";

interface MainTemplateProps {
  title: string;
  children: React.ReactNode;
}

const StyledRootDiv = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1;

  @media screen and (max-width: 750px) {
    flex-direction: column;
    width: 100%;
  }
`;

const StyledMain = styled.main`
  width: 70%;
  background-color: #294c60;
  text-align: left;

  @media screen and (max-width: 750px) {
    width: 100%;
    flex-grow: 1;
  }
`;

const StyledHeader = styled.h2`
  font-size: calc(2px + 3vh);
  color: #adb6c4;
  text-align: center;
  padding: 1%;
`;

export default function MainTemplate({ title, children }: MainTemplateProps) {
  useEffect(() => {
    document.title = `Resume | ${title}`;
  }, [title]);

  return (
    <StyledRootDiv>
      <title>Resume | {title}</title>
      <Nav />
      <StyledMain>
        <StyledHeader>{title}</StyledHeader>
        {children}
      </StyledMain>
    </StyledRootDiv>
  );
}
