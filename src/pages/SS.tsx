import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, Linkedin } from "lucide-react";
import Navigation from "@/components/Navigation";
import sandroImage from "@/assets/staff-sandro.jpg"; // Make sure this file exists

const SS = () => {
  const staff = {
    name: "Sandro Sichinava",
    role: "Co-Founder",
    image: sandroImage,
    description: "Sandro Sichinava is a co-founder of AXEN Marketing with extensive experience in digital marketing strategy and business growth. He has successfully led multiple campaigns across various industries.",
    email: "sandro@axenmarketing.com",
    phone: "+995 579 97 97 79",
    linkedin: "https://www.linkedin.com/in/sandro-sichinava",
    projects: [
      "Launched 30+ successful marketing campaigns",
      "Increased client revenue by 400%",
      "Led company to win multiple marketing awards"
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 section-container max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Staff Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={staff.image}
              alt={staff.name}
              className="rounded-xl shadow-lg max-w-xs md:max-w-sm"
            />
          </div>

          {/* Staff Info */}
          <div className="space-y-6">
            <h1 className="text-5xl font-bold gradient-text">{staff.name}</h1>
            <h2 className="text-2xl text-muted-foreground">{staff.role}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {staff.description}
            </p>

            {/* Achievements / Projects */}
            {staff.projects && staff.projects.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Achievements / Projects</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {staff.projects.map((project, index) => (
                    <li key={index}>{project}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Contacts */}
            <div className="flex flex-col space-y-2 mt-4">
              {staff.email && (
                <a href={`mailto:${staff.email}`} className="flex items-center text-primary hover:underline">
                  <Mail className="w-5 h-5 mr-2" /> {staff.email}
                </a>
              )}
              {staff.phone && (
                <a href={`tel:${staff.phone}`} className="flex items-center text-primary hover:underline">
                  <Phone className="w-5 h-5 mr-2" /> {staff.phone}
                </a>
              )}
              {staff.linkedin && (
                <a href={staff.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center text-primary hover:underline">
                  <Linkedin className="w-5 h-5 mr-2" /> LinkedIn Profile
                </a>
              )}
            </div>

            {/* Contact Button */}
            <div className="mt-8">
              <Link
                to="/contact"
                className="btn-primary inline-flex items-center space-x-2 px-6 py-3 text-lg"
              >
                <span>დაკავშირება</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SS;
