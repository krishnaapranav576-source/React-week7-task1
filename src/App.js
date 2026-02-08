import Card from "./components/card";
import imagecard from "./data/imagecard";
import style from "./App.css";

function App(){
  return(<div className="Cardgal">{
    imagecard.map(function(item){
      return(
        <Card image={item.image} title={item.title} ></Card>
      )
    })}
  </div>)
}
export default App
