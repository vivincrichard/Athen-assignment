import React, { useState } from "react";
import { useCreateFeedback } from "../../query/Feedback.query";

const CreateFeedback = () => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    votes: 0,
    sentiments: "",
  });

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      votes: 0,
      sentiments: "",
    });
  };

  const { mutateAsync: createFeedback } = useCreateFeedback();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    createFeedback(formData);
    resetForm();
    setShowModal(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "number" ? parseFloat(value) || 0 : value,
    }));
  };
  console.log("data", showModal);

  return (
    <React.Fragment>
      <div>
        <div className="d-flex justify-content-between m-5">
          <h1>Feedback</h1>
          <button
            type="button"
            className="btn btn-primary text-white"
            onClick={() => setShowModal(true)}
          >
            Add FeedBack
          </button>
        </div>
        <div
          className={`modal fade ${showModal ? "show d-block" : ""}`}
          tabIndex={-1}
          role="dialog"
          aria-labelledby="createFeedbackModal"
          aria-hidden={!showModal}
        >
          <div className="modal-dialog modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="createFeedbackModal">
                  Add Feedback
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => {
                    resetForm();
                    setShowModal(false);
                  }}
                ></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="title">Title</label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      value={formData?.title}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div>
                    <label htmlFor="description">Description</label>
                    <input
                      type="text"
                      id="description"
                      name="description"
                      value={formData?.description}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div>
                    <label htmlFor="votes">Votes</label>
                    <input
                      type="text"
                      id="votes"
                      name="votes"
                      value={formData?.votes}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div>
                    <label htmlFor="sentiments">Sentiments</label>
                    <input
                      type="text"
                      id="sentiments"
                      name="sentiments"
                      value={formData?.sentiments}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div className="modal-footer">
                    <button
                      type="submit"
                      className="btn btn-success
                    "
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      className="btn  btn-secondary"
                      onClick={resetForm}
                    >
                      Clear
                    </button>
                    <button
                      type="button"
                      className="btn  btn-danger"
                      onClick={() => {
                        resetForm();
                        setShowModal(false);
                      }}
                    >
                      Close
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default CreateFeedback;
