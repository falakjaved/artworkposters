import Image from "next/image";

export default function Services() {
  return (
    <div>
      <h1 className="heading">Our Services</h1>
      <p className="subtext">
        From personal customization to bulk poster designs, Artify covers it all.
      </p>

      <div className="grid">
        <div>
          <Image src="/hallow.jpg" alt="Custom Design" width={400} height={300} className="card-img" />
          <h3 style={{ textAlign: "center", marginTop: "10px" }}>Custom Artwork</h3>
        </div>
        <div>
          <Image src="/parni.jpg" alt="Bulk Orders" width={400} height={300} className="card-img" />
          <h3 style={{ textAlign: "center", marginTop: "10px" }}>Bulk Orders</h3>
        </div>
        <div>
          <Image src="/fall.jpg" alt="Premium Prints" width={400} height={300} className="card-img" />
          <h3 style={{ textAlign: "center", marginTop: "10px" }}>Premium Prints</h3>
        </div>
      </div>
    </div>
  );
}
