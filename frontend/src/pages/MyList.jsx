import { useEffect, useState } from "react";

const MyList = () => {
  const [list, setList] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myList")) || [];
    setList(saved);
  }, []);

  return (
    <div className="bg-dark text-white p-5">
      <h2>My List</h2>
      {list.length === 0 ? <p>No movies added</p> : list.map(m => <p>{m.title}</p>)}
    </div>
  );
};

export default MyList;