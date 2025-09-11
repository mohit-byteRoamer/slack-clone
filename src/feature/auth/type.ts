export type SignInFlow = 'signIn' | 'signUp';

export interface SignInCardProps {
    setSate: (state: SignInFlow) => void
}