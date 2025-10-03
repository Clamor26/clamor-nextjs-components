export default function SkillsList() {
  const skills = [
    "Knows how to cook",
    "Knows how to operate computers",
    "Drawing",
    "Good at online games"
  ];

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <h3>Skills</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {skills.map((skill, index) => (
          <li key={index} style={{ margin: "5px 0" }}>
            ✅ {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
