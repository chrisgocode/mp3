import styled from "styled-components";
import { Link } from "react-router";

const StyledFooter = styled.footer`
  padding: calc(2.75px + 2.25vh);
  font-size: calc(2px + 1.2vh);
  background-color: #001b2e;
  color: #adb6c4;
  text-align: center;
  font-weight: bold;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  p {
    padding: auto;
  }
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #adb6c4;

  &:hover {
    color: #001b2e;
    text-decoration: underline;
  }
`;

export default function Footer() {
  return (
    <StyledFooter>
      <p>
        All rights reserved by Christian Gonzalez ©{" "}
        <StyledLink to="/credits">Credits</StyledLink>
      </p>
    </StyledFooter>
  );
}
