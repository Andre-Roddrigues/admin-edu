import { GraduationCap } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <GraduationCap className="h-[18px] w-[18px]" aria-hidden />
      </div>
      <div className="leading-tight">
        <div className="text-base font-bold">EduAdmin</div>
        <div className="text-xs text-muted-foreground">Super Admin</div>
      </div>
    </div>
  );
}
