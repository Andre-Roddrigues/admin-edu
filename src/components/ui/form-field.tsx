import type { ComponentProps, ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

export function TextField({
  id,
  label,
  ...props
}: ComponentProps<"input"> & { id: string; label: string }) {
  return (
    <Field id={id} label={label}>
      <Input id={id} name={id} {...props} />
    </Field>
  );
}

export const NumberField = (props: ComponentProps<typeof TextField>) => (
  <TextField type="number" min={0} step={1} inputMode="numeric" defaultValue={0} required {...props} />
);
