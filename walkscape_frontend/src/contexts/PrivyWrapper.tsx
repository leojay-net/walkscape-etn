'use client';

import React from 'react';
import { PrivyProvider } from '@privy-io/react-auth';

interface PrivyWrapperProps {
    children: React.ReactNode;
}

export default function PrivyWrapper({ children }: PrivyWrapperProps) {
    const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;

    if (!appId) {
        console.error('NEXT_PUBLIC_PRIVY_APP_ID is not set');
        return <div>Error: Privy App ID not configured</div>;
    }

    return (
        <PrivyProvider
            appId={appId}
            config={{
                // Appearance customization
                appearance: {
                    theme: 'dark',
                    accentColor: '#3B82F6',
                    logo: 'https://walkscape.app/icon.png',
                },
                // Login methods
                loginMethods: [
                    'wallet',
                    'email',
                    'sms',
                    'google',
                    'twitter',
                    'discord',
                    'github',
                ],
                // Wallet configuration
                embeddedWallets: {
                    createOnLogin: 'users-without-wallets',
                    requireUserPasswordOnCreate: false,
                },
                // Network configuration
                defaultChain: {
                    id: 5201420,
                    name: 'Electroneum Testnet',
                    network: 'electroneum-testnet',
                    nativeCurrency: {
                        name: 'Electroneum',
                        symbol: 'ETN',
                        decimals: 18,
                    },
                    rpcUrls: {
                        default: {
                            http: [process.env.NEXT_PUBLIC_RPC_URL || 'https://rpc.ankr.com/electroneum_testnet'],
                        },
                        public: {
                            http: [process.env.NEXT_PUBLIC_RPC_URL || 'https://rpc.ankr.com/electroneum_testnet'],
                        },
                    },
                    blockExplorers: {
                        default: {
                            name: 'Electroneum Explorer',
                            url: '',
                        },
                    },
                    testnet: true,
                },
                supportedChains: [
                    {
                        id: 5201420,
                        name: 'Electroneum Testnet',
                        network: 'electroneum-testnet',
                        nativeCurrency: {
                            name: 'Electroneum',
                            symbol: 'ETN',
                            decimals: 18,
                        },
                        rpcUrls: {
                            default: {
                                http: [process.env.NEXT_PUBLIC_RPC_URL || 'https://rpc.ankr.com/electroneum_testnet'],
                            },
                            public: {
                                http: [process.env.NEXT_PUBLIC_RPC_URL || 'https://rpc.ankr.com/electroneum_testnet'],
                            },
                        },
                        blockExplorers: {
                            default: {
                                name: 'Electroneum Explorer',
                                url: '',
                            },
                        },
                        testnet: true,
                    },
                ],
            }}
        >
            {children}
        </PrivyProvider>
    );
}
