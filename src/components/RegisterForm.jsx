
import React, {useState} from 'react';
import {useForm} from 'react-hook-form'
import {registerSchema} from "../validations/registerSchema.js";
import {yupResolver} from "@hookform/resolvers/yup/src/index.ts";

const RegisterForm = () => {
    const {register, handleSubmit, reset, formState: {
        errors, isValid, isSubmitting
    }} = useForm({
        resolver: yupResolver(registerSchema),
        mode: "onBlur"
    });
    const [success, setSuccess] = useState(false);
    const onSubmit = (data) => {
        console.log(data)
        setSuccess(true);
    }
    const onReset = () => {
        setSuccess(false);
        reset();
        setShowPassword(false);
    }

   const [showPassword, setShowPassword] = useState(false);
    return (
        <section className=" relative rounded-xl backdrop-blur-3xl backdrop-brightness-110 shadow-2xl text-white placeholder:text-white
        flex justify-between items-center  ">
            <div className="flex  flex-col justify-center
             leading-8 max-lg:hidden login-img-container
               h-[700px] w-[500px]
               p-10">
                <h1 className={`text-4xl text-left`}>Hello,<br/> Welcome</h1>
                <p className={`mt-8`}> Week 5 task: A good training for form validation, yup, react hook form, and etc.</p>
            </div>
            <div className="space-y-4 px-5 py-10  min-w-sm w-1/2">
                <h2 className="text-4xl text-center mb-16">Register Form</h2>
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    <div className="field">
                        <label htmlFor="reg-name">
                            Full Name
                        </label>
                            <input
                                id="reg-name"
                                name={"fullName"}
                                type={`text`}
                                placeholder={"Your full name..."}
                                {...register("fullName")}
                                autoComplete="name"
                            />
                        {errors.fullName && <div className="error">⚠️ {errors.fullName.message}!</div>}
                    </div>

                    <div className="field">
                        <label htmlFor="reg-email">
                            Email
                        </label>
                            <input
                                id="reg-email"
                                name={"email"}
                                type={`email`}
                                placeholder={"you@gmail.com"}
                                {...register("email")}
                                autoComplete="email"
                            />
                        {errors.email && <div className="error">️⚠️ {errors.email.message}!</div>}
                    </div>
                    <div className="field">
                        <label htmlFor="reg-password">
                            Password
                        </label>
                            <input
                                id="reg-password"
                                name={"password"}
                                type={showPassword ? "text" : "password"}
                                placeholder={"password"}
                                {...register("password")}
                                autoComplete="new-password"
                            />
                        {errors.password && <div className="error">⚠️ {errors.password.message}!</div>}
                    </div>
                    <div className="field">
                        <label htmlFor="reg-confirm-password">
                            Confirm Password
                        </label>
                            <input
                                id="reg-confirm-password"
                                name={"confirmPassword"}
                                type={showPassword ? "text" : "password"}
                                placeholder={"Confirm Password"}
                                {...register("confirmPassword")}
                                autoComplete="new-password"
                            />
                        {errors.confirmPassword && <div className="error">⚠️ {errors.confirmPassword.message}!</div>}
                    </div>
                    <div className="space-x-3">
                        <input
                            id="reg-terms"
                            type="checkbox"
                            name="terms"
                            {...register("termsAndConditions")}
                        />
                        <label htmlFor="reg-terms">Terms & Conditions</label>
                        {errors.termsAndConditions && <div className="error">⚠️ {errors.termsAndConditions.message}!</div>}
                    </div>
                    <div className="space-x-3 flex justify-center items-end mt-14">
                        <button
                            type="submit"
                            className="border border-blue-700 bg-blue-700 px-3 py-1 rounded-lg
                             hover:bg-blue-900 duration-300 border-blue-900 cursor-pointer ease-in-out
                             "
                        >Submit</button>
                        <button
                            onClick={onReset}
                            type="reset"
                            className="border border-gray-500 px-3 py-1 rounded-lg
                            hover:bg-white hover:text-black duration-300 cursor-pointer ease-in-out"
                        >Reset</button>
                    </div>
                </form>
            </div>
            {success && (

                    <div className=" text-center p-16 absolute top-2/5 left-1/5 backdrop-blur-3xl bg-white ">
                        <button onClick={onReset} className=" absolute top-0 right-1 cursor-pointer text-black">X</button>
                        <p className="text-4xl text-green-600 font-bold ">Registration Successfully!</p>
                    </div>
            )}
        </section>
    );
};

export default RegisterForm;
