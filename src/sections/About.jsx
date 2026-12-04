import { MapPin, Layers, ScanFace, Code2 } from "lucide-react";
import Section, { Reveal } from "../components/Section";
import { profile } from "../data/portfolio";
export default function About() {
  return (
    <Section
      id="about"
      label="ABOUT ME"
      title={
        <>
          More than just
          <br />
          <span className="muted-heading">writing code.</span>
        </>
      }
    >
      <div className="about-grid">
        <Reveal className="profile-art">
          {profile.portrait ? (
            <img src={profile.portrait} alt="Eav Phearom" loading="lazy" />
          ) : (
            <>
              <div className="portrait-frame">
                <ScanFace size={75} strokeWidth={0.7} />
                <span>EP</span>
              </div>
              <span className="portrait-note">PROFILE PHOTO · TO BE ADDED</span>
            </>
          )}
          <div className="profile-caption">
            <span>Eav Phearom</span>
            <span>Developer. Builder. Problem solver.</span>
          </div>
        </Reveal>
        <Reveal className="about-copy">
          <h3>
            {/* Thoughtful engineering. */}
            {/* <br /> */}
            Meaningful experiences.
          </h3>
          <p>
            I'm a full-stack web developer based in Phnom Penh, Cambodia. I
            enjoy connecting carefully crafted interfaces with the systems that
            make them work.
          </p>
          <p>
            As a Junior Backend Developer at GTech Cambodia, I developed and
            maintained Laravel-based POS systems and RESTful APIs for inventory,
            purchasing, and stock management. Through personal e-commerce
            projects like Easy Tinh and Go Shoes, I explore the complete journey
            from product catalog to checkout.
          </p>
          <p>
            I approach problems by understanding the workflow, breaking it into
            clear pieces, and building maintainable solutions. I am studying
            Software Engineering at BELTEI International University and
            completed a Full-Stack Web Development course at ETEC Center in
            2025. My goal is to keep growing as an engineer while creating
            useful, scalable web applications.
          </p>
          <div className="about-facts">
            {[
              [MapPin, "Location", "Phnom Penh, Cambodia"],
              [Code2, "Specialization", "Full-Stack Development"],
              [Layers, "Focus", "Scalable Web Applications"],
            ].map(([Icon, label, value]) => (
              <div key={label}>
                <Icon size={19} />
                <span>
                  {label}
                  <strong>{value}</strong>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
