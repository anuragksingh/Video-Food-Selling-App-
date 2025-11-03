import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import styles from "./Home.module.css";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";

const Saved = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUnsaving, setIsUnsaving] = useState(false);

  const videoRef = useRef(new Map());

  useEffect(() => {
    const fetchSavedVideos = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/food/save",
          {
            withCredentials: true,
          }
        );

        const savedFoods = response.data.savedFoods
          .map((item) => item.food)
          .filter((food) => food && food._id);
        setVideos(savedFoods);
      } catch (err) {
        console.error("Failed to fetch saved videos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedVideos();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoElement = entry.target;
          if (entry.isIntersecting) {
            videoElement.play().catch(() => {});
          } else {
            videoElement.pause();
          }
        });
      },
      { threshold: 0.6 }
    );

    videoRef.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, [videos]);

  const setVideoRef = (id) => (el) => {
    if (el) {
      videoRef.current.set(id, el);
    } else {
      videoRef.current.delete(id);
    }
  };

  const handleUnsave = async (videoToUnsave) => {
    const videoId = videoToUnsave._id;
    setVideos((prevVideos) =>
      prevVideos.filter((video) => video._id !== videoId)
    );

    try {
      await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: videoId },
        { withCredentials: true }
      );
    } catch (error) {
      console.error("Failed to unsave video:", error);
      setVideos((prevVideos) => [...prevVideos, videoToUnsave]);
    }
  };

  if (loading) {
    return (
      <div className={styles.fullPageMessage}>
        <div className={styles.messageContent}>
          <div className={styles.loadingSpinner} />
          <p>Loading saved videos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.videoContainer}>
      {videos.length === 0 ? (
        <div className={styles.fullPageMessage}>
          <div className={styles.messageContent}>
            <BsBookmark size={48} color="#666" />
            <p>No saved videos yet</p>
          </div>
        </div>
      ) : (
        videos.map((item) => (
          <section role="listitem" key={item._id}>
            <video
              ref={setVideoRef(item._id)}
              src={item.video}
              loop
              muted
              playsInline
              className={styles.video}
              preload="metadata"
            />
            <div className={styles.interactionBar}>
              <div
                className={styles.interactionItem}
                onClick={() => handleUnsave(item)}
              >
                <BsBookmarkFill className={styles.icon} color="#cb202d" />
                <span className={styles.count}>Saved</span>
              </div>
            </div>
            <div className={styles.overlay}>
              <div className={styles.contentSection}>
                <h3 className={styles.title}>{item.foodName}</h3>
                <p className={styles.description}>{item.description}</p>
                <Link
                  className={styles.visitStore}
                  to={"/food-partner/" + item.foodPartner}
                >
                  Visit store
                </Link>
              </div>
            </div>
          </section>
        ))
      )}
    </div>
  );
};

export default Saved;
