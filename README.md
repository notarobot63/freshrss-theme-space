# Space, a theme for FreshRSS

A light and dark theme for [FreshRSS](https://github.com/FreshRSS/FreshRSS): articles grouped by day in rounded panels, Saturn, a rocket and a small moon at the bottom of the sidebar, and Voyager drifting next to your articles on wide screens.

![Space in dark mode on a wide screen, with Voyager next to the articles](Space/thumbs/original.png)

| Dark | Light |
| --- | --- |
| ![Dark mode](docs/dark.png) | ![Light mode](docs/light.png) |

An open article:

![Open article](docs/article.png)

| Phone, dark | Phone, light |
| --- | --- |
| <img src="docs/phone-dark.png" width="260" alt="Phone, dark mode"> | <img src="docs/phone-light.png" width="260" alt="Phone, light mode"> |

*The feeds and articles in these screenshots are made up.*

## Install

You need access to the files of your FreshRSS server. Download `Space.zip` from the [latest release](https://github.com/notarobot63/freshrss-theme-space/releases/latest) and unzip it: you get a `Space` folder.

### Without Docker

Copy the `Space` folder into `p/themes/` in your FreshRSS folder. You should end up with `p/themes/Space/metadata.json`.

### With Docker

Add a volume to the FreshRSS service in your `docker-compose.yml`, then run `docker compose up -d`:

```yaml
services:
  freshrss:
    volumes:
      - ./themes/Space:/var/www/FreshRSS/p/themes/Space:ro
```

Mount the `Space` folder only. Mounting the whole `themes` folder would hide the themes that ship with FreshRSS.

### Turn it on

In FreshRSS, go to **Configuration > Display**, choose **Space** under **Theme**, and submit. Each user picks their own theme.

## Light and dark

Space follows your system. This uses the **Automatic dark mode** setting, just below the theme in **Configuration > Display**. Set it to **No** to stay in light mode.

### Optional: a light/dark button

To switch by hand from the action bar:

1. Go to **Configuration > Extensions** and enable **User JS**, which ships with FreshRSS.
2. Open its settings, paste the content of [`extras/theme-toggle.js`](extras/theme-toggle.js), and submit.

Your choice is remembered in each browser. If a later version changes this file, paste it again: updating the theme does not update the extension.

## Make it yours

Enable the **User CSS** extension, which also ships with FreshRSS, and paste what you need.

Hide Saturn, the rocket and the moon:

```css
:root { --space-sidebar-art: none !important; }
```

Hide Voyager:

```css
#global, #stream.normal { background-image: none !important; }
```

Change the accent colours (sidebar highlight, then titles and links):

```css
:root {
	--space-highlight: #9fd8c4 !important;
	--space-accent: #9fd8c4 !important;
}
```

This applies to both light and dark mode, so check that the titles stay readable in the one you use.

## Compatibility

| | Tested with |
| --- | --- |
| FreshRSS | 1.31.1 and 1.30.4 |
| Browsers | Chromium 159, Firefox 162 |
| Screens | from 320 to 2560 pixels wide |
| Languages | English, German, Polish, Russian, Japanese, Arabic (right to left) |

Good to know:

- Safari has not been tested.
- The bundled fonts cover Western European languages. Other alphabets use your system fonts.
- Voyager sits beside the articles from 2480 pixels wide, below them from 1100 pixels, and is hidden on smaller screens.
- All files are local: the theme makes no request to other sites.

## Update

Replace the `Space` folder with the new one, then reload the page. If you changed colours with User CSS in version 1.0, see the [changelog](CHANGELOG.md) for the new variable names. FreshRSS does not officially support third-party themes, and [its documentation](https://freshrss.github.io/FreshRSS/en/admins/11_Themes.html) warns that updates may overwrite them: keep a copy.

## Remove

Choose another theme in **Configuration > Display** first, then delete the `Space` folder or the Docker volume.

## Troubleshooting

- **Space is not in the list.** Check that `metadata.json` is directly inside `p/themes/Space/`, and that the web server can read the folder.
- **The page still looks like the old version.** Force a reload with Ctrl+F5 (Cmd+Shift+R on a Mac). If you use a proxy that caches pages, clear its cache.
- **It stays light.** Check that **Automatic dark mode** is set to **Auto** and that your system or browser is in dark mode. If you installed the button, click it.

## Report a problem

Open an issue with your FreshRSS version, your browser, your screen width, and a screenshot. Hide your feeds first if you would rather keep them private.

This is a personal project, maintained in my spare time. Fixes for new FreshRSS versions may take a little while.

## Credits and license

The theme is released under the [GNU AGPL 3.0](LICENSE) or later, like FreshRSS. The logo is the FreshRSS logo with other colours. This theme is not an official FreshRSS project.

The fonts are under the [SIL Open Font License 1.1](Space/fonts/OFL.txt): Nunito, by The Nunito Project Authors, and Space Titles, a renamed subset of the typeface by Brian J. Bonislawsky (Astigmatic) credited in that file.
