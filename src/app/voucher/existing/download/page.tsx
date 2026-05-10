"use client";

import DownloadPage from "../../../../components/DownloadPage";
import ProtectedRoute from "../../../../components/ProtectedRoute";

const page = () => {
  return (
    <ProtectedRoute>
      <DownloadPage mode="existing" />
    </ProtectedRoute>
  );
};

export default page;
