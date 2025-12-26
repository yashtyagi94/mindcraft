import {
  Box,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Button,
  Divider,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import GoogleIcon from "@mui/icons-material/Google";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { useEffect } from "react";
import axios from "axios";
import useThinkify from "../hooks/useThinkify";
import AlertBox from "../../components/common/AlertBox";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

const Login = () => {
  const navigate = useNavigate();
  const { setAlertBoxOpenStatus, setAlertMessage, setAlertSeverity } =
    useThinkify();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_ENDPOINT}/users/login`,
        data,
        {
          withCredentials: true, // ✅ REQUIRED
        }
      );

      if (response.data.status) {
        Cookies.set(import.meta.env.VITE_TOKEN_KEY, response.data.token, {
          expires: Number(import.meta.env.VITE_COOKIE_EXPIRES),
          path: "",
        });
        Cookies.set(import.meta.env.VITE_USER_ROLE, response.data.user.role, {
          expires: Number(import.meta.env.VITE_COOKIE_EXPIRES),
          path: "",
        });

        if (response.data.user.role === "user") {
          navigate("/profile");
        } else if (response.data.user.role === "admin") {
          navigate("/dashboard");
        } else {
          setAlertBoxOpenStatus(true);
          setAlertSeverity("error");
          setAlertMessage("Something Went Wrong");
        }
      } else {
        setAlertBoxOpenStatus(true);
        setAlertSeverity("error");
        setAlertMessage(response.data.message);
      }
    } catch (error) {
      setAlertBoxOpenStatus(true);
      setAlertSeverity("error");
      setAlertMessage(
        error.response?.data?.message || error.message || "Something Went Wrong"
      );
    }
  };

  useEffect(() => {
    const token = Cookies.get(import.meta.env.VITE_TOKEN_KEY);
    const role = Cookies.get(import.meta.env.VITE_USER_ROLE);

    if (token && role) {
      role === "admin" ? navigate("/dashboard") : navigate("/profile");
    } else {
      Cookies.remove(import.meta.env.VITE_TOKEN_KEY, { path: "" });
      Cookies.remove(import.meta.env.VITE_USER_ROLE, { path: "" });
    }
  }, []);

  return (
    <>
      <Box height="100vh" sx={{ display: "flex" }}>
        <Box flex={1} display="flex" justifyContent="center" alignItems="center">
          <img src="/images/auth.jpg" alt="" />
        </Box>

        <Box
          flex={1}
          bgcolor="#1b2e35"
          display="flex"
          alignItems="center"
        >
          <AlertBox />
          <Box width="50%" mx="auto">
            <Typography variant="h4" color="white" fontWeight="bold">
              Welcome Back
            </Typography>

            <Box component="form" onSubmit={handleSubmit(onSubmit)} mt={4}>
              <TextField
                fullWidth
                placeholder="Enter Email"
                sx={{ mb: 1 }}
                {...register("email")}
              />
              {errors.email && (
                <Typography color="red">{errors.email.message}</Typography>
              )}

              <TextField
                fullWidth
                type="password"
                placeholder="Enter Password"
                sx={{ mb: 1 }}
                {...register("password")}
              />
              {errors.password && (
                <Typography color="red">{errors.password.message}</Typography>
              )}

              <FormControlLabel
                control={<Checkbox />}
                label="Remember me"
                sx={{ color: "gray" }}
              />

              <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
                Log In
              </Button>
            </Box>

            <Divider sx={{ my: 2, color: "white" }}>OR</Divider>

            <Button fullWidth variant="contained" startIcon={<GoogleIcon />}>
              Continue With Google
            </Button>

            <Typography color="white" mt={3}>
              Don't have an account?
              <Link to="/registration" style={{ color: "white", marginLeft: 5 }}>
                Join Now
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Login;
