import type { ProjectData } from "../types";

interface NdaBlueprintCoverProps {
  project: ProjectData;
}

export function NdaBlueprintCover({ project }: NdaBlueprintCoverProps) {
  const layers = (project.pipeline ?? []).slice(0, 3);

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-5 pt-14 pb-4 bg-gradient-to-b from-theme-elevated/80 via-theme-surface/60 to-theme-surface overflow-hidden select-none">
      {/* Anonymized Architecture Spec Rows — pure hairline typography, zero nested boxes */}
      <div className="divide-y divide-theme-border/45">
        {layers.length > 0 ? (
          layers.map((step, idx) => (
            <div
              key={step.label}
              className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-[11px] font-mono"
            >
              <span className="text-theme-primary font-medium truncate">
                {step.label}
              </span>
              <span className="text-[10px] text-theme-muted shrink-0">
                Layer 0{idx + 1}
              </span>
            </div>
          ))
        ) : (
          (project.platforms ?? []).slice(0, 3).map((platform) => (
            <div
              key={platform}
              className="py-2 first:pt-0 last:pb-0 text-[11px] font-mono text-theme-secondary truncate"
            >
              {platform}
            </div>
          ))
        )}
      </div>

      {/* Quiet Footer Line */}
      <p className="text-[10px] font-mono text-theme-muted pt-2 border-t border-theme-border/40 truncate">
        Architecture Case Study · Screenshots omitted under NDA
      </p>
    </div>
  );
}
