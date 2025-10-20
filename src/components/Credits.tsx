import styled from "styled-components";
import MainTemplate from "./MainTemplate";

const StyledLink = styled.a`
  text-decoration: none;
  font-size: calc(3px + 2vh);
  padding: 0;
  color: #adb6c4;

  &:hover {
    color: #adb6c469;
    text-decoration: none;
  }
`;

const StyledCreditsContainer = styled.div`
  display: flex;
  align-items: center;
  margin-top: 7.5vh;
`;

const StyledCreditsDiv = styled.div`
  max-width: 70%;
  margin: 0 4vw;
`;

const StyledCredit = styled.div`
  padding-left: 1vw;
  border-left: 4px solid #adb6c4;
`;

const StyledP = styled.p`
  margin: 1vh 0;
  padding: 0;
  font-size: calc(3px + 2vh);
`;

export default function Credits() {
  return (
    <MainTemplate title="Credits">
      <StyledCreditsContainer>
        <StyledCreditsDiv>
          <StyledCredit>
            <StyledP id="me">
              This
              <StyledLink href="https://85ucf0l0o5.ufs.sh/f/mwJbGnaFaJcudZyEH0ei1ZSrfHMVa9dPn86mXvT4hx3gwi50">
                {" "}
                <strong>image</strong>
              </StyledLink>{" "}
              is licensed under
              <StyledLink href="https://creativecommons.org/licenses/by-nc/4.0/deed.en">
                {" "}
                <strong>CC BY-NC 4.0 DEED</strong>
              </StyledLink>
            </StyledP>
          </StyledCredit>
        </StyledCreditsDiv>
      </StyledCreditsContainer>
    </MainTemplate>
  );
}
