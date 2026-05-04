# TMDB CLI Tool

Use TMDB API to fetch movie information and display it in the terminal.

## How to use

### First you hove to

1. Get Access Token
   1. Go to [TMDB](https://www.themoviedb.org/?language=en-US)
   2. Create new Account
   3. Go to (API Documentation) -> (API Reference)
   4. Fill the information
   5. Copy the Access Token

1. Install node.js and git

### Setup the project

1. Clone the repo

   ```bash
   git clone https://github.com/Professor-Nabil/TMDB-CLI-Tool.git
   cd TMDB-CLI-Tool
   ```

2. Install Packages

   ```bash
   npm install
   ```

3. Create .env file

   ```bash
   echo 'ACCESS_TOKEN="Past your Access Token here"' > .env
   ```

### Start Using

Using `npm`

```bash
npm start -- --type "now_playing"
npm start -- --type "popular"
npm start -- --type "top_rated"
npm start -- --type "upcoming"
```

Using `CLI`

```bash
npm install -g
tmdb-app --type "playing"
tmdb-app --type "popular"
tmdb-app --type "top"
tmdb-app --type "upcoming"

```

### Example

```bash
# Command:
npm start -- --type "now_playing"
# Outputs:
****************************************************************************************************
*** List the type of movies: now_playing ***
----------------------------------------------------------------------------------------------------
  Title: Apex
    Language: en
    Popularity: 482.8791
    Overview: A grieving woman pushing her limits on a solo adventure in the Australian wild i...
----------------------------------------------------------------------------------------------------
  Title: The Super Mario Galaxy Movie
    Language: en
    Popularity: 514.3655
    Overview: Having thwarted Bowsers previous plot to marry Princess Peach, Mario and Luigi ...
----------------------------------------------------------------------------------------------------
  Title: Michael
    Language: en
    Popularity: 263.0594
    Overview: The story of Michael Jackson, one of the most influential artists the world has ...
----------------------------------------------------------------------------------------------------
  Title: Your Heart Will Be Broken
    Language: ru
    Popularity: 257.4982
    Overview: High school student Polina is saved from bullying at her new school and makes a ...
----------------------------------------------------------------------------------------------------
  Title: They Will Kill You
    Language: en
    Popularity: 245.4119
    Overview: A woman answers a help wanted ad to be a housekeeper in a mysterious New York Ci...
****************************************************************************************************
```

---

[Roadmap.sh](https://roadmap.sh/projects/tmdb-cli)
