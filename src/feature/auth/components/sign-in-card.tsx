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
import { useAuthActions } from "@convex-dev/auth/react"

const signInSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
})

type SignInFormType = z.infer<typeof signInSchema>

export const SignInCard = ({ setState }: SignInCardProps) => {

    const { signIn } = useAuthActions();

    const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignInFormType>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const onSubmit = (data: SignInFormType) => {
        console.log("Form submitted:", data)
    }

    return (
        <Card className="w-full h-full p-8">
            <CardHeader className="px-0 pt-0">
                Login to continue
            </CardHeader>
            <CardDescription>
                Use your email or another service to continue
            </CardDescription>
            <CardContent className="space-y-5 px-0 pb-0">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5">

                    {/* Email field with Controller */}
                    <Controller
                        name="email"
                        control={control}
                        render={({ field }) => (
                            <div>
                                <Input
                                    {...field}
                                    placeholder="Email"
                                    type="email"
                                    disabled={isSubmitting}
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                                )}
                            </div>
                        )}
                    />

                    {/* Password field with Controller */}
                    <Controller
                        name="password"
                        control={control}
                        render={({ field }) => (
                            <div>
                                <Input
                                    {...field}
                                    placeholder="Password"
                                    type="password"
                                    disabled={isSubmitting}
                                />
                                {errors.password && (
                                    <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
                                )}
                            </div>
                        )}
                    />

                    <Button
                        type="submit"
                        className="w-full"
                        size='lg'
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Loading..." : "Continue"}
                    </Button>
                </form>

                <Separator />

                <div className="flex flex-col gap-y-2.5">
                    <Button
                        disabled={isSubmitting}
                        onClick={() => signIn('google')}
                        variant='outline'
                        size='lg'
                        className="w-full relative"
                    >
                        <FcGoogle className='size-5' />
                        Continue with Google
                    </Button>

                    <Button
                        disabled={isSubmitting}
                        onClick={() => signIn('github')}
                        variant='outline'
                        size='lg'
                        className="w-full relative"
                    >
                        <FaGithub className='size-5' />
                        Continue with Github
                    </Button>
                </div>

                <p className="text-xs text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <span
                        onClick={() => setState('signUp')}
                        className="text-sky-700 hover:underline cursor-pointer"
                    >
                        Sign Up
                    </span>
                </p>
            </CardContent>
        </Card>
    )
}
