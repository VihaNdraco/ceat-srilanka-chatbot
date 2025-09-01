#!/usr/bin/env powershell

# CEAT Tyres Sri Lanka ChatBot - PowerShell HTTP Server
# Simple HTTP server for serving the chatbot

param(
    [int]$Port = 8080,
    [string]$Host = "localhost"
)

Write-Host ""
Write-Host "🚗 CEAT Tyres Sri Lanka ChatBot Server" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

# Get local IP address
$localIP = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.IPAddress -like "192.168.*" -or $_.IPAddress -like "10.*" -or $_.IPAddress -like "172.*"} | Select-Object -First 1).IPAddress

if (-not $localIP) {
    $localIP = "Unable to determine IP"
}

Write-Host "🌐 Local IP Address: $localIP" -ForegroundColor Cyan
Write-Host "📂 Serving from: $PWD" -ForegroundColor Yellow
Write-Host ""
Write-Host "🔗 Access URLs:" -ForegroundColor Magenta
Write-Host "• Local:   http://$Host`:$Port" -ForegroundColor White
Write-Host "• Network: http://$localIP`:$Port" -ForegroundColor White
Write-Host "• Mobile:  http://$localIP`:$Port (same WiFi)" -ForegroundColor White
Write-Host ""
Write-Host "Features:" -ForegroundColor Green
Write-Host "• Interactive CEAT chatbot" -ForegroundColor White
Write-Host "• Store locations & contact info" -ForegroundColor White
Write-Host "• Product recommendations" -ForegroundColor White
Write-Host "• Professional CEAT branding" -ForegroundColor White
Write-Host ""
Write-Host "📝 Press Ctrl+C to stop the server" -ForegroundColor Red
Write-Host ""

try {
    # Create HTTP listener
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://$Host`:$Port/")
    $listener.Start()

    Write-Host "✅ Server started successfully!" -ForegroundColor Green
    Write-Host "🌐 Chatbot accessible at: http://$Host`:$Port" -ForegroundColor Cyan
    Write-Host "📱 Share URL: http://$localIP`:$Port" -ForegroundColor Yellow
    Write-Host ""

    # Simple file serving logic
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $url = $request.Url.LocalPath
        if ($url -eq "/") { $url = "/index.html" }
        
        $filePath = Join-Path $PWD $url.TrimStart('/')
        
        if (Test-Path $filePath) {
            $content = [System.IO.File]::ReadAllBytes($filePath)
            
            # Set content type based on file extension
            $extension = [System.IO.Path]::GetExtension($filePath)
            switch ($extension) {
                ".html" { $response.ContentType = "text/html" }
                ".css"  { $response.ContentType = "text/css" }
                ".js"   { $response.ContentType = "application/javascript" }
                ".json" { $response.ContentType = "application/json" }
                default { $response.ContentType = "text/plain" }
            }
            
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            $response.StatusCode = 404
            $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 - File not found")
            $response.ContentLength64 = $notFound.Length
            $response.OutputStream.Write($notFound, 0, $notFound.Length)
        }
        
        $response.Close()
    }
} catch {
    Write-Host ""
    Write-Host "❌ Error starting server: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Possible solutions:" -ForegroundColor Yellow
    Write-Host "• Try a different port: .\powershell_server.ps1 -Port 8081" -ForegroundColor White
    Write-Host "• Run PowerShell as Administrator" -ForegroundColor White
    Write-Host "• Check Windows Firewall settings" -ForegroundColor White
} finally {
    if ($listener) {
        $listener.Stop()
        Write-Host ""
        Write-Host "🛑 Server stopped. Thank you for using CEAT ChatBot!" -ForegroundColor Red
    }
}