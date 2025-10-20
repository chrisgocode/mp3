import styled from "styled-components";

const StyledHeader = styled.header`
  background-color: #001b2e;
  font-size: calc(2px + 1.5vh);
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  font-weight: bold;
`;

const StyledNameDiv = styled.div`
  justify-content: center;
  align-items: center;
  padding: calc(2px + 2vh);

  p {
    padding-left: 1.5em;
    text-align: left;
  }

  @media screen and (max-width: 750px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin: auto;

    p {
      text-align: center;
      padding-left: 0;
    }
  }
`;

export default function Header() {
  return (
    <StyledHeader>
      <StyledNameDiv>
        <h1>Christian Gonzalez</h1>
        <p>My Online Resume</p>
      </StyledNameDiv>
    </StyledHeader>
  );
}
