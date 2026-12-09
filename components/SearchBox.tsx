"use client";
// Creator: Ben Gataric
// SearchBox component
// A small search box that allows the user to search through the inventory using the
// taget value of the user input and displays the corresponding item from the dashboard

// Initialize Props for component
interface Props {
  input: string;
  onInputChange: (input: string) => void;
}

// Search Bar Component
const SearchBox = ({ input, onInputChange }: Props) => {
  return (
    <div className="m-4 border border-[#a46c49] p-1 w-full focus:outline-none">
      <input
        type="text"
        value={input}
        onChange={(event) => onInputChange(event.target.value)}
        placeholder="Search"
        className=""
      ></input>
    </div>
  );
};

export default SearchBox;
