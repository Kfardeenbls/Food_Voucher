"use client";

import FinalPage from "../../../../components/FinalPage";
import ProtectedRoute from "../../../../components/ProtectedRoute";

const page = () => {
  return (
    <ProtectedRoute>
      <FinalPage mode="existing" />
    </ProtectedRoute>
  );
};

export default page;
