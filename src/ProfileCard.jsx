import { FaGithub, FaLinkedin } from "react-icons/fa";

function ProfileCard() {
  return (
    <div className="card">
      <img src="/profile.jpg" alt="Profile" className="profile-img" />

      <h2>Zainab Fatimah</h2>
      <h4>Frontend Developer</h4>

      <p>
        IT student passionate about web development and learning modern
        technologies like React and Next.js.
      </p>

      <div className="social-icons">
        <a
          href="https://github.com/Zainabfatimahh"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/zainab-fatimah"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>
      </div>
    </div>
  );
}

export default ProfileCard;


