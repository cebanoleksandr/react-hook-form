import { DevTool } from "@hookform/devtools";
import { Button, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";

interface LoginFormValues {
  email: string;
  password: string;
}

const MuiLoginForm = () => {
  const form = useForm<LoginFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { register, handleSubmit, formState } = form;

  const onSubmit = (data: LoginFormValues) => {
    console.log("Login data", data);
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div>
        <h1 className="text-2xl font-bold mb-4">Login</h1>

        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2} width={400}>
            <TextField
              label="Email"
              variant="outlined"
              fullWidth
              margin="normal"
              {...register("email", { required: "Email is required" })}
              error={!!formState.errors.email}
              helperText={formState.errors.email?.message}
            />

            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
              {...register("password", { required: "Password is required" })}
              error={!!formState.errors.password}
              helperText={formState.errors.password?.message}
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
            >
              Login
            </Button>
          </Stack>
        </form>
      </div>

      <DevTool control={form.control} />
    </div>
  );
};

export default MuiLoginForm;
