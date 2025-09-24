import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className="heading">Welcome to Artify</h1>
      <p className="subtext">
        Explore our exclusive collection of creative posters – perfect for your
        home, office, or studio.
      </p>

      {/* 6 Posters Gallery */}
      <div className="grid">
        <Image src="/becha.jpg" alt="Poster 1" width={400} height={500} className="card-img" />
        <Image src="/fall.jpg" alt="Poster 2" width={400} height={500} className="card-img" />
        <Image src="/floigns.jpg" alt="Poster 3" width={400} height={500} className="card-img" />
        <Image src="/hallow.jpg" alt="Poster 4" width={400} height={500} className="card-img" />
        <Image src="/macmon" alt="Poster 5" width={400} height={500} className="card-img" />
        <Image src="/parni.jpg" alt="Poster 6" width={400} height={500} className="card-img" />
      </div>
    </div>
  );
}
