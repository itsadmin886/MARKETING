import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Linkedin } from "lucide-react";
import Navigation from "@/components/Navigation";

// Staff data
//import sarahImage from "@/assets/staff-sarah.jpg";
//import mikeImage from "@/assets/staff-mike.jpg";
//import johnImage from "@/assets/staff-john.jpg";
//import emmaImage from "@/assets/staff-emma.jpg";

const staffData = {
  sarah: {
    name: "Sarah Johnson",
    role: "Marketing Director",
    //image: sarahImage,
    bio: "Sarah brings over 10 years of marketing expertise to BlueSky Marketing. She specializes in digital transformation and brand strategy, helping companies achieve remarkable growth through innovative marketing solutions.",
    email: "sarah@blueskymarketing.com",
    phone: "+1 (555) 123-4567",
    linkedin: "https://linkedin.com/in/sarahjohnson"
  },
  mike: {
    name: "Mike Chen",
    role: "Creative Designer",
    //image: mikeImage,
    bio: "Mike is our creative powerhouse, crafting visually stunning campaigns that capture attention and drive engagement. His innovative designs have won multiple industry awards and helped brands stand out in competitive markets.",
    email: "mike@blueskymarketing.com",
    phone: "+1 (555) 123-4568",
    linkedin: "https://linkedin.com/in/mikechen"
  },
  john: {
    name: "John Smith",
    role: "CEO & Founder",
    //image: johnImage,
    bio: "John founded BlueSky Marketing with a vision to help businesses reach new heights. With 15+ years in the industry, he leads our strategic direction and maintains relationships with our most important clients.",
    email: "john@blueskymarketing.com",
    phone: "+1 (555) 123-4560",
    linkedin: "https://linkedin.com/in/johnsmith"
  },
  emma: {
    name: "Emma Wilson",
    role: "Account Manager",
    //image: emmaImage,
    bio: "Emma ensures our clients receive exceptional service and results. She manages relationships with key accounts and coordinates project delivery, making sure every campaign exceeds expectations.",
    email: "emma@blueskymarketing.com",
    phone: "+1 (555) 123-4569",
    linkedin: "https://linkedin.com/in/emmawilson"
  }
};

const Staff = () => {
  const { id } = useParams<{ id: string }>();
  const staff = id ? staffData[id as keyof typeof staffData] : null;

  if (!staff) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-24 section-container text-center">
          <h1 className="text-2xl font-bold mb-4">Staff Member Not Found</h1>
          <Link to="/" className="btn-primary">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 section-container">
        <Link 
          to="/" 
          className="inline-flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <div className="staff-bubble w-64 h-64 mx-auto md:mx-0 mb-6">
                <img
                  src={staff.image}
                  alt={staff.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2 gradient-text">{staff.name}</h1>
                <p className="text-xl text-primary font-medium">{staff.role}</p>
              </div>

              <p className="text-muted-foreground leading-relaxed">{staff.bio}</p>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                
                <div className="space-y-3">
                  <a 
                    href={`mailto:${staff.email}`}
                    className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-primary transition-colors group"
                  >
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="group-hover:text-primary transition-colors">{staff.email}</span>
                  </a>

                  <a 
                    href={`tel:${staff.phone}`}
                    className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-primary transition-colors group"
                  >
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="group-hover:text-primary transition-colors">{staff.phone}</span>
                  </a>

                  <a 
                    href={staff.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 rounded-lg border border-border hover:border-primary transition-colors group"
                  >
                    <Linkedin className="w-5 h-5 text-primary" />
                    <span className="group-hover:text-primary transition-colors">LinkedIn Profile</span>
                  </a>
                </div>

                <div className="pt-4">
                  <a 
                    href={`mailto:${staff.email}`}
                    className="btn-primary w-full md:w-auto text-center"
                  >
                    Get in Touch
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Staff;