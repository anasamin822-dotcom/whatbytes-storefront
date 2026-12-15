import { Star } from "lucide-react";

type StarRatingProps = {
  value: number;
  reviews?: number;
  className?: string;
};

export default function StarRating({ value, reviews, className = "" }: StarRatingProps) {
  const filled = Math.round(value * 2) / 2;
  const percent = Math.max(0, Math.min(100, (filled / 5) * 100));

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative inline-flex" role="img" aria-label={`Rated ${value} out of 5`}>
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} className="size-4 text-slate-300" aria-hidden />
          ))}
        </div>
        <div
          className="absolute inset-0 flex gap-0.5 overflow-hidden"
          style={{ width: `${percent}%` }}
          aria-hidden
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              className="size-4 shrink-0 fill-star text-star"
              style={{ color: "var(--color-star)" }}
            />
          ))}
        </div>
      </div>
      <span className="text-sm text-slate-500">
        {value.toFixed(1)}
        {typeof reviews === "number" ? ` (${reviews} reviews)` : ""}
      </span>
    </div>
  );
}
