'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Check, AlertCircle, Loader2 } from 'lucide-react'

export default function GoogleCallbackPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
    const [message, setMessage] = useState('')

    useEffect(() => {
        const code = searchParams.get('code')
        const error = searchParams.get('error')

        if (error) {
            setStatus('error')
            setMessage('Authentication failed. Please try again.')
            setTimeout(() => {
                router.push('/auth/login')
            }, 3000)
            return
        }

        if (code) {
            // Simulate exchanging the authorization code for tokens
            handleGoogleCallback(code)
        } else {
            setStatus('error')
            setMessage('No authorization code received.')
            setTimeout(() => {
                router.push('/auth/login')
            }, 3000)
        }
    }, [searchParams, router])

    const handleGoogleCallback = async (code: string) => {
        try {
            // In a real implementation, you would:
            // 1. Send the authorization code to your backend
            // 2. Backend exchanges code for access token and refresh token
            // 3. Backend gets user info from Google API
            // 4. Backend creates/updates user in your database
            // 5. Backend returns JWT token to frontend
            // 6. Store JWT token and redirect to dashboard

            // Simulate API call
            const response = await fetch('/api/auth/google', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ code }),
            })

            if (response.ok) {
                const data = await response.json()
                
                // Store user session/token
                localStorage.setItem('auth_token', data.token)
                localStorage.setItem('user', JSON.stringify(data.user))
                
                setStatus('success')
                setMessage('Successfully logged in with Google!')
                
                // Redirect to dashboard after success
                setTimeout(() => {
                    router.push('/dashboard')
                }, 2000)
            } else {
                throw new Error('Authentication failed')
            }
        } catch (error) {
            console.error('Google callback error:', error)
            setStatus('error')
            setMessage('Failed to complete authentication. Please try again.')
            
            // Redirect back to login after error
            setTimeout(() => {
                router.push('/auth/login')
            }, 3000)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                    {status === 'loading' && (
                        <>
                            <div className="mb-6">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                                    <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
                                </div>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Completing Authentication
                            </h1>
                            <p className="text-gray-600">
                                Please wait while we complete your Google sign-in...
                            </p>
                        </>
                    )}

                    {status === 'success' && (
                        <>
                            <div className="mb-6">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
                                    <Check className="h-8 w-8 text-green-600" />
                                </div>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Authentication Successful
                            </h1>
                            <p className="text-gray-600 mb-4">
                                {message}
                            </p>
                            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <p className="text-sm text-green-800">
                                    Redirecting you to your dashboard...
                                </p>
                            </div>
                        </>
                    )}

                    {status === 'error' && (
                        <>
                            <div className="mb-6">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
                                    <AlertCircle className="h-8 w-8 text-red-600" />
                                </div>
                            </div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-2">
                                Authentication Failed
                            </h1>
                            <p className="text-gray-600 mb-4">
                                {message}
                            </p>
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                <p className="text-sm text-red-800">
                                    Redirecting you back to login page...
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
