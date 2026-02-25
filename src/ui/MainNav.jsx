import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { FaDungeon } from "react-icons/fa";
// import { FaOrcid } from "react-icons/fa";
import { FaLeanpub } from "react-icons/fa";
import { FaPortrait } from "react-icons/fa";
import { FaRegGrin } from "react-icons/fa";
import { FaRegHourglass } from "react-icons/fa";

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    color: var(--color-grey-600);
    font-size: 1.6rem;
    font-weight: 500;
    padding: 1.2rem 2.4rem;
    transition: all 0.3s;
  }

  /* This works because react-router places the active class on the active NavLink */
  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-50);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-400);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-brand-600);
  }
`;

function MainNav() {
  return (
    <nav>
      <NavList>
        <li>
          {/* Чтобы вся страница была не перезагружена нужно использовать NavLink */}
          <StyledNavLink to="/dashboard">
          <FaDungeon />
          <span>Home</span></StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/bookings">
          <FaLeanpub />
          <span>Bookings</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/cabins">
          <FaPortrait />
          <span>Cabins</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/users">
          <FaRegGrin />
          <span>Users</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="/settings">
          <FaRegHourglass />
            <span>Settings</span>
          </StyledNavLink>
        </li>
      </NavList>
    </nav>
  )
}
export default MainNav;