import "./ScoreCard.css"

function ScoreCard(props){
    const{ score } = props;

    //function ScoreCard({ score }){
    return ( 
        <div className="scoreboard-container flex-center">
            <h1 className="score">{score}</h1>
      </div>
    );
}

export default ScoreCard;