import PropTypes from "prop-types"

function Picture({imgUrl, altTagText}) {

  return (
    <div>
      <p>Picture componet</p>
      <img src={imgUrl} alt={altTagText} />
    </div>
  )
}

Picture.propTypes = {
  imgUrl: PropTypes.string.isRequired,
  altTagText: PropTypes.string.isRequired
}

export default Picture