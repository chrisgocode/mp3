import styled from "styled-components";
import MainTemplate from "./MainTemplate";

const StyledMainDiv = styled.div`
  max-width: 70%;
  margin: 0 4vw;

  @media screen and (max-width: 750px) {
    max-width: 90%;
    margin: auto;
  }
`;

const StyledEducationDiv = styled.div`
  padding-left: 1vw;
  border-left: 4px solid #adb6c4;
  text-align: left;
  margin-top: 7vh;
`;

const StyledP = styled.p`
  font-size: calc(3px + 2vh);
  color: #adb6c4;
  padding: 0;
  margin: 1vh 0;

  @media screen and (max-width: 750px) {
    font-size: calc(2px + 1.75vh);
    margin: 0.5vh 1vw;
    text-align: left;
  }
`;

export default function Education() {
  return (
    <MainTemplate title="Education">
      <StyledMainDiv>
        <StyledEducationDiv>
          <StyledP>
            <strong>
              B.S. in Psychology, Minor in Computer Science |
              <em>
                <u> Boston University, Boston MA</u>
              </em>
            </strong>
          </StyledP>
          <StyledP>
            <em>Dec 2025</em>
          </StyledP>
        </StyledEducationDiv>
      </StyledMainDiv>
    </MainTemplate>
  );
}
