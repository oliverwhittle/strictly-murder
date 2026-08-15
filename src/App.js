import "./App.css";
import { FaFacebookF, FaGithub } from 'react-icons/fa';

const services = [
  {
    caseNo: "001",
    title: "Death in the Drawing Room",
    description:
      "In Astbury House, family ties tighter than any rope.",
    image: "/death-in-the-drawing-room.jpg"
  },
  {
    caseNo: "002",
    title: "How to Write a Murder",
    description:
      "When fiction mirrors reality, the author pays the price.",
    image: "/how-to-write-a-murder.jpg"
  },
  {
    caseNo: "003",
    title: "The Sculpture Garden",
    description:
      "Where art was meant to inspire, death takes centre stage.",
    image: "/the-sculpture-garden.jpg"
  },
  {
    caseNo: "004",
    title: "An Egyptian Enigma",
    description:
      "Among priceless relics, the most dangerous secrets are human.",
    image: "/an-egyptian-enigma.jpg"
  }
];

function App() {
  return (
    <div className="App">
      <header className="hero">
        <img
          src="/blood-splatter.svg"
          alt=""
          className="blood"
        />
        <h1>Strictly Murder</h1>
        <p className="tagline">
          Can you crack the case?
        </p>
      </header>
      <section className="services">
        <h2>Packages</h2>
        <div className="dossier-grid">
          {services.map((service) => (
            <div className="dossier" key={service.caseNo}>
              <span className="stamp">
                CONFIDENTIAL
              </span>
              <img 
                src={service.image}
                alt={service.title}
                className="case-image"
              />
              <h3>
                CASE FILE #{service.caseNo}
              </h3>
              <h4>
                {service.title}
              </h4>
              <p>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="evidence-board">
          <div className="board">
              {/* Red String */}
              <div className="string string1"></div>
              <div className="string string2"></div>
              <div className="string string3"></div>
              <div className="string string4"></div>
              {/* Evidence 1 */}
              <div className="photo1">
                  <span className="pin"></span>
                  <img
                      src="/fingerprints.jpg"
                      alt="Crime Scene"
                  />
                  <p>01.01.2026</p>
              </div>
              {/* Evidence 2 */}
              <div className="evidence note1">
                  <span className="pin"></span>
                  <h3>LAST KNOWN LOCATION</h3>
                  <p>
                      Birthday Party<br/>
                      Celebration<br/>
                      Corporate Event
                  </p>
              </div>
              {/* Evidence 3 */}
              <div className="photo2">
                  <span className="pin"></span>
                  <img
                      src="/mystery.jpg"
                      alt="Crime Scene"
                  />
                  <p>01.01.2026</p>
              </div>
              {/* Evidence 4 */}
              <div className="evidence note2">
                  <span className="pin"></span>
                  <h3>WITNESS NOTE</h3>
                  <p>
                      "Fantastic afternoon. Thanks xx" - Satisfied Customer
                  </p>
              </div>
              {/* Contact */}
              <div className="evidence contact">
                  <span className="pin"></span>
                  <h3>MURDER?</h3>
                  <p>
                      Think you've got what it takes to solve a mystery?
                  </p>
                  <a
                      href="mailto:strictlymurder1@outlook.com?subject=New%20Case"
                      className="contact-button"
                  >
                      OPEN A CASE...
                  </a>
              </div>
          </div>
      </section>
      <footer>
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} Strictly Murder. All rights reserved.</p>
          <p className="email">
            <a href="mailto:strictlymurder1@outlook.com">
              strictlymurder1@outlook.com
            </a>
          </p>
          <p className="social-links">
            <a
              href="https://www.facebook.com/profile.php?id=61550604820081"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://github.com/oliverwhittle"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;