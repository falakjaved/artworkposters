import Image from "next/image";

export default function About() {
  return (
    <div>
      <h1 className="heading">About Artify</h1>
      <p className="subtext">
        Artify is more than just posters – it’s about bringing creativity and
        life to your walls. <br />
        Each artwork is crafted to inspire, motivate, and create a vibe that
        matches your personality.
      </p>

      <div className="grid">
        <Image src="/becha.jpg" alt="About Artify" width={600} height={400} className="card-img" />
      </div>
    </div>
  );
}
