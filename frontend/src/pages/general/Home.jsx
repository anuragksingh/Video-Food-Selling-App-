import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Home.module.css";
import {
  AiOutlineHeart,
  AiFillHeart,
  AiOutlineHome,
  AiFillHome,
} from "react-icons/ai";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { FaRegCommentDots } from "react-icons/fa";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [likedVideos, setLikedVideos] = useState({});
  const [savedVideos, setSavedVideos] = useState({});
  const videoRef = useRef(new Map());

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

    videoRef.current.forEach((video) => observer.observe(video));

    return () => observer.disconnect();
  }, [videos]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/food", {
          withCredentials: true,
        });
        setVideos(response.data.foodItem);
      } catch (err) {
        console.log(err);
      }
    };
    fetchVideos();
  }, []);

  const setVideoRef = (id) => (el) => {
    if (!el) videoRef.current.delete(id);
    else videoRef.current.set(id, el);
  };

  async function handleLike(item) {
    const response = await axios.post(
      "http://localhost:3000/api/food/like",
      { foodId: item._id },
      { withCredentials: true }
    );

    const videoId = item._id;
    const wasLiked = response.data.like;

    setLikedVideos((prev) => ({
      ...prev,
      [videoId]: wasLiked,
    }));

    if (response.data.like) {
      setVideos((prev) =>
        prev.map((v) =>
          v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v
        )
      );
    } else {
      setVideos((prev) =>
        prev.map((v) =>
          v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v
        )
      );
    }
  }

  const handleSave = async (videoToSave) => {
    const videoId = videoToSave._id;

    setSavedVideos((prev) => ({
      ...prev,
      [videoId]: !prev[videoId],
    }));

    setVideos((prevVideos) =>
      prevVideos.map((video) => {
        if (video._id === videoId) {
          const newSavesCount = savedVideos[videoId]
            ? video.savesCount - 1
            : video.savesCount + 1;
        }
        return video;
      })
    );

    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: videoId },
        { withCredentials: true }
      );
    } catch (err) {
      setSavedVideos((prev) => ({
        ...prev,
        [videoId]: !prev[videoId],
      }));
      setVideos((prevVideos) =>
        prevVideos.map((video) => {
          if (video._id === videoId) {
            return { ...video, savesCount: videoToSave.savesCount };
          }
          return video;
        })
      );
    }
  };

  return (
    <>
      <div className={styles.videoContainer}>
        {videos.map((item) => (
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
                onClick={() => handleLike(item)}
              >
                {likedVideos[item._id] ? (
                  <AiFillHeart className={styles.icon} color="#cb202d" />
                ) : (
                  <AiOutlineHeart className={styles.icon} />
                )}
                <div className={styles.count}>{item.likeCount ?? 0}</div>
              </div>

              <div
                className={styles.interactionItem}
                onClick={() => handleSave(item)}
              >
                {savedVideos[item._id] ? (
                  <BsBookmarkFill className={styles.icon} color="#cb202d" />
                ) : (
                  <BsBookmark className={styles.icon} />
                )}
              </div>

              <div className={styles.interactionItem}>
                <FaRegCommentDots className={styles.icon} />
                <span className={styles.count}>45</span>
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
        ))}
      </div>
      <nav className={styles.bottomNav}>
        <Link to="/" className={`${styles.navItem} ${styles.active}`}>
          <AiFillHome className={styles.navIcon} />
          <span>Home</span>
        </Link>
        <Link to="/saved" className={styles.navItem}>
          <BsBookmark className={styles.navIcon} />
          <span>Saved</span>
        </Link>
      </nav>
    </>
  );
};

export default Home;
