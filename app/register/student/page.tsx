import { PageHead } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { INSTITUTION_TYPES } from "@/lib/assamInstitutions";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Student Registration", "Register as a student with ISKUL India through your school, college or university.", "/register/student/");
export default function Page() {
  return (<>
    <PageHead label="Enrol" title="Student Registration" sub="Join ISKUL India programmes through your school, college or university." />
    <section className="formsec"><div className="wrap">
      <RegForm demo="student" title="Student registration"
        steps={[
          { title: "Student details", names: ["name", "dob", "age", "insttype", "institution", "class", "sid", "aadhaar"] },
          { title: "Contact details", names: ["guardian", "gphone", "email", "address", "district", "state"] },
          { title: "Documents and consent", names: ["interests", "photo", "schoolid", "aadhaarcopy", "consent"] },
        ]}
        fields={[
          { kind: "text", name: "name", label: "Student full name", required: true },
          { kind: "date", name: "dob", label: "Date of birth", required: true },
          { kind: "select", name: "age", label: "The student is", required: true, options: ["Under 18","18 or older"] },
          { kind: "select", name: "insttype", label: "Institution type", required: true, options: INSTITUTION_TYPES },
          { kind: "combo", name: "institution", label: "Institution name", required: true, noOther: true, other: "", hint: "Only institutions that have signed up are listed.", options: [], by: { field: "insttype", lists: {}, prompt: "institution type" } },
          { kind: "aadhaar", name: "aadhaar", label: "Aadhaar number", required: true, hint: "Used only to verify identity." },
          { kind: "text", name: "class", label: "Class, course or year", required: true },
          { kind: "text", name: "sid", label: "Student ID number (if available)" },
          { kind: "text", name: "guardian", label: "Parent or guardian name (required if under 18)", requiredIf: ["age", "Under 18"] },
          { kind: "tel", name: "gphone", label: "Parent or guardian phone number (required if under 18)", requiredIf: ["age", "Under 18"] },
          { kind: "email", name: "email", label: "Email address (optional)" },
          { kind: "textarea", name: "address", label: "Address", required: true },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "checks", name: "interests", label: "Programmes of interest", options: ["Academic Programmes","Skill Development","Courses","Scholarship Programme","AGRIKUL: Organic and Natural Farming","AGRIKUL: Livestock Farming","AGRIKUL: Fishery Farming"] },
          { kind: "file", name: "photo", label: "Student photograph (optional)", accept: "image/jpeg,image/png", maxMB: 5, hint: "A photo of the student. JPG or PNG, up to 5 MB." },
          { kind: "file", name: "schoolid", label: "School or institution ID (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "file", name: "aadhaarcopy", label: "Aadhaar card, masked copy (optional)", accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "Upload a masked copy, with the first 8 digits hidden. JPG, PNG or PDF, up to 5 MB." },
          { kind: "consent", name: "consent", label: "Consent. If the student is under 18, I am the parent or guardian and I consent to the student taking part. If the student is 18 or older, I am the student and I give my own consent." },
        ]} />
    </div></section>
  </>);
}
