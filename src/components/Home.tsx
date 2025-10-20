import styled from "styled-components";
import MainTemplate from "./MainTemplate";
import { Link } from "react-router";

const StyledImg = styled.img`
  max-width: 70%;
  margin: auto;

  @media screen and (max-width: 750px) {
    max-width: 30%;
  }
`;

const StyledMainDiv = styled.div`
  display: flex;
  align-items: center;
  margin-top: 5vh;

  @media screen and (max-width: 750px) {
    display: block;
    flex-grow: 1;
  }
`;

const StyledImgDiv = styled.div`
  text-align: center;
`;

const StyledContentDiv = styled.div`
  margin: auto;

  @media screen and (max-width: 750px) {
    max-width: 70%;
  }
`;

const StyledP = styled.p`
  font-size: calc(2px + 1.75vh);
  color: #adb6c4;
  padding: 3%;
`;

const StyledLink = styled(Link)`
  color: #adb6c4;

  &:hover {
    color: #9db2bf7c;
  }
`;

export default function Home() {
  return (
    <MainTemplate title="Home">
      <StyledMainDiv>
        <StyledImgDiv>
          <Link to="/credits#me">
            <StyledImg
              src="https://85ucf0l0o5.ufs.sh/f/mwJbGnaFaJcudZyEH0ei1ZSrfHMVa9dPn86mXvT4hx3gwi50"
              alt="Picture of me, Christian Gonzalez"
            />
          </Link>
        </StyledImgDiv>
        <StyledContentDiv>
          <StyledP>
            <strong>Hello!</strong> My name is Christian Gonzalez, and I'm a
            senior at
            <strong> Boston University</strong> studying Psychology and Computer
            Science.
          </StyledP>
          <StyledP>
            Thanks for checking out my website! Here you will find my{" "}
            <strong>
              <em>
                <StyledLink to="/education">Education</StyledLink>
              </em>
            </strong>
            ,{" "}
            <strong>
              <em>
                <StyledLink to="/experience">Experience</StyledLink>
              </em>
            </strong>
            ,{" "}
            <strong>
              <em>
                <StyledLink to="/skills">Skills</StyledLink>
              </em>
            </strong>
            , and{" "}
            <strong>
              <em>
                <StyledLink to="/projects">Projects</StyledLink>
              </em>
            </strong>
            .
          </StyledP>
        </StyledContentDiv>
      </StyledMainDiv>
    </MainTemplate>
  );
}
