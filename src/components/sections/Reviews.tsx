import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";

const Reviews = () => {
  const reviews = [
    {
      name: "Taher N",
      role: "Youtuber",
      company: "TravelScape",
      rating: 5,
      link:"https://www.freelancer.in/u/dariousdarious31?review_context_id=38027901&review_type=project&sb=t",
      text: "Darious has done a great job for multiple projects for me over the past year. His communication skills are excellent, and he was great at keepiing me informed, and always got the work done ahead of schedule. He is extremely intelligent and good at adapting to changes I needed, and any curveballs that happened in my project.",
      avatar: "https://www.freelancer.com/ppic/197198501/logo/64007651/profile_logo_64007651.jpg?image-optimizer=force&format=webply&width=200",
    },
    {
      name: "Nathan H",
      role: "Content Creator",
      company: "YouTube Channel",
      rating: 5,
      link:"https://www.freelancer.in/u/dariousdarious31?review_context_id=34327086&review_type=project&sb=t",
      text: "Great work AGAIN! will re hire for more work. Thanks",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    },
    {
      name: "James M",
      role: "Founder",
      company: "Startup Hub",
      rating: 5,
      link:"https://www.freelancer.in/u/dariousdarious31?review_context_id=2097750&review_type=contest&sb=t",
      text: "Good Work man. Thanks.",
      avatar: "https://www.freelancer.com/ppic/194799504/logo/46780101/profile_logo_46780101.jpg?image-optimizer=force&format=webply&width=200",
    },
    {
      name: "David Martinez",
      role: "Event Manager",
      company: "Elite Events",
      rating: 5,
      text: "His choice of clips were great. He had excellent understanding of YouTube's guidelines. His delivery time was quick and his constant communication helped keep everything running on time. A few of the videos needed changes which he did in no time at all. I will be hiring Darious as my ongoing video editor, and I definitely recommend you hire him too.",
      avatar: "https://yt3.googleusercontent.com/6hFNDoRtTPc5aEZbjMWiUAIOcdsYXwzGZjpVAQIwVqltGiLXnbPAvBDCVTkeNFX3w4ztEoPVFQ=s160-c-k-c0x00ffffff-no-rj",
    },
    {
      name: "NatePaul",
      role: "Brand Manager",
      company: "GYMROOS",
      rating: 4,
      text: "Amazing videos! did everything we ask for and more! will be re hiring again for more projects :) Thanks mate",
      avatar: "https://gymroos.com.au/cdn/shop/files/WHITE-NEW-ERA-SITE_2cc0dc95-a38f-4585-af4e-5d6df7761ef2.png?v=1728555072&width=100",
    },
  ];

  return (
    <section id="reviews" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Client <span className="text-primary">Reviews</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it - here's what clients say about working together
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="text-primary mb-4" size={32} />
              
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 italic">"{review.text}"</p>

              <div className="flex items-center">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full mr-4 bg-muted"
                />
                <div>
                  <h4 className="font-bold text-foreground">{review.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {review.role} at {review.company}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in">
          <div className="inline-flex items-center justify-center bg-card border border-primary rounded-full px-6 py-3">
            <Star className="fill-primary text-primary mr-2" size={24} />
            <span className="text-2xl font-bold text-primary">4.9/5</span>
            <span className="text-muted-foreground ml-2">Average Rating (200+ reviews)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
