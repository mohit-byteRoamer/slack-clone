export type SignInFlow = 'signIn' | 'signUp';

export interface SignInCardProps {
    setState: (state: SignInFlow) => void
}