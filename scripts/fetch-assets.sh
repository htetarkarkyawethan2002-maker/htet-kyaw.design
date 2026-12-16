#!/usr/bin/env bash
# Downloads every image used by the site from Figma into public/assets.
# The Figma asset links are temporary (they expire ~7 days after they were generated).
# If some fail, export those layers from Figma and save them in public/assets with the same file names.
cd "$(dirname "$0")/../public/assets" || exit 1
fail=0
get() { curl -fsSL -o "$3" "https://www.figma.com/api/mcp/asset/$1/$2" && echo "ok   $3" || { echo "FAIL $3"; fail=1; }; }
get 9219953c-b5c0-428a-82e0-0a988a8635e3 d65e0e93b8386962.png portrait.png
get 9219953c-b5c0-428a-82e0-0a988a8635e3 8c1f622a3b939bd8.svg twine-motif.svg
get 9219953c-b5c0-428a-82e0-0a988a8635e3 ba1c5d011e9bb2f5.svg bitsy-motif.svg
get 9219953c-b5c0-428a-82e0-0a988a8635e3 6acb71f652802afd.svg godot-motif.svg
get 8d03c4ed-9292-41ec-8f75-8e9646b8cbe3 df4f7e6e528752e0.png gd-new-voices.png
get 8d03c4ed-9292-41ec-8f75-8e9646b8cbe3 ee57f591050a1f36.png gd-new-voices-alt.png
get 8d03c4ed-9292-41ec-8f75-8e9646b8cbe3 ad708c1116a4f3e7.png gd-space-collage.png
get 8d03c4ed-9292-41ec-8f75-8e9646b8cbe3 154c73db15e4a9b0.png gd-welcome-team.png
get 8d03c4ed-9292-41ec-8f75-8e9646b8cbe3 39c0b9e7d9a2f036.png gd-elements.png
get 8d03c4ed-9292-41ec-8f75-8e9646b8cbe3 6181f4f964af8815.png gd-principles.png
get 853a16fb-50a4-44c4-9a49-206e54a847d3 a676f1594ae733d6.png cuny-homepage.png
get 853a16fb-50a4-44c4-9a49-206e54a847d3 0b7236f6beb68c0d.png cuny-special-access.png
get 853a16fb-50a4-44c4-9a49-206e54a847d3 49b74930f1af7ec7.png cuny-brooklyn.png
get 2a4b081c-d2c6-47ae-8128-0f9a035d9648 4ab985f10623e1fe.png paws-homepage.png
get 2a4b081c-d2c6-47ae-8128-0f9a035d9648 147ad2f2dac88c9d.png paws-new-arrivals.png
get 2a4b081c-d2c6-47ae-8128-0f9a035d9648 2637b668fe1ae6c1.png paws-adoption-process.png
get 2a4b081c-d2c6-47ae-8128-0f9a035d9648 962ac5db9dbca646.png paws-archive.png
get b1ab5ac6-6525-47c2-b809-896a0f5f0e14 186edb05914245b7.png nyc-wonder-wheel.png
get b1ab5ac6-6525-47c2-b809-896a0f5f0e14 3e69084f86065ed3.png nyc-tour-intro.png
get b1ab5ac6-6525-47c2-b809-896a0f5f0e14 d793ab203e087955.png nyc-landmark-grid.png
get b1ab5ac6-6525-47c2-b809-896a0f5f0e14 60fd1d077d0b1c4f.png nyc-statue-of-liberty.png
get e2943547-b548-4c5a-95ad-f908bf08f11f e27180c5a09e7372.png bmcc-events.png
get e2943547-b548-4c5a-95ad-f908bf08f11f c5d9a1b4d12574ec.png bmcc-event-details.png
get e2943547-b548-4c5a-95ad-f908bf08f11f 844576cb97a398fc.png bmcc-rsvp.png
get e2943547-b548-4c5a-95ad-f908bf08f11f b72dd6502a411b3c.png bmcc-benefits.png
get e2943547-b548-4c5a-95ad-f908bf08f11f 7848d115f0355479.png bmcc-map.png
get e2943547-b548-4c5a-95ad-f908bf08f11f 61a44d24f67c9258.png bmcc-offer.png
get e2943547-b548-4c5a-95ad-f908bf08f11f ba4dc91c677c768b.png bmcc-qa.png
get e2943547-b548-4c5a-95ad-f908bf08f11f ccc06179ddcee2b3.png bmcc-review-question.png
get e2943547-b548-4c5a-95ad-f908bf08f11f 1893312c75e00d6f.png bmcc-question-posted.png
get 44728cc2-d0b3-4ec8-9040-709ed1c5bd2f 24fa559dbdbb0037.png rrah-opening.png
get 44728cc2-d0b3-4ec8-9040-709ed1c5bd2f f301baae287503da.png rrah-styles.png
get 44728cc2-d0b3-4ec8-9040-709ed1c5bd2f f2825118481dab47.png rrah-artwork.png
get 44728cc2-d0b3-4ec8-9040-709ed1c5bd2f d35ce7aa03725ef9.png rrah-contact.png
get c21871e4-419a-468f-9fde-d84408d2c9b9 0cf8eece57debe50.png neon-homepage.png
get c21871e4-419a-468f-9fde-d84408d2c9b9 ecd4ebaaaff0a1af.png neon-beginner-guide.png
get c21871e4-419a-468f-9fde-d84408d2c9b9 eb6b370ed1361f39.png neon-tutorials.png
get c21871e4-419a-468f-9fde-d84408d2c9b9 116fd2fc5cb2fde0.png neon-games.png
get 935aa665-8053-4453-aae2-1f4142168392 9da44594685a824c.png twine-opening.png
get 935aa665-8053-4453-aae2-1f4142168392 3f02c28536f35d28.png twine-commute.png
get 9c1fc1c5-e2da-4c59-a705-f5c1e1c684eb 8825a91edeaaeb51.png bitsy-maze.png
get 9c1fc1c5-e2da-4c59-a705-f5c1e1c684eb b1360ac72114fbc4.png bitsy-title.png
get c3bcb3b8-f0d2-42d1-95a3-8cd78933dce6 81b72532ab897933.png godot-gameplay.png
get c3bcb3b8-f0d2-42d1-95a3-8cd78933dce6 5ed127139941c531.png godot-menu.png
[ $fail -eq 0 ] && echo "All assets downloaded." || echo "Some assets failed (links likely expired) - export them from Figma instead."
