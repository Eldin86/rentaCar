const body = {
  carId: 6,
  startDate: "2027-08-06",
  endDate: "2027-08-09",
  pickupLocation: "Sarajevo",
  firstName: "Race",
  lastName: "Test",
  email: "race@example.com",
  phone: "1",
  licenseNumber: "R1",
};

const requests = Array.from({ length: 5 }, () =>
  fetch("http://localhost:4000/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then((res) => res.status),
);

console.log(await Promise.all(requests));
