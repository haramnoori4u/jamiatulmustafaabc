import os
import re

dir_path = r"c:\Users\haram\Desktop\web"

new_nav_template = """            <nav class="nav-links">
                <a href="index.html"{index_active}>Home</a>
                <a href="jamia.html"{jamia_active}>Jamia (Offline)</a>
                <a href="hostel.html"{hostel_active}>Hostel</a>
                <a href="iqra-online.html"{iqra_active}>Iqra Online</a>
                <a href="admission.html"{admission_active}>Admissions</a>
                <a href="donate.html" class="btn btn-primary btn-glow" style="margin-left: 15px; color: var(--primary-dark);">Donation</a>
                <a href="contact.html"{contact_active} style="margin-left: 15px;">Contact</a>
            </nav>"""

new_footer_template = """                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="jamia.html">Jamia (Offline)</a></li>
                        <li><a href="hostel.html">Hostel</a></li>
                        <li><a href="iqra-online.html">Iqra Online</a></li>
                        <li><a href="admission.html">Admissions</a></li>
                    </ul>"""

file_to_key = {
    'index.html': 'index_active',
    'jamia.html': 'jamia_active',
    'hostel.html': 'hostel_active',
    'iqra-online.html': 'iqra_active',
    'admission.html': 'admission_active',
    'contact.html': 'contact_active'
}

for filename in os.listdir(dir_path):
    if not filename.endswith('.html') or filename.startswith('admin-'):
        continue
    filepath = os.path.join(dir_path, filename)
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Determine active
    kwargs = {k: '' for k in file_to_key.values()}
    if filename in file_to_key:
        kwargs[file_to_key[filename]] = ' class="active"'

    new_nav = new_nav_template.format(**kwargs)

    content = re.sub(r'<nav class="nav-links">.*?</nav>', new_nav, content, flags=re.DOTALL)
    content = re.sub(r'<h4>Quick Links</h4>\s*<ul>.*?</ul>', new_footer_template, content, flags=re.DOTALL)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

print("Updated navigation in all HTML files.")
