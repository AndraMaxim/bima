import React from "react";

const PresentationVideo: React.FC = () => {
  return (
    <section
      id="prezentare"
      className="presentationVideo"
      aria-labelledby="presentation-video-title"
      aria-describedby="presentation-video-description"
    >
      <div className="container presentationVideoInner">
        <div className="presentationVideoText">
          <h2
            id="presentation-video-title"
            className="presentationVideoTitle serif"
          >
            Cunoaște BIMA
          </h2>

          <p
            id="presentation-video-description"
            className="presentationVideoLead"
          >
            Urmărește video-ul de prezentare. Află cine suntem, ce facem și cum
            susținem persoanele cu dizabilități.
          </p>

          <p className="presentationVideoLinkText">
            Dacă playerul nu funcționează corect, poți deschide video-ul direct
            pe{" "}
            <a
              href="https://www.youtube.com/watch?v=AG7oSUunrF0"
              target="_blank"
              rel="noreferrer"
              className="presentationVideoLink"
            >
              YouTube
              <span className="srOnly">, se deschide într-o filă nouă</span>
            </a>
            .
          </p>
        </div>

        <div className="presentationVideoFrame">
          <iframe
            src="https://www.youtube.com/embed/AG7oSUunrF0"
            title="Video de prezentare BIMA pe YouTube"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
};

export default PresentationVideo;
