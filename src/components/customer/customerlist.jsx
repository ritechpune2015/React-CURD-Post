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
            <tr>
              <td> {row.customerID} </td>
              <td> {row.customerName} </td>
              <td> {row.mobileNo} </td>
              <td> {row.emailID} </td>
              <td> {row.address} </td>
              <td> {row.creditLimit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
