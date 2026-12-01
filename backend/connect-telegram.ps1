[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$functionUrl = 'https://functions.yandexcloud.net/d4ec2glf456p8vr34fvu'

try {
    $health = Invoke-RestMethod -Uri $functionUrl -Method Get -TimeoutSec 15
} catch {
    throw 'Cannot reach the SellerKit function from this computer.'
}
if ($health.telegramWebhookReply -ne $true) {
    throw 'Deploy the updated SellerKit index.js in Yandex Cloud before connecting Telegram.'
}

$secureToken = Read-Host 'Bot token for @CardLab1_Bot (hidden)' -AsSecureString
if ($secureToken.Length -eq 0) { throw 'No token was entered.' }

function Invoke-TelegramBotApi {
    param([string]$Method, [hashtable]$Payload)
    try {
        $reply = Invoke-RestMethod -Uri "https://api.telegram.org/bot$token/$Method" -Method Post `
            -ContentType 'application/json' -Body (ConvertTo-Json -InputObject $Payload -Compress) -TimeoutSec 15
    } catch {
        $httpStatus = $_.Exception.Response.StatusCode
        if ($httpStatus) { throw "Telegram $Method failed (HTTP $([int]$httpStatus))." }
        throw "Telegram $Method did not respond from this computer."
    }
    if ($reply.ok -ne $true) { throw "Telegram $Method returned an error." }
    return $reply.result
}

try {
    $token = [System.Net.NetworkCredential]::new('', $secureToken).Password.Trim()
    if ($token -notmatch '^[0-9]+:[A-Za-z0-9_-]+$') { throw 'The value does not look like a BotFather token.' }
    $bot = Invoke-TelegramBotApi -Method 'getMe' -Payload @{}
    if ($bot.username -ine 'CardLab1_Bot') { throw 'This token belongs to a different bot. The webhook was not changed.' }

    $signer = [System.Security.Cryptography.HMACSHA256]::new([System.Text.Encoding]::UTF8.GetBytes($token))
    try {
        $digest = $signer.ComputeHash([System.Text.Encoding]::UTF8.GetBytes('sellerkit:telegram-webhook:v1'))
        $secret = [BitConverter]::ToString($digest).Replace('-', '').ToLowerInvariant()
    } finally {
        $signer.Dispose()
    }

    $connected = Invoke-TelegramBotApi -Method 'setWebhook' -Payload @{
        url                  = $functionUrl
        secret_token         = $secret
        allowed_updates      = @('message', 'callback_query')
        drop_pending_updates = $false
    }
    if ($connected -ne $true) { throw 'Telegram did not confirm the webhook change.' }
    Write-Host 'Telegram accepted the webhook. Send /start to @CardLab1_Bot to test.'
} finally {
    $secureToken.Dispose()
    Remove-Variable token, secret, digest -ErrorAction SilentlyContinue
}
