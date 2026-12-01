# Install and push from Termux

1. Download and extract `CartonIQ-Ultimate-README.zip`.
2. Open the extracted `CartonIQ-Ultimate-README` folder.
3. Copy `README.md` and the `assets/` folder into your existing GitHub profile repository folder (the special `username/username` repository). Keep the folder structure exactly as provided.
4. In Termux, change into that Git repository folder and run:

```bash
git status
git add README.md assets docs
git commit -m "Update CartonIQ anime sketch profile README"
git push
```

If Git reports there is nothing to commit, check that the new README and assets were copied into the correct repository folder. Never put a GitHub token or password inside this package or a script.
