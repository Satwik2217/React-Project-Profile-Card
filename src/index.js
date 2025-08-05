import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="./images/Avatar.jpg"></img>;
}

function SkillList() {
  return (
    <div className="skill-list">
      <Skill skill="React" emoji="💪" color="#123456" />
      <Skill skill="HTML + CSS" emoji="💪" color="orangered" />
      <Skill skill="Git and Github" emoji="🔮" color="blue" />
      <Skill skill="Javascript" emoji="💰" color="orange"></Skill>
    </div>
  );
}

function Intro() {
  return (
    <div>
      <h1>Satwik Mishra</h1>
      <p>
        Fullstack Web Developer and BTech student currently studying at United
        Institute of Technology. I like to play PC games as well.
      </p>
    </div>
  );
}

function Skill(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
