#!/usr/bin/env python3
"""
Fix all import statements with version specifiers in UI components
Removes @version from imports like:
- @radix-ui/react-slot@1.1.2 -> @radix-ui/react-slot
- class-variance-authority@0.7.1 -> class-variance-authority
- lucide-react@0.487.0 -> lucide-react
"""

import os
import re
from pathlib import Path

def fix_imports_in_file(file_path):
    """Remove version specifiers from imports in a single file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Pattern 1: Match package@version in quotes
        # Examples: "@radix-ui/react-slot@1.1.2", "lucide-react@0.487.0"
        pattern1 = r'(["\'])(@?[a-z0-9@\-/]+)@[\d.]+(["\'])'
        content = re.sub(pattern1, r'\1\2\3', content)
        
        # Pattern 2: Match specific known packages (more precise)
        patterns = [
            (r'@radix-ui/([a-z-]+)@[\d.]+', r'@radix-ui/\1'),
            (r'class-variance-authority@[\d.]+', r'class-variance-authority'),
            (r'lucide-react@[\d.]+', r'lucide-react'),
        ]
        
        for pattern, replacement in patterns:
            content = re.sub(pattern, replacement, content)
        
        # Only write if content changed
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
            
    except Exception as e:
        print(f"❌ Error processing {file_path}: {e}")
        return False

def main():
    """Fix all .tsx files in /components directory"""
    script_dir = Path(__file__).parent
    components_dir = script_dir / 'components'
    
    if not components_dir.exists():
        print(f"❌ Directory not found: {components_dir}")
        print(f"   Current directory: {script_dir}")
        return
    
    # Find all .tsx files recursively
    tsx_files = list(components_dir.rglob('*.tsx'))
    
    if not tsx_files:
        print(f"❌ No .tsx files found in {components_dir}")
        return
    
    print(f"🔍 Found {len(tsx_files)} .tsx files in {components_dir}")
    print("🔧 Fixing imports...\n")
    
    fixed_count = 0
    skipped_count = 0
    
    for file_path in sorted(tsx_files):
        relative_path = file_path.relative_to(script_dir)
        
        if fix_imports_in_file(file_path):
            fixed_count += 1
            print(f"✅ Fixed: {relative_path}")
        else:
            skipped_count += 1
            print(f"⏭️  Skipped: {relative_path} (no changes needed)")
    
    print(f"\n{'='*60}")
    print(f"🎉 Done!")
    print(f"   ✅ Fixed: {fixed_count} files")
    print(f"   ⏭️  Skipped: {skipped_count} files")
    print(f"   📁 Total: {len(tsx_files)} files")
    print(f"{'='*60}\n")
    
    if fixed_count > 0:
        print("🚀 Next steps:")
        print("   1. Run: npm run dev")
        print("   2. Check browser for errors")
        print("   3. If OK, commit: git add . && git commit -m 'fix: Remove version specifiers'")
    else:
        print("ℹ️  No files needed fixing. All imports are already correct!")

if __name__ == '__main__':
    main()