

export default function StorylinesSection({
  image,
  imageAlt,
  eyebrow,
  title,
  children,
  reverse = false,
}) {
  return (
    <article
      className={`image-text-section ${
        reverse ? "image-text-reverse" : ""
      }`}
    >

      <div className="feature-image">
        {image ? (
          <img src={image} alt={imageAlt || ""} />
        ) : (
          <div className="image-placeholder">
            <span>YOUR IMAGE</span>
            <small>Add an image to this section</small>
          </div>
        )}
      </div>

      <div className="feature-copy">

        {eyebrow && (
          <p className="section-eyebrow">{eyebrow}</p>
        )}

        <h2>{title}</h2>

        <div className="feature-description">
          {children}
        </div>

      </div>

    </article>
  );
}
