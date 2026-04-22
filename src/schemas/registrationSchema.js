import * as yup from "yup";

function plainTextFromHtml(html) {
  if (!html || typeof html !== "string") return "";
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text;
}

export const registrationSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .required("Full name is required"),

  username: yup
    .string()
    .trim()
    .matches(/^[a-zA-Z0-9._-]+$/, "Only letters, numbers, dots, underscores, and hyphens")
    .min(3, "Username must be at least 3 characters")
    .max(32, "Username must be at most 32 characters")
    .required("Username is required"),

  email: yup.string().trim().email("Enter a valid email").required("Email is required"),

  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Include at least one uppercase letter")
    .matches(/[a-z]/, "Include at least one lowercase letter")
    .matches(/\d/, "Include at least one number")
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm your password"),

  mobileNumber: yup
    .string()
    .matches(/^\+?[1-9]\d{9,14}$/, "Enter a valid mobile number (10–15 digits, optional +)")
    .required("Mobile number is required"),

  alternateNumber: yup
    .string()
    .trim()
    .optional()
    .test(
      "alt-phone",
      "Enter a valid alternate number or leave blank",
      (v) => !v || /^\+?[1-9]\d{9,14}$/.test(v)
    ),

  age: yup
    .number()
    .typeError("Age must be a number")
    .integer("Age must be a whole number")
    .min(18, "Minimum age is 18")
    .max(100, "Maximum age is 100")
    .required("Age is required"),

  dateOfBirth: yup.string().required("Date of birth is required"),

  gender: yup.string().oneOf(["female", "male", "non_binary", "prefer_not"]).required("Select gender"),

  maritalStatus: yup.string().required("Marital status is required"),

  department: yup.string().required("Department is required"),

  skills: yup
    .array()
    .of(yup.string())
    .min(1, "Select at least one skill")
    .required(),

  experienceLevel: yup
    .number()
    .typeError("Experience is required")
    .min(0, "Minimum 0 years")
    .max(25, "Maximum 25 years")
    .required("Experience level is required"),

  joiningDateTime: yup.string().required("Joining date & time is required"),

  preferredInterviewTime: yup.string().required("Preferred interview time is required"),

  previousCompanies: yup
    .array()
    .of(
      yup.object({
        companyName: yup.string().trim().min(2, "Company name required").required(),
        role: yup.string().trim().min(2, "Role is required").required(),
        yearsWorked: yup
          .number()
          .typeError("Years must be a number")
          .min(0)
          .max(50)
          .required(),
      })
    )
    .min(1, "Add at least one previous company")
    .required(),

  managerId: yup.string().required("Select a manager"),

  country: yup.string().required("Country is required"),

  state: yup.string().required("State / region is required"),

  city: yup.string().required("City is required"),

  address: yup.string().trim().min(10, "Enter a complete address (min 10 characters)").required("Address is required"),

  pincode: yup
    .string()
    .trim()
    .matches(/^[A-Za-z0-9\s-]{3,12}$/, "Enter a valid postal / PIN code")
    .required("PIN / postal code is required"),

  profilePhoto: yup.mixed().nullable(),

  resume: yup
    .mixed()
    .required("Resume is required")
    .test("is-file", "Upload a resume file", (value) => value instanceof File)
    .test("fileSize", "Resume must be under 5MB", (value) => {
      if (!(value instanceof File)) return false;
      return value.size <= 5 * 1024 * 1024;
    })
    .test("fileType", "Allowed: PDF, DOC, DOCX", (value) => {
      if (!(value instanceof File)) return false;
      return /\.(pdf|doc|docx)$/i.test(value.name);
    }),

  profileSummary: yup
    .string()
    .trim()
    .min(40, "Profile summary should be at least 40 characters")
    .required("Profile summary is required"),

  bioRich: yup
    .string()
    .test("bio-length", "Bio must have meaningful content (min 20 characters of text)", (html) => {
      return plainTextFromHtml(html).length >= 20;
    })
    .required("Bio is required"),

  personalWebsite: yup
    .string()
    .trim()
    .transform((v) => v || undefined)
    .optional()
    .url("Enter a valid URL including https://"),

  favoriteColor: yup.string().required("Pick a favorite color"),

  searchSkill: yup.string().trim().max(120).nullable().notRequired(),

  employeeId: yup.string().required(),

  tags: yup.array().of(yup.string().trim().min(1)).min(1, "Add at least one tag").required(),

  otp: yup
    .string()
    .matches(/^\d{6}$/, "Enter the 6-digit OTP")
    .required("OTP is required"),

  acceptTerms: yup.boolean().oneOf([true], "You must accept the terms").required(),

  newsletter: yup.boolean().required(),

  performanceRating: yup
    .number()
    .integer()
    .min(1, "Rate from 1 to 5")
    .max(5)
    .required("Performance rating is required"),

  signature: yup
    .string()
    .required("Digital signature is required")
    .test("sig-nonempty", "Draw your signature above", (val) => typeof val === "string" && val.length > 50),

  organizationNodeId: yup.string().required("Select a position in the organization tree"),
});
