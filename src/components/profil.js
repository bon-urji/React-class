import "./profile.css";

export default function Profile() {
  return (
    <div className="page-bg">
      <div className="profile-card">
        <div className="image-wrapper">
          <img
            src="https://i.imgur.com/yXOvdOSs.jpg"
            alt="Profile"
          />
        </div>

        <h2>Bonsa Tamasgen</h2>
        <p>Frontend Developer</p>

        <div className="buttons">
          <button>Follow</button>
          <button className="outline">Message</button>
        </div>
      </div>
    </div>
  );
}
