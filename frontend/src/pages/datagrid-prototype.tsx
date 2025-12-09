import React from 'react';
import { Container } from 'reactstrap';
import DataGridPrototype from '../components/DataGridPrototype';

export default function DataGridPrototypePage() {
  return (
    <Container className="mt-4">
      <h1>Material-UI DataGrid Prototype</h1>
      <p className="text-muted">
        A simple prototype demonstrating Material-UI DataGrid integration with static sample data.
      </p>
      <div className="mt-4">
        <DataGridPrototype />
      </div>
    </Container>
  );
}
