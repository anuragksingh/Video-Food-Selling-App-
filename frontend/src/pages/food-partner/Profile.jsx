import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../../styles/profile.css";

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        if (response.data && response.data.foodPartner) {
          setProfile(response.data.foodPartner);
          setVideos(response.data.foodPartner.foodItem);
        } else {
          console.error(
            "Data format is incorrect. 'foodPartner' key not found."
          );
        }
      })
      .catch((error) => {
        console.error("Error fetching profile data:", error);
      });
  }, [id]);


  if (!profile) {
    return <div>Loading profile...</div>;
  }

  return (
    <main className="profile-page">
      <section className="profile-header">
        {/* --- Business Info --- */}
        <div className="profile-meta">
          <img
            className="profile-avatar"
            src={
              profile.avatarUrl ||
              "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=60"
            }
            alt={`${profile.businessName}'s avatar`}
          />
          <div className="profile-info">
            <h1
              className="profile-pill profile-business"
              title={profile.businessName}
            >
              {profile.businessName}
            </h1>
            <p className="profile-pill profile-address" title={profile.address}>
              {profile.address}
            </p>
          </div>
        </div>

        {/* --- Business Stats --- */}
        <div className="profile-stats" role="list" aria-label="Stats">
          <div className="profile-stat" role="listitem">
            <span className="profile-stat-label">total meals</span>
            <span className="profile-stat-value">
              {profile.totalMeals ?? "0"}
            </span>
          </div>
          <div className="profile-stat" role="listitem">
            <span className="profile-stat-label">customer served</span>
            <span className="profile-stat-value">
              {profile.customersServed ?? "0"}
            </span>
          </div>
        </div>
      </section>

      {/* A separator is not strictly needed if gap is used, but included if you want it */}
      {/* <hr className="profile-sep" /> */}

      {/* --- Videos Grid --- */}
      <section className="profile-grid" aria-label="Videos">
        {videos.map((item) => (
          <div key={item._id || item._id} className="profile-grid-item">
            <video
              className="profile-grid-video"
              src={item.video}
              muted
              autoPlay
              loop
              playsInline
              title={item.title || "Food item video"}
              style={{objectFit: 'cover',width: '100%', height: '100%'}}
            ></video>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Profile;
