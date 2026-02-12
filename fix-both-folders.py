#!/usr/bin/env python3
"""Fix imports in BOTH /components and /src/components folders"""

import os
import re
from pathlib import Path

def fix_imports_in_file(file_path):
    """Remove version specifiers from imports"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Pattern: Match package@version in quotes
        pattern1 = r'(["\'])(@?[a-z0-9@\-/]+)@[\d.]+(["\'])'
        content = re.sub(pattern1, r'\1\2\3', content)
        
        # Specific patterns
        patterns = [
            (r'@radix-ui/([a-z-]+)@[\d.]+', r'@radix-ui/\1'),
            (r'class-variance-authority@[\d.]+', r'class-variance-authority'),
            (r'lucide-react@[\d.]+', r'lucide-react'),
            (r'next-themes@[\d.]+', r'next-themes'),
            (r'sonner@[\d.]+', r'sonner'),
        ]
        
        for pattern, replacement in patterns:
            content = re.sub(pattern, replacement, content)
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"❌ Error: {e}")
        return False

def main():
    """Fix all .tsx files in /components AND /src/components"""
    script_dir = Path(__file__).parent
    
    # Fix BOTH folders
    folders_to_fix = [
        script_dir / 'components',
        script_dir / 'src' / 'components'
    ]
    
    total_fixed = 0
    
    for folder in folders_to_fix:
        if not folder.exists():
            print(f"⏭️  Skipping {folder} (not found)")
            continue
        
        tsx_files = list(folder.rglob('*.tsx'))
        
        if not tsx_files:
            print(f"⏭️  No .tsx files in {folder}")
            continue
        
        print(f"\n📁 Processing: {folder}")
        print(f"   Found {len(tsx_files)} files\n")
        
        fixed_count = 0
        for file_path in sorted(tsx_files):
            if fix_imports_in_file(file_path):
                fixed_count += 1
                print(f"   ✅ Fixed: {file_path.name}")
        
        total_fixed += fixed_count
        print(f"   Summary: {fixed_count} files fixed")
    
    print(f"\n{'='*60}")
    print(f"🎉 Total files fixed: {total_fixed}")
    print(f"{'='*60}\n")

if __name__ == '__main__':
    main()