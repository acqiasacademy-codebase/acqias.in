"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { Select, SelectItem } from "@/components/base/select/select";
import { submitLead } from "@/services";

type Errors = Partial<Record<"name" | "phone" | "course", string>>;

export function LeadForm({ options }: { options: string[] }) {
  const [v, setV] = useState({ name: "", phone: "", course: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string>();
  const [failure, setFailure] = useState<string>();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lead = { name: v.name.trim(), phone: v.phone.trim(), course: v.course };
    const next: Errors = {};
    if (lead.name.length < 2) next.name = "Enter your full name.";
    if (!/^[6-9]\d{9}$/.test(lead.phone)) next.phone = "Enter a 10-digit Indian mobile number.";
    if (!lead.course) next.course = "Choose a course.";
    setErrors(next);
    setFailure(undefined);
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      const res = await submitLead(lead);
      if (res.ok) setDone(res.reference);
      else setFailure(res.error);
    } catch {
      setFailure("We couldn’t send your request. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done) return <p role="status" className="t-copy text-text-primary">Request received. Your reference is <strong>{done}</strong>. This is a demo, so nothing was sent.</p>;
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <Input label="Full name" name="name" autoComplete="name" value={v.name} onChange={(name) => setV({ ...v, name })} isInvalid={!!errors.name} errorMessage={errors.name} />
      <Input label="Mobile number" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} value={v.phone} onChange={(phone) => setV({ ...v, phone })} isInvalid={!!errors.phone} errorMessage={errors.phone} />
      <div>
        <Select label="Course" placeholder="Choose a course" className="w-full" triggerClassName="w-full" selectedKey={v.course || null} onChange={(k) => setV({ ...v, course: String(k) })}>
          {options.map((o) => <SelectItem key={o} id={o}>{o}</SelectItem>)}
        </Select>
        {errors.course && <p role="alert" className="mt-1.5 t-small text-text-error-primary">{errors.course}</p>}
      </div>
      {failure && <p role="alert" className="t-copy text-text-error-primary">{failure}</p>}
      <Button type="submit" isDisabled={busy} disabled={busy}>{busy ? "Booking…" : "Book my session"}</Button>
    </form>
  );
}
