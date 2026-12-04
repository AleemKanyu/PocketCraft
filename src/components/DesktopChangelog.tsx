import { Fragment } from "react";
import { desktopChangelog, type DesktopChangelogEntry } from "../data/desktopChangelog";

/** "0.6.0-beta" → "0.6.0 Beta", the way the app shows versions. */
function displayVersion(version: string) {
  const [core, stage] = version.split(/-(.*)/);
  return stage ? `${core} ${stage.charAt(0).toUpperCase()}${stage.slice(1)}` : core;
}

/** Renders `**bold**` (the only inline Markdown the changelog uses) and drops backticks. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text
        .replace(/`/g, "")
        .split("**")
        .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

function Entry({ entry, muted, accent }: { entry: DesktopChangelogEntry; muted: string; accent: string }) {
  return (
    <div className="space-y-4">
      {entry.intro && <p className={muted}>{entry.intro}</p>}
      {entry.groups.map((group) => (
        <div key={group.heading}>
          <h4 className={`text-sm font-extrabold uppercase tracking-wide ${accent}`}>{group.heading}</h4>
          <ul className={`mt-2 space-y-1.5 list-disc pl-5 text-[0.95rem] ${muted}`}>
            {group.items.map((item, i) => (
              <li key={i}>
                <Inline text={item} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/**
 * PocketHost PC's changelog on /pc. The data is generated from the app's CHANGELOG.md each
 * time a version is published, so it always matches what the in-app updater shows.
 */
export default function DesktopChangelog({ isDark, card, muted }: { isDark: boolean; card: string; muted: string }) {
  if (desktopChangelog.length === 0) return null;
  const [latest, ...older] = desktopChangelog;
  const accent = isDark ? "text-[#7FE620]" : "text-[#4c9a0c]";

  return (
    <section id="changelog" className="max-w-5xl mx-auto relative z-10 mt-24 scroll-mt-28">
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Changelog</h2>
      <p className={`mt-2 ${muted}`}>What changed in each version. The app shows the same notes when it updates itself.</p>

      <div className={`mt-6 rounded-xl border-2 p-6 ${card}`}>
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-extrabold">{displayVersion(latest.version)}</h3>
          <span className="rounded-md bg-[#7FE620] px-2 py-0.5 text-xs font-extrabold text-black">LATEST</span>
        </div>
        <div className="mt-4">
          <Entry entry={latest} muted={muted} accent={accent} />
        </div>
      </div>

      {older.map((entry) => (
        <details key={entry.version} className={`mt-3 rounded-xl border-2 px-6 py-4 ${card}`}>
          <summary className="cursor-pointer text-lg font-extrabold">{displayVersion(entry.version)}</summary>
          <div className="mt-4">
            <Entry entry={entry} muted={muted} accent={accent} />
          </div>
        </details>
      ))}
    </section>
  );
}
