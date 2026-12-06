import { PageHead, Section, Cards, AgriNote, Split } from "@/components/ui";
import Photo from "@/components/Photo";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta("Smart Agriculture", "Smart agriculture demonstrations: hydroponics, aeroponics, aquaponics, IoT, AI, drones and robotics.", "/smart-agriculture/");
export default function Page() {
  return (<>
    <PageHead title="Smart Agriculture" sub="Demonstrating technology that makes farming smarter." />
    <Section title="Technologies we demonstrate">
      <Split media={<Photo slot="smart-agri" />}><p>Students see how technology helps farmers grow more with less water, land and effort.</p></Split>
      <Cards items={[["Hydroponics","Growing plants in nutrient-rich water."],["Aeroponics","Growing plants in misted air."],["Aquaponics","Raising fish and plants in one shared system."],["IoT & AI","Sensors and data for better decisions."],["Smart irrigation","Timed, sensor-based watering that saves water."],["Greenhouses","Growing crops under protected cover."],["Drones","Field observation and mapping."],["Robotics","Automating farm tasks."]]} />
    </Section>
    <Section title="Drones and sensors" alt>
      <Split media={<Photo slot="drone-iot" />}><p>Drone and sensor demonstrations are led by a trained instructor, with students observing safely.</p></Split>
    </Section>
    <Section title="Safe learning"><AgriNote /></Section>
  </>);
}
