import styles from './GuideImage.module.css'

// A guide picture with an optional caption. Width and height are the real size
// of the file: the browser uses them to reserve the space before the image
// loads, so the text does not jump. "lazy" only downloads it near the screen.
function GuideImage({ image }) {
  return (
    <figure className={styles.figure}>
      <img
        className={styles.image}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
      />
      {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
    </figure>
  )
}

export default GuideImage
