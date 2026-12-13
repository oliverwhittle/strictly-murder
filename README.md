# Four-page React website starter

This project uses Create React App and React Router. It has four pages and a shared layout:
- Left vertical navigation
- Hero banner across the top of the main content
- Empty right-hand panel styled to match the navigation

## 1. Install and run

1. Install Node.js (the LTS version) if it is not already installed.
2. Extract this folder.
3. Open a terminal in this folder.
4. Run `npm install`.
5. Run `npm start`.
6. Open the local address shown in the terminal (usually http://localhost:3000).

## 2. Folder structure

```text
public/
  index.html
src/
  components/
    Hero.js
    Navigation.js
    SidePanel.js
    SiteLayout.js
  pages/
    Home.js
    About.js
    Services.js
    Contact.js
  styles/
    global.css
  App.js
  index.js
```

## 3. Where to make changes

- **Page content:** edit the matching file in `src/pages/`.
- **Navigation labels and destinations:** edit the `links` array in `src/components/Navigation.js`.
- **Hero titles and subtitles:** edit `pageDetails` in `src/components/Hero.js`.
- **Left and right panel appearance:** edit `.side-bar`, `.navigation`, `.right-panel`, and related rules in `src/styles/global.css`.
- **Overall columns and spacing:** edit `.site-shell` in `src/styles/global.css`.
- **Colours and fonts:** edit the variables at the top of `src/styles/global.css`.

## 4. Adding another page

1. Create a new component file in `src/pages/`, for example `News.js`.
2. Add a route in `src/App.js`, for example `<Route path="/news" element={<News />} />`.
3. Add a link to the `links` array in `src/components/Navigation.js`.
4. Add a title and subtitle for `/news` in `src/components/Hero.js`.

## 5. How the shared layout works

`SiteLayout.js` places the navigation, hero and right panel around an `<Outlet />`. React Router displays the selected page inside that outlet. This means the three layout components stay consistent while the page content changes.

## 6. Creating a production build

Run `npm run build`. The finished website files will be placed in the `build/` folder.
