"use client";

interface Props {
  input: string;
  onInputChange: (input: string) => void;
}

const SearchBox = ({ input, onInputChange }: Props) => {
  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(event) => onInputChange(event.target.value)}
        placeholder="Search by Name"
        className=""
      ></input>
    </div>
  );
};

export default SearchBox;
