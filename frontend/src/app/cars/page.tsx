import { Suspense } from "react";
import CarList from "./CarList";
import CarListSkeleton from "./CarListSkeleton";

const Page = () => {
  return (
    <>
      <h1>CARS</h1>
      <Suspense fallback={<CarListSkeleton />}>
        <CarList />
      </Suspense>
    </>
  );
};
export default Page;
