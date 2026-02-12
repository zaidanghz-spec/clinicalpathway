#!/bin/bash

# Fix All Import Version Specifiers
# This script removes @version from all import statements in .tsx files

echo "🔧 Fixing import statements in all .tsx files..."
echo ""

# Counter
fixed=0

# Find all .tsx files in /components directory
find ./components -name "*.tsx" -type f | while read file; do
    # Create backup
    cp "$file" "$file.bak"
    
    # Remove version specifiers using sed
    # Pattern: "@radix-ui/react-*@version" -> "@radix-ui/react-*"
    # Pattern: "class-variance-authority@version" -> "class-variance-authority"
    # Pattern: "lucide-react@version" -> "lucide-react"
    
    sed -i.tmp -E 's/@radix-ui\/([a-z-]+)@[0-9.]+/@radix-ui\/\1/g' "$file"
    sed -i.tmp -E 's/class-variance-authority@[0-9.]+/class-variance-authority/g' "$file"
    sed -i.tmp -E 's/lucide-react@[0-9.]+/lucide-react/g' "$file"
    
    # Remove temporary file
    rm -f "$file.tmp"
    
    # Check if file changed
    if ! cmp -s "$file" "$file.bak"; then
        echo "✅ Fixed: $file"
        ((fixed++))
    else
        echo "⏭️  Skipped: $file (no changes)"
    fi
    
    # Remove backup
    rm -f "$file.bak"
done

echo ""
echo "🎉 Done! Fixed import statements."
echo ""
echo "📋 Next steps:"
echo "1. Run: npm run dev"
echo "2. Check browser for errors"
echo "3. If OK, commit changes: git add . && git commit -m 'fix: Remove version specifiers from imports'"
