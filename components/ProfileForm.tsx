"use client";

import { useState } from "react";

type Initial = {
  username: string;
  businessName: string;
  description?: string | null;
  logoUrl?: string | null;
  phone?: string | null;
  email?: string | null;
  whatsapp?: string | null;
  address?: string | null;
  primaryColor?: string | null;
} | null;

export default function ProfileForm({ initial }: { initial: Initial }) {
  const [username, setUsername] = useState(initial?.username || "");
  const [businessName, setBusinessName] = useState(initial?.businessName || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [logoUrl, setLogoUrl] = useState(initial?.logoUrl || "");
  const [phone, setPhone] = useState(initial?.phone || "");
  const [email, setEmail] = useState(initial?.email || "");
  const [whatsapp, setWhatsapp] = useState(initial?.whatsapp || "");
  const [address, setAddress] = useState(initial?.address || "");
  const [primaryColor, setPrimaryColor] = useState(initial?.primaryColor || "#111827");

  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="grid gap-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg(null);
        setErr(null);

        const res = await fetch("/api/business/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username,
            businessName,
            description,
            logoUrl,
            phone,
            email,
            whatsapp,
            address,
            primaryColor
          })
        });

        const data = await res.json();
        setLoading(false);

        if (!res.ok) {
          setErr(data?.error || "Failed to save");
          return;
        }
        setMsg("Saved successfully.");
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Business Name" value={businessName} setValue={setBusinessName} required />
        <Field label="Username (your URL)" value={username} setValue={setUsername} placeholder="e.g. johntech" required />
      </div>

      <Field label="Logo URL (optional)" value={logoUrl} setValue={setLogoUrl} placeholder="https://..." />

<div className="rounded-xl border p-4">
  <div className="text-sm font-medium">Upload Logo (optional)</div>
  <p className="mt-1 text-xs text-slate-600">
    This saves to <span className="font-mono">public/uploads</span> for development. For production, connect Cloudinary/S3.
  </p>
  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
    <input
      type="file"
      accept="image/*"
      onChange={async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        setMsg(null);
        setErr(null);
        const fd = new FormData();
        fd.append("file", f);
        const res = await fetch("/api/upload/logo", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) {
          setErr(data?.error || "Upload failed");
          return;
        }
        setLogoUrl(data.url);
        setMsg("Logo uploaded.");
      }}
    />
    {logoUrl ? (
      <a className="text-sm underline" href={logoUrl} target="_blank" rel="noreferrer">Preview</a>
    ) : null}
  </div>
</div>

      <div>
        <label className="text-sm font-medium">Business Description</label>
        <textarea
          className="mt-1 w-full rounded-lg border px-3 py-2"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What do you do? Who do you serve?"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Phone" value={phone} setValue={setPhone} />
        <Field label="Email" value={email} setValue={setEmail} type="email" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="WhatsApp (number)" value={whatsapp} setValue={setWhatsapp} placeholder="e.g. 2348012345678" />
        <Field label="Primary Color" value={primaryColor} setValue={setPrimaryColor} type="color" />
      </div>

      <Field label="Address" value={address} setValue={setAddress} />

      {err && <div className="text-sm text-red-600">{err}</div>}
      {msg && <div className="text-sm text-emerald-700">{msg}</div>}

      <button
        disabled={loading}
        className="w-fit rounded-lg bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save"}
      </button>

      <p className="text-xs text-slate-500">
        Username must be unique. Use lowercase letters/numbers (no spaces).
      </p>
    </form>
  );
}

function Field({
  label,
  value,
  setValue,
  required,
  type = "text",
  placeholder
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        className="mt-1 w-full rounded-lg border px-3 py-2"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        required={required}
        type={type}
        placeholder={placeholder}
      />
    </div>
  );
}
