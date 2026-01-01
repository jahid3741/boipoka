// const getStoredBook = () => {
//     const storeBookSTR = localStorage.getItem("readList");
//     if (storeBookSTR) {
//         const storedBookData = JSON.parse(storeBookSTR);
//         return storedBookData;
//     }
    
// }


// const addToStoreDB = (id) => {
//     const storedBookData = getStoredBook();
//     if (storedBookData.includes(id)) {
//         alert("Bhai ei id already exist")
//     }
//     else {
//         storedBookData.push(id);
//         const data = JSON.stringify(storedBookData);
//         localStorage.setItem("readlist", data)
//     }

// }
// export {addToStoreDB}
const getStoredBook = () => {
  const storeBookSTR = localStorage.getItem("readList");

  if (storeBookSTR) {
    return JSON.parse(storeBookSTR);
  }

  // ✅ return empty array if nothing exists
  return [];
};

const addToStoreDB = (id) => {
  const storedBookData = getStoredBook();

  if (storedBookData.includes(id)) {
    alert("Bhai ei id already exist");
  } else {
    storedBookData.push(id);
    localStorage.setItem("readList", JSON.stringify(storedBookData));
  }
};

export { addToStoreDB };
