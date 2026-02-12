#!/bin/bash
# Script to copy all components from /components to /src/components

echo "🔄 Copying components from /components to /src/components..."

# Copy all .tsx files (not in subdirectories)
for file in components/*.tsx; do
  if [ -f "$file" ]; then
    filename=$(basename "$file")
    echo "   Copying $filename..."
    cp "$file" "src/components/$filename"
  fi
done

# Copy Auth folder
if [ -d "components/Auth" ]; then
  echo "   Copying Auth folder..."
  cp -r components/Auth src/components/
fi

# Copy pathways folder
if [ -d "components/pathways" ]; then
  echo "   Copying pathways folder..."
  cp -r components/pathways src/components/
fi

# Copy figma folder
if [ -d "components/figma" ]; then
  echo "   Copying figma folder..."
  cp -r components/figma src/components/
fi

echo "✅ Done copying components!"
echo ""
echo "🔧 Next: Fix import paths..."
