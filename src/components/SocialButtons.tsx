import google from "../assets/google.svg";
import apple from "../assets/apple.svg";
import { Button } from "./Button";

type Props = {
  busy: string | null;
  onSelect: (provider: "Google" | "Apple") => void;
};

export function SocialButtons({ busy, onSelect }: Props) {
  return (
    <div className="socials">
      <Button
        type="button"
        variant="social"
        loading={busy === "Google"}
        disabled={!!busy}
        icon={<img src={google} width={20} height={20} alt="" />}
        onClick={() => onSelect("Google")}
      >
        Continue with Google
      </Button>
      <Button
        type="button"
        variant="social"
        loading={busy === "Apple"}
        disabled={!!busy}
        icon={<img src={apple} width={20} height={20} alt="" />}
        onClick={() => onSelect("Apple")}
      >
        Continue with Apple
      </Button>
    </div>
  );
}
