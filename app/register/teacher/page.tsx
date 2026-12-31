import { PageHead } from "@/components/ui";
import RegForm from "@/components/RegForm";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Teacher Registration", "Register as a teacher with ISKUL India.", "/register/teacher/");
export default function Page() {
  return (<>
    <PageHead label="Enrol" title="Teacher Registration" sub="Register your interest in teaching with ISKUL India." />
    <section className="formsec"><div className="wrap">
      <RegForm demo="teacher" title="Teacher registration"
        steps={[
          { title: "About your teaching", names: ["name", "qualification", "experience", "subjects", "areas"] },
          { title: "Contact details", names: ["phone", "whatsapp", "email", "district", "state", "pincode"] },
          { title: "Identity, documents and consent", names: ["aadhaar", "pan", "photo", "aadhaarfront", "aadhaarback", "pancard", "certificate", "consent"] },
        ]}
        fields={[
          { kind: "text", name: "name", label: "Full name", required: true },
          { kind: "tel", name: "phone", label: "Mobile number", required: true },
          { kind: "tel", name: "whatsapp", label: "WhatsApp number", required: true },
          { kind: "email", name: "email", label: "Email address", required: true },
          { kind: "aadhaar", name: "aadhaar", label: "Aadhaar number", required: true },
          { kind: "pan", name: "pan", label: "PAN number", required: true },
          { kind: "text", name: "qualification", label: "Highest qualification", required: true, hint: "For example: B.Sc. with B.Ed." },
          { kind: "select", name: "experience", label: "Teaching experience", required: true, options: ["No experience yet", "Less than 1 year", "1 to 3 years", "3 to 5 years", "5 to 10 years", "More than 10 years"] },
          { kind: "text", name: "subjects", label: "Subjects you can teach", required: true, full: true, hint: "For example: Mathematics, English, Physics." },
          { kind: "checks", name: "areas", label: "ISKUL India programmes you want to teach in", required: true, options: ["Academic Programmes", "Skill Development: computers, AI, coding and robotics", "AGRIKUL: agriculture and farming"] },
          { kind: "text", name: "district", label: "District", required: true, third: true },
          { kind: "text", name: "state", label: "State", required: true, third: true },
          { kind: "pin", name: "pincode", label: "PIN code", required: true, third: true },
          { kind: "file", name: "photo", label: "Photograph", required: true, accept: "image/jpeg,image/png", maxMB: 5, hint: "A recent photo of yourself. JPG or PNG, up to 5 MB." },
          { kind: "file", name: "aadhaarfront", label: "Aadhaar card, front side", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "A clear photo or scan. JPG, PNG or PDF, up to 5 MB." },
          { kind: "file", name: "aadhaarback", label: "Aadhaar card, back side", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "A clear photo or scan. JPG, PNG or PDF, up to 5 MB." },
          { kind: "file", name: "pancard", label: "PAN card", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "A clear photo or scan. JPG, PNG or PDF, up to 5 MB." },
          { kind: "file", name: "certificate", label: "Highest qualification certificate", required: true, accept: "application/pdf,image/jpeg,image/png", maxMB: 5, hint: "PDF, JPG or PNG, up to 5 MB." },
          { kind: "consent", name: "consent", label: "I declare that the information is true, and I consent to ISKUL India contacting me about teaching opportunities. I understand that registration does not guarantee employment, and I agree to the Terms and Conditions." },
        ]} />
    </div></section>
  </>);
}
