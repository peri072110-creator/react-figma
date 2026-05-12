import "./Join.css";
function Join() {
  return (
    <section id="join">
      <div className="container">
        <div className="join">
          <div className="join-text">
            <h2>Become a contributor?</h2>
            <p>
              Join us and get tips & tricks to become a great Designer and
              Developer
            </p>
          </div>
            <div className="search">
                
                <input type="text" placeholder="Enter your email..." />
                <button>Join Us</button>
              </div>
        </div>
      </div>
    </section>
  );
}

export default Join