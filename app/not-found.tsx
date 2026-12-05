import { Btn, PageHead } from "@/components/ui";
export default function NotFound() {
  return (<><PageHead title="Page not found" sub="That page does not exist." /><section className="sec"><div className="wrap"><Btn href="/">Back to home</Btn></div></section></>);
}
