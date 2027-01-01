import React from "react";
import {
  CheckCircle2,
  Shield,
  Compass,
  MapPin,
  Calendar,
  CreditCard,
  Sliders,
  ShoppingBag,
  Lock,
  Clock,
  FileText,
  Briefcase,
  Users,
  Image as ImageIcon,
  Activity,
} from "lucide-react";

const FEATURE_ICONS = {
  Shield,
  Compass,
  MapPin,
  Calendar,
  CreditCard,
  Sliders,
  ShoppingBag,
  Lock,
  Clock,
  FileText,
  Briefcase,
  Users,
  Image: ImageIcon,
  Activity,
};

export default function ProjectFeatures({ features = [] }) {
  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display font-bold text-xl sm:text-2xl text-ice-text">
          Key Features
        </h2>
        <div className="h-1 bg-ice-accent w-12 rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {features.map((feature) => {
          const Icon = FEATURE_ICONS[feature.icon] || CheckCircle2;
          return (
            <div key={feature.title} className="ice-card flex gap-4 p-5 rounded-2xl">
              <div className="p-2.5 h-fit rounded-xl bg-ice-accent-soft text-ice-accent shrink-0">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-bold text-sm sm:text-base text-ice-text leading-snug">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-ice-text-muted leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
