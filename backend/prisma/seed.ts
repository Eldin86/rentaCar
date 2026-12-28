import { prisma } from "../src/lib/prisma";

function daysBetween(start: Date, end: Date) {
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

const seed = async () => {
  await prisma.booking.deleteMany();
  await prisma.car.deleteMany();

  const cars = await prisma.car.createManyAndReturn({
    data: [
      {
        brand: "Renault",
        model: "Clio",
        year: 2022,
        plate: "A11-A-111",
        category: "SMALL",
        transmission: "MANUAL",
        fuel: "PETROL",
        seats: 5,
        pricePerDay: 35,
        location: "Sarajevo",
      },
      {
        brand: "Fiat",
        model: "500e",
        year: 2024,
        plate: "M22-B-222",
        category: "SMALL",
        transmission: "AUTOMATIC",
        fuel: "ELECTRIC",
        seats: 4,
        pricePerDay: 45,
        location: "Mostar",
      },
      {
        brand: "Volkswagen",
        model: "Golf 8",
        year: 2023,
        plate: "A33-C-333",
        category: "COMPACT",
        transmission: "MANUAL",
        fuel: "DIESEL",
        seats: 5,
        pricePerDay: 55,
        location: "Sarajevo",
      },
      {
        brand: "Toyota",
        model: "Corolla",
        year: 2023,
        plate: "E44-D-444",
        category: "COMPACT",
        transmission: "AUTOMATIC",
        fuel: "HYBRID",
        seats: 5,
        pricePerDay: 60,
        location: "Banja Luka",
      },
      {
        brand: "Skoda",
        model: "Superb",
        year: 2022,
        plate: "K55-E-555",
        category: "SEDAN",
        transmission: "AUTOMATIC",
        fuel: "DIESEL",
        seats: 5,
        pricePerDay: 75,
        location: "Sarajevo",
      },
      {
        brand: "Toyota",
        model: "RAV4",
        year: 2024,
        plate: "M66-F-666",
        category: "SUV",
        transmission: "AUTOMATIC",
        fuel: "HYBRID",
        seats: 5,
        pricePerDay: 90,
        location: "Mostar",
      },
      {
        brand: "Dacia",
        model: "Duster",
        year: 2021,
        plate: "E77-G-777",
        category: "SUV",
        transmission: "MANUAL",
        fuel: "DIESEL",
        seats: 5,
        pricePerDay: 65,
        location: "Banja Luka",
        status: "MAINTENANCE",
      },
      {
        brand: "Mercedes",
        model: "Vito",
        year: 2023,
        plate: "A88-H-888",
        category: "VAN",
        transmission: "MANUAL",
        fuel: "DIESEL",
        seats: 9,
        pricePerDay: 120,
        location: "Sarajevo",
      },
    ],
  });

  const golf = cars[2];
  const rav4 = cars[5];
  const clio = cars[0];

  if (!golf || !rav4 || !clio) {
    throw new Error("Seed cars were not created");
  }

  const bookingsData = [
    {
      car: golf,
      startDate: new Date("2027-02-10"),
      endDate: new Date("2027-02-13"),
      pickupLocation: "Sarajevo Airport",
      firstName: "Amar",
      lastName: "Hodzic",
      email: "amar@example.com",
      phone: "+38761000001",
      licenseNumber: "AB123456",
      status: "CONFIRMED" as const,
    },
    {
      car: rav4,
      startDate: new Date("2027-03-01"),
      endDate: new Date("2027-03-08"),
      pickupLocation: "Mostar",
      firstName: "Lejla",
      lastName: "Begic",
      email: "lejla@example.com",
      phone: "+38762000002",
      licenseNumber: "CD789012",
      status: "CONFIRMED" as const,
    },
    {
      car: clio,
      startDate: new Date("2027-02-20"),
      endDate: new Date("2027-02-22"),
      pickupLocation: "Sarajevo",
      firstName: "Haris",
      lastName: "Kovac",
      email: "haris@example.com",
      phone: "+38763000003",
      licenseNumber: "EF345678",
      status: "CANCELLED" as const,
    },
  ];

  for (const { car, ...booking } of bookingsData) {
    await prisma.booking.create({
      data: {
        ...booking,
        carId: car.id,
        totalPrice: car.pricePerDay.mul(
          daysBetween(booking.startDate, booking.endDate),
        ),
      },
    });
  }
};

seed()
  .catch((error) => {
    console.error(error);
  })
  .finally(() => prisma.$disconnect());
