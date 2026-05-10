"use client";

import FinalPage from "../../../../components/FinalPage";
import ProtectedRoute from "../../../../components/ProtectedRoute";

const page = () => {
  return (
    <ProtectedRoute>
      <FinalPage mode="new" />
    </ProtectedRoute>
  );
};

export default page;
