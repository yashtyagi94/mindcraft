import { Box, Typography, TextField, Button, Divider } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import GoogleIcon from "@mui/icons-material/Google";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { useEffect } from "react";
import Cookies from "js-cookie";
import useThinkify from "../hooks/useThinkify";
import AlertBox from "../../components/common/AlertBox";

const schema = yup.object().shape({
  fullName: yup.string().required("Full Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(8, "Minimum 8 characters")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      "Weak password"
    ),
});

const Registration = () => {
  const navigate = useNavigate();
  const { setAlertBoxOpenStatus, setAlertMessage, setAlertSeverity } =
    useThinkify();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_SERVER_ENDPOINT}/users/registration`,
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

        response.data.user.role === "admin"
          ? navigate("/dashboard")
          : navigate("/profile");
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
    }
  }, []);

  return (
    <>
      <Box height="100vh" display="flex">
        <Box flex={1} display="flex" justifyContent="center" alignItems="center">
          <img src="/images/auth.jpg" alt="" />
        </Box>

        <Box flex={1} bgcolor="#1b2e35" display="flex" alignItems="center">
          <AlertBox />
          <Box width="50%" mx="auto">
            <Typography variant="h4" color="white" fontWeight="bold">
              Join Now
            </Typography>

            <Box component="form" onSubmit={handleSubmit(onSubmit)} mt={4}>
              <TextField
                fullWidth
                placeholder="Full Name"
                {...register("fullName")}
              />
              {errors.fullName && (
                <Typography color="red">{errors.fullName.message}</Typography>
              )}

              <TextField
                fullWidth
                placeholder="Email"
                {...register("email")}
              />
              {errors.email && (
                <Typography color="red">{errors.email.message}</Typography>
              )}

              <TextField
                fullWidth
                type="password"
                placeholder="Password"
                {...register("password")}
              />
              {errors.password && (
                <Typography color="red">{errors.password.message}</Typography>
              )}

              <Button type="submit" fullWidth variant="contained" sx={{ mt: 3 }}>
                Join
              </Button>
            </Box>

            <Divider sx={{ my: 2, color: "white" }}>OR</Divider>

            <Button fullWidth variant="contained" startIcon={<GoogleIcon />}>
              Continue With Google
            </Button>

            <Typography color="white" mt={3}>
              Already have an account?
              <Link to="/login" style={{ color: "white", marginLeft: 5 }}>
                Log In
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Registration;
