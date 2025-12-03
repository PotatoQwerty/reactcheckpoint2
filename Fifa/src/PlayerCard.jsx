import Card from "react-bootstrap/Card";
import ListGroup from "react-bootstrap/ListGroup";

const PlayerCard = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  imageUrl,
}) => {
  return (
    <Card className="player-card">
      <Card.Img variant="top" src={imageUrl} className="player-image" />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>{team}</Card.Text>
      </Card.Body>
      <ListGroup className="list-group-flush">
        <ListGroup.Item>
          <span>
            Nationality: <strong> {nationality}</strong>
          </span>
        </ListGroup.Item>
        <ListGroup.Item>
          <span>
            Jersey: <strong> {jerseyNumber}</strong>
          </span>
        </ListGroup.Item>
        <ListGroup.Item>
          <span bold>
            Age: <strong> {age}</strong>
          </span>
        </ListGroup.Item>
      </ListGroup>
    </Card>
  );
};

export default PlayerCard;
