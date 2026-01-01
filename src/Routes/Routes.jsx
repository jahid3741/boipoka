import React from 'react';

import {
  createBrowserRouter, 
} from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPages from '../pages/ErrorPages/ErrorPages'
import Home from '../Pages/Home/Home';
import About from '../Pages/About/About';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';
 export const router = createBrowserRouter([

  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPages></ErrorPages>,
    children: [
        {
            index: true,
            loader:()=>fetch("BooksData.json"),
            path: "/",
            Component: Home,
        },
          {
    path:'/about',
    Component: About,
  },
  { path:"readlist",
     loader:()=>fetch("BooksData.json"),
    Component: ReadList,

  },
{  
    path:"/bookDetails/:id",
    loader:()=>fetch("BooksData.json"),
    Component: BookDetails,
}
    ]
  },


]);