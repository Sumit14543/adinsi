import React from 'react';
import { Route } from 'react-router-dom';
import ProtectedRoute from '../../components/ProtectedRoute';
import ExecutiveLayout from '../../layouts/ExecutiveLayout';
import ExecutiveDeshboard from '../../WindowPages/Executive/ExecutiveDeshboard';

const ExecutiveRoutes = () => {
  return [
    <Route
      key="executive-dashboard"
      path="/dashboard"
      element={
        <ProtectedRoute>
          <ExecutiveLayout />
        </ProtectedRoute>
      }
    >
      <Route index element={<ExecutiveDeshboard />} />
      {/* Add more executive routes here if needed */}
      {/* <Route path="reports" element={<ExecutiveReports />} /> */}
      {/* <Route path="profile" element={<ExecutiveProfile />} /> */}
    </Route>
  ];
};

export default ExecutiveRoutes;