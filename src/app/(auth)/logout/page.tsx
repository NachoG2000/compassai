'use client';
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { signout } from '@/lib/auth-actions'

export default function LogoutPage() {
    const router = useRouter();

    useEffect(() => {
        const handleLogout = async () => {
            await signout()
            router.push('/login')
        }
        handleLogout()
    }, [router])

    return null
}