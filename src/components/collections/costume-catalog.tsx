"use client";

import { useMemo, useState } from "react";
import { CatalogFilter } from "./catalog-filter";
import { CostumeCard } from "./costume-card";
import { costumes, costumeFormFilters } from "@/lib/collections-data";

const ALL = "all";

export function CostumeCatalog() {
  const [active, setActive] = useState<string>(ALL);

  const filterOptions = useMemo(
    () => [{ value: ALL, label: "All" }, ...costumeFormFilters],
    [],
  );

  const filtered = useMemo(
    () => (active === ALL ? costumes : costumes.filter((c) => c.form === active)),
    [active],
  );

  return (
    <>
      <CatalogFilter options={filterOptions} active={active} onChange={setActive} />

      <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {filtered.map((c) => (
          <CostumeCard key={c.id} costume={c} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-maroon-700/60 italic">
          No pieces in this form yet — get in touch and we will commission one for you.
        </p>
      )}

      <p className="mt-10 text-center text-xs sm:text-sm text-maroon-700/55">
        {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        {active !== ALL ? " in this form" : " in the collection"}
      </p>
    </>
  );
}
