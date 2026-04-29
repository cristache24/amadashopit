import React from "react";
import "./AboutSectionStyles.css";
import { Link } from "react-router-dom";

// Imagini de placeholder generate din cod pentru demo
const placeHolderImg =
  "https://images.unsplash.com/photo-1577083288073-40892c0860a4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80";
const placeHolderImg2 =
  "https://images.unsplash.com/photo-1596718013622-ae933f4dc807?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80";

const AboutSection = () => {
  return (
    <div className="about-section py-5">
      {/* Elemente decorative maritime create prin CSS */}
      <div className="maritime-elements">
        <div className="ship"></div>
        <div className="ship ship2"></div>
        <div className="anchor"></div>
        <div className="compass"></div>
        <div className="bubble bubble1"></div>
        <div className="bubble bubble2"></div>
        <div className="bubble bubble3"></div>
      </div>

      <div className="container position-relative">
        <div className="vintage-badge">
          <div className="vintage-badge-inner">
            <span>Din</span>
            <span className="vintage-year">2012</span>
          </div>
        </div>

        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="mb-4 section-title">Familia Caras Antichități</h2>
            <div className="divider-container">
              <div className="divider"></div>
            </div>
            <p className="mb-3 section-text">
              Bine ați venit în universul fascinant al Familiei Caras,
              colecționari pasionați de antichități și comori unice din toate
              colțurile lumii.
            </p>
            <p className="mb-3 section-text">
              De peste un deceniu, navigăm mările și străbatem continentele în
              căutarea celor mai rare și valoroase piese de artă, mobilier,
              bijuterii și obiecte de colecție care poartă în ele spiritul
              vremurilor apuse.
            </p>
            <p className="mb-4 section-text">
              Fiecare obiect din colecția noastră are o poveste unică și o
              valoare inestimabilă, fiind martorul tăcut al unor epoci și
              civilizații care au modelat istoria omenirii.
            </p>

            <div className="specialties-section mb-4">
              <h5 className="specialty-title">Specializările Noastre:</h5>
              <div className="row">
                <div className="col-6">
                  <ul className="specialty-list">
                    <li>
                      <i className="fas fa-gem me-2"></i> Bijuterii Vintage
                    </li>
                    <li>
                      <i className="fas fa-chair me-2"></i> Mobilier Antic
                    </li>
                    <li>
                      <i className="fas fa-book me-2"></i> Cărți Rare
                    </li>
                  </ul>
                </div>
                <div className="col-6">
                  <ul className="specialty-list">
                    <li>
                      <i className="fas fa-chess-knight me-2"></i> Artă Clasică
                    </li>
                    <li>
                      <i className="fas fa-wine-glass-alt me-2"></i> Porțelan și
                      Sticlă
                    </li>
                    <li>
                      <i className="fas fa-compass me-2"></i> Instrumente
                      Nautice
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap mt-4 action-buttons">
              <Link
                to="/products"
                className="btn btn-light btn-animated me-3 px-4 py-2 mb-2"
              >
                <i className="fas fa-search me-2"></i>
                Explorează Colecția
              </Link>
              <Link
                to="/contact"
                className="btn btn-outline-light btn-animated px-4 py-2 mb-2"
              >
                <i className="fas fa-envelope me-2"></i>
                Contactează-ne
              </Link>
            </div>
          </div>
          <div className="col-md-6 text-center mt-5 mt-md-0">
            <div className="image-gallery">
              <div className="main-image">
                <div className="antique-frame">
                  <img
                    src={placeHolderImg}
                    alt="Peisaj Istoric"
                    className="img-fluid main-gallery-img"
                  />
                  <div className="frame-badge">Est. 2012</div>
                </div>
              </div>
              <div className="small-images mt-4">
                <div className="row">
                  <div className="col-4">
                    <img
                      src={placeHolderImg2}
                      alt="Artă Clasică"
                      className="img-fluid small-gallery-img"
                    />
                    <div className="image-caption">Artă Clasică</div>
                  </div>
                  <div className="col-4">
                    <div className="quote-box">
                      <i className="fas fa-quote-left quote-icon"></i>
                      <p className="quote-text">
                        Fiecare obiect spune o poveste din trecut
                      </p>
                    </div>
                  </div>
                  <div className="col-4">
                    <img
                      src={placeHolderImg}
                      alt="Comori Nautice"
                      className="img-fluid small-gallery-img"
                    />
                    <div className="image-caption">Comori Nautice</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-12">
            <div className="testimonial-section">
              <div className="testimonial">
                <i className="fas fa-quote-left testimonial-quote"></i>
                <p className="testimonial-text">
                  Un adevărat paradis pentru orice colecționar. Familia Caras a
                  transformat pasiunea pentru antichități într-o artă!
                </p>
                <div className="testimonial-author">
                  — Revista De Artă și Antichități, 2022
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
