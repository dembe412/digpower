<?php

return [
    'methods' => [
        'mtn' => [
            'key' => 'mtn',
            'name' => 'MTN Mobile Money',
            'number' => env('PAYMENT_MTN_NUMBER', '0770000000'),
            'account_name' => env('PAYMENT_MTN_NAME', 'DigiPowerX'),
            'currency' => 'UGX',
            'instructions' => 'Send exact amount via MTN Mobile Money (*165#), then enter your transaction ID.',
        ],
        'airtel' => [
            'key' => 'airtel',
            'name' => 'Airtel Money',
            'number' => env('PAYMENT_AIRTEL_NUMBER', '0750000000'),
            'account_name' => env('PAYMENT_AIRTEL_NAME', 'DigiPowerX'),
            'currency' => 'UGX',
            'instructions' => 'Send exact amount via Airtel Money (*185#), then enter your transaction ID.',
        ],
        'trc20' => [
            'key' => 'trc20',
            'name' => 'Binance',
            'number' => env('PAYMENT_BINANCE_ID', ''),
            'account_name' => env('PAYMENT_BINANCE_NAME', 'DigiPowerX'),
            'currency' => 'USDT',
            'instructions' => 'Send the exact amount to the Binance ID, then enter your Binance transaction reference.',
        ],
    ],
];
