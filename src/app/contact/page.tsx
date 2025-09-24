export default function Contact() {
  return (
    <div>
      <h1 className="heading">Contact Us</h1>
      <p className="subtext">
        Have a question or want to place an order? We’d love to hear from you.
      </p>

      <form style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div style={{ marginBottom: "15px" }}>
          <label>Name</label>
          <input type="text" placeholder="Enter your name" style={{ width: "100%", padding: "10px", marginTop: "5px" }} />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" style={{ width: "100%", padding: "10px", marginTop: "5px" }} />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Message</label>
          <textarea placeholder="Write your message" rows={5} style={{ width: "100%", padding: "10px", marginTop: "5px" }}></textarea>
        </div>
        <button type="submit" style={{ padding: "10px 20px", background: "#222", color: "#fff", border: "none", cursor: "pointer" }}>
          Send Message
        </button>
      </form>
    </div>
  );
}
