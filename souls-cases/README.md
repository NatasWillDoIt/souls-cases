# ![GitHub all releases](https://img.shields.io/github/downloads/NatasWillDoIt/souls-cases/total?style=for-the-badge)
# Abandoned Souls Crate (FiveM  Loot Crate)

A CS:GO-style loot crate system for FiveM with a  look, dynamic weighted rewards, and a modern animated UI. Integrates with QBCore and qb-inventory. 

## Features
- Useable crate item that opens a UI
- Animated reward strip with centered winning item
- Weighted rarity for weapons, tints, and MkII items
- Dynamic reward pool from QBCore items
- Unique legend showing only items in the current animation
- Rarity highlighting and confetti effects
- Crate item is removed as soon as it is used
- Modern, compact, and responsive UI

## Installation
1. Place this resource in your FiveM resources folder as `souls-cases`.
2. Add `ensure souls-cases` to your `server.cfg`.
3. Make sure you have QBCore and qb-inventory installed and working.
4. Add the crate item to your `qb-core/shared/items.lua`.
5. Restart your server.

## Usage
- Give yourself the crate item (default: `soulscrate`).
- Use the item in your inventory to open the UI and start the animation.
- The reward will be given automatically and the crate will be removed.

## Customization
- Edit `server/main.lua` to adjust the reward pool and weighting.
- Edit `html/style.css` for UI colors and effects.
- Replace `html/branding.png` with your own logo for custom branding.

## Credits
- UI/UX:  theme inspired by community feedback
- Scripting: QBCore, qb-inventory, and FiveM NUI

## License
This project is open source for educational and non-commercial use. For other uses, please contact the author. Natas Da Creator on Discord 
