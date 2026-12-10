const baseUrl = 'https://matthew-dean-brown.github.io/lifechoices_api/'

// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books

fetch(baseUrl).then(res => res.json()).then(({books}) => {
  const bookinfo = []
  books.forEach(book => {
    bookinfo.push({ title: book.title, genre: book.genre })
  })
})



// TODO: Use map() to build an array of member full names
fetch(baseUrl).then(res => res.json()).then(({ members }) => {
  const memberNames = members.map(member => `${member.firstName} ${member.lastName}`)
  console.log(memberNames)
})



// TODO: Build an array of all the genres, with no duplicates
fetch(baseUrl).then(res => res.json()).then(({books}) => {
  const genres = []
  books.forEach(book => {
    if (!genres.includes(book.genre)) {
      genres.push(book.genre)
    }
  })
})



// TODO: Build an array of the books that are out of stock (available is 0)
fetch(baseUrl).then(res => res.json()).then(({ books }) => {
  const outOfStock = books.filter(book => book.available === 0)
  console.log(outOfStock)
})


// TODO: Build an array of overdue loans: not yet returned and due before today
fetch(baseUrl).then(res => res.json()).then(({ loans }) => {
  const today = new Date(2026, 11, 1)

  const overdueLoans = loans.filter(loan =>
    !loan.returned && loan.dueDate && new Date(loan.dueDate) < today
  )
  console.log(overdueLoans)
})


// TODO: Combine the members and loans to build an array of { name, totalLoans } objects
fetch(baseUrl).then(res => res.json()).then(({ members, loans }) => {
  const memberLoanTotals = members.map(member => ({
    name: `${member.firstName} ${member.lastName}`,
    totalLoans: loans.filter(loan => loan.memberId === member.id).length
  }))
  console.log(memberLoanTotals)
})


// BONUS TODO: Use template literals to display one of your arrays as an HTML list on a webpage
fetch(baseUrl).then(res => res.json()).then(({ books }) => {
  const bookList = books.map(book => `<li>${book.title} — ${book.genre}</li>`).join('')

  if (typeof document !== 'undefined') {
    document.body.innerHTML += `<ul>${bookList}</ul>`
  } else {
    console.log(`<ul>${bookList}</ul>`)
  }
})