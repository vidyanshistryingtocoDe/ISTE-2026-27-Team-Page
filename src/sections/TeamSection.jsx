import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import SectionHeading from "../components/SectionHeading.jsx";
import TeamTabs from "../components/TeamTabs.jsx";
import FacultyList from "../components/FacultyList.jsx";
import ExecutiveGrid from "../components/ExecutiveGrid.jsx";
import CoreMasonry from "../components/CoreMasonry.jsx";

import defaultFaculty from "../data/faculty.js";
import defaultExecutive from "../data/executive.js";
import defaultCore from "../data/core.js";

// Maps a tab key to the component that knows how to render that group's
// data shape. Swapping the active key swaps which of these renders —
// nothing is duplicated per group in the section itself.
const GROUP_RENDERERS = {
  faculty: FacultyList,
  executive: ExecutiveGrid,
  core: CoreMasonry,
};

/**
 * TeamSection — a self-contained, embeddable section (not a page).
 * Drop it anywhere in a brand site's layout, e.g.:
 *
 *   <TeamSection
 *     faculty={cmsFacultyData}
 *     executive={cmsExecutiveData}
 *     core={cmsCoreData}
 *   />
 *
 * Every prop has a sensible default so it also renders meaningfully with
 * zero configuration. Content rendering is fully dynamic: the active tab
 * is state, the tab list is derived from whatever data is passed in, and
 * the visible group is resolved at runtime via GROUP_RENDERERS rather than
 * three hardcoded blocks.
 */
function TeamSection({
  eyebrow = "Our people",
  title = "The team",
  subtitle = "working across disciplines to create a space that caters visions, ideas and relations.",
  faculty = defaultFaculty,
  executive = defaultExecutive,
  core = defaultCore,
  defaultTab = "faculty",
  className = "",
}) {
  const groups = useMemo(
    () => ({
      faculty: { label: "Faculty", data: faculty },
      executive: { label: "Executive Board", data: executive },
      core: { label: "Core Team", data: core },
    }),
    [faculty, executive, core]
  );

  const tabKeys = Object.keys(groups);
  const initialTab = tabKeys.includes(defaultTab) ? defaultTab : tabKeys[0];
  const [activeKey, setActiveKey] = useState(initialTab);

  const tabs = tabKeys.map((key) => ({
    key,
    label: groups[key].label,
    count: groups[key].data?.length ?? 0,
  }));

  const ActiveGroup = GROUP_RENDERERS[activeKey];
  const activeData = groups[activeKey]?.data ?? [];

  return (
    <section
      aria-labelledby="team-section-heading"
      className={`relative w-full overflow-hidden bg-void py-24 sm:py-28 ${className}`}
    >
      {/* Ambient backdrop, contained to this section only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-lines bg-[size:56px_56px] opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-fade opacity-70"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6">
        <div
          id="team-section-heading"
          className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
          <div className="sm:pb-1">
            <TeamTabs tabs={tabs} activeKey={activeKey} onChange={setActiveKey} />
          </div>
        </div>

        <div
          id={`panel-${activeKey}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeKey}`}
          className="min-h-[200px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeKey}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <ActiveGroup data={activeData} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
