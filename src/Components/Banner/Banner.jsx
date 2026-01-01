import React from 'react';
import BookImage from "../../assets/books.jpg"
const Banner = () => {
    return (
        <div>
        <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={BookImage}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">Books to freshen up your bookshelf!</h1>
      <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded my-5">
  View The List
</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;