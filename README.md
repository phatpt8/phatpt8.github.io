# Phat Pham's terminal page

The root page is a small standalone HTML, CSS and JavaScript terminal. Run a static server in this directory to preview it. Type `--help` (or `help`) to see the available commands. Without JavaScript, direct navigation links are available instead.

| Command | Destination |
| --- | --- |
| `profile` | Portfolio profile |
| `blog` | Blog |
| `aboutme` | About section of the profile |
| `sideproject` | Side-project section of the profile |

The portfolio is maintained separately in the `phatpt8/phatpham` repository. The About and Side projects destinations depend on that site's corresponding route and fragment support.

The repository also contains legacy generated Gatsby assets. The root `index.html` uses the standalone terminal and does not load those assets; a future Gatsby build could overwrite it. Keep the two deployments coordinated.
