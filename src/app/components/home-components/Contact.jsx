"use client";

import { useState, useRef, useEffect } from "react";

const ENDPOINT =
    "https://script.google.com/macros/s/AKfycbwb27QEnY6T0W8tmU3WawmO-IoRILWCeYRqUHmZeBkVitnCSg2O71McSTvTnwiw5XmE/exec";

const OPTIONS = ["Web Development", "Web Design", "Cloud", "DevOps"];

const LABEL =
    "block mb-0.5 text-[0.78rem] text-[#8f9296] transition-colors group-focus-within/field:text-[#011c2b] group-[.invalid]/field:text-[#c0392b]";

const INPUT =
    "block w-full py-2 text-[0.92rem] text-[#011c2b] bg-transparent border-0 border-b border-[#c9c9c9] rounded-none outline-none placeholder:text-[#9b9b9b] focus-visible:border-[#011c2b] focus-visible:shadow-[0_1px_0_#011c2b] group-[.invalid]/field:border-[#c0392b]";

const EMPTY = { name: "", email: "", phone: "", company: "", message: "" };

function Field({ id, label, optional, error, className = "", children }) {
    return (
        <div className={`group/field min-w-0 ${error ? "invalid" : ""} ${className}`}>
            <label htmlFor={id} className={LABEL}>
                {label}
                {optional && (
                    <>
                        {" "}
                        <span className="text-[0.72rem] text-[#b3b5b8]">({optional})</span>
                    </>
                )}
            </label>
            {children}
            {error && <p className="mt-[0.35rem] text-xs text-[#c0392b]">{error}</p>}
        </div>
    );
}

export default function Contact() {
    const [values, setValues] = useState(EMPTY);
    const [selected, setSelected] = useState([]);
    const [otherChecked, setOtherChecked] = useState(false);
    const [otherText, setOtherText] = useState("");
    const [honeypot, setHoneypot] = useState("");
    const [open, setOpen] = useState(false);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState({ kind: "", text: "" });
    const [sending, setSending] = useState(false);
    const workRef = useRef(null);

    useEffect(() => {
        const onClick = (e) => {
            if (workRef.current && !workRef.current.contains(e.target)) setOpen(false);
        };
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    const setField = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));
    const toggleOption = (opt) =>
        setSelected((p) => (p.includes(opt) ? p.filter((x) => x !== opt) : [...p, opt]));

    const summary = [...selected, ...(otherChecked ? [otherText.trim() || "Other"] : [])].join(", ");

    function validate() {
        const e = {};
        if (!values.name.trim()) e.name = "Enter your name.";
        if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) e.email = "Enter a valid email address.";
        if (values.phone.trim() && !/^[+\d][\d\s().-]{6,}$/.test(values.phone.trim()))
            e.phone = "Enter a valid phone number, or leave it blank.";
        if (!selected.length && !otherChecked) e.work = "Select at least one type of work.";
        else if (otherChecked && !otherText.trim()) e.work = "Describe the other type of work.";
        if (values.message.trim().length < 10) e.message = "Write at least 10 characters.";
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    async function onSubmit(ev) {
        ev.preventDefault();
        setStatus({ kind: "", text: "" });
        if (honeypot) return; // bots fill the hidden field
        if (!validate()) return;

        setSending(true);
        try {
            const data = new FormData();
            Object.entries(values).forEach(([k, v]) => data.append(k, v));
            selected.forEach((v) => data.append("work_type", v));
            if (otherChecked) {
                data.append("work_type", "Other");
                data.append("work_type_other", otherText);
            }

            const res = await fetch(ENDPOINT, { method: "POST", body: data });
            const json = await res.json();
            if (!res.ok || json.result !== "success") throw new Error("Request failed");

            setValues(EMPTY);
            setSelected([]);
            setOtherChecked(false);
            setOtherText("");
            setErrors({});
            setStatus({ kind: "ok", text: "Message sent. I will reply soon." });
        } catch {
            setStatus({ kind: "fail", text: "Message not sent. Check your connection and try again." });
        } finally {
            setSending(false);
        }
    }

    return (
        <section id="contact" className="px-4 py-12 bg-[#f8f8f8] text-[#011c2b]">
            <div className="max-w-5xl mx-auto p-3 bg-white rounded-[10px] shadow-[0_2px_14px_rgba(1,28,43,0.06)]">
                <div className="px-9 pt-7 pb-6 max-[52rem]:px-3 max-[52rem]:pt-4 max-[52rem]:pb-5">
                    <form id="contact-form" onSubmit={onSubmit} noValidate>
                        <div className="grid grid-cols-3 gap-x-8 gap-y-7 max-[52rem]:grid-cols-1">
                            <Field id="name" label="Name" error={errors.name}>
                                <input id="name" name="name" type="text" autoComplete="name"
                                    value={values.name} onChange={setField("name")} className={INPUT} />
                            </Field>

                            <Field id="email" label="Email" error={errors.email}>
                                <input id="email" name="email" type="email" autoComplete="email"
                                    value={values.email} onChange={setField("email")} className={INPUT} />
                            </Field>

                            <Field id="phone" label="Phone" optional="optional" error={errors.phone}>
                                <input id="phone" name="phone" type="tel" autoComplete="tel"
                                    value={values.phone} onChange={setField("phone")} className={INPUT} />
                            </Field>

                            <Field id="company" label="Company / organisation" optional="optional">
                                <input id="company" name="company" type="text" autoComplete="organization"
                                    value={values.company} onChange={setField("company")} className={INPUT} />
                            </Field>

                            {/* Type of work */}
                            <div ref={workRef} className="col-span-2 max-[52rem]:col-span-full min-w-0">
                                <Field id="work-type-toggle" label="Type of work" optional="select all that apply" error={errors.work}>
                                    <div className="relative">
                                        <button
                                            type="button"
                                            id="work-type-toggle"
                                            onClick={() => setOpen((o) => !o)}
                                            aria-haspopup="true"
                                            aria-expanded={open}
                                            aria-controls="work-type-panel"
                                            className="flex items-center justify-between gap-3 w-full py-2 text-left text-[0.92rem] text-[#011c2b] bg-transparent border-0 border-b border-[#c9c9c9] rounded-none cursor-pointer focus-visible:outline-none focus-visible:border-[#011c2b] focus-visible:shadow-[0_1px_0_#011c2b] group-[.invalid]/field:border-[#c0392b]"
                                        >
                                            <span className={`overflow-hidden text-ellipsis whitespace-nowrap ${summary ? "" : "text-[#9b9b9b]"}`}>
                                                {summary || "Select type of work"}
                                            </span>
                                            <svg
                                                className={`shrink-0 text-[#8f9296] transition-transform duration-500 ${open ? "rotate-180" : ""}`}
                                                viewBox="0 0 16 16" width={16} height={16} aria-hidden="true"
                                            >
                                                <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8"
                                                    strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>

                                        {/* always rendered so it can animate in and out */}
                                        <div
                                            id="work-type-panel"
                                            aria-hidden={!open}
                                            className={`absolute top-[calc(100%+0.4rem)] left-0 right-0 z-10 pt-4 px-[1.1rem] pb-2 bg-white border border-[#e3e3e3] rounded-lg shadow-[0_10px_30px_rgba(1,28,43,0.16)] transition-all duration-500 ease-in-out origin-top ${open
                                                    ? "opacity-100 translate-y-0 scale-y-100 visible"
                                                    : "opacity-0 -translate-y-2 scale-y-95 invisible pointer-events-none"
                                                }`}
                                        >
                                            {OPTIONS.map((opt) => (
                                                <label key={opt} className="flex items-center gap-[0.7rem] mb-3 text-[0.88rem] cursor-pointer">
                                                    <input type="checkbox" name="work_type" value={opt}
                                                        className="size-[1.15rem] m-0 accent-[#011c2b] cursor-pointer"
                                                        checked={selected.includes(opt)} onChange={() => toggleOption(opt)} />
                                                    {opt}
                                                </label>
                                            ))}

                                            <div className="flex items-center gap-3 mb-3 text-[0.88rem]">
                                                <label className="flex items-center gap-[0.7rem] whitespace-nowrap cursor-pointer">
                                                    <input type="checkbox" id="work-other" name="work_type" value="Other"
                                                        className="size-[1.15rem] m-0 accent-[#011c2b] cursor-pointer"
                                                        checked={otherChecked}
                                                        onChange={(e) => {
                                                            setOtherChecked(e.target.checked);
                                                            if (!e.target.checked) setOtherText("");
                                                        }} />
                                                    Other:
                                                </label>
                                                <input type="text" id="work-other-text" name="work_type_other"
                                                    aria-label="Other type of work" disabled={!otherChecked}
                                                    value={otherText} onChange={(e) => setOtherText(e.target.value)}
                                                    className="flex-1 min-w-0 py-1 text-[0.88rem] text-[#011c2b] bg-transparent border-0 border-b border-[#c9c9c9] rounded-none outline-none focus-visible:border-[#011c2b] disabled:opacity-45" />
                                            </div>
                                        </div>
                                    </div>
                                </Field>
                            </div>

                            <Field id="message" label="Message" error={errors.message} className="col-span-full">
                                <textarea id="message" name="message" rows={2} placeholder="Write your message.."
                                    value={values.message} onChange={setField("message")}
                                    className={`${INPUT} min-h-[3.25rem] resize-y`} />
                            </Field>
                        </div>

                        {/* honeypot */}
                        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true"
                            value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
                            className="absolute -left-[9999px]" />

                        <div className="flex flex-col items-end mt-8 max-[52rem]:items-stretch">
                            <button
                                type="submit"
                                disabled={sending}
                                className="px-[2.6rem] py-[0.9rem] text-[0.95rem] font-medium text-white bg-[#011c2b] border-0 rounded-md shadow-[0_2px_6px_rgba(1,28,43,0.25)] cursor-pointer transition-colors hover:bg-[#0b3550] focus-visible:outline-2 focus-visible:outline-[#011c2b] focus-visible:outline-offset-[3px] disabled:opacity-60 disabled:cursor-progress max-[52rem]:w-full"
                            >
                                {sending ? "Sending..." : "Send Message"}
                            </button>
                            <p
                                id="form-status"
                                role="status"
                                aria-live="polite"
                                className={`min-h-[1.4em] mt-[0.9rem] text-[0.85rem] text-right max-[52rem]:text-left ${status.kind === "ok"
                                        ? "text-[#1b6b3a]"
                                        : status.kind === "fail"
                                            ? "text-[#c0392b]"
                                            : "text-[#8f9296]"
                                    }`}
                            >
                                {status.text}
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}