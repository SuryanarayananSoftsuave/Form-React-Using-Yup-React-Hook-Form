import { useEffect, useMemo } from "react";
import { useForm, Controller, useFieldArray, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import { registrationSchema } from "../schemas/registrationSchema.js";
import { countries, getStatesForCountry, getCitiesForState } from "../data/locations.js";
import {
  departments,
  maritalStatuses,
  skillOptions,
  managers,
  organizationTree,
} from "../data/options.js";

import { FieldError } from "./ui/FieldError.jsx";
import { ToggleSwitch } from "./ui/ToggleSwitch.jsx";
import { OTPField } from "./ui/OTPField.jsx";
import { RatingStars } from "./ui/RatingStars.jsx";
import { SignatureField } from "./ui/SignatureField.jsx";
import { TreeSelectField } from "./ui/TreeSelectField.jsx";
import { TagsField } from "./ui/TagsField.jsx";
import { ManagerAutocomplete } from "./ui/ManagerAutocomplete.jsx";

function makeEmployeeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return `EMP-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  }
  return `EMP-${Date.now().toString(36).toUpperCase()}`;
}

const defaultValues = {
  fullName: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  mobileNumber: "",
  alternateNumber: "",
  age: "",
  dateOfBirth: "",
  gender: "",
  maritalStatus: "",
  department: "",
  skills: [],
  experienceLevel: 5,
  joiningDateTime: "",
  preferredInterviewTime: "",
  previousCompanies: [{ companyName: "", role: "", yearsWorked: "" }],
  managerId: "",
  country: "",
  state: "",
  city: "",
  address: "",
  pincode: "",
  profilePhoto: undefined,
  resume: undefined,
  profileSummary: "",
  bioRich: "",
  personalWebsite: "",
  favoriteColor: "#2563eb",
  searchSkill: "",
  employeeId: makeEmployeeId(),
  tags: [],
  otp: "",
  acceptTerms: false,
  newsletter: false,
  performanceRating: 3,
  signature: "",
  organizationNodeId: "",
};

const quillModules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["blockquote", "link"],
    ["clean"],
  ],
};

function serializeForLog(data) {
  const seen = new WeakSet();
  return JSON.stringify(
    data,
    (_, value) => {
      if (value instanceof File) {
        return {
          __file: true,
          name: value.name,
          size: value.size,
          type: value.type,
          lastModified: value.lastModified,
        };
      }
      if (typeof value === "string" && value.startsWith("data:image") && value.length > 120) {
        return `${value.slice(0, 80)}… [truncated, ${value.length} chars]`;
      }
      if (typeof value === "object" && value !== null) {
        if (seen.has(value)) return "[Circular]";
        seen.add(value);
      }
      return value;
    },
    2
  );
}

export function RegistrationForm() {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registrationSchema),
    defaultValues,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "previousCompanies",
  });

  const employeeIdWatch = useWatch({ control, name: "employeeId" });
  const country = useWatch({ control, name: "country", defaultValue: "" });
  const state = useWatch({ control, name: "state", defaultValue: "" });
  const skillsWatch = useWatch({ control, name: "skills", defaultValue: [] }) ?? [];
  const experienceYears = useWatch({ control, name: "experienceLevel", defaultValue: 5 });

  const states = useMemo(() => getStatesForCountry(country), [country]);
  const cities = useMemo(() => getCitiesForState(country, state), [country, state]);

  useEffect(() => {
    setValue("state", "");
    setValue("city", "");
  }, [country, setValue]);

  useEffect(() => {
    setValue("city", "");
  }, [state, setValue]);

  const onSubmit = (data) => {
    const line = "=".repeat(88);
    console.log(`\n${line}`);
    console.log(" REGISTRATION SUBMISSION — PRODUCTION DEBUG LOG");
    console.log(` Timestamp (ISO): ${new Date().toISOString()}`);
    console.log(`${line}\n`);

    console.log("── SECTION: identifiers & compliance ──");
    console.log("  employeeId:", data.employeeId);
    console.log("  acceptTerms:", data.acceptTerms);
    console.log("  newsletter:", data.newsletter);
    console.log("  otp (last 2 masked):", data.otp?.replace(/\d(?=\d{2})/g, "•"));

    console.log("\n── SECTION: personal ──");
    console.log("  fullName:", data.fullName);
    console.log("  username:", data.username);
    console.log("  email:", data.email);
    console.log("  mobileNumber:", data.mobileNumber);
    console.log("  alternateNumber:", data.alternateNumber || "(none)");
    console.log("  age:", data.age);
    console.log("  dateOfBirth:", data.dateOfBirth);
    console.log("  gender:", data.gender);
    console.log("  maritalStatus:", data.maritalStatus);

    console.log("\n── SECTION: professional ──");
    console.log("  department:", data.department);
    console.log("  skills:", data.skills);
    console.log("  experienceLevel (years):", data.experienceLevel);
    console.log("  joiningDateTime:", data.joiningDateTime);
    console.log("  preferredInterviewTime:", data.preferredInterviewTime);
    console.log("  previousCompanies:", data.previousCompanies);
    console.log("  managerId:", data.managerId);
    console.log("  searchSkill:", data.searchSkill || "(empty)");
    console.log("  organizationNodeId:", data.organizationNodeId);

    console.log("\n── SECTION: location ──");
    console.log("  country:", data.country);
    console.log("  state:", data.state);
    console.log("  city:", data.city);
    console.log("  address:", data.address);
    console.log("  pincode:", data.pincode);

    console.log("\n── SECTION: profile & media ──");
    console.log("  profileSummary length:", data.profileSummary?.length);
    console.log("  bioRich (HTML length):", data.bioRich?.length);
    console.log("  personalWebsite:", data.personalWebsite || "(none)");
    console.log("  favoriteColor:", data.favoriteColor);
    console.log("  tags:", data.tags);
    console.log(
      "  resume:",
      data.resume instanceof File
        ? `${data.resume.name} (${data.resume.size} bytes)`
        : data.resume
    );
    console.log(
      "  profilePhoto:",
      data.profilePhoto instanceof File
        ? `${data.profilePhoto.name} (${data.profilePhoto.size} bytes)`
        : "(none)"
    );

    console.log("\n── SECTION: verification & ratings ──");
    console.log("  performanceRating:", data.performanceRating);
    console.log("  signature (data URL prefix):", data.signature?.slice(0, 64) + "…");

    console.log(`\n${line}`);
    console.log(" FULL SERIALIZED PAYLOAD (files & long strings summarized)");
    console.log(`${line}\n`);
    console.log(serializeForLog(data));
    console.log(`\n${line}\n`);

    alert(
      "Registration captured. Open DevTools → Console for the full structured log and JSON payload."
    );

    reset({
      ...defaultValues,
      employeeId: makeEmployeeId(),
      previousCompanies: [{ companyName: "", role: "", yearsWorked: "" }],
    });
  };

  const countryField = register("country");
  const stateField = register("state");

  return (
    <form className="reg-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <header className="reg-hero">
        <p className="reg-eyebrow">Enterprise registration</p>
        <h1 className="reg-title">User / employee registration</h1>
        <p className="reg-lead">
          Unified profile capture with React Hook Form, Yup, and accessible inputs. Submit to print a detailed
          console transcript for HRMS / onboarding workflows.
        </p>
      </header>

      <input type="hidden" {...register("employeeId")} />

      {/* —— Section 1 —— */}
      <section className="form-section" aria-labelledby="sec-personal">
        <div className="section-head">
          <h2 id="sec-personal" className="section-title">
            1 · Personal information
          </h2>
          <p className="section-desc">Identity, credentials, and demographic details.</p>
        </div>
        <div className="form-grid form-grid--2">
          <div className="field">
            <label htmlFor="fullName">Full name</label>
            <input id="fullName" className="input" type="text" autoComplete="name" {...register("fullName")} />
            <FieldError message={errors.fullName?.message} />
          </div>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              className="input"
              type="text"
              autoComplete="username"
              {...register("username")}
            />
            <FieldError message={errors.username?.message} />
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input id="email" className="input" type="email" autoComplete="email" {...register("email")} />
            <FieldError message={errors.email?.message} />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="input"
              type="password"
              autoComplete="new-password"
              {...register("password")}
            />
            <FieldError message={errors.password?.message} />
          </div>
          <div className="field">
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              className="input"
              type="password"
              autoComplete="new-password"
              {...register("confirmPassword")}
            />
            <FieldError message={errors.confirmPassword?.message} />
          </div>
          <div className="field">
            <label htmlFor="mobileNumber">Mobile number</label>
            <input id="mobileNumber" className="input" type="tel" autoComplete="tel" {...register("mobileNumber")} />
            <FieldError message={errors.mobileNumber?.message} />
          </div>
          <div className="field">
            <label htmlFor="alternateNumber">Alternate number</label>
            <input id="alternateNumber" className="input" type="tel" {...register("alternateNumber")} />
            <FieldError message={errors.alternateNumber?.message} />
          </div>
          <div className="field">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              className="input"
              type="number"
              min={18}
              max={100}
              {...register("age", { valueAsNumber: true })}
            />
            <FieldError message={errors.age?.message} />
          </div>
          <div className="field">
            <label htmlFor="dateOfBirth">Date of birth</label>
            <input id="dateOfBirth" className="input" type="date" {...register("dateOfBirth")} />
            <FieldError message={errors.dateOfBirth?.message} />
          </div>
          <div className="field field--full">
            <span className="label-static" id="gender-label">
              Gender
            </span>
            <div className="radio-row" role="radiogroup" aria-labelledby="gender-label">
              {[
                ["female", "Female"],
                ["male", "Male"],
                ["non_binary", "Non-binary"],
                ["prefer_not", "Prefer not to say"],
              ].map(([val, lab]) => (
                <label key={val} className="radio-pill">
                  <input type="radio" value={val} {...register("gender")} />
                  {lab}
                </label>
              ))}
            </div>
            <FieldError message={errors.gender?.message} />
          </div>
          <div className="field">
            <label htmlFor="maritalStatus">Marital status</label>
            <select id="maritalStatus" className="input" {...register("maritalStatus")}>
              <option value="">Select…</option>
              {maritalStatuses.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.maritalStatus?.message} />
          </div>
        </div>
      </section>

      {/* —— Section 2 —— */}
      <section className="form-section" aria-labelledby="sec-professional">
        <div className="section-head">
          <h2 id="sec-professional" className="section-title">
            2 · Professional information
          </h2>
          <p className="section-desc">Role fit, tenure, reporting, and scheduling.</p>
        </div>
        <div className="form-grid form-grid--2">
          <div className="field">
            <label htmlFor="department">Department</label>
            <select id="department" className="input" {...register("department")}>
              <option value="">Select…</option>
              {departments.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.department?.message} />
          </div>
          <div className="field field--full">
            <span className="label-static">Skills (multi-select)</span>
            <div className="checkbox-grid">
              {skillOptions.map((skill) => (
                <label key={skill} className="check-row">
                  <input
                    type="checkbox"
                    checked={skillsWatch.includes(skill)}
                    onChange={(e) => {
                      const next = new Set(skillsWatch);
                      if (e.target.checked) next.add(skill);
                      else next.delete(skill);
                      setValue("skills", [...next], { shouldValidate: true });
                    }}
                  />
                  {skill}
                </label>
              ))}
            </div>
            <FieldError message={errors.skills?.message} />
          </div>
          <div className="field field--full">
            <label htmlFor="experienceLevel">Experience level (years): {experienceYears}</label>
            <input
              id="experienceLevel"
              className="range-input"
              type="range"
              min={0}
              max={25}
              step={1}
              {...register("experienceLevel", { valueAsNumber: true })}
            />
            <FieldError message={errors.experienceLevel?.message} />
          </div>
          <div className="field">
            <label htmlFor="joiningDateTime">Joining date &amp; time</label>
            <input id="joiningDateTime" className="input" type="datetime-local" {...register("joiningDateTime")} />
            <FieldError message={errors.joiningDateTime?.message} />
          </div>
          <div className="field">
            <label htmlFor="preferredInterviewTime">Preferred interview time</label>
            <input
              id="preferredInterviewTime"
              className="input"
              type="time"
              {...register("preferredInterviewTime")}
            />
            <FieldError message={errors.preferredInterviewTime?.message} />
          </div>
          <div className="field field--full">
            <label htmlFor="searchSkill">Search skill</label>
            <input id="searchSkill" className="input" type="search" placeholder="e.g. GraphQL" {...register("searchSkill")} />
          </div>
          <div className="field field--full">
            <span className="label-static">Manager selection (autocomplete)</span>
            <Controller
              key={employeeIdWatch}
              name="managerId"
              control={control}
              render={({ field }) => (
                <ManagerAutocomplete
                  managers={managers}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Search manager by name or department…"
                />
              )}
            />
            <FieldError message={errors.managerId?.message} />
          </div>
          <div className="field field--full">
            <div className="dynamic-head">
              <span className="label-static">Previous companies (dynamic array)</span>
              <button type="button" className="btn-secondary btn-small" onClick={() => append({ companyName: "", role: "", yearsWorked: "" })}>
                Add company
              </button>
            </div>
            <div className="dynamic-list">
              {fields.map((row, index) => (
                <div key={row.id} className="dynamic-card">
                  <div className="form-grid form-grid--3">
                    <div className="field">
                      <label htmlFor={`co-${row.id}`}>Company</label>
                      <input
                        id={`co-${row.id}`}
                        className="input"
                        {...register(`previousCompanies.${index}.companyName`)}
                      />
                      <FieldError message={errors.previousCompanies?.[index]?.companyName?.message} />
                    </div>
                    <div className="field">
                      <label htmlFor={`role-${row.id}`}>Role</label>
                      <input id={`role-${row.id}`} className="input" {...register(`previousCompanies.${index}.role`)} />
                      <FieldError message={errors.previousCompanies?.[index]?.role?.message} />
                    </div>
                    <div className="field">
                      <label htmlFor={`yr-${row.id}`}>Years</label>
                      <input
                        id={`yr-${row.id}`}
                        className="input"
                        type="number"
                        min={0}
                        step={0.5}
                        {...register(`previousCompanies.${index}.yearsWorked`, { valueAsNumber: true })}
                      />
                      <FieldError message={errors.previousCompanies?.[index]?.yearsWorked?.message} />
                    </div>
                  </div>
                  {fields.length > 1 && (
                    <button type="button" className="btn-link" onClick={() => remove(index)}>
                      Remove entry
                    </button>
                  )}
                </div>
              ))}
            </div>
            <FieldError message={errors.previousCompanies?.message || errors.previousCompanies?.root?.message} />
          </div>
        </div>
      </section>

      {/* —— Section 3 —— */}
      <section className="form-section" aria-labelledby="sec-location">
        <div className="section-head">
          <h2 id="sec-location" className="section-title">
            3 · Location information
          </h2>
          <p className="section-desc">Cascading geography and postal details.</p>
        </div>
        <div className="form-grid form-grid--2">
          <div className="field">
            <label htmlFor="country">Country</label>
            <select
              id="country"
              className="input"
              {...countryField}
              onChange={(e) => {
                countryField.onChange(e);
                setValue("state", "");
                setValue("city", "");
              }}
            >
              <option value="">Select…</option>
              {countries.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.country?.message} />
          </div>
          <div className="field">
            <label htmlFor="state">State / region</label>
            <select
              id="state"
              className="input"
              disabled={!country}
              {...stateField}
              onChange={(e) => {
                stateField.onChange(e);
                setValue("city", "");
              }}
            >
              <option value="">Select…</option>
              {states.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.state?.message} />
          </div>
          <div className="field">
            <label htmlFor="city">City</label>
            <select id="city" className="input" disabled={!state} {...register("city")}>
              <option value="">Select…</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <FieldError message={errors.city?.message} />
          </div>
          <div className="field field--full">
            <label htmlFor="address">Address</label>
            <textarea id="address" className="input textarea" rows={3} {...register("address")} />
            <FieldError message={errors.address?.message} />
          </div>
          <div className="field">
            <label htmlFor="pincode">PIN / postal code</label>
            <input id="pincode" className="input" {...register("pincode")} />
            <FieldError message={errors.pincode?.message} />
          </div>
        </div>
      </section>

      {/* —— Section 4 —— */}
      <section className="form-section" aria-labelledby="sec-profile">
        <div className="section-head">
          <h2 id="sec-profile" className="section-title">
            4 · Profile information
          </h2>
          <p className="section-desc">Media uploads, narrative fields, and preferences.</p>
        </div>
        <div className="form-grid form-grid--2">
          <div className="field">
            <label htmlFor="profilePhoto">Profile photo (image upload)</label>
            <input id="profilePhoto" className="input-file" type="file" accept="image/*" {...register("profilePhoto")} />
            <FieldError message={errors.profilePhoto?.message} />
          </div>
          <div className="field">
            <label htmlFor="resume">Resume (PDF / DOC / DOCX)</label>
            <input
              id="resume"
              className="input-file"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              {...register("resume")}
            />
            <FieldError message={errors.resume?.message} />
          </div>
          <div className="field field--full">
            <label htmlFor="profileSummary">Profile summary</label>
            <textarea id="profileSummary" className="input textarea" rows={4} {...register("profileSummary")} />
            <FieldError message={errors.profileSummary?.message} />
          </div>
          <div className="field field--full">
            <label className="label-static" htmlFor="bio-editor">
              Bio / about me (rich text)
            </label>
            <Controller
              name="bioRich"
              control={control}
              render={({ field }) => (
                <div id="bio-editor" className="rich-editor">
                  <ReactQuill
                    theme="snow"
                    modules={quillModules}
                    value={field.value || ""}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                  />
                </div>
              )}
            />
            <FieldError message={errors.bioRich?.message} />
          </div>
          <div className="field">
            <label htmlFor="personalWebsite">Personal website (URL)</label>
            <input id="personalWebsite" className="input" type="url" placeholder="https://portfolio.example.com" {...register("personalWebsite")} />
            <FieldError message={errors.personalWebsite?.message} />
          </div>
          <div className="field">
            <label htmlFor="favoriteColor">Favorite color</label>
            <input id="favoriteColor" className="input-color" type="color" {...register("favoriteColor")} />
            <FieldError message={errors.favoriteColor?.message} />
          </div>
          <div className="field field--full">
            <span className="label-static">Tags</span>
            <Controller
              name="tags"
              control={control}
              render={({ field }) => (
                <TagsField values={field.value} onChange={field.onChange} placeholder="Type and press Enter…" />
              )}
            />
            <FieldError message={errors.tags?.message} />
          </div>
          <div className="field field--full">
            <span className="label-static">Organization structure (tree select)</span>
            <Controller
              name="organizationNodeId"
              control={control}
              render={({ field }) => (
                <TreeSelectField tree={organizationTree} value={field.value} onChange={field.onChange} />
              )}
            />
            <FieldError message={errors.organizationNodeId?.message} />
          </div>
        </div>
      </section>

      {/* —— Section 5 —— */}
      <section className="form-section" aria-labelledby="sec-verify">
        <div className="section-head">
          <h2 id="sec-verify" className="section-title">
            5 · Verification &amp; preferences
          </h2>
          <p className="section-desc">OTP, policies, ratings, and signature capture.</p>
        </div>
        <div className="form-grid form-grid--2">
          <div className="field field--full">
            <label htmlFor="otp-start">OTP verification (6 digits)</label>
            <p className="hint">Demo: enter any 6 digits (e.g. 123456).</p>
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <OTPField name={field.name} value={field.value} onChange={field.onChange} />
              )}
            />
            <FieldError message={errors.otp?.message} />
          </div>
          <div className="field">
            <Controller
              name="acceptTerms"
              control={control}
              render={({ field }) => (
                <label className="check-row check-row--block">
                  <input type="checkbox" checked={field.value} onChange={field.onChange} />
                  Accept terms &amp; privacy policy
                </label>
              )}
            />
            <FieldError message={errors.acceptTerms?.message} />
          </div>
          <div className="field">
            <Controller
              name="newsletter"
              control={control}
              render={({ field }) => (
                <ToggleSwitch id="newsletter" checked={field.value} onChange={field.onChange} label="Subscribe to newsletter" />
              )}
            />
          </div>
          <div className="field field--full">
            <span className="label-static" id="rating-label">
              Performance rating (self-assessment)
            </span>
            <Controller
              name="performanceRating"
              control={control}
              render={({ field }) => (
                <RatingStars value={field.value} onChange={field.onChange} labelledBy="rating-label" />
              )}
            />
            <FieldError message={errors.performanceRating?.message} />
          </div>
          <div className="field field--full">
            <span className="label-static">Digital signature</span>
            <Controller
              key={employeeIdWatch}
              name="signature"
              control={control}
              render={({ field }) => <SignatureField onChange={field.onChange} />}
            />
            <FieldError message={errors.signature?.message} />
          </div>
        </div>
      </section>

      <footer className="form-footer">
        <button type="submit" className="btn-primary">
          Submit registration
        </button>
        <p className="footer-note">
          Submit runs client-side validation only. After success, inspect the browser console for the long structured log.
        </p>
      </footer>
    </form>
  );
}
