import { MapPin, Phone } from "lucide-react";
import { restaurant } from "@/content/restaurant";

export function MobileActions() {
  return (
    <div className="mobile-actions" aria-label="Быстрые действия">
      <a href={restaurant.phoneHref}><Phone size={17} aria-hidden="true" /> Позвонить</a>
      <a href={restaurant.mapUrl} target="_blank" rel="noreferrer"><MapPin size={17} aria-hidden="true" /> Маршрут</a>
    </div>
  );
}
