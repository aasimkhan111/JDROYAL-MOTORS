import { Heart } from "lucide-react";

interface CarCardProps {
  image: string;
  brand: string;
  model: string;
  variant: string;
  price: string;
  emi: string;
  year: string;
  fuel: string;
  transmission: string;
  kmDriven: string;
  location: string;
  badge?: string;
}

export default function CarCard({
  image, brand, model, variant, price, emi, year, fuel, transmission, kmDriven, location, badge
}: CarCardProps) {
  return (
    <div className="bg-white rounded-2xl p-3 border border-border shadow-sm flex gap-4 relative">
      {/* Image container */}
      <div className="w-[120px] sm:w-[160px] h-[100px] sm:h-[120px] shrink-0 rounded-xl overflow-hidden relative">
        <img src={image} alt={`${brand} ${model}`} className="w-full h-full object-cover" />
        {badge && (
          <div className="absolute top-1 left-1 bg-[#002114] text-white text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
            {badge}
          </div>
        )}
      </div>

      {/* Details container */}
      <div className="flex-1 flex flex-col justify-between py-1">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-foreground text-sm sm:text-base leading-tight">
              {year} {brand} {model}
            </h3>
            <p className="text-muted-foreground text-xs font-medium mt-0.5">{variant}</p>
          </div>
          <button className="text-muted-foreground hover:text-red-500 transition-colors pl-2" suppressHydrationWarning>
            <Heart size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Specs row */}
        <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-muted-foreground font-medium my-2 flex-wrap">
          <span>{kmDriven} km</span>
          <span className="w-0.5 h-3 bg-border" />
          <span>{fuel}</span>
          <span className="w-0.5 h-3 bg-border" />
          <span>{transmission}</span>
          <span className="w-0.5 h-3 bg-border" />
          <span>{location}</span>
        </div>

        {/* Price & EMI */}
        <div className="flex items-end justify-between mt-auto">
          <div className="font-bold text-foreground text-base sm:text-lg">{price}</div>
          <div className="text-[10px] sm:text-xs text-muted-foreground">
            EMI {emi}/mo*
          </div>
        </div>
      </div>
    </div>
  );
}
