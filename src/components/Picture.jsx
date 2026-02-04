export function Picture({ src }) {
    return(
        <div className="image-container">
            <img className='card-image' src={src}></img>
        </div>
    )
}