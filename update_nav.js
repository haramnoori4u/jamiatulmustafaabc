const fs = require('fs');
const path = require('path');

const dirPath = 'c:\\Users\\haram\\Desktop\\web';

const newNavTemplate = `            <nav class="nav-links">
                <a href="index.html"{index_active}>Home</a>
                <a href="jamia.html"{jamia_active}>Jamia (Offline)</a>
                <a href="hostel.html"{hostel_active}>Hostel</a>
                <a href="iqra-online.html"{iqra_active}>Iqra Online</a>
                <a href="admission.html"{admission_active}>Admissions</a>
                <a href="donate.html" class="btn btn-primary btn-glow" style="margin-left: 15px; color: var(--primary-dark);">Donation</a>
                <a href="contact.html"{contact_active} style="margin-left: 15px;">Contact</a>
            </nav>`;

const newFooterTemplate = `                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="jamia.html">Jamia (Offline)</a></li>
                        <li><a href="hostel.html">Hostel</a></li>
                        <li><a href="iqra-online.html">Iqra Online</a></li>
                        <li><a href="admission.html">Admissions</a></li>
                    </ul>`;

const fileToKey = {
    'index.html': 'index_active',
    'jamia.html': 'jamia_active',
    'hostel.html': 'hostel_active',
    'iqra-online.html': 'iqra_active',
    'admission.html': 'admission_active',
    'contact.html': 'contact_active'
};

const files = fs.readdirSync(dirPath);

files.forEach(filename => {
    if (!filename.endsWith('.html') || filename.startsWith('admin-')) {
        return;
    }

    const filepath = path.join(dirPath, filename);
    let content = fs.readFileSync(filepath, 'utf8');

    let nav = newNavTemplate;

    // Replace placeholders
    for (const [file, key] of Object.entries(fileToKey)) {
        const placeholder = `{${key}}`;
        if (filename === file) {
            nav = nav.replace(placeholder, ' class="active"');
        } else {
            nav = nav.replace(placeholder, '');
        }
    }
    // Clean up any remaining placeholders just in case
    nav = nav.replace(/\{[a-z_]+\}/g, '');

    content = content.replace(/<nav class="nav-links">[\s\S]*?<\/nav>/, nav);
    content = content.replace(/<h4>Quick Links<\/h4>\s*<ul>[\s\S]*?<\/ul>/, newFooterTemplate);

    fs.writeFileSync(filepath, content, 'utf8');
});

console.log('Updated navigation in all HTML files.');
