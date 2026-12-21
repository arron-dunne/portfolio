import { FileText } from "lucide-react";

function HeroSection() {
  
  return (
    <div className="relative flex-1 flex flex-col justify-center items-center">
      <h1>Arron Dunne</h1>
      <div className="mt-16 flex gap-12 items-center">
        <h3>Software Engineer</h3>
        <div className="text-slate-200 text-4xl">•</div>
        <h3>Full-Stack Developer</h3>
        <div className="text-slate-200 text-4xl">•</div>
        <h3>Safety Critical Engineer</h3>
      </div>
      <div className="mt-12 flex gap-12 items-center">
        <h3>Web Designer</h3>
        <div className="text-slate-200 text-4xl">•</div>
        <h3>AI Developer</h3>
      </div>
      <div className="mt-16 flex gap-24">
        <a href="https://github.com/arron-dunne" target="about:blank" className="flex gap-4 items-center">
          <img className="size-8 text-red-50" src={`${import.meta.env.BASE_URL}/github-icon.png`} />
          <span>Github</span>
        </a>
        <a href="https://www.linkedin.com/in/arrondunne/" target="about:blank" className="flex gap-4 items-center">
          <img className="size-8" src={`${import.meta.env.BASE_URL}/linkedin-color.png`} />
          <span>LinkedIn</span>
        </a>
        <div className="flex gap-4 items-center">
          <FileText className="size-8"/>
          <span>CV</span>
        </div>
      </div>
      <div className="absolute bottom-8 text-2xl">
        ↓
      </div>
    </div>
  );
}
export default HeroSection
