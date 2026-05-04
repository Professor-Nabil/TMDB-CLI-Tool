#!/usr/bin/env node

import "dotenv/config";
import { Command } from "commander";

const program = new Command();

program
  .option(
    "-t, --type <type>",
    "Specify the type of movies (now_playing, popular, top_rated, upcoming)",
    "now_playing",
  )
  .action(async (options) => {
    const { type } = options;

    try {
      if (!process.env.ACCESS_TOKEN) {
        throw new Error(
          "Missing ACCESS_TOKEN in your environment variables (.env file).",
        );
      }

      if (!["now_playing", "popular", "top_rated", "upcoming"].includes(type)) {
        throw new Error(
          `You must Specify the type of movies (now_playing, popular, top_rated, upcoming): ${type}`,
        );
      }

      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${type}?language=en-US&page=1`,
        {
          method: "GET",
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
          },
        },
      );

      if (response.status !== 200) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("*".repeat(100));
      console.log(`*** List the type of movies: ${type} ***`);
      for (let i = 0; i < result.results.length; i++) {
        const elm = result.results[i];
        const limit = 5;
        if (i < limit) {
          console.log("-".repeat(100));
          console.log(`  Title: ${elm.title}`);
          console.log(`    Language: ${elm.original_language}`);
          console.log(`    Popularity: ${elm.popularity}`);
          console.log(`    Overview: ${elm.overview.substring(0, 80) + "..."}`);
        }
      }
      console.log("*".repeat(100));
    } catch (err) {
      console.error(err.message);
      process.exit(1);
    }
  });
program.parse();
