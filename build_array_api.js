// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books.
let api = "https://matthew-dean-brown.github.io/lifechoices_api/"

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")

.then(function (response) {
  return response.json()
})
.then(function (books) {
  let newBooks =[];
  

 books.books.forEach(function(book) {
    newBooks.push({
      title: book.title,
      genre: book.genre
    });
    
  });
 
  console.log(newBooks);
  
});

// TODO: Use map() to build an array of member full names
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
.then(function (res) {
  return res.json()
})
.then(function (members) {

 let newMember = members.members.map(function (member) {
   return{
      firstName : member.firstName,
      lastName : member.lastName
    };
  });
  console.log(newMember);
  

});

// TODO: Build an array of all the genres, with no duplicates.
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
.then(function (res) {
  return res.json()
})
.then(function (books) {
  let newNovel = books.books.map(function (book) {
    return{
      genre: book.genre
    };
  });
  console.log(newNovel);
  
});

// TODO: Build an array of the books that are out of stock (available is 0)
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
.then(function (response) {
  return response.json()
})
.then(function(books){
  let noBooks = books.books.filter(function (book) {
    return book.available === 0;
  });
  console.log(noBooks);
 
  
})

// TODO: Build an array of overdue loans: not yet returned and due before today.
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
.then(function (res) {
  return res.json()
})
.then(function (loans) {
  let overdueLoans = loans.loans.filter(function (loan) {
    return loan.returned === null;
  });
  console.log(overdueLoans);
  
})

// TODO: Combine the members and loans to build an array of { name, totalLoans } objects
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
.then(function (res) {
  return res.json()
})
.then(function (data) {
  let members = data.members;
  let loans = data.loans;

  let results = [];

  members.forEach(function(member){
    let memberLoans = loans.filter(function (loan) {
      return loan.memberId === member.id
    });
    let total = memberLoans.length;
    results.push({
      firstName: member.firstName,
      totalLoans : total
    });
  });
  console.log(results);
  
})

// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page.
fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
.then(function (res) {
  return res.json()
})
.then(function (data) {
  let html = "";

  data.books.forEach(function (book) {
    html += `<li>${book.title}, ${book.genre}</li>`
  });
  console.log(data.books);
  
});