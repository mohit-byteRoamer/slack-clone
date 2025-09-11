'use client'

import { SignInCardProps } from "../type"

export const SignUpCard = ({ setSate }: SignInCardProps) => {
    return <div onClick={() => setSate('signIn')}>Sign UpCard</div>
}