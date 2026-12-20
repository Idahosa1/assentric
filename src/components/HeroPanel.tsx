import logoLayer from "../assets/logo-layer.svg";
import star from "../assets/star.svg";
import avatar1 from "../assets/avatar-1.png";
import avatar2 from "../assets/avatar-2.png";
import avatar3 from "../assets/avatar-3.png";
import avatar4 from "../assets/avatar-4.png";

const avatars = [
  { src: avatar1, bg: "#dbefff", rotate: -8.35, left: 0 },
  { src: avatar2, bg: "#eeffef", rotate: 0, left: 32 },
  { src: avatar3, bg: "#e0deff", rotate: 8.96, left: 60 },
  { src: avatar4, bg: "#fff9ef", rotate: 0, left: 93.74 },
];

export function HeroPanel({ image }: { image: string }) {
  return (
    <aside className="hero" aria-hidden="true">
      <img className="hero__image" src={image} alt="" />

      <div className="hero__logo">
        <span className="hero__logo-mark">
          <img src={logoLayer} width={10} height={10} alt="" />
        </span>
        <span className="hero__logo-text">Assentric</span>
      </div>

      <div className="hero__social-proof">
        <div className="hero__ratings">
          <div className="hero__avatars">
            {avatars.map((a) => (
              <img
                key={a.src}
                className="hero__avatar"
                src={a.src}
                alt=""
                style={{ left: a.left, background: a.bg, transform: `translateY(-50%) rotate(${a.rotate}deg)` }}
              />
            ))}
          </div>
          <div className="hero__stars">
            <img src={star} width={10} height={10} alt="" />
            <span>4.6 out of 5</span>
          </div>
        </div>
        <div className="hero__copy">
          <p className="hero__copy-title">Join over 25k users</p>
          <p className="hero__copy-sub">Become one of us</p>
        </div>
      </div>
    </aside>
  );
}
