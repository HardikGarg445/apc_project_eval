import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {useDispatch} from 'react-redux'
import { Field, Form, Formik, ErrorMessage } from "formik";
import React from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from '../State/Authentication/Action';
const initialValues = {
  fullName: "",
  email: "",
  password: "",
  role: "ROLE_CUSTOMER",
};
const RegisterForm = () => {
  const navigate = useNavigate();
  const dispatch=useDispatch()
  const [formError, setFormError] = React.useState("");
  const handleSubmit = async (values, { setSubmitting }) => {
    setFormError("");
    try {
      await dispatch(registerUser({userData:values,navigate}));
    } catch (err) {
      setFormError("Registration failed. Please try again.");
    }
    setSubmitting(false);
  };
  return (
    <div>
      <Typography variant="h5" className="text-center">
        Register
      </Typography>
      <Formik onSubmit={handleSubmit} initialValues={initialValues} validate={values => {
        const errors = {};
        if (!values.fullName) errors.fullName = 'Full name required';
        if (!values.email) errors.email = 'Email required';
        if (!values.password) errors.password = 'Password required';
        if (!values.role) errors.role = 'Role required';
        return errors;
      }}>
        {({ isSubmitting }) => (
        <Form>
          <Field
            as={TextField}
            name="fullName"
            label="fullName"
            fullWidth
            variant="outlined"
            margin="normal"
            helperText={<ErrorMessage name="fullName" />}
            error={Boolean(<ErrorMessage name="fullName" />)}
          />
          <Field
            as={TextField}
            name="email"
            label="email"
            fullWidth
            variant="outlined"
            margin="normal"
            helperText={<ErrorMessage name="email" />}
            error={Boolean(<ErrorMessage name="email" />)}
          />

          <Field
            as={TextField}
            name="password"
            label="password"
            type="password"
            fullWidth
            variant="outlined"
            margin="normal"
            helperText={<ErrorMessage name="password" />}
            error={Boolean(<ErrorMessage name="password" />)}
          />

          <FormControl fullWidth margin="normal">
            <InputLabel id="demo-simple-select-label">Role</InputLabel>
            <Field
              as={Select}
              name="role"
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              label="role"
            >
              <MenuItem value={"ROLE_CUSTOMER"}>Customer</MenuItem>
              <MenuItem value={"ROLE_RESTAURANT_OWNER"}>
                Restaurant Owner
              </MenuItem>
            </Field>
            <div style={{color:'red',fontSize:12}}><ErrorMessage name="role" /></div>
          </FormControl>
          <Button
            sx={{ mt: 2, padding: "1rem" }}
            fullWidth
            type="submit"
            variant="contained"
            disabled={isSubmitting}
          >
            Register
          </Button>
          {formError && <div style={{color:'red',marginTop:8}}>{formError}</div>}
        </Form>
        )}
      </Formik>
      <Typography variant="body2" align="center" sx={{ mt: 3 }}>
        if have an account already?
        <Button size="small" onClick={() => navigate("/account/login")}>
          Login
        </Button>
      </Typography>
    </div>
  );
};

export default RegisterForm;
