import { useEffect } from "react";
import { EditorialLayout } from "./components/EditorialLayout";
import { EducationSection } from "./components/EducationSection";
import { HeroSection } from "./components/HeroSection";
import { WorkSection } from "./components/WorkSection";
import { resumeData } from "./data/resume";
import { applyDocumentMetadata, buildSeoArtifacts } from "./seo";

function App() {
  useEffect(() => {
    applyDocumentMetadata(resumeData);
  }, []);

  const { jsonLd } = buildSeoArtifacts(resumeData);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EditorialLayout>
        <div className="space-y-5 lg:space-y-8">
          <HeroSection hero={resumeData.hero} profile={resumeData.profile} />
          <EducationSection education={resumeData.education} />
          <WorkSection workExperience={resumeData.workExperience} />
        </div>
      </EditorialLayout>
    </>
  );
}

export default App;
