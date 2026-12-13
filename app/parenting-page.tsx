"use client";
import HomeButton from "./home-button";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Clock3,
  Heart,
  Image as ImageIcon,
  MapPin,
  Plus,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
type Photo = { id: string; fileName: string; url: string };
type RecordItem = {
  id: string;
  childName: string;
  scheduledStart: string;
  scheduledEnd: string;
  actualStart?: string | null;
  actualEnd?: string | null;
  exchangeLocation: string;
  status: string;
  notes: string;
  photos: Photo[];
};
type HouseholdMember = { id: string; name: string; relationship: string };
export default function ParentingPage({
  onBack,
  onConceal,
  signedIn,
  signInPath,
  members,
  onManageMembers,
}: {
  onBack: () => void;
  onConceal: () => void;
  signedIn: boolean;
  signInPath: string;
  members: HouseholdMember[];
  onManageMembers: () => void;
}) {
  const [records, setRecords] = useState<RecordItem[]>([]),
    [open, setOpen] = useState(false),
    [saving, setSaving] = useState(false),
    [selectedPerson, setSelectedPerson] = useState("");
  const load = () =>
    fetch("/api/parenting-time")
      .then((r) => (r.ok ? r.json() : []))
      .then(data=>setRecords(data as RecordItem[]))
      .catch(() => setRecords([]));
  useEffect(() => {
    if (signedIn) load();
    else
      try {
        setRecords(
          JSON.parse(localStorage.getItem("narky-demo-parenting") || "[]"),
        );
      } catch {}
  }, [signedIn]);
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    const form = new FormData(e.currentTarget);
    if (!signedIn) {
      const photos = form
        .getAll("photos")
        .filter((v) => v instanceof File && v.size > 0) as File[];
      const item: RecordItem = {
        id: `local-${Date.now()}`,
        childName: String(form.get("childName")),
        scheduledStart: new Date(
          String(form.get("scheduledStart")),
        ).toISOString(),
        scheduledEnd: new Date(String(form.get("scheduledEnd"))).toISOString(),
        actualStart: form.get("actualStart")
          ? new Date(String(form.get("actualStart"))).toISOString()
          : null,
        actualEnd: form.get("actualEnd")
          ? new Date(String(form.get("actualEnd"))).toISOString()
          : null,
        exchangeLocation: String(form.get("exchangeLocation") || ""),
        status: String(form.get("status")),
        notes: String(form.get("notes") || ""),
        photos: photos.map((f, i) => ({
          id: `photo-${i}`,
          fileName: f.name,
          url: "#",
        })),
      };
      const next = [item, ...records];
      setRecords(next);
      localStorage.setItem("narky-demo-parenting", JSON.stringify(next));
      setSaving(false);
      setOpen(false);
      return;
    }
    const r = await fetch("/api/parenting-time", {
      method: "POST",
      body: form,
    });
    setSaving(false);
    if (r.ok) {
      setOpen(false);
      load();
    } else alert((await r.json() as {error?:string}).error || "Could not save this record.");
  }
  const nowLocal = () =>
    new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
  const quickLog = (name: string) => {
    setSelectedPerson(name);
    setOpen(true);
  };
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f4f1ec] px-4 pb-12 text-[#202522] sm:px-8">
      <button
        onClick={onConceal}
        aria-label="Quick conceal"
        title="Quick conceal"
        className="fixed right-3 top-1/2 z-[70] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white bg-[#b0445a] text-white shadow-[0_8px_28px_rgba(87,23,38,.35)] transition hover:scale-110 sm:right-4 sm:h-14 sm:w-14 sm:border-4"
      >
        <Heart className="h-6 w-6 fill-current sm:h-7 sm:w-7" />
      </button>
      <div className="mx-auto max-w-6xl">
        <header className="flex h-20 items-center justify-between gap-3 border-b border-black/8">
          <div className="flex items-center gap-3">
            <HomeButton/>
            <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold"><ArrowLeft className="h-4 w-4" />Overview</button>
          </div>
          <ParentingDialog
            open={open}
            setOpen={setOpen}
            save={save}
            saving={saving}
            nowLocal={nowLocal}
            defaultChild={selectedPerson}
          />
        </header>
        {!signedIn && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d8b36a]/45 bg-[#fff7e5] px-4 py-3 text-sm">
            <span>
              <strong>Demo mode:</strong> Records stay in this browser only.
            </span>
            <a
              href={signInPath}
              target="_top"
              className="font-semibold underline"
            >
              Sign in for protected records
            </a>
          </div>
        )}
        <section className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#75827d]">
            {signedIn ? "Private record" : "Interactive demo"}
          </p>
          <h1 className="mt-2 font-serif text-4xl">Parenting time</h1>
          <p className="mt-2 max-w-2xl text-[#66716d]">
            Track scheduled and actual parenting time, exchanges, changes, and
            supporting photos with clear timestamps.
          </p>
        </section>
        <section className="mt-6 rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl">Quick log by person</h2>
              <p className="text-sm text-[#75827d]">
                Tap a name to open a timestamped parenting-time record.
              </p>
            </div>
            <Button variant="outline" onClick={onManageMembers}>
              <UserPlus className="mr-2 h-4 w-4" />
              Manage
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {members.map((p) => (
              <button
                key={p.id}
                onClick={() => quickLog(p.name)}
                className="rounded-full bg-[#e4efe9] px-4 py-2 text-sm font-semibold text-[#23584f]"
              >
                {p.name}
              </button>
            ))}
            {!members.length && (
              <button
                onClick={onManageMembers}
                className="rounded-xl border border-dashed border-[#173f3a]/30 px-4 py-3 text-sm text-[#66716d]"
              >
                + Add your first household member
              </button>
            )}
          </div>
        </section>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <Stat label="Total records" value={records.length} />
          <Stat
            label="Completed"
            value={records.filter((r) => r.status === "Completed").length}
          />
          <Stat
            label="With photos"
            value={records.filter((r) => r.photos.length).length}
          />
        </div>
        <section className="mt-6 overflow-hidden rounded-2xl border border-black/8 bg-[#fffdf9]">
          <div className="border-b border-black/8 p-5">
            <h2 className="font-serif text-xl">Parenting-time log</h2>
            <p className="text-sm text-[#75827d]">
              Newest scheduled date first
            </p>
          </div>
          {records.length ? (
            records.map((r) => (
              <article
                key={r.id}
                className="grid gap-4 border-b border-black/7 p-5 last:border-0 lg:grid-cols-[170px_1fr_auto]"
              >
                <div>
                  <p className="font-semibold">
                    {new Date(r.scheduledStart).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <p className="mt-1 text-sm text-[#75827d]">
                    {new Date(r.scheduledStart).toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                    –
                    {new Date(r.scheduledEnd).toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{r.childName}</h3>
                    <span className="rounded-full bg-[#e4efe9] px-2.5 py-1 text-xs font-semibold text-[#23584f]">
                      {r.status}
                    </span>
                  </div>
                  {r.exchangeLocation && (
                    <p className="mt-2 flex items-center gap-1 text-sm text-[#66716d]">
                      <MapPin className="h-4 w-4" />
                      {r.exchangeLocation}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-4 text-sm text-[#66716d]">
                    <span>
                      <strong>Actual start:</strong>{" "}
                      {r.actualStart
                        ? new Date(r.actualStart).toLocaleString()
                        : "Not logged"}
                    </span>
                    <span>
                      <strong>Actual end:</strong>{" "}
                      {r.actualEnd
                        ? new Date(r.actualEnd).toLocaleString()
                        : "Not logged"}
                    </span>
                  </div>
                  {r.notes && (
                    <p className="mt-2 text-sm leading-6 text-[#66716d]">
                      {r.notes}
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {r.photos.map((p) => (
                    <span
                      key={p.id}
                      className="grid h-12 w-12 place-items-center rounded-lg border bg-[#edf4f1]"
                      title={p.fileName}
                    >
                      <ImageIcon className="h-5 w-5 text-[#2d6e64]" />
                    </span>
                  ))}
                </div>
              </article>
            ))
          ) : (
            <div className="p-14 text-center">
              <Clock3 className="mx-auto h-8 w-8 text-[#9aa39f]" />
              <h3 className="mt-3 font-semibold">
                No parenting-time records yet
              </h3>
              <p className="mt-1 text-sm text-[#75827d]">
                Add a scheduled visit or exchange when you’re ready.
              </p>
              <Button
                className="mt-5 bg-[#173f3a]"
                onClick={() => {
                  setSelectedPerson("");
                  setOpen(true);
                }}
              >
                <Plus className="mr-1 h-4 w-4" />
                Add record
              </Button>
            </div>
          )}
        </section>
        <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-5 text-[#75827d]">
          Keep entries factual and specific. This log is an organizational tool
          and does not replace legal advice or official court documentation.
        </p>
      </div>
    </main>
  );
}
function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-black/8 bg-[#fffdf9] p-5">
      <p className="text-sm text-[#75827d]">{label}</p>
      <p className="mt-2 font-serif text-3xl">{value}</p>
    </div>
  );
}
function ParentingDialog({
  open,
  setOpen,
  save,
  saving,
  nowLocal,
  defaultChild,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
  save: (e: React.FormEvent<HTMLFormElement>) => void;
  saving: boolean;
  nowLocal: () => string;
  defaultChild: string;
}) {
  const start = nowLocal(),
    end = new Date(
      Date.now() + 2 * 3600000 - new Date().getTimezoneOffset() * 60000,
    )
      .toISOString()
      .slice(0, 16);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#173f3a]">
          <Plus className="mr-1 h-4 w-4" />
          Add record
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            Add parenting-time record
          </DialogTitle>
        </DialogHeader>
        <form
          key={`${defaultChild}-${open}`}
          onSubmit={save}
          className="grid gap-5"
        >
          <Field label="Child or children">
            <Input
              name="childName"
              required
              placeholder="Name(s)"
              defaultValue={defaultChild}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Scheduled start">
              <Input
                name="scheduledStart"
                type="datetime-local"
                defaultValue={start}
                required
              />
            </Field>
            <Field label="Scheduled end">
              <Input
                name="scheduledEnd"
                type="datetime-local"
                defaultValue={end}
                required
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Timestamp
              label="Actual start"
              name="actualStart"
              nowLocal={nowLocal}
            />
            <Timestamp
              label="Actual end"
              name="actualEnd"
              nowLocal={nowLocal}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Status">
              <select
                name="status"
                className="h-10 w-full rounded-md border bg-white px-3 text-sm"
              >
                {[
                  "Scheduled",
                  "Completed",
                  "Late start",
                  "Early end",
                  "Missed",
                  "Changed",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Exchange location">
              <Input
                name="exchangeLocation"
                placeholder="Location or meeting point"
              />
            </Field>
          </div>
          <Field label="Factual notes">
            <Textarea
              name="notes"
              rows={4}
              placeholder="Record arrivals, departures, changes, communications, or relevant observations."
            />
          </Field>
          <Field label="Photos">
            <Input name="photos" type="file" accept="image/*" multiple />
            <p className="mt-1 text-xs text-[#75827d]">
              Add photos related to the exchange or parenting time. Up to 20 MB
              each.
            </p>
          </Field>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button disabled={saving} className="bg-[#173f3a]">
              {saving ? "Saving…" : "Save record"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
function Timestamp({
  label,
  name,
  nowLocal,
}: {
  label: string;
  name: string;
  nowLocal: () => string;
}) {
  const [value, setValue] = useState("");
  return (
    <Field label={label}>
      <div className="flex gap-2">
        <Input
          name={name}
          type="datetime-local"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => setValue(nowLocal())}
        >
          Now
        </Button>
      </div>
    </Field>
  );
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
