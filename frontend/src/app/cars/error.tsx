"use client";

import { useEffect } from "react";

const ErrorPage = ({ error, retry }: { error: unknown; retry: () => void }) => {
  useEffect(() => {
    console.log(error);
  }, [error]);

  return (
    <div>
      <div>Could not load cars. Please try again.</div>
      <button type="button" onClick={retry}>
        Try again
      </button>
    </div>
  );
};
export default ErrorPage;
