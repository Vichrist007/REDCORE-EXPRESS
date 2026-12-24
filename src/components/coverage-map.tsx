import { useState, useEffect } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Plus, Minus, RotateCcw } from "lucide-react";
import countries from "@/lib/europe.json";
import { supabase } from "@/integrations/supabase/client";
import { t, type Locale } from "@/lib/i18n";
export default function CoverageMap({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState("FR");
  const [coverage, setCoverage] = useState<string[]>([]);
  useEffect(() => {
    supabase
      .from("website_settings")
      .select("coverage")
      .eq("id", "main")
      .single()
      .then(({ data }) => {
        if (data) setCoverage(data.coverage);
      });
  }, []);
  const names = new Intl.DisplayNames([locale], { type: "region" });
  return (
    <div className="europe-map">
      <TransformWrapper minScale={1} maxScale={4} wheel={{ step: 0.04 }}>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <TransformComponent
              wrapperStyle={{ width: "100%", height: 320 }}
              contentStyle={{ width: "100%", height: 320 }}
            >
              <svg
                viewBox="0 0 432 418"
                role="img"
                aria-label={t(locale, "europe")}
                style={{ width: "100%", height: "100%" }}
              >
                {countries.map((country) => (
                  <path
                    key={country.code}
                    d={country.path}
                    className={
                      selected === country.code
                        ? "selected-country"
                        : coverage.includes(country.code)
                          ? "confirmed-country"
                          : "country"
                    }
                    role="button"
                    tabIndex={0}
                    aria-label={names.of(country.code)}
                    onClick={() => setSelected(country.code)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setSelected(country.code);
                    }}
                  />
                ))}
              </svg>
            </TransformComponent>
            <div className="map-controls">
              <button aria-label={t(locale, "zoomIn")} onClick={() => zoomIn(0.2)}>
                <Plus size={15} />
              </button>
              <button aria-label={t(locale, "zoomOut")} onClick={() => zoomOut(0.2)}>
                <Minus size={15} />
              </button>
              <button aria-label={t(locale, "resetView")} onClick={() => resetTransform()}>
                <RotateCcw size={15} />
              </button>
            </div>
          </>
        )}
      </TransformWrapper>
      <div className="map-selection">
        <strong>{names.of(selected)}</strong>
        <small>
          {coverage.includes(selected) ? t(locale, "europe") : t(locale, "coverageNote")}
        </small>
      </div>
    </div>
  );
}
