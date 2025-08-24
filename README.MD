# GitHub User Search

A simple web application to search for GitHub users and display their profile information and top repositories.

## Features

- Search for any GitHub user by username.
- View user profile details: avatar, login name, followers, and following count.
- See the user's top 6 repositories (sorted by stars), including:
  - Repository name (with link)
  - Star count
  - Fork count
  - Repository size (in KB)
- Responsive and modern UI using CSS Flexbox and gradients.
- Uses the [GitHub REST API](https://docs.github.com/en/rest/users/users?apiVersion=2022-11-28#get-a-user).

## Project Structure

```
index.html
css/
  style.css
images/
  github_logo.png
js/
  app_new.js
  app.js
```

- `index.html`: Main HTML file for the app.
- `css/style.css`: Stylesheet for layout and design.
- `images/github_logo.png`: Default avatar/logo image.
- `js/app_new.js`: Main JavaScript file for fetching and rendering user data.
- `js/app.js`: (Legacy) Older version of the JavaScript logic.

## Getting Started

1. **Clone or Download the Repository**

   Download the ZIP or clone the repository to your local machine.

2. **Open `index.html` in Your Browser**

   No build steps are required. Simply open the `index.html` file in your web browser.

3. **Usage**

   - Enter a GitHub username in the input box.
   - Click "Search User" or press Enter.
   - The user's profile and repositories will be displayed.

## Dependencies

- [Font Awesome](https://fontawesome.com/) for icons (loaded via CDN).

## Notes

- The app uses the public GitHub API, which is rate-limited for unauthenticated requests (60 requests/hour per IP).
- If a user is not found or has no repositories, appropriate messages are shown.

## License

This project is for educational/demo purposes.