import { Video, Camera, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const skills = [
    {
      icon: Video,
      title: "Video Editing",
      description: "Expert in creating cinematic edits that captivate audiences across all platforms.",
      details: "Proficient in Adobe Premiere Pro, Final Cut Pro, and DaVinci Resolve. Specialized in color grading, motion graphics, and seamless transitions. Experience with various video formats including short-form content, documentaries, and commercial projects.",
    },
    {
      icon: Camera,
      title: "Camera Handling",
      description: "Professional camera operation and cinematography for capturing perfect shots.",
      details: "Skilled in DSLR and mirrorless camera systems, lighting setups, and composition techniques. Expert in framing, depth of field control, and capturing dynamic footage in various environments and conditions.",
    },
    {
      icon: Users,
      title: "Social Media Management",
      description: "Strategic content creation and management for maximum engagement and reach.",
      details: "Comprehensive experience in content planning, scheduling, and analytics across Instagram, YouTube, TikTok, and other platforms. Expertise in trend analysis, audience engagement strategies, and viral content creation.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-primary">US</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A passionate visual storyteller specializing in video editing, camera work, and social media content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="p-6 bg-background border-border hover:border-primary transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 animate-fade-in group overflow-hidden relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
                <skill.icon size={48} />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {skill.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-2">{skill.description}</p>
              <div className="max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-500 ease-in-out">
                <p className="text-muted-foreground text-sm mt-3 pt-3 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {skill.details}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center max-w-3xl mx-auto animate-fade-in">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Transforming raw footage into compelling stories that engage audiences and drive results.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
