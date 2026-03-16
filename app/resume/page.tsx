import { Card } from "../components/Card";
import { Badge } from "../components/Badge";
import Image from "next/image";

export default function Resume() {
  const skills = {
    "Front-End Frameworks/Libraries": ["Tailwind CSS", "Next.js", "Material-UI", "React"],
    "Back-End Frameworks/Platforms": ["DotnetCore API", "Nest.js", "Django", "Node.js", "Express.js", "Go Fiber", "Gin"],
    "Databases": ["MySQL", "PostgreSQL", "MongoDB", "MariaDB", "SQLite"],
    "Mobile Web & Progressive Web Apps (PWA)": ["Flutter", "React Native"],
    "API and Data Exchange": ["RESTful APIs", "gRPC", "Postman", "JWT"],
    "Design & Prototyping Tools": ["Figma", "Draw.io", "Mermaid Diagramming"],
    "Versioning and other tools": ["GitHub", "Slack", "Jira", "Linear"],
    "Server/Deployment": ["Docker", "Linux", "AWS", "Google Cloud"]
  };

  return (
    <div className="flex flex-col gap-12 font-sans py-8 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
        <div>
          <h1 className="text-4xl font-pixel text-primary mb-2">Resume 📑</h1>
          <h2 className="text-2xl font-bold text-text-primary">Ekkrit Kanchanasiri</h2>
        </div>
        <div className="w-[150px] h-[150px] shrink-0 border-4 border-primary rounded-full overflow-hidden relative">
          <Image
            src="/profilePic.webp"
            alt="Ekkrit Kanchanasiri"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-pixel text-primary border-b-[3px] border-border pb-2">Education</h2>
        <Card>
          <h3 className="font-bold text-lg text-text-primary">Bachelor of Science in Computer Science</h3>
          <p className="text-primary mt-1">Chulalongkorn University, Bangkok, Thailand</p>
          <p className="text-text-muted mt-2">Aug 2021 - Current</p>
        </Card>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-pixel text-primary border-b-[3px] border-border pb-2">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <Card key={category}>
              <h3 className="font-bold text-text-primary mb-3">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map(item => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-pixel text-primary border-b-[3px] border-border pb-2">Contact & Socials</h2>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <Card className="flex-1 w-full">
            <ul className="space-y-4 text-text-muted">
              <li className="flex items-center gap-3">
                <span className="text-xl">📞</span> 098-585-6980
              </li>
              <li className="flex items-center gap-3">
                <span className="text-xl">📧</span> ekkrit.k@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <span className="text-xl">🌎</span> 198, Pathum Wan, Bangkok, 10330, Thailand
              </li>
            </ul>
          </Card>
          
          <Card className="flex flex-col items-center gap-4 shrink-0">
            <h3 className="font-bold text-text-primary text-center">Scan to Connect</h3>
            <div className="relative w-[150px] h-[150px] bg-white p-2 rounded-lg">
              <Image
                src="/QRCode.webp"
                alt="QR Code"
                fill
                className="object-contain p-2"
              />
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
