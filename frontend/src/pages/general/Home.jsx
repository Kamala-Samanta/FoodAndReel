import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const videoRefs = useRef([]);
  const playableVideos = useMemo(
    () => videos.filter((video) => video.video || video.url || video.videoUrl),
    [videos]
  );

  useEffect(() => {
    let isCancelled = false;

    const fetchVideos = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/food", {
          withCredentials: true,
        });
        if (!isCancelled) {
          setVideos(response.data?.foodItems || []);
        }
      } catch (error) {
        if (!isCancelled) {
          console.error("Failed to load videos", error);
        }
      }
    };

    fetchVideos();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    document.body.classList.add("reels-body");
    return () => {
      document.body.classList.remove("reels-body");
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const videoEl = entry.target;
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.6 }
    );

    videoRefs.current = videoRefs.current.slice(0, playableVideos.length);

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    if (videoRefs.current[0]) {
      videoRefs.current[0].play().catch(() => {});
    }

    return () => {
      observer.disconnect();
      videoRefs.current.forEach((video) => video?.pause());
    };
  }, [playableVideos]);

  return (
    <main className="reels-page">
      <div className="reels-track">
        {playableVideos.map((video, index) => (
          <section
            className="reel-card"
            key={video._id || video.id || video.video || video.url || index}
          >
            <div className="reel-overlay">
              <div className="reel-meta">
                <div className="reel-title">{video.name || video.title}</div>
                <p className="reel-description">
                  {video.description || "Fresh picks from this partner."}
                </p>
              </div>
              <a
                className="reel-button"
                href={video.storeUrl || video.storeLink || "#"}
                target={
                  video.storeUrl || video.storeLink ? "_blank" : undefined
                }
                rel={
                  video.storeUrl || video.storeLink ? "noreferrer" : undefined
                }
              >
                Visit store
              </a>
            </div>
            <div className="reel-gradient" />
            <video
              className="reel-video"
              src={video.video || video.url || video.videoUrl}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              muted
              loop
              playsInline
              preload="metadata"
            />
          </section>
        ))}
        {playableVideos.length === 0 && (
          <section className="reel-card">
            <div className="reel-overlay">
              <div className="reel-meta">
                <div className="reel-title">No videos yet</div>
                <p className="reel-description">
                  Check back soon for fresh reels from our partners.
                </p>
              </div>
            </div>
            <div className="reel-gradient" />
            <div className="reel-video" style={{ background: "#0b0c10" }} />
          </section>
        )}
      </div>
    </main>
  );
};

export default Home;
