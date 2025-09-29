import { Button, Input, Select } from "antd";
import { useAppDispatch } from "../hook/useReducer";
import { getAllBook } from "../apis/book.apis";
import { useState, useRef } from "react";

const { Option } = Select;

export default function FilterBook() {
  const dispatch = useAppDispatch();
  const [searchValue, setSearchValue] = useState("");
  const [categoryValue, setCategoryValue] = useState("");
  const [sortValue, setSortValue] = useState("");

  const inputRef = useRef<any>(null);

  const handleFilter = (value: string) => {
    dispatch(getAllBook(value));
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    handleFilter(value);
  };

  const handleCategoryChange = (value: string) => {
    setCategoryValue(value);
    handleFilter(value);
  };

  const handleSortChange = (value: string) => {
    setSortValue(value);
    // Add sorting logic here if needed
  };

  const handleClear = () => {
    setSearchValue("");
    setCategoryValue("");
    setSortValue("");

    // Clear input field
    if (inputRef.current) {
      inputRef.current.input.value = "";
    }

    // Load all books without filters
    dispatch(getAllBook(""));
  };

  return (
    <div className="flex items-center gap-2 mt-4 bg-white p-4 rounded-lg shadow-sm">

      <Input
        ref={inputRef}
        placeholder="Search by title or author"
        className="w-1/3"
        value={searchValue}
        onChange={handleSearchChange}
      />

      <Select
        className="w-1/5"
        value={categoryValue}
        onChange={handleCategoryChange}
        placeholder="Select category"
      >
        <Option value="">All</Option>
        <Option value="History">History</Option>
        <Option value="Novel">Novel</Option>
        <Option value="Science">Science</Option>
      </Select>

      <Select
        className="w-1/5"
        value={sortValue}
        onChange={handleSortChange}
        placeholder="Sort by"
      >
        <Option value="">Title A → Z</Option>
        <Option value="za">Title Z → A</Option>
        <Option value="yearAsc">Year ↑</Option>
        <Option value="yearDesc">Year ↓</Option>
      </Select>

      <Button danger onClick={handleClear}>Clear</Button>
    </div>
  );
}
