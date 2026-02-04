import React, { useEffect, useState } from "react";

const useFetch = () => {
  const [data, setData] = useState([]);
  const [errors, setError] = useState("");
  const [isFetching, setIsFetching] = useState();
  useEffect(() => {
    async function fetchData() {
      try {
        setIsFetching(true);

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/comments",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch");
        }
        const datas = await response.json();
        setData(datas);
      } catch (error) {
        console.log(error);
        setError("Error while fetching the data");
      } finally {
        setIsFetching(false);
      }
    }
    fetchData();
  }, []);

  return {
    data,
    errors,
    isFetching,
  };
};

export default useFetch;
