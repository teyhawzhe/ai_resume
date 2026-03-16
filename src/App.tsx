import { EditorialLayout } from "./components/EditorialLayout";
import { HeroSection } from "./components/HeroSection";
import { resumeData } from "./data/resume";

function App() {
  return (
    <EditorialLayout>
      <HeroSection hero={resumeData.hero} profile={resumeData.profile} />
    </EditorialLayout>
  );
}

export default App;
