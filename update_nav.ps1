$dirPath = "c:\Users\haram\Desktop\web"

$newNavTemplate = @"
            <nav class="nav-links">
                <a href="index.html"{INDEX_ACTIVE}>Home</a>
                <a href="jamia.html"{JAMIA_ACTIVE}>Jamia (Offline)</a>
                <a href="hostel.html"{HOSTEL_ACTIVE}>Hostel</a>
                <a href="iqra-online.html"{IQRA_ACTIVE}>Iqra Online</a>
                <a href="admission.html"{ADMISSION_ACTIVE}>Admissions</a>
                <a href="donate.html" class="btn btn-primary btn-glow" style="margin-left: 15px; color: var(--primary-dark);">Donation</a>
                <a href="contact.html"{CONTACT_ACTIVE} style="margin-left: 15px;">Contact</a>
            </nav>
"@

$newFooterTemplate = @"
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="jamia.html">Jamia (Offline)</a></li>
                        <li><a href="hostel.html">Hostel</a></li>
                        <li><a href="iqra-online.html">Iqra Online</a></li>
                        <li><a href="admission.html">Admissions</a></li>
                    </ul>
"@

$fileToKey = @{
    "index.html" = "{INDEX_ACTIVE}"
    "jamia.html" = "{JAMIA_ACTIVE}"
    "hostel.html" = "{HOSTEL_ACTIVE}"
    "iqra-online.html" = "{IQRA_ACTIVE}"
    "admission.html" = "{ADMISSION_ACTIVE}"
    "contact.html" = "{CONTACT_ACTIVE}"
}

$files = Get-ChildItem -Path $dirPath -Filter "*.html" | Where-Object { $_.Name -notmatch "^admin-" }

foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)

    $nav = $newNavTemplate
    
    foreach ($key in $fileToKey.Keys) {
        $placeholder = $fileToKey[$key]
        if ($file.Name -eq $key) {
            $nav = $nav.Replace($placeholder, ' class="active"')
        } else {
            $nav = $nav.Replace($placeholder, '')
        }
    }
    
    # regex replace multiline
    $content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?s)<nav class="nav-links">.*?<\/nav>', $nav)
    $content = [System.Text.RegularExpressions.Regex]::Replace($content, '(?s)<h4>Quick Links<\/h4>\s*<ul>.*?<\/ul>', $newFooterTemplate)

    [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
}

Write-Host "Updated navigation in all HTML files."
