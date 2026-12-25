'use client'
import RollText from "@/app/components/RollText";
import { contactEmail } from "@/app/utils/data";
import classNames from "classnames";
import { useState } from "react";

const fields = [
  { name: "have", before: "I have a", example: "half-built site", after: "", type: "text", autoComplete: "off" },
  { name: "need", before: "and it needs a", example: "face", after: ".", type: "text", autoComplete: "off" },
  { name: "email", before: "Write to me at", example: "ama@example.com", after: "", type: "email", autoComplete: "email" },
] as const;

type FieldName = (typeof fields)[number]["name"];
type Values = Record<FieldName, string>;
type Errors = Partial<Values>;

const validate = ({ have, need, email }: Values): Errors => {
  const errors: Errors = {};

  if (!have) errors.have = "Tell us what you have. Anything counts.";
  if (!need) errors.need = "Tell us what’s missing. A guess is fine.";
  if (!email) errors.email = "We need an email to write back.";
  else if (!email.includes("@")) errors.email = "Nearly. It needs an @ in it.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Nearly. Add the ending, like .com";

  return errors;
};

const BlankForm = () => {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: FieldName) => String(data.get(name) ?? "").trim();
    const values: Values = { have: read("have"), need: read("need"), email: read("email") };
    const nextErrors = validate(values);
    const firstInvalid = fields.find(({ name }) => nextErrors[name]);

    setErrors(nextErrors);
    setStatus("");

    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    if (!contactEmail) {
      setStatus("This form isn’t connected yet, so nothing was sent.");
      return;
    }

    const subject = encodeURIComponent(`I have a ${values.have}`);
    const body = encodeURIComponent(`I have a ${values.have} and it needs a ${values.need}.\nWrite to me at ${values.email}.`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatus("Your email app should be open. Press send there and it’s ours.");
  };

  const clearError = (name: FieldName) => {
    setStatus("");
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-10 md:mt-14">
      {fields.map(({ name, before, example, after, type, autoComplete }) => (
        <div key={name} className="mb-3 flex flex-wrap items-center gap-x-[0.25em] text-[2.25rem] leading-[1.5] tracking-[-0.035em] md:mb-0 md:text-[clamp(2.75rem,5.3vw,4.75rem)]">
          <label htmlFor={`blank-${name}`}>{before}</label>
          <span className="flex max-w-full items-center">
            <input
              id={`blank-${name}`}
              name={name}
              type={type}
              autoComplete={autoComplete}
              placeholder={example}
              size={example.length}
              required
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `blank-${name}-error` : undefined}
              onChange={() => clearError(name)}
              className={classNames(
                "min-w-0 max-w-full rounded-none border-b-2 bg-transparent px-[0.25em] font-hand text-[1.25em] leading-none tracking-normal text-white outline-none [field-sizing:content] placeholder:text-blush focus:border-blush focus:bg-black/15 md:border-b-[3px] md:px-[0.4em]",
                errors[name] ? "border-blush" : "border-white",
              )}
            />
            {after}
          </span>
          {errors[name] && (
            <p id={`blank-${name}-error`} className="bg-white px-3 py-1.5 text-base leading-[1.45] tracking-normal text-ink md:text-lg">{errors[name]}</p>
          )}
        </div>
      ))}
      <button type="submit" className="group/roll mt-8 cursor-pointer bg-white px-8 py-6 font-display text-[1.625rem] font-black leading-none tracking-[-0.02em] text-ink transition-transform hover:-rotate-2 active:scale-95 md:mt-12 md:text-[2rem]">
        <RollText>Send it</RollText>
      </button>
      <p role="status" className="mt-6 min-h-[1.45em]">{status}</p>
    </form>
  );
};

export default BlankForm;
