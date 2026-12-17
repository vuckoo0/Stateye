import { useState } from "react";

interface ListGroupProps {
  temperatures: number[];
  heading: string;
  onSelectedItem: (itemIndex: number) => void;
}

function ListGroup({ temperatures, heading, onSelectedItem }: ListGroupProps) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const getMessage = () => {
    return temperatures.length === 0 && <p>No temperatures found!</p>;
  };

  return (
    <>
      <h1>{heading}</h1>
      {getMessage()}
      <ul className="list-group">
        {temperatures.map((temperature, itemIndex) => (
          <li
            className={
              selectedIndex === itemIndex
                ? "list-group-item active"
                : "list-group-item"
            }
            key={itemIndex}
            onClick={() => {
              setSelectedIndex(itemIndex);
              onSelectedItem(itemIndex);
            }}
          >
            Temp at hh:mm {temperature}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
