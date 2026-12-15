const customers = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    city: "Hyderabad",
    country: "India",
    isActive: true,
    totalOrders: 12,
    totalSpent: 15400.50,
    joinedDate: "2024-03-15"
  },
  {
    id: 2,
    name: "Priya Nair",
    email: "priya.nair@example.com",
    city: "Bengaluru",
    country: "India",
    isActive: true,
    totalOrders: 8,
    totalSpent: 9200.00,
    joinedDate: "2024-06-22"
  },
  {
    id: 3,
    name: "Vivek",
    email: "Vivek.Venture@example.com",
    city: "Hyderabad",
    country: "India",
    isActive: false,
    totalOrders: 3,
    totalSpent: 2450.75,
    joinedDate: "2023-11-10"
  },
  {
    id: 4,
    name: "Ananya Reddy",
    email: "ananya.reddy@example.com",
    city: "Hyderabad",
    country: "India",
    isActive: true,
    totalOrders: 21,
    totalSpent: 32100.00,
    joinedDate: "2023-08-05"
  },
  {
    id: 5,
    name: "Vikram Singh",
    email: "vikram.singh@example.com",
    city: "Delhi",
    country: "India",
    isActive: true,
    totalOrders: 5,
    totalSpent: 4890.00,
    joinedDate: "2025-01-18"
  },
  {
    id: 6,
    name: "Sneha Kulkarni",
    email: "sneha.kulkarni@example.com",
    city: "Pune",
    country: "India",
    isActive: false,
    totalOrders: 1,
    totalSpent: 799.00,
    joinedDate: "2025-02-27"
  },
  {
    id: 7,
    name: "Karthik Iyer",
    email: "karthik.iyer@example.com",
    city: "Chennai",
    country: "India",
    isActive: true,
    totalOrders: 15,
    totalSpent: 18750.25,
    joinedDate: "2024-01-30"
  },
  {
    id: 8,
    name: "Meera Joshi",
    email: "meera.joshi@example.com",
    city: "Ahmedabad",
    country: "India",
    isActive: true,
    totalOrders: 9,
    totalSpent: 11300.00,
    joinedDate: "2024-09-12"
  },
  {
    id: 9,
    name: "Siddharth Rao",
    email: "siddharth.rao@example.com",
    city: "Visakhapatnam",
    country: "India",
    isActive: false,
    totalOrders: 4,
    totalSpent: 3600.50,
    joinedDate: "2024-05-03"
  },
  {
    id: 10,
    name: "Divya Menon",
    email: "divya.menon@example.com",
    city: "Kochi",
    country: "India",
    isActive: true,
    totalOrders: 19,
    totalSpent: 27400.00,
    joinedDate: "2023-12-19"
  }
];

    function renderData(cdetails) {
      if (cdetails.length === 0) {
        content.innerHTML = "<p>No matching results found.</p>";
        return;
      }

    
      content.innerHTML = cdetails.map(item => `
        <div class="cbox">
          <ul><li>${item.name}</li>
          <li>City: ${item.city}</li>
        <li>email: ${item.email}</li>

        </div>
      `).join("");
    }
      renderData(customers);



    // const cdetails = customers
      
    //     .map((data) => `<div class='cbox'><ul><li>${data.name}</li>`+`<li>${data.city}</li>`+`<li>${data.email}</li></ul></div>`);

    // const div = document.getElementById('content');

    // div.innerHTML = 
    //    `<div class="fbox">${cdetails.join('')}</div>`;

function filterCustomer() {

       const getdata = document.getElementById('stxt').value.toLowerCase().trim();

      const filteredUsers = customers.filter(customers => 
        customers.name.toLowerCase().includes(getdata)
      );

      renderData(filteredUsers);
    }

