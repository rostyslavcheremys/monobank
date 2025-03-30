import React from "react";

const CommentInput = ({ comment, setComment }) => (
    <div className="payment-comment">
        <input
            className="inputF"
            maxLength="160"
            autoComplete="off"
            placeholder=" "
            value={comment}
            onChange={(e) => setComment(e.target.value)}
        />
        <label>Ім'я або коментар (необов'язково)</label>
    </div>
);

export default CommentInput;