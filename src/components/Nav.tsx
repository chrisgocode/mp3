import styled from "styled-components";
import NavButton from "./NavButton";

const StyledNav = styled.nav`
  font-weight: bold;
  font-size: calc(2px + 1.75vh);
  padding: calc(2px + 2.5vh);
  flex-shrink: 0;
  width: 30%;
  background-color: #294c60;
  border-right: 5px solid #001b2e;

  @media screen and (max-width: 750px) {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    width: 100%;
    border-right: none;
  }
`;

const StyledList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  padding: 1em;

  @media screen and (max-width: 750px) {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 0;
  }
`;

export default function Nav() {
  return (
    <StyledNav>
      <StyledList>
        <NavButton to="/" title="Home" />
        <NavButton to="/education" title="Education" />
        <NavButton to="/experience" title="Experience" />
        <NavButton to="/skills" title="Skills" />
        <NavButton to="/projects" title="Projects" />
      </StyledList>
    </StyledNav>
  );
}
