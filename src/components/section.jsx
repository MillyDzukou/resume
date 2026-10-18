import ProfileSection from './sections/profileSection';
import EducationSection from './sections/educationSection';
import SkillsSection from './sections/skillsSection';
import ProjectsSection from './sections/projectsSection';
import ExperienceSection from './sections/experienceSection';
import ContactSection from './sections/contactSection';

import resumeData from '../data/resumeData.json';

const Section = () => {
    console.log(resumeData.profileData);
    return (
        <div>
            <ProfileSection profileData={resumeData.profileData.softwareEngineer} />
            <EducationSection eduData={resumeData.educationData} />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection />
        </div>
    );
}

export default Section;