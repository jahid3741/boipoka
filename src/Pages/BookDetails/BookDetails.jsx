import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../../utility/addtoDB';

const BookDetails = () => {
    const {id} = useParams();
        const data = useLoaderData();
        const bookId = parseInt(id);
        const singleBook = data.find(book => book.bookId ===bookId);
        const {bookName, image} = singleBook || {};
        const handleMarkAsRead = id => {
            //store with id 
            // where to store
            addToStoreDB(id)
        }
    return (
        
        <div>
        <img src={image} alt="" />
        <h1>{bookName}</h1>
        <button onClick={()=>handleMarkAsRead(id)} className='btn btn-primary'>mark as read</button>
        <button className='btn bg-green-500'>Add to wishlist</button>
        </div>
    );
};

export default BookDetails;