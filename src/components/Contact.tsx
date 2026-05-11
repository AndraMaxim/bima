import React from "react";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container contactInner">
        <div className="contactHeader">
          <h2 id="contact-title" className="contactTitle serif">
            Contact
          </h2>
          <p className="contactLead">
            Ne poți scrie sau ne poți găsi pe rețelele sociale:
          </p>
        </div>

        <ul className="contactCard" aria-label="Metode de contact">
          {/* Email */}
          <li className="contactItem">
            <a className="contactRow" href="mailto:contact@bima.ro">
              <span className="contactIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="iconSvg">
                  <path
                    fill="currentColor"
                    d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"
                  />
                </svg>
              </span>
              <span className="contactText">
                <span className="contactLabel">Email</span>
                <span className="contactValue">contact@bima.ro</span>
              </span>
            </a>
          </li>

          {/* Phone */}
          <li className="contactItem">
            <a className="contactRow" href="tel:+40767802019">
              <span className="contactIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="iconSvg">
                  <path
                    fill="currentColor"
                    d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.07 21 3 13.93 3 5c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2Z"
                  />
                </svg>
              </span>
              <span className="contactText">
                <span className="contactLabel">Telefon</span>
                <span className="contactValue">+40 767 80 20 19</span>
              </span>
            </a>
          </li>

          {/* Facebook */}
          <li className="contactItem">
            <a
              className="contactRow"
              href="https://www.facebook.com/asociatiaBIMA"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook: asociatiabima (se deschide într-o filă nouă)"
            >
              <span className="contactIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="iconSvg">
                  <path
                    fill="currentColor"
                    d="M22 12a10 10 0 1 0-11.56 9.87v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.88h-2.34v6.99A10 10 0 0 0 22 12Z"
                  />
                </svg>
              </span>
              <span className="contactText" aria-hidden="true">
                <span className="contactLabel">Facebook</span>
                <span className="contactValue">asociatiaBIMA</span>
              </span>
              <span className="srOnly">(se deschide într-o filă nouă)</span>
            </a>
          </li>

          {/* Instagram */}
          <li className="contactItem">
            <a
              className="contactRow"
              href="https://www.instagram.com/asociatiabima/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram: asociatiabima (se deschide într-o filă nouă)"
            >
              <span className="contactIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="iconSvg">
                  <path
                    fill="currentColor"
                    d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm10 2H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm-5 4.5A5.5 5.5 0 1 1 6.5 12 5.51 5.51 0 0 1 12 8.5Zm0 2A3.5 3.5 0 1 0 15.5 14 3.5 3.5 0 0 0 12 10.5ZM18 6.8a1.2 1.2 0 1 1-1.2 1.2A1.2 1.2 0 0 1 18 6.8Z"
                  />
                </svg>
              </span>
              <span className="contactText" aria-hidden="true">
                <span className="contactLabel">Instagram</span>
                <span className="contactValue">asociatiabima</span>
              </span>
              <span className="srOnly">(se deschide într-o filă nouă)</span>
            </a>
          </li>

          {/* YouTube */}
          <li className="contactItem">
            <a
              className="contactRow"
              href="https://www.youtube.com/@AsociatiaBima"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube: @AsociatiaBima (se deschide într-o filă nouă)"
            >
              <span className="contactIcon" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="iconSvg">
                  <path
                    fill="currentColor"
                    d="M21.58 7.19a2.73 2.73 0 0 0-1.92-1.93C17.96 4.8 12 4.8 12 4.8s-5.96 0-7.66.46A2.73 2.73 0 0 0 2.42 7.2C1.96 8.9 1.96 12 1.96 12s0 3.1.46 4.81a2.73 2.73 0 0 0 1.92 1.92c1.7.46 7.66.46 7.66.46s5.96 0 7.66-.46a2.73 2.73 0 0 0 1.92-1.92c.46-1.71.46-4.81.46-4.81s0-3.1-.46-4.81ZM10 15.5v-7l6 3.5-6 3.5Z"
                  />
                </svg>
              </span>
              <span className="contactText" aria-hidden="true">
                <span className="contactLabel">YouTube</span>
                <span className="contactValue">@AsociatiaBima</span>
              </span>
              <span className="srOnly">(se deschide într-o filă nouă)</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Contact;
