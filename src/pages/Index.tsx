import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Award, Users, Briefcase, Mail, Phone, MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";
import StaffBubble from "@/components/StaffBubble";
import SS from "@/pages/SS.tsx"

const Index = () => {
  const navigate = useNavigate();

  const staff = [
    { id: "sandro", name: "Sandro Sichinava", role: "Co-Founder" },
    { id: "nika", name: "Nikoloz Ptskialadze", role: "Co-Founder" },
    { id: "pircxo", name: "Nikoloz Pirtskhalava", role: "Marketing Expert" },
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Happy Clients" },
    { icon: Award, number: "50+", label: "Awards Won" },
    { icon: Briefcase, number: "1000+", label: "Projects Completed" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      {/* Hero Section with Staff Bubbles */}
      <section className="flex flex-col items-center justify-center flex-1 py-32 px-4">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-6 gradient-text animate-fade-in">
            COLLWIDE
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-slide-up">
            ჩვენი გუნდი დაგეხმარებათ განვითარებში.
          </p>
        </div>

        {/* Centered Bubbles */}
        <div className="flex flex-wrap justify-center gap-12 max-w-4xl mx-auto">
          {staff.map((member, index) => (
            <StaffBubble
              key={member.id}
              name={member.name}
              role={member.role} 
              image={""} 
              id={member.id === "sandro" ? "SS" : member.id}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/contact" className="btn-primary inline-flex items-center space-x-2">
            <span>დეტალურად</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Company Info Section */}
      <section className="py-20 bg-muted/30">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-up">
              <div>
                <h2 className="text-4xl font-bold mb-6">AXEN Marketing-ის შესახებ</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  AXEN Marketing დაარსდა 2015 წელს და მას შემდეგ ციფრული ტრანსფორმაციის სფეროში წამყვან ადგილს იკავებს. კომპანია ეხმარება ყველა ზომის ბიზნესს მიაღწიოს შთამბეჭდავ ზრდას ინოვაციური მარკეტინგული სტრატეგიების საშუალებით.
                  ჩვენი თანამედროვე ოფისი აერთიანებს შემოქმედებითი პროფესიონალების გუნდს, რომლებიც ორიენტირებულნი არიან გამორჩეული შედეგების მიღწევაზე. AXEN Marketing აერთიანებს სტრატეგიულ აზროვნებასა და უახლეს ტექნოლოგიებს, რათა შექმნას კამპანიები, რომლებიც არა მხოლოდ ვიზუალურად გამორჩეულია, არამედ რეალურ ბიზნეს შედეგებსაც უზრუნველყოფს.
                </p> 
              </div>

              <div className="grid grid-cols-3 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-primary">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-scale-in">
              {/* Optional: Image or illustration */}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio & Clients Section */}
      <section className="py-20 section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">წარმატებული ისტორიები</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We've had the privilege of working with amazing companies across various industries, 
            helping them achieve their marketing goals and drive sustainable growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="bg-card p-8 rounded-lg shadow-soft hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4">გადახედე პროექტებს</h3>
              <p className="text-muted-foreground mb-4">
                Helped a traditional retail company increase their online sales by 400% through 
                comprehensive digital marketing strategies and e-commerce optimization.
              </p>
              <div className="text-primary font-semibold">400% increase in online sales</div>
            </div>

            <div className="bg-card p-8 rounded-lg shadow-soft hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4">რებრენდიგი პროფესიონალებისგან</h3>
              <p className="text-muted-foreground mb-4">
                Completely rebranded and repositioned a B2B software company, resulting in 
                increased market share and improved customer perception.
              </p>
              <div className="text-primary font-semibold">150% increase in lead generation</div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold mb-8">Trusted by Industry Leaders</h3>
            <p className="text-muted-foreground mt-6">
              შეუერთდით ასობით კმაყოფილ კლიენტს, რომლებმაც ჩვენი დახმარებით საკუთარი ბიზნესი გარდაქმნეს.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Card Section */}
      <section className="py-20 bg-primary/5">
        <div className="section-container">
          <div className="max-w-4xl mx-auto bg-card rounded-xl shadow-lg p-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 gradient-text">მზად ხარ დასაწყებად?</h2>
              <p className="text-xl text-muted-foreground">
                დაგვიკავშირდით დღესვე უფასო კონსულტაციისთვის და გაიგეთ, როგორ შეგვიძლია თქვენი ბიზნესის განვითარებაში დახმარება.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">დაგვიკავშირდი ტელეფონზე</h3>
                <a 
                  href="tel:+995579979779" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  +995 579 97 97 79
                </a>
              </div>

              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">მოგვწერე მეილზე</h3>
                <a 
                  href="mailto:axenmarketing@gmail.com" 
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  axenmarketing@gmail.com
                </a>
              </div>

              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">გვესტუმრე</h3>
                <p className="text-muted-foreground">
                  ლუარსაბ ანდრონიკაშვილის N1, <br />
                  თბილისი, საქართველო
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link to="/contact" className="btn-primary inline-flex items-center space-x-2 text-lg px-8 py-4">
                <span>დაიწყე პროექტი</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
