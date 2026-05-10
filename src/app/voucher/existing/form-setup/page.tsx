"use client";

import FormSetupPage from "../../../../components/FormSetup";
import ProtectedRoute from "../../../../components/ProtectedRoute";

const page = () => {
  return (
    <ProtectedRoute>
      <FormSetupPage />
    </ProtectedRoute>
  );
};

export default page;
