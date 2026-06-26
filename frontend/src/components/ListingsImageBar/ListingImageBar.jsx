import "./ListingImageBar.css";

export default function ListingImageBar({ image, title }) {
  return (
    <section className="listing-image-bar">
      <img
        src={image}
        alt={title}
        className="listing-image"
      />
    </section>
  );
}