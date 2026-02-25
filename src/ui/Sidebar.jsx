import Logo from "./Logo";
import MainNav from "./MainNav";

import styled from "styled-components";



const StylesSidebar = styled.aside`
    background-color: white;
    padding: 3.2rem 2.4rem;
    border-bottom: 1px solid var(--color-grey-100);
/* Растенули контенер от первого до последнего */
    grid-row: 1 / -1;
    display: flex;
    /* контенер в колонку */
    flex-direction: column;
    /* отступ  */
    gap: 3.2rem;
`


function Sidebar() {
    return (
        <StylesSidebar>
            <Logo />
            <MainNav />
        </StylesSidebar>
    )
}
export default Sidebar;