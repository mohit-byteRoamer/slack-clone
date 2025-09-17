'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { FaGithub } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"
import { SignInCardProps } from "../type"

import { useForm, Controller } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

// ✅ Schema for signup validation
const signUpSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password must be at least 6 characters"),
}).refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
})

type SignUpFormType = z.infer<typeof signUpSchema>

export const SignUpCard = ({ setState }: SignInCardProps) => {
    const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpFormType>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        },
    })

    const onSubmit = (data: SignUpFormType) => {
        console.log("Sign up form submitted:", data)
    }

    return (
        <Card className="w-full h-full p-8">
            <CardHeader className="px-0 pt-0">
                Sign up to continue
            </CardHeader>
            <CardDescription>
                Use your email or another service to continue
            </CardDescription>
            <CardContent className="space-y-5 px-0 pb-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">

                    {/* Email */}
                    <Controller
                        name="email"
                        control={control}
                        render={({ field }) => (
                            <div>
                                <Input {...field} placeholder="Email" type="email" disabled={isSubmitting} />
                                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                            </div>
                        )}
                    />

                    {/* Password */}
                    <Controller
                        name="password"
                        control={control}
                        render={({ field }) => (
                            <div>
                                <Input {...field} placeholder="Password" type="password" disabled={isSubmitting} />
                                {errors.password && <p className="text-red-500 text-xs">{errors.password.message}</p>}
                            </div>
                        )}
                    />

                    {/* Confirm Password */}
                    <Controller
                        name="confirmPassword"
                        control={control}
                        render={({ field }) => (
                            <div>
                                <Input {...field} placeholder="Confirm Password" type="password" disabled={isSubmitting} />
                                {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword.message}</p>}
                            </div>
                        )}
                    />

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Loading..." : "Continue"}
                    </Button>
                </form>

                <Separator />

                <div className="flex flex-col gap-y-2.5">
                    <Button
                        disabled={isSubmitting}
                        onClick={() => { }}
                        variant="outline"
                        size="lg"
                        className="w-full relative"
                    >
                        <FcGoogle className="size-5" />
                        Continue with Google
                    </Button>

                    <Button
                        disabled={isSubmitting}
                        onClick={() => { }}
                        variant="outline"
                        size="lg"
                        className="w-full relative"
                    >
                        <FaGithub className="size-5" />
                        Continue with Github
                    </Button>
                </div>

                <p className="text-xs text-muted-foreground">
                    Already have an account?{" "}
                    <span
                        onClick={() => setState("signIn")}
                        className="text-sky-700 hover:underline cursor-pointer"
                    >
                        Sign In
                    </span>
                </p>
            </CardContent>
        </Card>
    )
}
