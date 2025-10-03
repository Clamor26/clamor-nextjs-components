export default function ProfileCard() {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "20px",
      margin: "20px auto",
      maxWidth: "400px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      textAlign: "center"
    }}>
      <img 
        src="https://picsum.photos/200/200" 
        alt="Profile" 
        style={{ borderRadius: "50%", marginBottom: "15px" }}
      />
      <h2>Noel Ivan C. Clamor</h2>
      <p><strong>Age:</strong> 19</p>
      <p><strong>Birth Date:</strong> May 26, 2006</p>
      <p>
        Loves spending time with friends, has a pet dog named Mackie, 
        enjoys reading comics, and loves to play video games/online games.
      </p>
    </div>
  );
}
