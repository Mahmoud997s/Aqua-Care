"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CtaBanner } from "@/components/cta-banner";
import { CustomSelect } from "@/components/custom-select";
import { useLanguage } from "@/components/language-provider";
import {
  pick,
  projectsList,
  SECTOR_LABELS,
  type ProjectSectorKey,
} from "@/data/catalog";

type SectorFilter = "all" | ProjectSectorKey;

const SECTOR_KEYS: SectorFilter[] = [
  "all",
  "poultry",
  "industrial",
  "agriculture",
  "charity",
  "medical",
];

export function ProjectsDirectory() {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState<SectorFilter>("all");
  const [region, setRegion] = useState("all");

  const regions = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of projectsList) {
      if (!map.has(p.region)) map.set(p.region, p.regionEn);
    }
    return Array.from(map.entries()).sort((a, b) =>
      (lang === "ar" ? a[0] : a[1]).localeCompare(lang === "ar" ? b[0] : b[1], lang),
    );
  }, [lang]);

  const regionOptions = useMemo(
    () => [
      { value: "all", label: lang === "ar" ? "الكل" : "All Regions" },
      ...regions.map(([arName, enName]) => ({
        value: arName,
        label: lang === "ar" ? arName : enName,
      })),
    ],
    [lang, regions],
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projectsList.filter((project) => {
      if (sector !== "all" && project.sectorKey !== sector) return false;
      if (region !== "all" && project.region !== region) return false;
      if (!normalized) return true;
      return (
        project.client.toLowerCase().includes(normalized) ||
        project.clientEn.toLowerCase().includes(normalized) ||
        project.location.toLowerCase().includes(normalized) ||
        project.locationEn.toLowerCase().includes(normalized) ||
        project.capacity.toLowerCase().includes(normalized) ||
        project.capacityEn.toLowerCase().includes(normalized)
      );
    });
  }, [query, sector, region]);

  const resetFilters = () => {
    setQuery("");
    setSector("all");
    setRegion("all");
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label={lang === "ar" ? "مسار التنقل" : "Breadcrumb"}>
            <Link href="/">{lang === "ar" ? "الرئيسية" : "Home"}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{lang === "ar" ? "سابقة الأعمال" : "Projects"}</span>
          </nav>
          <h1 className="page-hero__title">
            {lang === "ar" ? (
              <>
                سابقة الأعمال <span className="heading-accent">والمشاريع المنفذة</span>
              </>
            ) : (
              <>
                Completed <span className="heading-accent">Projects Directory</span>
              </>
            )}
          </h1>
          <p className="page-hero__desc">
            {lang === "ar"
              ? "سجل المشاريع المنفذة كما وردت في كاتالوج أكوا كير، قابل للبحث والتصفية حسب القطاع والمحافظة."
              : "Browse our catalog record of 70 water treatment installations searchable by client, capacity, sector, and region."}
          </p>
        </div>
      </section>

      <section className="kpi-strip">
        <div className="container kpi-strip__grid">
          <div className="kpi-item">
            <strong>{projectsList.length}</strong>
            <span>{lang === "ar" ? "مشروعاً موثقاً في السجل" : "Documented Projects"}</span>
          </div>
          <div className="kpi-item">
            <strong>{lang === "ar" ? "5 – 500 م³/يوم" : "5 – 500 m³/day"}</strong>
            <span>{lang === "ar" ? "نطاق القدرات المنفذة" : "Delivered Capacities"}</span>
          </div>
          <div className="kpi-item">
            <strong>{regions.length}+</strong>
            <span>{lang === "ar" ? "مناطق ومحافظات في مصر" : "Regions Across Egypt"}</span>
          </div>
        </div>
      </section>

      <section className="rf-section rf-section--stone">
        <div className="container">
          <div className="projects-toolbar">
            <div className="projects-toolbar__search">
              <label htmlFor="project-search" className="sr-only">
                {lang === "ar" ? "ابحث في المشاريع" : "Search projects"}
              </label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  lang === "ar"
                    ? "ابحث باسم الشركة أو الموقع أو القدرة..."
                    : "Search by client, location, or capacity..."
                }
              />
            </div>

            <div className="projects-toolbar__region">
              <label id="region-select-label" htmlFor="region-select">
                {lang === "ar" ? "المنطقة" : "Region"}
              </label>
              <CustomSelect
                id="region-select"
                labelledBy="region-select-label"
                variant="pill"
                value={region}
                options={regionOptions}
                onChange={setRegion}
              />
            </div>
          </div>

          <div className="projects-filters-row">
            <div className="filter-bar" role="tablist" aria-label={lang === "ar" ? "تصفية حسب القطاع" : "Filter by sector"}>
              {SECTOR_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={sector === key}
                  className={sector === key ? "filter-pill is-active" : "filter-pill"}
                  onClick={() => setSector(key)}
                >
                  {key === "all"
                    ? lang === "ar"
                      ? "الكل"
                      : "All"
                    : pick(SECTOR_LABELS[key], lang)}
                </button>
              ))}
            </div>

            <div className="projects-count">
              <span>
                {lang === "ar" ? "النتائج:" : "Showing:"}{" "}
                <strong>{filtered.length}</strong> / {projectsList.length}
              </span>
              {query || sector !== "all" || region !== "all" ? (
                <button type="button" className="text-btn" onClick={resetFilters}>
                  {lang === "ar" ? "إعادة ضبط" : "Reset"}
                </button>
              ) : null}
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>{lang === "ar" ? "الجهة / النشاط" : "Client / Project"}</th>
                  <th>{lang === "ar" ? "القطاع" : "Sector"}</th>
                  <th>{lang === "ar" ? "القدرة" : "Capacity"}</th>
                  <th>{lang === "ar" ? "الموقع" : "Location"}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((project, idx) => (
                    <tr key={project.id}>
                      <td className="data-table__num">{String(idx + 1).padStart(2, "0")}</td>
                      <td className="data-table__client">
                        {lang === "ar" ? project.client : project.clientEn}
                      </td>
                      <td>
                        <span className="tag-pill">{pick(SECTOR_LABELS[project.sectorKey], lang)}</span>
                      </td>
                      <td className="data-table__cap">
                        {lang === "ar" ? project.capacity : project.capacityEn}
                      </td>
                      <td>{lang === "ar" ? project.location : project.locationEn}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="data-table__empty">
                      {lang === "ar"
                        ? "لا توجد مشاريع مطابقة لخيارات البحث الحالية."
                        : "No projects match your current filters."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
