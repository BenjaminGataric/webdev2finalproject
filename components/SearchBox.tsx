"use client";

interface Props {
  input: string;
  onInputChange: (input: string) => void;
}

const SearchBox = ({ input, onInputChange }: Props) => {
  return (
    <div className="m-4 border border-[#a46c49] p-1 w-full focus:outline-none">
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
