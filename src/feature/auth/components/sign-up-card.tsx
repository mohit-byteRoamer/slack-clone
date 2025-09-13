'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { FaGithub } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"
import { SignInCardProps } from "../type"
import { useState } from "react"

export const SignUpCard = ({ setState }: SignInCardProps) => {
    const [formState, setFormState] = useState({
        email: '',
        password: "",
        confirmPassword: ""
    })
    return (
        <Card className="w-full h-full p-8">
            <CardHeader className="px-0 pt-0">
                Sign up to continue
            </CardHeader>
            <CardDescription>
                Use your email or another service to continue
            </CardDescription>
            <CardContent className="space-y-5 px-0 pb-0">
                <form
                    onSubmit={(e) => {
                        e.preventDefault(); // stops page refresh
                        console.log("Form submitted", formState);
                    }}
                    className="space-y-2.5">
                    <Input
                        disabled={false}
                        value={formState.email}
                        onChange={(e) => setFormState(pre => ({ ...pre, email: e.target.value }))}
                        placeholder="Email"
                        type="email"
                        required
                    />
                    <Input
                        disabled={false}
                        value={formState.password}
                        onChange={(e) => setFormState(pre => ({ ...pre, password: e.target.value }))}
                        placeholder="Password"
                        type="password"
                        required
                    />
                    <Input
                        disabled={false}
                        value={formState.confirmPassword}
                        onChange={(e) => setFormState(pre => ({ ...pre, confirmPassword: e.target.value }))}
                        placeholder="Confirm Password"
                        type="confirmPassword"
                        required
                    />
                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={!formState.email || !formState.password || !formState.confirmPassword}
                    >
                        Continue
                    </Button>

                </form>
                <Separator />
                <div className="flex flex-col gap-y-2.5">
                    <Button
                        disabled={false}
                        onClick={() => { }}
                        variant='outline'
                        size='lg'
                        className="w-full relative"

                    >
                        <FcGoogle className='size-5' />
                        Continue with google
                    </Button>

                    <Button
                        disabled={false}
                        onClick={() => { }}
                        variant='outline'
                        size='lg'
                        className="w-full relative"

                    >
                        <FaGithub className='size-5' />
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