interface CarIllustrationProps {
  color: string;
}

const CarIllustration = ({ color }: CarIllustrationProps) => {
  return (
    <svg
      viewBox="0 0 240 100"
      style={{ width: "78%", color: color }}
      aria-hidden="true"
    >
      <path
        d="M18 70C18 60 24 56 34 54L70 50 96 30C102 25 110 22 120 22H160C170 22 178 26 186 33L204 50 218 54C226 56 230 62 230 70V74C230 77 228 78 225 78H210A22 22 0 0 0 166 78H82A22 22 0 0 0 38 78H22C19 78 18 76 18 74Z"
        fill="currentColor"
      ></path>
      <path
        d="M104 34C108 30 113 28 120 28H140V50H84Z"
        fill="#FFFFFF"
        opacity=".85"
      ></path>
      <path
        d="M146 28H160C168 28 174 31 180 37L192 50H146Z"
        fill="#FFFFFF"
        opacity=".85"
      ></path>
      <circle cx="60" cy="78" r="16" fill="#1B2232"></circle>
      <circle cx="60" cy="78" r="7" fill="#CFD5DE"></circle>
      <circle cx="188" cy="78" r="16" fill="#1B2232"></circle>
      <circle cx="188" cy="78" r="7" fill="#CFD5DE"></circle>
    </svg>
  );
};

export default CarIllustration;
