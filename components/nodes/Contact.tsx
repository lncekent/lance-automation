import { useLayoutEffect, useRef, useState, type FormEvent } from "react";

const fields = [
  { id: "name", label: "Name", hint: "Your name" },
  { id: "email", label: "Email", hint: "you@example.com" },
  { id: "message", label: "Message", hint: "What would you like to automate?" },
] as const;
type Errors = Partial<Record<typeof fields[number]["id"], string>>;
const steps = ["Receive inquiry", "Validate input", "Record inquiry", "Notify Lance", "Return confirmation"];
const button = "min-h-12 rounded-[10px] border border-transparent bg-accent px-6 text-sm font-medium text-text";

export function Contact({ home }: { home: () => void }) {
  const form = useRef<HTMLFormElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [complete, setComplete] = useState(false);

  useLayoutEffect(() => {
    if (complete) confirmation.current?.focus();
    else form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [complete, errors]);

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Uncontrolled, unnamed fields. Only validation errors enter React state.
    const invalid: Errors = {};
    for (const { id, label } of fields) {
      const field = event.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>("#" + id)!;
      if (!field.value.trim()) invalid[id] = label + " is required.";
      else if (field.validity.typeMismatch) invalid[id] = "Enter an email address like you@example.com.";
    }
    setErrors(invalid);
    setComplete(!Object.keys(invalid).length);
  }

  return (
    <div className="grid gap-6 @min-[48rem]:grid-cols-[1.34fr_1fr] @min-[60rem]:gap-10">
      {complete ? (
        <div className="rounded-2xl border border-line bg-surface p-6">
          <p className="text-label text-signal uppercase">Workflow simulation</p>
          <h2 tabIndex={-1} ref={confirmation} className="my-5 text-2xl font-semibold text-text">
            Preview complete. No message was sent.
          </h2>
          <button type="button" className={button} onClick={home}>Return home</button>
        </div>
      ) : (
        <form ref={form} autoComplete="off" noValidate onSubmit={preview} aria-label="Inquiry preview"
          className="nopan nodrag space-y-4 rounded-2xl border border-line bg-surface p-5 @min-[48rem]:p-6">
          {fields.map(({ id, label, hint }) => {
            const props = {
              id, placeholder: hint, required: true,
              "aria-invalid": !!errors[id],
              "aria-describedby": errors[id] ? id + "-error" : undefined,
              className: "mt-1 block min-h-11 w-full rounded-lg border border-decorative bg-canvas px-3 py-2 text-text placeholder:text-secondary",
            };
            return (
              <div key={id}>
                <label htmlFor={id} className="text-sm font-medium text-text">{label}</label>
                {id === "message" ? <textarea {...props} rows={3} className={props.className + " nowheel resize-y"} />
                  : <input {...props} type={id === "email" ? "email" : "text"} />}
                {errors[id] && <p id={id + "-error"} role="alert" className="mt-2 text-sm text-signal">{errors[id]}</p>}
              </div>
            );
          })}
          <button type="submit" className={button}>Preview inquiry</button>
        </form>
      )}
      <aside className="rounded-2xl border border-line bg-surface p-6">
        <p className="text-label text-signal uppercase">Behind the scenes</p>
        <h2 className="my-4 text-2xl font-semibold text-text">Your message becomes an input.</h2>
        <p className="text-sm">Planned workflow only. This preview checks your input locally.</p>
        <ol className="mt-6">
          {steps.map(step => (
            <li key={step} className="relative flex gap-4 pb-5 before:mt-2 before:size-2 before:rounded-full before:bg-signal after:absolute after:top-4 after:left-[3px] after:h-[calc(100%-8px)] after:w-px after:bg-line last:pb-0 last:after:hidden">
              {step}
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
