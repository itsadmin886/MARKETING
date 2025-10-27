import { Link } from "react-router-dom";

interface StaffBubbleProps {
  name: string;
  role: string;
  image: string;
  id: string;
  size?: "small" | "medium" | "large";
}

const StaffBubble = ({ name, role, image, id, size = "medium" }: StaffBubbleProps) => {
  const sizeClasses = {
    small: "w-24 h-24",
    medium: "w-32 h-32",
    large: "w-40 h-40"
  };

  return (
    <Link to={`/staff/${id}`} className="group">
      <div className="text-center animate-scale-in"
      >
        <div className={`staff-bubble ${sizeClasses[size]} mx-auto mb-4`}>
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </Link>
  );
};

export default StaffBubble;