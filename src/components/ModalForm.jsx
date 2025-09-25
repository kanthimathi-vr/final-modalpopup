// src/components/ModalForm.jsx
import React, { useState } from "react";
import { Button, Modal, Form } from "react-bootstrap";

export default function ModalForm() {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submittedData, setSubmittedData] = useState(null);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
    setFormData({ name: "", email: "" });
    handleClose();
  };

  return (
    <div className="text-center mt-5">
      <Button
        variant="success"
        onClick={handleShow}
        className="mb-3 px-6 py-3 shadow-lg rounded-4"
      >
        Open Form
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        dialogClassName="custom-modal"
        backdropClassName="custom-backdrop"
      >
        <Modal.Header closeButton className="custom-modal-header">
          <Modal.Title className="text-xl font-semibold">Enter your Details</Modal.Title>
        </Modal.Header>
        <Modal.Body className="custom-modal-body">
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="rounded-md border-gray-400 focus:ring-green-400 focus:border-green-400"
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="rounded-md border-gray-400 focus:ring-green-400 focus:border-green-400"
              />
            </Form.Group>

            <Button
              variant="success"
              type="submit"
              className="w-100 text-white font-semibold shadow-md rounded-md"
            >
              Submit
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {submittedData && (
        <div className="submitted-data p-5 mt-5 mx-auto shadow-xl rounded-lg" style={{ maxWidth: "400px" }}>
          <h5 className="text-2xl font-semibold mb-3">Submitted Data</h5>
          <p>
            <strong>Name:</strong> {submittedData.name}
          </p>
          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>
        </div>
      )}

      {/* Custom CSS */}
      <style jsx="true">{`
        .custom-modal .modal-content {
          border-radius: 15px;
          background: linear-gradient(
            to bottom right,
            rgba(155, 255, 47, 0.5),
            rgba(206, 15, 15, 0.5)
          );
          color: white;
          box-shadow: 0 15px 30px rgba(50, 50, 93, 0.25),
            0 5px 15px rgba(0, 0, 0, 0.22);
          transition: all 0.3s ease-in-out;
        }

        .custom-modal-header {
          background: linear-gradient(
            to right,
            rgba(155, 255, 47, 0.7),
            rgba(206, 15, 15, 0.7)
          );
          border-bottom: none;
          color: white;
          border-top-left-radius: 15px;
          border-top-right-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }

        .custom-modal-body {
          background: rgba(255, 255, 255, 0.1);
          border-bottom-left-radius: 15px;
          border-bottom-right-radius: 15px;
          color: white;
          padding: 2rem;
          box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.15);
        }

        .custom-backdrop {
          background-color: rgba(10, 10, 30, 0.65) !important;
          backdrop-filter: blur(6px);
        }

        .submitted-data {
          background: linear-gradient(
            to bottom right,
            rgba(155, 255, 47, 0.8),
            rgba(206, 15, 15, 0.8)
          );
          color: white;
        }
      `}</style>
    </div>
  );
}
