# INSTALL: CartonIQ GitHub profile

The `README.md` and `assets/` folder work on their own. `companion-site/` is optional.

## Upload from Termux

```bash
pkg install git unzip -y
cd ~/storage/downloads            # where the ZIP was saved (run termux-setup-storage once)
unzip CartonIQ-profile.zip -d cartoniq-new

git clone https://github.com/CartonIQ/CartonIQ.git
cd CartonIQ

# remove the old profile assets, then copy the new project in
rm -f assets/cartoniq-hero.gif assets/cartoniq-footer.svg
cp -r ../cartoniq-new/CartonIQ/. .

git add -A
git commit -m "Redesign profile: CartonIQ cinematic README"
git push origin main
```

Use a GitHub personal access token as the password when Git asks.

## Check after pushing

1. Open https://github.com/CartonIQ and hard-refresh. GitHub caches images, so animations can take a minute to update.
2. Every image should show. A missing image means a file was not copied: re-run the `cp` step.
3. Animations are SVG SMIL and one GIF. GitHub plays them inside `<img>` tags. Hover effects, JavaScript and custom CSS are not supported in a README, so the project cards animate on their own instead.

## Notes

- **Activity section** uses public third-party services (github-readme-stats, streak-stats, activity-graph, profile-trophy). They are shared and occasionally slow or rate-limited. If one image breaks, delete that line from `README.md`.
- **SenseGuide and CorruGO** have no public repository, so their cards say so and link to your repository list. Edit `PROJECTS` cards in `README.md` if you publish them.
- **PDF Atelier** links to the `PDF-Studio` repository, which is its current GitHub name.
- **Companion site:** open `companion-site/index.html` in a browser, or host the folder on any static host (for example a separate repository with GitHub Pages).
