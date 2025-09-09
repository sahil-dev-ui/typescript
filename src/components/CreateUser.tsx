import { useForm } from "react-hook-form";
import { useCreateUser } from "../hooks/UseCreateData";

function CreateUser() {
  type FormData = {
    username: string;
    email: string;
    passwordHash: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("submit", data);
    mutation.mutate(data);
  };

  const mutation = useCreateUser();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Username:</label>
        <input
          type="text"
          {...register("username", { required: "Username is required" })}
        />
        {errors.username && <p>{errors.username.message}</p>}
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <div>
        <label>Password:</label>
        <input
          type="password"
          {...register("passwordHash", { required: "Password is required" })}
        />
        {errors.passwordHash && <p>{errors.passwordHash.message}</p>}
      </div>

      <button type="submit">create</button>
    </form>
  );
}

export default CreateUser;
