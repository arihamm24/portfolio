import ProjectSection from "./cards/projectSection.jsx"
import ResearchCard from "./cards/researchCards"
import ExplorationCards from "./cards/explorations.jsx";
import MediaQuery from "react-responsive";

function Main() {
    return (
        <div id="content">
        <About />
        <Projects />
        <Research />
        <Exploration />
        </div>
    );
}
export default Main;

function About() {
    return (
        <div className="contentItem" id="about">
            <h2>About</h2>
            <p>Hello! My name is <strong>Ari Hammond</strong> (they/them). I am a <strong>Computational Media</strong> student at Georgia Tech, with concentrations in People and Film & Media Studies. Through my academic and professional work I have developed skills in <span id="about-interests">interaction design, digital art, filmmaking, and web/software development</span> that I apply to critical technical practice.</p>  
            <p>Under the supervision of Dr. Andre Brock, I am completing my undergraduate thesis that proposes and applies a theoretical framework of Black feminist archival, design, and storytelling praxes to the design of web-based interactive documentaries. Concurrently, I have worked with Dr. Abigale Stangl on several projects exploring design research, HCI, accessibility, and critical disability studies. My research sits at the intersection of critical and speculative design, interaction design, participatory research, and information science.</p>
            <p>As a graduate student and researcher, I hope to explore As a Digital Media master’s student, I want to extend this work into
            <span id="about-interests">speculative design and storytelling</span> by designing <span id="about-interests">Afrocentric interactive narratives</span> to explore how Black speculative traditions and cultural knowledge can transform interactive media design.</p>
            <MediaQuery minWidth={1335}>
            <div className="cardsContainer" id="about-cards">
                <div className="card" id="research-interests">
                    <h4>Research Interests</h4>
                    <ul>
                        <li>Speculative Design</li>
                        <li>Interactive and Embodied Technologies</li>
                        <li>Black Technoculture</li>
                        <li>Critical Disability Studies</li>
                    </ul>
                </div>
                <div className="card" id="languages">
                    <h4>Programming Languages</h4>
                    <ul>
                        <li>Java</li>
                        <li>JavaScript</li>
                        <li>Python</li>
                        <li>C</li>
                    </ul>
                </div>
                 <div className="card" id="technologies">
                    <h4>Software Proficiencies</h4>
                     <ul>
                        <li>Figma</li>
                        <li>Affinity</li>
                        <li>DaVinci Resolve</li>
                        <li>Procreate</li>
                    </ul>
                </div>
            </div>
            </MediaQuery>
            <MediaQuery maxWidth={1334}>
                <details>
                    <summary>Research Interests</summary>
                    <ul>
                        <li>Speculative Design</li>
                        <li>Interactive and Embodied Technologies</li>
                        <li>Black Technoculture</li>
                        <li>Critical Disability Studies</li>
                    </ul>
                </details>
                <details>
                    <summary>Programming Langauges</summary>
                    <ul>
                        <li>Java</li>
                        <li>JavaScript</li>
                        <li>Python</li>
                        <li>C</li>
                    </ul>
                </details>
                <details>
                    <summary>Software Proficiencies</summary>
                     <ul>
                        <li>Figma</li>
                        <li>Affinity</li>
                        <li>DaVinci Resolve</li>
                        <li>Procreate</li>
                    </ul>
                </details>
            </MediaQuery>
        </div>
    );
}
function Projects() {
    return (
        <div className="contentItem" id="projects">
            <h2>Projects</h2>
            <p>These projects and accompanying case studies reflect my design and development approach, emphasizing decision-making, process, structure, and motivation across a variety of technical and creative media.</p>
            <ProjectSection />
        </div>
    );
}
function Research() {
    return (
        <div className="contentItem" id="research">
            <h2>Research Output</h2>
            <p>My academic and professional research activities have resulted in articles, posters, conference presentations, and other materials.</p>
            <div className="cardsContainer" id="research-cards">
                <ResearchCard />
            </div>
        </div>
    );
}
function Exploration() {
    return (
    <div className="contentItem" id="explorations">
        <h2>Explorations</h2>
        <p>These are short-term, intentionally scoped experiments with various technologies, techniques, and tools.</p>
        <ExplorationCards />
    </div>
    );
}