import { Rating } from "@smastrom/react-rating";
import React from "react";

const ListReviews = ({ reviews }) => {
  return (
    <div className="container mt-5">
      <div className="reviews w-75 mx-auto shadow-sm p-4 rounded">
        <h3 className="text-primary mb-4">Recenziile altor utilizatori:</h3>
        <hr />
        {reviews?.map((review) => (
          <div key={review?._id} className="review-card my-3">
            <div className="row">
              <div className="col-1">
                <img
                  src={
                    review?.user?.avatar
                      ? review?.user?.avatar.url
                      : "/images/default_avatar.jpg"
                  }
                  alt="User Name"
                  width="50"
                  height="50"
                  className="rounded-circle"
                />
              </div>
              <div className="col-11">
                <Rating
                  style={{ maxWidth: 100 }}
                  value={review?.rating}
                  readOnly
                  transition="zoom"
                  halfFillMode="svg"
                />
                <p className="review_user fw-bold">de {review?.user?.name}</p>
                <p className="review_comment fst-italic">{review?.comment}</p>
              </div>
            </div>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};
export default ListReviews;
