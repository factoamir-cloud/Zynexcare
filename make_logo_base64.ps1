$b = [System.IO.File]::ReadAllBytes('C:\Users\Brothers computer\.gemini\antigravity\scratch\zynex-care-b2b\public\zynex_logo.png')
$b64 = [Convert]::ToBase64String($b)
$content = "const LOGO_BASE64 = 'data:image/png;base64,$b64';"
[System.IO.File]::WriteAllText('C:\Users\Brothers computer\.gemini\antigravity\scratch\zynex-care-b2b\src\logoBase64.js', $content)
