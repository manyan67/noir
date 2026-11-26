# Initialize git repositories and push to GitHub

# For main NOIR store project
cd "C:\Users\User\OneDrive\Desktop\ii\noir" && git init && git add . && git commit -m "Initial commit: NOIR store project"

# For presentation project
cd "C:\Users\User\OneDrive\Desktop\ii\noir\noir-presentation" && git init && git add . && git commit -m "Initial commit: NOIR presentation project"

# Push to GitHub (requires GitHub CLI or manual repository creation)
# If using GitHub CLI:
# gh repo create noir-presentation --public --push
# gh repo create noir --public --push

# If using web interface:
# 1. Create two new repositories on GitHub:
#    - noir-presentation (for the presentation)
#    - noir (for the store)
# 2. Copy the remote URLs and run:
#    cd C:\Users\User\OneDrive\Desktop\ii\noir && git remote add origin https://github.com/your-username/noir.git
#    cd C:\Users\User\OneDrive\Desktop\ii\noir\noir-presentation && git remote add origin https://github.com/your-username/noir-presentation.git
#    git push -u origin main
#    git push -u origin main --force-with-lease