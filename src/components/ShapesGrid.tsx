import React from "react";

export interface ShapeItem {
  id: string;
  name: string;
  svg?: React.ReactNode;
  image?: string;
}

interface Props {
  shapes?: ShapeItem[];
  selected?: string[];
  onSelect?: (id: string) => void;
}

// FIXED: Unified IDs to uppercase & removed duplicate emerald
export const defaultShapes: ShapeItem[] = [
  { id: "ROUND", name: "", image: "/images/SHAPE/rap_round.svg" },
  { id: "HEART", name: "", image: "/images/SHAPE/rap_heart.svg" },
  { id: "RADIANT", name: "", image: "/images/SHAPE/rap_Radiant.svg" },
  { id: "MARQUISE", name: "", image: "/images/SHAPE/rap_Marquise.svg" },
  { id: "OVAL", name: "", image: "/images/SHAPE/rap_oval.svg" },
  { id: "EMERALD", name: "", image: "/images/SHAPE/rap_Emerald.svg" },
  { id: "CUSHION", name: "", image: "/images/SHAPE/rap_Cushion.svg" },
  { id: "ASSCHER", name: "", image: "/images/SHAPE/rap_Asscher.svg" },
  { id: "PEAR", name: "", image: "/images/SHAPE/rap_pear.svg" },
  { id: "PRINCESS", name: "", image: "/images/SHAPE/rap_princess.svg" },
];

const ShapesGrid: React.FC<Props> = ({
  shapes = defaultShapes,
  selected = [],
  onSelect,
}) => {
  return (
    <div className="rounded-lg p-4">
      <div className="grid grid-cols-10 gap-8">
        {shapes.map((s) => {
          const isSelected = selected.includes(s.id);

          return (
            <button
              key={s.id}
              onClick={() => onSelect?.(s.id)}
              className={`flex flex-col items-center justify-center
                p-2 sm:p-3 gap-1 rounded-lg transition-all duration-300 cursor-pointer
                  ${
                    isSelected
                      ? "opacity-100 border border-[#33beff] selected-shape rounded-md"
                      : "opacity-60 hover:opacity-100 border border-transparent hover:border-gray-200 rounded-md"
                  }
              `}
              title={s.name}
            >
              <div
                className={`mb-1 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center
                transition-transform duration-300 ${
                  isSelected ? "scale-110" : "scale-100"
                }`}
              >
                {s.image && (
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-full object-contain transition-all duration-300"
                  />
                )}
              </div>
              <span
                className={`text-[11px] tracking-wide transition-all
                ${isSelected ? "text-[#1666c5] font-medium" : "text-gray-600"}`}
              >
                {s.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default ShapesGrid;
