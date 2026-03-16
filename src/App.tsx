import { EditorialLayout } from "./components/EditorialLayout";
import { EducationSection } from "./components/EducationSection";
import { HeroSection } from "./components/HeroSection";
import { resumeData } from "./data/resume";

function App() {
  return (
    <EditorialLayout>
      <div className="space-y-5 lg:space-y-8">
        <HeroSection hero={resumeData.hero} profile={resumeData.profile} />
        <EducationSection education={resumeData.education} />
      </div>
    </EditorialLayout>
  );
}

export default App;
