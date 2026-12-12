import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/api.js";
export function CustomerListComponent() {
  const [customers, setCustomer] = useState([{}]);
  useEffect(() => {
    api
      .get("CustomerAPI")
      .then((resp) => {
        //console.log(resp.data);
        setCustomer(resp.data);
        // console.log(customers);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleDelete = (id) => {
    api
      .delete(`customerAPI/${id}`)
      .then((resp) => {
        alert(resp.data);
        setCustomer(customers.filter((p) => p.customerID != id));
      })
      .catch((err) => alert(JSON.stringify(err)));
  };
  return (
    <>
      <h2> Customer List </h2>
      <Link to="/new"> New Customer </Link>
      <table border="1">
        <thead>
          <tr>
            <td> Customer ID</td>
            <td> Name </td>
            <td> Mobile No </td>
            <td> Email ID </td>
            <td> Address </td>
            <td> Credit Limit </td>
          </tr>
        </thead>
        <tbody>
          {customers.map((row) => (
            <tr key={row.customerID}>
              <td> {row.customerID} </td>
              <td> {row.customerName} </td>
              <td> {row.mobileNo} </td>
              <td> {row.emailID} </td>
              <td> {row.address} </td>
              <td> {row.creditLimit}</td>
              <td>
                <Link to={`/edit/${row.customerID}`}> Edit </Link>
                ||
                <Link to="/newedit" state={row}>
                  New Edit
                </Link>
                ||
                <a href="#" onClick={() => handleDelete(row.customerID)}>
                  Delete
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
