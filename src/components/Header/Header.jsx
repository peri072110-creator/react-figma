import "./Header.css";
import { IoChevronDownOutline } from "react-icons/io5";
function Header() {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <div className="antools-icon">
            <img src="/Group 159.svg" alt="headerlogo" />
            <p>antools.</p>
          </div>

          <nav>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">Categories  <IoChevronDownOutline /></a>
            </li>
            <li>
              <a href="#">My Collections</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
          </nav>
          <div className="header-btn">
            <button className="btn1">login</button>
            <button  >sign up</button>
          </div>
        </div>
      </div>
    </header>


 

  );
}

export default Header;
