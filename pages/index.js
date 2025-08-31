import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter()
  useEffect(() => {
    if (!router.isReady) return
    router.replace('/transition')
  }, [router, router.isReady])
  return null
}