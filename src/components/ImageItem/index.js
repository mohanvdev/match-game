import './index.css'

const ImageItem = props => {
  const {imageDetails, checkForMatch} = props
  const {imageUrl, thumbnailUrl} = imageDetails

  const onClickAnswerImage = () => {
    checkForMatch(imageUrl)
  }

  return (
    <li className="image-item">
      <button
        type="button"
        className="image-button"
        onClick={onClickAnswerImage}
      >
        <img src={thumbnailUrl} alt="thumbnail" className="thumbnail-image" />
      </button>
    </li>
  )
}

export default ImageItem
