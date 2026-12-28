import { Suspense } from "react";
import CarList from "./CarList";

const Page = () => {
  return (
    <>
      <h1>CARS</h1>
      <Suspense fallback="loading">
        <CarList />
      </Suspense>
    </>
  );
};
export default Page;
