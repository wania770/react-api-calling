import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // API CALLING
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Data nahi mila");
        }
        return res.json();
      })
      .then((data) => {
        const myNames = [
          "Wania",
          "Eman",
          "Aisha",
          "Humna",
          "Ravish",
          "Hameem"
        ];

        const myUsernames = [
          "wania",
          "eman",
          "aisha",
          "humna",
          "ravish",
          "hameem"
        ];

        const myEmails = [
          "wania@gmail.com",
          "eman@gmail.com",
          "aisha@gmail.com",
          "humna@gmail.com",
          "ravish@gmail.com",
          "hameem@gmail.com"
        ];

        // SIRF PEHLE 6 USERS
        const firstSix = data.slice(0, 6);

        const newData = firstSix.map((user, index) => {
          return {
            ...user,
            name: myNames[index],
            username: myUsernames[index],
            email: myEmails[index],
            phone: "0300-123456" + index,
            website: myUsernames[index] + ".com",
            address: {
              ...user.address,
              city: "Karachi",
              street: "North Karachi",
              zipcode: "75850"
            },
            company: {
              ...user.company,
              name: "Karachi Company"
            }
          };
        });

        setUsers(newData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <h2 className="center">Loading... Please Wait</h2>;
  if (error) return <h2 className="center">Error: {error}</h2>;

  return (
    <div className="container">
      <h1>User Directory</h1>
      <p className="subtitle">Data API se fetch ho raha hai - React Assignment</p>

      <input
        type="text"
        placeholder="Search user by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="grid">
        {filteredUsers.map((user) => (
          <div key={user.id} className="card">
            <div className="avatar">{user.name[0]}</div>
            <h3>{user.name}</h3>
            <p>👤 @{user.username}</p>
            <p>📧 {user.email}</p>
            <p>📞 {user.phone}</p>
            <p>🌐 {user.website}</p>
            <p>🏢 {user.company.name}</p>
            <p>📍 {user.address.city}, Pakistan</p>
            <p>🏠 {user.address.street}, Karachi</p>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p className="center">Koi user nahi mila!</p>
      )}
    </div>
  );
}

export default App;