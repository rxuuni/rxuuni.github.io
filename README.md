# Desktop Portfolio

A dependency-free desktop-style portfolio built with HTML, CSS and JavaScript. The reference is https://www.muhannad.site/. Personal photographs, biography, projects, experience and contact information are intentionally blank.

## Customize

Edit `dist/content.js`. Supply strings for name, role, about, photo; arrays for skills, projects, experience, photos and documents; and contact details. Projects use title, description, image and url. Experience uses role, company, date and description. Documents use name and url; photos use url and caption. Remote media and links must use HTTPS. No email is sent by this site; configured email links open the visitor's mail application.

## Run

Serve `dist/` with any static web server. No install or build is required.

## Interaction

Click desktop or Dock icons to open apps. Drag title bars to move windows; double-click to maximize. Traffic lights close, minimize and maximize. Dock icons restore minimized windows. Window corners resize on desktop. Finder provides About, Experience and Documents. Safari displays projects, Photos a gallery, Terminal accepts help/about/projects/photos/skills/contact/clear, Mail displays contact details, and Snake is playable with arrow keys, WASD or touch controls.

## Checks

JavaScript syntax checked with `node --check`. Browser checked: all six apps, Finder navigation, minimize/maximize, window dragging, terminal help, Snake play/pause, empty project and photo states. Desktop proportions compared with the reference. Responsive rules are included; mobile viewport not separately browser-tested.

## Interactive wallpaper

`dist/wallpaper.js` runs a cursor-driven fluid simulation: velocity advection, pressure projection, vorticity confinement and purple dye advection. Mouse movement injects bright purple plumes which curl, drift and fade. The screen starts dark; no preset moving ribbons. It uses Canvas 2D at a bounded simulation resolution and about 30 FPS, without WebGL or external dependencies. Hidden tabs and reduced-motion preferences pause the effect. View → Pause / resume wallpaper toggles animation.

The behavior was revised using the supplied short screen recording. This is an independent approximation of the reference effect, not its original source code.
