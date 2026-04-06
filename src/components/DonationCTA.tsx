/* 
  DonationCTA Component
  Blue-themed donation call-to-action section
*/

import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const DonationCTA = () => {
  return (
    <section className="py-16 md:py-20 bg-white text-primary">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Text Content */}
          <div className="text-center lg:text-left max-w-2xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Support Our Mission
            </h2>
            <p className="text-lg text-primary">
              Your generous donation helps us continue our work in education, healthcare, 
              and community development across Ghana. Every contribution makes a difference 
              in the lives of those we serve.
            </p>
          </div>

          {/* Donate Button */}
          <div className="flex-shrink-0">
            <Button 
              asChild 
              size="lg" 
              className="bg-primary text-white hover:bg-black shadow-elevated px-8 py-6 text-lg font-semibold"
            >
              <Link to="/donate">
                <Heart className="w-5 h-5 mr-2" />
                Donate Now
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationCTA;
