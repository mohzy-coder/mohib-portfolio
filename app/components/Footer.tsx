import { profile } from "../content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <a className="brand" href="#top">
          <span className="mk">M</span>
          {profile.name}
        </a>
        <div className="links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin.url} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.github.url} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={profile.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
        <div className="fine">© {new Date().getFullYear()} {profile.name}</div>
      </div>
    </footer>
  );
}
