
import React, { useRef } from "react";
import "./ProfileCard.css";

export default function ProfileCard() {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 16;
    const rotateY = (x - 0.5) * 20;

    card.style.setProperty("--rx", `${rotateX}deg`);
    card.style.setProperty("--ry", `${rotateY}deg`);

    // Move the light reflection with the mouse
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
  };

  const resetCard = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
  };

  return (
    <section className="holo-profile-section">

      <div className="holo-card-float">

        <article
          ref={cardRef}
          className="holo-card"
          onMouseMove={handleMouseMove}
          onMouseLeave={resetCard}
        >

          {/* Glass reflections */}
          <div className="holo-reflection" />
          <div className="holo-noise" />

          {/* Top branding */}
          <div className="holo-header">
            <span className="holo-label">
              DIGITAL IDENTITY
            </span>

            <span className="holo-x-logo">X</span>
          </div>

          {/* Profile */}
          <div className="holo-main">

            <div className="holo-avatar-frame">
              <img
                src="/profile.jpg"
                alt="Victoria Joseph"
                className="holo-avatar"
              />
            </div>

            <div className="holo-identity">

              <span className="holo-verified">
                DEVELOPER PROFILE
              </span>

              <h2>Victoria Joseph</h2>

              <p className="holo-handle">
                @litewaver
              </p>

              <p className="holo-bio">
                Full-stack developer ♡
                <br />
                Building dreamy things on the web ✦
              </p>

            </div>

          </div>

          {/* Location and website */}
          <div className="holo-meta">

            <span>
              <span className="holo-icon">⌖</span>
              Your City
            </span>

            <a
              href="https://github.com/litewaver"
              target="_blank"
              rel="noreferrer"
            >
              <span className="holo-icon">↗</span>
              GitHub
            </a>

          </div>

          {/* Bottom section */}
          <div className="holo-bottom">

            <div className="holo-socials">

              <a
                href="https://github.com/litewaver"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB ↗
              </a>

              <a
                href="https://www.linkedin.com/in/victoria-joseph-in/"
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN ↗
              </a>

            </div>

            <span className="holo-id">
              VJ // 001
            </span>

          </div>

          {/* Neon corner accents */}
          <span className="holo-corner top-left" />
          <span className="holo-corner top-right" />
          <span className="holo-corner bottom-left" />
          <span className="holo-corner bottom-right" />

        </article>

      </div>

    </section>
  );
}
