import Book from '../Book/Book';
import { Suspense } from 'react';
const Books = ({data}) => {
    // const [Allbooks,setAllBooks] = useState([]);
    // useEffect ( () => {
    //     fetch("BooksData.json")
    //     .then(res => res.json ())
    //     .then(data => {
    //         setAllBooks(data)
    //     })
    // },[])
    return (
        <div>
            <h1 className='text-3xl text-center p-6'>Books</h1>
<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                <Suspense fallback={<span>loading......</span>}>
            {
                data.map((singleBook)=><Book key= {singleBook.bookId} singleBook={singleBook}></Book>)
            }
            </Suspense>
</div>
        </div>
    );
};

export default Books;