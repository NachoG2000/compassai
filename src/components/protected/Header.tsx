'use client'

import { useState, useEffect } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { createClient } from "@/utils/supabase/client"
import { Compass } from "lucide-react"
import { useRouter } from "next/navigation"

type userData = {
    id: string;
    user_metadata: {
      avatar_url: string | null;
      email: string;
      full_name: string;
    };
  } | null

export default function Header({ user }: { user: userData }) {
  const router = useRouter()
  const supabase = createClient()
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)

  useEffect(() => {
    async function fetchAvatar() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data: profile } = await supabase
        .from('profiles')
        .select('avatar_url')
        .eq('id', user.id)
        .single()
      
      if (profile?.avatar_url) {
        const encodedUrl = encodeURI(profile.avatar_url)
        setAvatarUrl(encodedUrl)
      }
    }
    fetchAvatar()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const getAvatarUrl = (url: string | null) => {
    if (!url) return ''
    // Remove the @ symbol if present at the start of the URL
    return url.startsWith('@') ? url.substring(1) : url
  }

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div onClick={() => router.push('/home')} className="flex items-center gap-2 cursor-pointer">
            <Compass className="h-6 w-6" />
            <h1 className="text-xl font-bold">Compass AI</h1>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger>
          <Avatar className="cursor-pointer">
            <AvatarImage 
              src={getAvatarUrl(user?.user_metadata.avatar_url ?? null)} 
              alt={user?.user_metadata.full_name || 'User avatar'}
            />
            <AvatarFallback>{user?.user_metadata.full_name?.[0]}</AvatarFallback>
          </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}