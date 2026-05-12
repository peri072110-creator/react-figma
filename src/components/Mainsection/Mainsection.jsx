import "./Mainsection.css";
import { IoSearchOutline } from "react-icons/io5";
function Mainsection() {
  return (
    <section id="first-section">
      <div className="container">
        <div className="first-section">
          <div className="first-text">
            <div className="awesome-text">
              <h1>
                Awesome tools for Designer & Developer<span>.</span> 
              </h1>
              <p>
                Antool is a web collection of information on paid or free Design
                and Development tools
              </p>
              <div className="search">
                <img src="/search.svg" alt="" />
                <input type="text" placeholder="find more than 430+ tools..." />
                <button>Search</button>
              </div>
            </div>
            <div className="text-icon">
              <img src="/Group 1417.svg" alt="" />
              <img src="/Group 1416.svg" alt="" />
              <img src="/Group 1415.svg" alt="" />
            </div>
          </div>
        </div>
      </div>
      <img className="main-img" src="awesome2.png" alt="" />
    </section>
  );
}

export default Mainsection;
