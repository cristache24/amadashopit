import React, { useEffect, useState } from "react";
import { Rating } from "@smastrom/react-rating";
import {
  useCanUserReviewQuery,
  useSubmitReviewMutation,
} from "../../redux/api/productsApi";
import toast from "react-hot-toast";

const NewReview = ({ productId }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const [submitReview, { isLoading, error, isSuccess }] =
    useSubmitReviewMutation();
  const { data } = useCanUserReviewQuery(productId);

  const canReview = data?.canReview;

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message);
    }
    if (isSuccess) {
      toast.success("Recenzie postată cu succes");
    }
  }, [error, isSuccess]);

  const submitHandler = () => {
    const reviewData = { rating, comment, productId };
    submitReview(reviewData);
  };

  return (
    <div>
      {canReview && (
        <button
          id="review_btn"
          type="button"
          className="btn btn-primary mt-4"
          data-bs-toggle="modal"
          data-bs-target="#ratingModal"
        >
          <i className="fas fa-star me-2"></i>
          Adaugă o Recenzie
        </button>
      )}

      <div className="row mt-2 mb-5">
        <div className="rating w-50">
          <div
            className="modal fade"
            id="ratingModal"
            tabIndex="-1"
            role="dialog"
            aria-labelledby="ratingModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog" role="document">
              <div className="modal-content">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title" id="ratingModalLabel">
                    Adaugă Recenzie
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="text-center mb-3">
                    <Rating
                      style={{ maxWidth: 150 }}
                      value={rating}
                      transition="zoom"
                      onChange={(e) => setRating(e)}
                    />
                  </div>

                  <textarea
                    name="review"
                    id="review"
                    className="form-control mt-4"
                    placeholder="Scrie comentariul tău"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows="4"
                  ></textarea>

                  <button
                    id="new_review_btn"
                    className="btn w-100 my-4 px-4"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={submitHandler}
                    disabled={isLoading}
                  >
                    {isLoading ? "Se trimite..." : "Trimite Recenzia"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewReview;
