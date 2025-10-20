import styled from "styled-components";
import { Link } from "react-router";

type NavButtonProps = {
  to: string;
  title: string;
};

const StyledListItem = styled.li`
  display: inline;
  border: 10px groove #adb6c4;
  border-radius: 30px;
  padding: 1.5em 0;
  margin: 2vh 1vw;
  background-color: #001b2e;

  @media screen and (max-width: 750px) {
    border: none;
    border-radius: 0;
    border-right: 1px solid #adb6c4;
    border-left: 1px solid #adb6c4;
    display: inline-block;
    padding: 0.5vh 1.5vw;
    margin: 0;
  }
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  color: #adb6c4;
  display: block;

  &:hover {
    color: #9db2bf7c;
  }
`;

export default function NavButton({ to, title }: NavButtonProps) {
  return (
    <StyledListItem>
      <StyledLink to={to}>{title}</StyledLink>
    </StyledListItem>
  );
}
