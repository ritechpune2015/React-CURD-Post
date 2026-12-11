import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import api from "../../api/api.js";
export function CustomerNewComponent() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const save = (data) => {
    //console.log(data);
    api
      .post("CustomerAPI", data)
      .then((resp) => {
        alert(resp.data);
        navigate("/");
      })
      .catch((err) => {
        alert(err);
      });
  };
  return (
    <>
      <h2> Customer New </h2>
      <form onSubmit={handleSubmit(save)}>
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
          <input type="submit" value="Save" />
        </div>
      </form>
    </>
  );
}
