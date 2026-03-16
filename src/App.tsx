import { EditorialLayout } from "./components/EditorialLayout";
import { EducationSection } from "./components/EducationSection";
import { HeroSection } from "./components/HeroSection";
import { WorkSection } from "./components/WorkSection";
import { resumeData } from "./data/resume";

function App() {
  return (
    <EditorialLayout>
      <div className="space-y-5 lg:space-y-8">
        <HeroSection hero={resumeData.hero} profile={resumeData.profile} />
        <EducationSection education={resumeData.education} />
        <WorkSection workExperience={resumeData.workExperience} />
      </div>
    </EditorialLayout>
  );
}

export default App;
