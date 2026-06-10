import zipfile
import re
import os
from xml.etree import ElementTree as ET

def clean_html(html_content):
    # Strip script and style elements
    html_content = re.sub(r'<(script|style).*?>.*?</\1>', '', html_content, flags=re.DOTALL | re.IGNORECASE)
    # Strip HTML comments
    html_content = re.sub(r'<!--.*?-->', '', html_content, flags=re.DOTALL)
    # Replace common block elements with newlines
    html_content = re.sub(r'<(/p|/div|/h1|/h2|/h3|/h4|/h5|/h6|/li|tr|/tr|br\s*/?)>', '\n', html_content, flags=re.IGNORECASE)
    # Strip all other HTML tags
    html_content = re.sub(r'<.*?>', '', html_content, flags=re.DOTALL)
    # Resolve basic HTML entities
    entities = {
        '&nbsp;': ' ',
        '&lt;': '<',
        '&gt;': '>',
        '&amp;': '&',
        '&quot;': '"',
        '&apos;': "'",
        '&#228;': 'ä',
        '&#246;': 'ö',
        '&#252;': 'ü',
        '&#196;': 'Ä',
        '&#214;': 'Ö',
        '&#220;': 'Ü',
        '&#223;': 'ß',
        '&rsquo;': "'",
        '&lsquo;': "'",
        '&ldquo;': '"',
        '&rdquo;': '"',
        '&hellip;': '...',
        '&mdash;': '—',
        '&ndash;': '–'
    }
    for entity, char in entities.items():
        html_content = html_content.replace(entity, char)
    
    # Strip multiple consecutive spaces and newlines
    html_content = re.sub(r'[ \t]+', ' ', html_content)
    html_content = re.sub(r'\n\s*\n+', '\n\n', html_content)
    return html_content.strip()

def extract_epub_text(epub_path, output_path):
    print(f"Reading {epub_path}...")
    if not zipfile.is_zipfile(epub_path):
        print("Error: File is not a valid zip/epub file")
        return
        
    with zipfile.ZipFile(epub_path, 'r') as epub:
        # Find all files inside the EPUB
        namelist = epub.namelist()
        
        # Try to find the manifest file (.opf) to get the correct reading order
        opf_file = None
        for name in namelist:
            if name.endswith('.opf'):
                opf_file = name
                break
                
        text_files = []
        if opf_file:
            print(f"Found OPF manifest: {opf_file}")
            try:
                opf_content = epub.read(opf_file)
                root = ET.fromstring(opf_content)
                
                # Namespace dictionary
                namespaces = {'ns': 'http://www.idpf.org/2007/opf'}
                
                # Find manifest items and spine
                manifest = root.find('ns:manifest', namespaces)
                spine = root.find('ns:spine', namespaces)
                
                if manifest is not None and spine is not None:
                    # Map id to href
                    items = {}
                    for item in manifest.findall('ns:item', namespaces):
                        item_id = item.get('id')
                        href = item.get('href')
                        items[item_id] = href
                        
                    # Get files in spine order
                    base_dir = os.path.dirname(opf_file)
                    for itemref in spine.findall('ns:itemref', namespaces):
                        idref = itemref.get('idref')
                        if idref in items:
                            href = items[idref]
                            # Resolve relative path
                            full_path = os.path.normpath(os.path.join(base_dir, href)) if base_dir else href
                            # Make sure it uses forward slashes for zipfile lookup
                            full_path = full_path.replace('\\', '/')
                            if full_path in namelist:
                                text_files.append(full_path)
            except Exception as e:
                print(f"Warning: Failed to parse OPF manifest: {e}. Falling back to default sorting.")
                text_files = []
                
        # Fallback to sorting html/xhtml files by name if opf parsing failed or didn't find files
        if not text_files:
            print("Falling back to scanning zip structure...")
            candidates = []
            for name in namelist:
                if name.lower().endswith(('.html', '.xhtml', '.htm')):
                    candidates.append(name)
            # Filter out common non-content pages or sorting them
            text_files = sorted(candidates)
            
        print(f"Extracting text from {len(text_files)} files...")
        
        full_text = []
        for file_name in text_files:
            if not file_name.lower().endswith(('.html', '.xhtml', '.htm')):
                continue
            try:
                content = epub.read(file_name).decode('utf-8', errors='ignore')
                cleaned = clean_html(content)
                if cleaned:
                    full_text.append(f"=== FILE: {file_name} ===\n\n{cleaned}\n")
            except Exception as e:
                print(f"Error reading {file_name}: {e}")
                
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write('\n'.join(full_text))
            
    print(f"Successfully wrote extracted text to {output_path} (Size: {os.path.getsize(output_path)} bytes)")

if __name__ == "__main__":
    epub_path = "/Users/lucassperner/Documents/BetOnU/experiments/100m Leads.epub"
    output_path = "/Users/lucassperner/Documents/BetOnU/experiments/100m_leads_text.txt"
    extract_epub_text(epub_path, output_path)
