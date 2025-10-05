import { useState } from "react";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";
import projectsByCategoryRaw from "@/data/projects.json";

export type VideoType = "horizontal" | "shots";

export interface ProjectVideo {
  title: string;
  views: string;
  thumbnail: string;
  video: string;
  type?: VideoType;
}

export type ProjectsByCategory = Record<string, ProjectVideo[]>;

const projectsByCategory: ProjectsByCategory = projectsByCategoryRaw;

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [videoOrientations, setVideoOrientations] = useState<Record<number, VideoType>>({});
  const [mutedVideos, setMutedVideos] = useState<Record<number, boolean>>({});

  const categoryThumbnails: Record<string, string> = {
    Starter: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=600&fit=crop",
    Professional: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    Premium: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    Youtube: "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?w=800&h=600&fit=crop",
    Documentary: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=600&fit=crop",
    Explaner: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop",
  };

  const categories = Object.keys(projectsByCategory);

  const getYouTubeEmbedUrl = (url: string) => {
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/
    );
    if (!match) return null;
    const videoId = match[1];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}&mute=1&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3`;
  };

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore my work by category
          </p>
        </div>

        {/* Category Grid */}
        {!selectedCategory ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Card
                key={category}
                className="group overflow-hidden bg-background border-border hover:border-primary transition-all duration-300 cursor-pointer animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedCategory(category)}
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={categoryThumbnails[category]}
                    alt={category}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-3xl font-bold mb-2 text-white group-hover:text-primary transition-colors">
                        {category}
                      </h3>
                      <p className="text-sm text-gray-300">
                        {projectsByCategory[category]?.length || 0} videos
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          /* Selected Category Overlay */
          <div className="fixed inset-0 bg-background z-50 overflow-y-auto animate-fade-in">
            <div className="container mx-auto px-4 py-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-3xl font-bold">
                  {selectedCategory} <span className="text-primary">Videos</span>
                </h3>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="p-2 hover:bg-primary/10 rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X size={32} className="text-primary" />
                </button>
              </div>

              {/* Video Grid */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-${
                  projectsByCategory[selectedCategory]?.every(v => v.type === "shots") ? 4 : 3
                } gap-6`}
              >
                {projectsByCategory[selectedCategory]?.map((video, index) => {
                  const isYouTube = video.video.includes("youtu");
                  const embedUrl = isYouTube ? getYouTubeEmbedUrl(video.video) : null;
                  const isShots = video.type === "shots";
                  const isMuted = mutedVideos[index] ?? true;

                  return (
                    <Card
                      key={`${video.title}-${index}`}
                      className={`group overflow-hidden border-border hover:border-primary transition-all duration-300 animate-fade-in
                        ${isShots ? "sm:col-span-1 md:col-span-1 lg:col-span-1" : "sm:col-span-1 md:col-span-2 lg:col-span-1"}`}
                      style={{ animationDelay: `${index * 50}ms`, backgroundColor: "#e5e5e5" }}
                    >
                      <div className={`relative overflow-hidden ${isShots ? "aspect-[9/16]" : "aspect-video"}`}>
                        {!isYouTube ? (
                          <video
                            src={video.video}
                            className="absolute inset-0 w-full h-full object-cover"
                            autoPlay
                            loop
                            muted={isMuted}
                            playsInline
                            onLoadedMetadata={(e) => {
                              const v = e.currentTarget;
                              const detected = v.videoWidth < v.videoHeight ? "shots" : "horizontal";
                              setVideoOrientations((prev) => ({ ...prev, [index]: detected }));
                            }}
                          />
                        ) : (
                          <iframe
                            src={embedUrl || ""}
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                          />
                        )}

                        {/* Hover overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-between items-center">
                          <div>
                            <h4 className="text-xl font-bold text-white">{video.title}</h4>
                            <p className="text-sm text-gray-300">{video.views} views</p>
                          </div>
                          {!isYouTube && (
                            <button
                              onClick={() => setMutedVideos((prev) => ({ ...prev, [index]: !isMuted }))}
                              className="bg-white/30 hover:bg-white/50 text-black rounded-full p-2 transition"
                              aria-label={isMuted ? "Unmute video" : "Mute video"}
                            >
                              {isMuted ? "🔇" : "🔊"}
                            </button>
                          )}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
