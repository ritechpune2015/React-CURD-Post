import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import api from "../../api/api";
export function CustomerEditComponent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();
  useEffect(() => {
    //alert(JSON.stringify(id));
    api
      .get(`customerApi/${id}`)
      .then((resp) => {
        //console.log(resp.data);
        //setRec(resp.data);
        reset(resp.data);
      })
      .catch((err) => {
        alert(JSON.stringify(err));
      });
  }, []);

  const update = (data) => {
    console.log(data);
    api
      .put("customerapi", data)
      .then((resp) => {
        alert(resp.data);
        navigate("/");
      })
      .catch((err) => {
        alert(JSON.stringify(err));
      });
  };
  return (
    <>
      <h2> Customer New </h2>
      <form onSubmit={handleSubmit(update)}>
        <div>
          <label> Customer Name </label>
          <div>
            <input {...register("customerName")} />
          </div>
        </div>
        <div>
          <label> Addres </label>
          <div>
            <textarea {...register("address")}></textarea>
          </div>
        </div>
        <div>
          <label> Email ID </label>
          <div>
            <input {...register("emailID")} />
          </div>
        </div>
        <div>
          <label> Mobile No </label>
          <div>
            <input {...register("mobileNo")} />
          </div>
        </div>
        <div>
          <label> Credit Limit </label>
          <div>
            <input {...register("creditLimit")} />
          </div>
        </div>
        <div>
          <input type="submit" value="Update" />
        </div>
      </form>
    </>
  );
}
