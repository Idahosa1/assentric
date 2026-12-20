import { avatarTints } from "../data/people";

const layout = [
  { left: 0, top: 0, rotate: -8.35 },
  { left: 28.42, top: 2.23, rotate: 0 },
  { left: 52.08, top: 0.23, rotate: 8.96 },
  { left: 85.42, top: 2.23, rotate: 0 },
];

export function AvatarStack({ images, others }: { images: string[]; others: number }) {
  return (
    <div className="avatars">
      <div className="avatars__pics">
        {images.slice(0, 4).map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="avatars__pic"
            style={{ left: layout[i].left, top: layout[i].top + 2, background: avatarTints[i], transform: `rotate(${layout[i].rotate}deg)` }}
          />
        ))}
      </div>
      <span className="avatars__text">+ {others} others in this group</span>
    </div>
  );
}
