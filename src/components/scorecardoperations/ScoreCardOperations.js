import "./ScoreCardOperations.css"

function ScoreCardOperations(props){
    const {incrementScore} = props

    function incrementByOne(){
        incrementScore(1);
    }

    function incrementByFive(){
        incrementScore(5);
    }
    return ( 
        <div className="flex-center">
          <button className="scoreButton" onClick={function(){
            incrementScore(1)
          }}> +1 </button>
          <button className="scoreButton" onClick={incrementByFive}>+5</button>
          <button className="scoreButton" 
            onClick={() => {
                incrementScore(-5)
            }}>-5</button>
        </div>
    );
}

export default ScoreCardOperations