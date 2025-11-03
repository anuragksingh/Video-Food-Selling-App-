import React, { useState } from "react";
import styles from "./CreateFood.module.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const UploadIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const VideoIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="23 7 16 12 23 17 23 7" />
    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
  </svg>
);

const CreateFood = () => {
  const [formDatas, setFormDatas] = useState({
    foodName: "",
    description: "",
    video: null,
  });

  const [videoPreview, setVideoPreview] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = React.useRef(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormDatas((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormDatas((prev) => ({
        ...prev,
        video: file,
      }));
      const videoUrl = URL.createObjectURL(file);
      setVideoPreview(videoUrl);
      setIsPlaying(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("foodName", formDatas.foodName);
    data.append("video", formDatas.video);
    data.append("description", formDatas.description);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/food",
        data,
        {
          withCredentials: true,
        }
      );
      console.log("NEW RESPONSE v2:", response.data);

      navigate("/");
    } catch (error) {
      console.error("Error creating food item:", error);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formCard}>
        <h1 className={styles.title}>Create New Food Item</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="video" className={styles.label}>
              Food Video
            </label>
            <div className={styles.videoInput}>
              {videoPreview ? (
                <div className={styles.videoPreviewContainer}>
                  <video
                    ref={videoRef}
                    src={videoPreview}
                    className={styles.videoPreview}
                    loop
                    muted
                    playsInline
                    onLoadedMetadata={() => {
                      if (videoRef.current) {
                        videoRef.current.play();
                        setIsPlaying(true);
                      }
                    }}
                  />
                  <button
                    type="button"
                    className={styles.changeVideo}
                    onClick={() => {
                      if (videoPreview) {
                        URL.revokeObjectURL(videoPreview);
                      }
                      setVideoPreview(null);
                      setFormDatas((prev) => ({ ...prev, video: null }));
                      setIsPlaying(false);
                    }}
                  >
                    Change Video
                  </button>
                </div>
              ) : (
                <div className={styles.uploadPrompt}>
                  <UploadIcon />
                  <div className={styles.uploadText}>
                    <VideoIcon />
                    <span className={styles.primaryText}>
                      Click to upload video
                    </span>
                    <span className={styles.supportText}>
                      MP4, WebM or Ogg (max 100MB)
                    </span>
                  </div>
                  <div className={styles.dragText}>
                    or drag and drop your video here
                  </div>
                </div>
              )}
              <input
                type="file"
                id="video"
                accept="video/*"
                onChange={handleVideoChange}
                className={styles.fileInput}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Food Name
            </label>
            <input
              type="text"
              id="foodName"
              name="foodName"
              value={formDatas.foodName}
              onChange={handleInputChange}
              className={styles.input}
              placeholder="Enter food name"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="description" className={styles.label}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formDatas.description}
              onChange={handleInputChange}
              className={styles.textarea}
              placeholder="Enter food description"
              rows="4"
              required
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Create Food Item
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateFood;
