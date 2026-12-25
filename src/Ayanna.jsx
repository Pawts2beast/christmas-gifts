import { useEffect, useRef, useState } from "react";
import "./App.css";

import moon from "./assets/moon.jpg";
import tree1 from "./assets/tree.jpg";
import tree2 from "./assets/tree2.jpg";
import tree3 from "./assets/tree3.jpg";
import snowman1 from "./assets/Snowman.jpg";
import snowman2 from "./assets/Snowmen.jpg";
import sleigh from "./assets/Santa.jpg";
import giftBottom from "./assets/bottom.jpg";
import giftLid from "./assets/top.jpg";

import pic1 from "./assets/Ayannap1.jpg";
import pic2 from "./assets/Ayannap2.jpg";
import pic3 from "./assets/Ayannap3.jpg";
import pic4 from "./assets/Ayannap4.jpg";
import vid from "./assets/vid.mp4";
import vidThumb from "./assets/thumb.jpg";

const photos = [
  { src: pic1, caption: "", tag: "EXHIBIT A" },
  { src: pic2, caption: "", tag: "EXHIBIT B" },
  { src: pic3, caption: "", tag: "EXHIBIT C" },
  { src: pic4, caption: "", tag: "EXHIBIT D" },
];

/* ---------- SNOWFLAKES ---------- */
function Snow() {
  const flakes = ["❄", "❅", "❆", "✻", "✼", "❉"];
  return (
    <div className="snow" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${(i * 29) % 100}%`,
            animationDelay: `${(i % 11) * -1.4}s`,
            animationDuration: `${9 + (i % 9)}s`,
            fontSize: `${10 + (i % 7) * 3}px`,
            opacity: 0.55 + (i % 4) * 0.1,
          }}
        >
          {flakes[i % flakes.length]}
        </span>
      ))}
    </div>
  );
}

/* ---------- GARLAND ---------- */
function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} className={i % 2 === 0 ? "bulb gold" : "bulb red"}>
          ●
        </span>
      ))}
    </div>
  );
}

/* ---------- WINTER SCENE ---------- */
function WinterScene() {
  return (
    <div className="winter-scene" aria-hidden="true">
      <img className="moon" src={moon} alt="" />

      <svg className="hills" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
          fill="#0b2a1f"
          d="M0,220 C240,160 420,260 720,200 C1020,140 1200,240 1440,190 L1440,320 L0,320 Z"
        />
        <path
          fill="#0e3326"
          d="M0,260 C280,200 500,300 780,250 C1060,200 1260,290 1440,240 L1440,320 L0,320 Z"
        />
      </svg>

      <img className="tree tree-1" src={tree1} alt="" />
      <img className="tree tree-2" src={tree2} alt="" />
      <img className="tree tree-3" src={tree3} alt="" />

      <img className="snowman snowman-1" src={snowman1} alt="" />
      <img className="snowman snowman-2" src={snowman2} alt="" />

      <img className="sleigh" src={sleigh} alt="" />

      <svg className="snow-drift" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path
          fill="#fff8e9"
          d="M0,150 C180,110 320,180 520,150 C700,120 820,190 1020,160 C1220,130 1340,190 1440,150 L1440,220 L0,220 Z"
        />
        <path
          fill="#ffffff"
          d="M0,180 C200,150 380,200 600,175 C820,150 960,205 1160,180 C1320,160 1400,200 1440,180 L1440,220 L0,220 Z"
          opacity="0.95"
        />
      </svg>
    </div>
  );
}

/* ---------- GIFT BOX ---------- */
function GiftBox({ onOpen, opening }) {
  return (
    <button
      className={`gift-button ${opening ? "opening" : ""}`}
      onClick={onOpen}
      aria-label="Open your Christmas gift"
    >
      <img className="gift-bottom" src={giftBottom} alt="" />
      <img className="gift-lid-img" src={giftLid} alt="" />
      <span className="sparkle s1">✦</span>
      <span className="sparkle s2">✧</span>
      <span className="sparkle s3">✦</span>
      <span className="sparkle s4">✧</span>
      {opening && <span className="gift-burst" />}
    </button>
  );
}

/* ---------- CONFETTI ---------- */
function Confetti() {
  const colors = ["#c83e49", "#e8c879", "#fff8e9", "#4d8a62", "#bd3542", "#ffd966"];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 90 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i % 13) * 0.06}s`,
            animationDuration: `${2.2 + (i % 5) * 0.35}s`,
            background: colors[i % colors.length],
            width: `${6 + (i % 4) * 2}px`,
            height: `${8 + (i % 4) * 2.5}px`,
            borderRadius: i % 3 === 0 ? "50%" : "2px",
          }}
        />
      ))}
    </div>
  );
}

/* ---------- PHOTO CARD ---------- */
function PhotoCard({ photo, index }) {
  return (
    <div className={`photo-card photo-${index + 1}`}>
      <div className="photo-frame">
        <img
          src={photo.src}
          alt={photo.caption}
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.nextSibling.style.display = "grid";
          }}
        />
        <div className="photo-placeholder">
          <span>📸</span>
          ADD YOUR PHOTO
        </div>
        <span className="photo-tape" />
      </div>
      <p className="photo-tag">{photo.tag}</p>
      <p className="photo-caption">{photo.caption}</p>
    </div>
  );
}

/* ---------- VIDEO CARD (auto fullscreen + autoplay) ---------- */
function VideoCard({ autoPlay = false }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!autoPlay) return;
    const t = setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 700);
    return () => clearTimeout(t);
  }, [autoPlay]);

  function handleClick() {
    const v = videoRef.current;
    if (!v) return;

    const req =
      v.requestFullscreen ||
      v.webkitRequestFullscreen ||
      v.mozRequestFullScreen ||
      v.msRequestFullscreen;

    if (req) {
      try {
        const r = req.call(v);
        if (r && typeof r.catch === "function") r.catch(() => {});
      } catch {
        /* ignore */
      }
    }

    v.play().catch(() => {});
  }

  return (
    <div className="video-frame" onClick={handleClick}>
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster={vidThumb}
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
      >
        <source src={vid} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </div>
  );
}

export default function Ayanna() {
  const [stage, setStage] = useState("landing");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [seqStep, setSeqStep] = useState(0);

  function openGift() {
    if (stage !== "landing") return;

    const el = document.documentElement;
    const req =
      el.requestFullscreen ||
      el.webkitRequestFullscreen ||
      el.mozRequestFullScreen ||
      el.msRequestFullscreen;

    if (req) {
      try {
        const r = req.call(el);
        if (r && typeof r.catch === "function") r.catch(() => {});
      } catch {
        /* ignore */
      }
    }

    setStage("opening");
  }

  useEffect(() => {
    if (stage !== "opening") return;
    const t = setTimeout(() => {
      setStage("sequence");
      setSeqStep(1);
    }, 1200);
    return () => clearTimeout(t);
  }, [stage]);

  useEffect(() => {
    if (stage !== "sequence") return;
    if (seqStep >= 5) {
      const t = setTimeout(() => setStage("final"), 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setSeqStep((s) => s + 1), 750);
    return () => clearTimeout(t);
  }, [stage, seqStep]);

  function replay() {
    setStage("landing");
    setSelectedPhoto(null);
    setSeqStep(0);

    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  const isLanding = stage === "landing" || stage === "opening";

  return (
    <main className={`website stage-${stage}`}>
      <Snow />
      <WinterScene />
      <Garland />

      {isLanding && (
        <section className={`hero ${stage === "opening" ? "opening" : ""}`}>
          <div className="hero-content">
            <p className="eyebrow">★ MERRY CHRISTMAS ★</p>
            <h1>
              HO HO <em>Ho</em>
            </h1>
            <p className="intro">A Gift For Ayanna Azalia Adonai Blanchard</p>

            <div className="gift-container">
              <GiftBox onOpen={openGift} opening={stage === "opening"} />
            </div>

            {stage === "landing" && (
              <button className="open-button" onClick={openGift}>
                OPEN IT
              </button>
            )}

            {stage === "opening" && (
              <p className="loading-text">RELEASING THE CHRISTMAS CHAOS...</p>
            )}
          </div>
        </section>
      )}

      {stage === "sequence" && (
        <section className="sequence-stage">
          <Confetti />

          <div className="sequence-counter">
            {seqStep} <span>/ 5</span>
          </div>

          <div className="sequence-stack">
            {seqStep >= 1 && (
              <div className="seq-item seq-photo-1" key="p1">
                <PhotoCard photo={photos[0]} index={0} />
              </div>
            )}
            {seqStep >= 2 && (
              <div className="seq-item seq-photo-2" key="p2">
                <PhotoCard photo={photos[1]} index={1} />
              </div>
            )}
            {seqStep >= 3 && (
              <div className="seq-item seq-photo-3" key="p3">
                <PhotoCard photo={photos[2]} index={2} />
              </div>
            )}
            {seqStep >= 4 && (
              <div className="seq-item seq-photo-4" key="p4">
                <PhotoCard photo={photos[3]} index={3} />
              </div>
            )}
            {seqStep >= 5 && (
              <div className="seq-item seq-video" key="v1">
                <VideoCard autoPlay />
              </div>
            )}
          </div>

          <p className="sequence-caption">
            {seqStep <= 4
              ? "UNBOXING THE EVIDENCE..."
              : "AND FINALLY... THE MAIN EVENT"}
          </p>
        </section>
      )}

      {stage === "final" && (
        <section className="reveal-stage">
          <Confetti />

          <div className="reveal-header">
            <p className="eyebrow">★ THE NORTH POLE HAS LOST CONTROL ★</p>
            <h1>
              SUR<em>PR</em>ISE!!!
            </h1>
            <div className="stamp">
              OFFICIALLY
              <br />
              QUESTIONABLE
            </div>
          </div>

          <div className="photo-grid">
            {photos.map((photo, index) => (
              <button
                className={`photo-card photo-${index + 1}`}
                key={photo.src}
                style={{ "--i": index }}
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="photo-frame">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.nextSibling.style.display = "grid";
                    }}
                  />
                  <div className="photo-placeholder">
                    <span>📸</span>
                    ADD YOUR PHOTO
                  </div>
                  <span className="photo-tape" />
                </div>
                <p className="photo-tag">{photo.tag}</p>
                <p className="photo-caption">{photo.caption}</p>
              </button>
            ))}
          </div>

          <div className="final-row">
            <VideoCard />

            <div className="final-card">
              <div className="final-stars"> ❄ </div>
              <p className="eyebrow">OFFICIAL NORTH POLE CERTIFICATE</p>
              <h2>
                MERRY CHRISTMAS,
                <br />
                <em>Ayanna.</em>
              </h2>
              <p>
                From The Prize
                <br />
                Aka The Big Drop, Aka The Humble King, Aka Jashorn.
              </p>
              <button className="replay-button" onClick={replay}>
                ↻ OPEN IT AGAIN
              </button>
            </div>
          </div>
        </section>
      )}

      {selectedPhoto && (
        <div className="photo-modal" onClick={() => setSelectedPhoto(null)}>
          <button className="close-modal" onClick={() => setSelectedPhoto(null)}>
            ×
          </button>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedPhoto.src} alt="Selected memory" />
            <p>{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </main>
  );
}