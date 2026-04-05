# Quick Start Script for AI Ecommerce Insights

Write-Host "🚀 AI Ecommerce Insights - Quick Start Setup" -ForegroundColor Cyan
Write-Host ""

# Check if .env.local exists
if (Test-Path ".env.local") {
    Write-Host "⚠️  .env.local already exists. Skipping creation." -ForegroundColor Yellow
    Write-Host "   If you want to regenerate, delete .env.local first." -ForegroundColor Yellow
} else {
    # Copy .env.example to .env.local
    Copy-Item ".env.example" ".env.local"
    Write-Host "✅ Created .env.local from template" -ForegroundColor Green
}

Write-Host ""
Write-Host "📝 Generating 32-character encryption key..." -ForegroundColor Cyan
$encryptionKey = -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})
Write-Host "   Your encryption key: $encryptionKey" -ForegroundColor Green
Write-Host "   (Add this to ENCRYPTION_KEY in .env.local)" -ForegroundColor Yellow

Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1️⃣  Set up Shopify App:" -ForegroundColor White
Write-Host "   → Go to: https://partners.shopify.com/" -ForegroundColor Gray
Write-Host "   → Create app → Custom app" -ForegroundColor Gray
Write-Host "   → App URL: http://localhost:3000" -ForegroundColor Gray
Write-Host "   → Redirect: http://localhost:3000/api/auth/callback" -ForegroundColor Gray
Write-Host "   → Copy API Key & Secret to .env.local" -ForegroundColor Gray
Write-Host ""

Write-Host "2️⃣  Set up Supabase:" -ForegroundColor White
Write-Host "   → Go to: https://supabase.com/" -ForegroundColor Gray
Write-Host "   → Create new project" -ForegroundColor Gray
Write-Host "   → SQL Editor → Run database-schema.sql" -ForegroundColor Gray
Write-Host "   → Copy Project URL & Anon Key to .env.local" -ForegroundColor Gray
Write-Host ""

Write-Host "3️⃣  Set up OpenAI:" -ForegroundColor White
Write-Host "   → Go to: https://platform.openai.com/" -ForegroundColor Gray
Write-Host "   → Create API key" -ForegroundColor Gray
Write-Host "   → Copy to OPENAI_API_KEY in .env.local" -ForegroundColor Gray
Write-Host ""

Write-Host "4️⃣  Install dependencies & run:" -ForegroundColor White
Write-Host "   npm install" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""

Write-Host "📖 For detailed setup instructions, see README.md" -ForegroundColor Cyan
Write-Host ""

# Ask if user wants to open .env.local
$response = Read-Host "Open .env.local now? (y/n)"
if ($response -eq "y" -or $response -eq "Y") {
    notepad ".env.local"
}
