import React from "react";
import { Navigate } from "react-router-dom";

export const Root = () => {
  const isAuthenticated = localStorage.getItem("token") !== null;
  return isAuthenticated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to="/login" />
  );
};
