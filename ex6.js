let nameBooks=prompt("Enter book name:");
let numberBook =+prompt("Enter number of books:");
let standardizedBook = nameBooks.trim().toLocaleUpperCaseCase();
let bookCode = `LIB${standardizedBook.slice(0,3)}${numberBook}`;
console.log("Mã sách là: " + bookCode);
console.log("Tên sách chuẩn hóa là: " + standardizedBook);