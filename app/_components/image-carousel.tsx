const images = [
  "/gleam1/Galley/0-02-05-974f7b5e6d0ec1eb0cdae4da9f7638f1679b3567b5494d198a27002837d9ef13_226bb57f10c.jpg",
  "/gleam1/Galley/0-02-05-8177b2ed6f7541f06cfec29cda7677ee0be3733418cc72275c48701173ff36cd_226bb5617d0.jpg",
  "/gleam1/Galley/0-02-05-a58ffe17683b51810b5c64fe936ffc57de0fa84b211af6719b8d531c003394e3_226bb5641df.jpg",
  "/gleam1/Galley/0-02-05-eee686eaa290bc11aac4f7e9da1e95b998cae8f0bab14e4cb0e2de1c47ff0851_226bb57ad23.jpg",
];

export default function ImageCarousel() {
  return (
    <section className="photo-grid-section">
      <div className="photo-grid-2x2">
        {images.map((src, i) => (
          <div key={i} className="photo-grid-item">
            <img src={src} alt="" width={500} height={500} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
