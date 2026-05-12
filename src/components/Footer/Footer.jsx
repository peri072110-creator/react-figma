import "./Footer.css";
function Footer() {
  return (
    <footer id="footer">
      <div className="hr"></div>
      <div className="container">
        <div className="footer">
          <div className="footer-text">
            <div className="antools-icon">
              <img src="/Group 159.svg" alt="headerlogo" />
              <p>antools.</p>
            </div>
            <h5>Copyright 2021. Antools</h5>
            <p>
              Antool is a web collection of information on paid or free Design
              and Development tools
            </p>
          </div>
          <div className="contact-text">
            <h5>Contact Us</h5>
            <p>+621987463</p>
            <p>M Building, No.10 A</p>
            <p>antools@awesome.com</p>
          </div>
          <div className="contact-text">
            <h5>Categories</h5>
            <p>Design</p>
            <p>Development</p>
          </div>
          <div className="contact-text">
            <h5>Company Info</h5>
            <p>About Us</p>
            <p>Our Partners</p>
            <p>Blog</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
