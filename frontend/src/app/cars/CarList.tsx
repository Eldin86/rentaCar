import { getCars } from "@/lib/api";

const CarList = async () => {
  const carList = await getCars();

  return (
    <ul>
      {carList.map((car) => (
        <li key={car.id}>
          <h3>{car.brand}</h3>
          <p>{car.model}</p>
          <span>{car.category}</span>
          <p>{car.pricePerDay}</p>
        </li>
      ))}
    </ul>
  );
};
export default CarList;
