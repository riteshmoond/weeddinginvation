import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const families = {
    groom: "Akshat's Family",
    bride: "Poonam's Family",
  };

  useEffect(() => {
    const playMusic = async () => {
      try {
        if (audioRef.current) {
          audioRef.current.volume = 0.6;
          await audioRef.current.play();
          setIsPlaying(true);
        }
      } catch (err) {
        console.log("Autoplay blocked, will try on first user interaction");
      }
    };
    playMusic();

    const handleFirstInteraction = async () => {
      try {
        if (audioRef.current) {
          await audioRef.current.play();
          setIsPlaying(true);
        }
      } catch {}
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("touchstart", handleFirstInteraction);

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  const toggleMusic = () => {
    if (!isPlaying) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="hero">
      {/* 🎵 Background Music */}
      <audio ref={audioRef} loop preload="auto">
        {/* public files should be referenced from root (/) */}
        <source src="/tere_sang_reh_kar.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <div className="hero-box">
        {/* 🎆 Fireworks */}
        <div className="fireworks">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <h1>Save Date</h1>
        <p>19 April 2026</p>
        <h1>Akshat & Poonam</h1>
        <p>Are getting married 💍</p>

        <p className="family-line">
          Together with their families:{" "}
          <strong>{families.groom}</strong> &{" "}
          <strong>{families.bride}</strong>
        </p>

        <button onClick={() => navigate("/rsvp")}>
          Confirm Your Presence
        </button>

        <button
          className="next-btn"
          onClick={() => navigate("/love-story")}
        >
          Read Our Love Story →
        </button>

        {/* 🎶 Music Control Button */}
        <button className="music-btn" onClick={toggleMusic}>
          {isPlaying ? "🔊 Music On" : "🔇 Music Off"}
        </button>
      </div>
    </section>
  );
}