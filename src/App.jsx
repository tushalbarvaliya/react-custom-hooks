import Comment from "./components/Comment";
import useFetch from "./hooks/useFetch";

function App() {
  const { data, errors, isFetching } = useFetch();
  return (
    <>
      <h1 className="text-4xl capitalize font-bold text-center mt-4">
        comments
      </h1>
      {isFetching && !errors && (
        <>
          <div className="flex justify-center items-center w-full h-[90vh]">
            <p className="text-3xl text-center">Fetching the comments .!</p>
          </div>
        </>
      )}
      {errors && (
        <div className="flex justify-center items-center w-full h-[90vh]">
          <p className="text-3xl text-center text-red-600">{errors}</p>
        </div>
      )}
      {!isFetching && !errors && (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {data.map((val) => {
            return (
              <Comment
                key={val.id}
                name={val.name}
                body={val.body}
                email={val.email}
              />
            );
          })}
        </div>
      )}
    </>
  );
}

export default App;
