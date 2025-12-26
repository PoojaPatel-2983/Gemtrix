import { useSearchParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import ShapesGrid from "@/components/ShapesGrid";

const colorOptions = [
  { id: "YELLOW", label: "Yellow", img: "/images/Color/Yellow.f81c9.png" },
  { id: "PINK", label: "Pink", img: "/images/Color/Pink.16eda.png" },
  { id: "PURPLE", label: "Purple", img: "/images/Color/Purple.7b33b.png" },
  { id: "RED", label: "Red", img: "/images/Color/Red.c2720.png" },
  { id: "BLUE", label: "Blue", img: "/images/Color/Blue.09b6e.png" },
  { id: "GREEN", label: "Green", img: "/images/Color/Green.9e777.png" },
  { id: "ORANGE", label: "Orange", img: "/images/Color/Orange.5928d.png" },
  { id: "BROWN", label: "Brown", img: "/images/Color/Brown.0c1d6.png" },
  { id: "BLACK", label: "Black", img: "/images/Color/Black.3699a.png" },
  { id: "GRAY", label: "Gray", img: "/images/Color/Gray.d2f32.png" },
];

const Diamond = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [selected, setSelected] = useState<string[]>(
    searchParams.get("shape")?.split(",").filter(Boolean) || []
  );
  const [selectedColor, setSelectedColor] = useState<string[]>(
    searchParams.get("color")?.split(",").filter(Boolean) || []
  );
  const [selectedColorIntensity, setSelectedColorIntensity] = useState<
    string[]
  >(searchParams.get("intensity")?.split(",").filter(Boolean) || []);
  const [selectedClarity, setSelectedClarity] = useState<string[]>(
    searchParams.get("clarity")?.split(",").filter(Boolean) || []
  );
  const [minCarat, setMinCarat] = useState<string>(
    searchParams.get("minCarat") || ""
  );
  const [maxCarat, setMaxCarat] = useState<string>(
    searchParams.get("maxCarat") || ""
  );

  const toggleSelection = (current: string[], value: string) => {
    return current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
  };

  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync state to URL params
  useEffect(() => {
    const params: Record<string, string> = {};
    if (selected.length) params.shape = selected.join(",");
    if (selectedColor.length) params.color = selectedColor.join(",");
    if (selectedColorIntensity.length)
      params.intensity = selectedColorIntensity.join(",");
    if (selectedClarity.length) params.clarity = selectedClarity.join(",");
    if (minCarat) params.minCarat = minCarat;
    if (maxCarat) params.maxCarat = maxCarat;

    setSearchParams(params, { replace: true });
  }, [
    selected,
    selectedColor,
    selectedColorIntensity,
    selectedClarity,
    minCarat,
    maxCarat,
    setSearchParams,
  ]);

  const extractColor = (item: any): string => {
    return (item.fancy_color || item.color || item.color_name || "")
      .toUpperCase()
      .trim();
  };

  const colorIntensities = [
    "FANCY",
    "FANCY LIGHT",
    "FANCY INTENSE",
    "FANCY VIVID",
    "FANCY DEEP",
    "FANCY DARK",
    "CHAMPAGNE",
    "FANCY ORANGY",
  ];

  const clarities = [
    "SI3",
    "SI2",
    "SI1",
    "VS2",
    "VVS2",
    "VVS1",
    "VS1",
    "I1",
    "VS/VVS",
  ];

  const handleResetSelection = () => {
    setSelected([]);
    setSelectedColor([]);
    setSelectedColorIntensity([]);
    setSelectedClarity([]);
    setMinCarat("");
    setMaxCarat("");
  };

  const formatShape = (shape: string): string => {
    const s = shape?.toUpperCase();
    const map: Record<string, string> = {
      RD: "ROUND",
      BR: "ROUND",
      PR: "PRINCESS",
      CU: "CUSHION",
      CS: "CUSHION",
      RA: "RADIANT",
      RDIA: "RADIANT",
      EM: "EMERALD",
      EC: "EMERALD",
      AS: "ASSCHER",
      OV: "OVAL",
      MQ: "MARQUISE",
      PS: "PEAR",
      PE: "PEAR",
      HS: "HEART",
      HT: "HEART",
      BG: "BAGUETTE",
      TR: "TRILLION",
    };
    return map[s] || s;
  };

  useEffect(() => {
    fetch(
      "https://api.omparticle.com/public/stock-list/kEm8tlgQT4wpASnduEOYv11QcwEqX1oP"
    )
      .then((res) => res.json())
      .then((data) => {
        let dataArray = data.data || data.diamonds || data.items || data;

        if (Array.isArray(dataArray)) {
          const mapped = dataArray.map((item: any, i: number) => {
            const caratValue =
              parseFloat(item.carat || item.weight || "0") || 0;
            return {
              id: item.id || item.diamond_id || i,

              shape: formatShape(
                item.shape ||
                  item.shp ||
                  item.stock_shape ||
                  item.shape_code ||
                  item.shape_name ||
                  ""
              ),
              color: extractColor(item),

              clarity: (
                item.clarity_name ||
                item.clarity ||
                item.clarity_grade ||
                item.clr ||
                ""
              )
                .toUpperCase()
                .trim(),

              intensity: (
                item.color_intensity_name ||
                item.fancy_color_intensity ||
                item.color_intensity ||
                item.intensity ||
                item.fintensity ||
                ""
              )
                .toUpperCase()
                .trim(),

              carat: caratValue,

              image:
                item.image ||
                item.image_url ||
                item.media_url ||
                "/images/diamond-placeholder.png",

              title: [
                `${caratValue.toFixed(2)}-Ct`,
                formatShape(item.shape),
                item.intensity,
                extractColor(item),
                item.clarity,
              ]
                .filter(Boolean)
                .join(" "),

              price:
                item.price || item.total_price
                  ? `$${item.price || item.total_price}`
                  : "$****",
            };
          });

          setCards(mapped);
        }
        setLoading(false);
      });
  }, []);

  /* FULL FILTER LOGIC */
  const filteredCards = cards.filter((item) => {
    const matchShape =
      selected.length > 0 ? selected.includes(item.shape) : true;

    const matchColor =
      selectedColor.length > 0 ? selectedColor.includes(item.color) : true;

    const matchIntensity =
      selectedColorIntensity.length > 0
        ? selectedColorIntensity.includes(item.intensity?.toUpperCase().trim())
        : true;

    const matchClarity =
      selectedClarity.length > 0
        ? selectedClarity.includes(item.clarity)
        : true;

    const matchCarat = (() => {
      const min = minCarat ? parseFloat(minCarat) : 0;
      const max = maxCarat ? parseFloat(maxCarat) : Infinity;
      return item.carat >= min && item.carat <= max;
    })();

    return (
      matchShape && matchColor && matchIntensity && matchClarity && matchCarat
    );
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* COLOR */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-luxury-500 mb-6">
            Color
          </p>
          <div className="grid grid-cols-10 gap-8">
            {colorOptions.map((color) => (
              <button
                key={color.id}
                onClick={() =>
                  setSelectedColor(toggleSelection(selectedColor, color.id))
                }
                className="flex flex-col items-center"
              >
                <div
                  className={`flex items-center justify-center p-3 rounded-md border transition-all duration-150
                  ${
                    selectedColor.includes(color.id)
                      ? "border-[#33beff]"
                      : "border-transparent hover:border-gray-200"
                  }`}
                >
                  <img
                    src={color.img}
                    alt={color.label}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <span className="mt-2 text-xs text-gray-600">
                  {color.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="text-xs font-montserrat uppercase tracking-widest text-luxury-500">
            Shapes
          </p>
          <ShapesGrid
            selected={selected}
            onSelect={(shapeId) =>
              setSelected(toggleSelection(selected, shapeId))
            }
          />
        </div>

        {/* FILTERS GRID */}
        <div className="mt-12 grid grid-cols-3 gap-12">
          {/* INTENSITY */}
          <div>
            <p className="text-xs uppercase tracking-widest text-luxury-500 mb-4">
              Color Intensity
            </p>
            <div className="flex flex-wrap gap-2">
              {colorIntensities.map((v) => (
                <button
                  key={v}
                  onClick={() =>
                    setSelectedColorIntensity(
                      toggleSelection(selectedColorIntensity, v)
                    )
                  }
                  className={`px-4 py-2 rounded border text-xs transition-all ${
                    selectedColorIntensity.includes(v)
                      ? "border-luxury-500 text-luxury-500"
                      : "border-gray-300 text-gray-600"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* CLARITY */}
          <div>
            <p className="text-xs uppercase tracking-widest text-luxury-500 mb-4">
              Clarity
            </p>
            <div className="flex flex-wrap gap-2">
              {clarities.map((v) => (
                <button
                  key={v}
                  onClick={() =>
                    setSelectedClarity(toggleSelection(selectedClarity, v))
                  }
                  className={`px-4 py-2 rounded border text-xs transition-all ${
                    selectedClarity.includes(v)
                      ? "border-luxury-500 text-luxury-500"
                      : "border-gray-300 text-gray-600"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* CARAT */}
          <div>
            <p className="text-xs uppercase tracking-widest text-luxury-500 mb-4">
              Carat
            </p>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min(ct)"
                value={minCarat}
                onChange={(e) => setMinCarat(e.target.value)}
                className="flex-1 px-4 py-2 rounded border border-gray-300 text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <input
                type="number"
                placeholder="Max(ct)"
                value={maxCarat}
                onChange={(e) => setMaxCarat(e.target.value)}
                className="flex-1 px-4 py-2 rounded border border-gray-300 text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          </div>
        </div>

        {/* RESET */}
        <div className="flex justify-end my-6">
          <button
            onClick={handleResetSelection}
            className="px-6 py-2 rounded-full border border-luxury-500 text-xs text-luxury-500 hover:bg-luxury-50"
          >
            Reset Filters
          </button>
        </div>

        {/* DIAMOND CARDS */}
        <div className="mt-10">
          {loading ? (
            <p className="text-center text-sm text-gray-500">
              Loading diamonds...
            </p>
          ) : filteredCards.length === 0 ? (
            <p className="text-center text-sm text-gray-500">
              No diamonds match your filters
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {filteredCards.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                >
                  <div className="aspect-square bg-gray-200 rounded-t-xl overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-4 text-sm">
                    <p className="font-medium whitespace-nowrap overflow-hidden text-ellipsis">
                      {item.title}
                    </p>
                    <p className="font-semibold mt-2">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Diamond;
