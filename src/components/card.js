function Cardgal(props){
    return(
        <div className="gallery">
            <img src={props.image} alt=""></img>
            <p>{props.title}</p>
        </div>
    )
}
export default Cardgal