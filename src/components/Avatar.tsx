import { profile } from "../data/profile";

export function Avatar() {
  return <picture className="avatar">
    <source type="image/avif" srcSet="/media/portrait-480.avif" />
    <img src="/media/portrait-480.webp" alt={`Photo of ${profile.name}`} width="480" height="643" />
  </picture>;
}
