import * as yup from 'yup'

export const registerSchema = yup.object({
    fullName: yup
        .string()
        .required('Full name is required')
        .min(3, "Name should be at least 3 characters"),
    email: yup
        .string()
        .required('Email is required')
        .email("Enter a valid email address"),
    password: yup
        .string()
        .required('Password is required')
        .min(8, "Password should be at least 8 characters")
        .matches(/\d/, "Password should contain al least one number"),
    confirmPassword: yup
        .string()
        .required('Please confirm your password')
        .oneOf([yup.ref("password")], "Passwords must match"),
    termsAndConditions: yup
        .boolean()
        .oneOf([true], "You must accept the terms and conditions"),
})