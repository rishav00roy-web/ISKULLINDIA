import { PageHead, Section, Notice } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Teacher Registration", "Register as a teacher with ISKUL INDIA.", "/register/teacher/");
export default function Page() {
  return (<>
    <PageHead title="Teacher Registration" sub="Register your interest in teaching with ISKUL INDIA." />
    <Section title="Teacher details">
      <Notice title="Please note">All fields are required. Only the last 4 digits of your Aadhaar number are stored. Your PAN and uploaded files are checked here but not saved yet. We will ask for them when we contact you.</Notice>
      <RegForm demo="teacher" title="Teacher registration"
        fields={[
          { kind: "text", name: "name", label: "Full name", required: true },
          { kind: "tel", name: "phone", label: "Mobile number", required: true },
          { kind: "tel", name: "whatsapp", label: "WhatsApp number", required: true },
          { kind: "email", name: "email", label: "Email address", required: true },
          { kind: "select", name: "qualification", label: "Highest qualification", required: true, options: ["Higher secondary (Class 12)", "Diploma", "Bachelor's degree", "Bachelor's degree with B.Ed.", "Master's degree", "Master's degree with B.Ed. or M.Ed.", "PhD", "Other"] },
          { kind: "text", name: "subjects", label: "Subjects you can teach", required: true, hint: "For example: Mathematics, Science, Computers." },
          { kind: "select", name: "experience", label: "Teaching experience", required: true, options: ["No experience yet", "Less than 1 year", "1 to 3 years", "3 to 5 years", "5 to 10 years", "More than 10 years"] },
          { kind: "text", name: "district", label: "District", required: true },
          { kind: "text", name: "state", label: "State", required: true },
          { kind: "checks", name: "areas", label: "Areas you can teach", required: true, options: ["Academic subjects", "Computers, AI, coding and robotics", "AGRIKUL: agriculture and vocational skills"] },
          { kind: "aadhaar", name: "aadhaar", label: "Aadhaar number", required: true },
          { kind: "pan", name: "pan", label: "PAN number", required: true },
          { kind: "file", name: "photo", label: "Photograph", required: true, accept: "image/jpeg,image/png", maxMB: 5, hint: "A recent photo of yourself. JPG or PNG, up to 5 MB." },
          { kind: "file", name: "aadhaarfront", label: "Masked Aadhaar card, front side", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "Upload the masked Aadhaar, with the first 8 digits hidden. You can download it from the UIDAI website (myaadhaar.uidai.gov.in). JPG, PNG or PDF, up to 5 MB." },
          { kind: "file", name: "aadhaarback", label: "Masked Aadhaar card, back side", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "Upload the masked Aadhaar, with the first 8 digits hidden. You can download it from the UIDAI website (myaadhaar.uidai.gov.in). JPG, PNG or PDF, up to 5 MB." },
          { kind: "file", name: "pancard", label: "PAN card", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "A clear photo or scan. JPG, PNG or PDF, up to 5 MB." },
          { kind: "file", name: "certificate", label: "Qualification certificate", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "consent", name: "consent", label: "I declare that the information is true, and I consent to ISKUL INDIA contacting me about teaching opportunities. I understand that registration does not guarantee employment." },
        ]} />
    </Section>
  </>);
}
