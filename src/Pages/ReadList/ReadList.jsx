// import React, { useEffect, useState } from 'react';
// import { useLoaderData } from 'react-router';
// import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
// import 'react-tabs/style/react-tabs.css';
// import Book from '../Book/Book';
// import {getStoredBook} from "../../utility/addtoDB.js"
// const ReadList = () => {
//     const [readList,setReadList] = useState([])
//     const data = useLoaderData();
//     useEffect(() => {
//         const storedBookData = getStoredBook();
//         const ConvertedStoredBooks = storedBookData.map(id => parseInt(id))
//         const myReadList = data.filter(book=>ConvertedStoredBooks.includes(book.bookId));
//         setReadList(myReadList)
//     },[])
//     return (
//         <div>
//              <Tabs>
//     <TabList>
//       <Tab>Read Book List</Tab>
//       <Tab>My Wish List</Tab>
//     </TabList>

//     <TabPanel>
//       <h2>Book I Read{readList.length}</h2>
//       {
//         ReadList.map(b=> <Book key={b.bookId} singleBook={b}></Book>)
//       }
//     </TabPanel>
//     <TabPanel>
//       <h2>My Wish List</h2>
//     </TabPanel>
//   </Tabs>
//         </div>
//     );
// };

// export default ReadList;
import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Book from '../Book/Book';
import getStoredBook from '../../utility/addtoDB';
const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const data = useLoaderData();

  useEffect(() => {
    const storedBookData = getStoredBook();
    const convertedStoredBooks = storedBookData.map(id => Number(id));

    const myReadList = data.filter(
      book => convertedStoredBooks.includes(book.bookId)
    );

    setReadList(myReadList);
  }, [data]);

  return (
    <div>
    <details className="dropdown">
  <summary className="btn m-1">Sort by</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>Pages</a></li>
    <li><a>Rating</a></li>
  </ul>
</details>
      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2>Book I Read: {readList.length}</h2>
          {
            readList.map(b => (
              <Book key={b.bookId} singleBook={b} />
            ))
          }
        </TabPanel>

        <TabPanel>
          <h2>My Wish List</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
