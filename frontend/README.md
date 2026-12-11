

# Pizza Planet

This is a record of a few of the decisions I made as I built out this app.  I took a mobile first approach based on the project prompt: the table number implies the user is within the restaurant and likely won't be accessing this via a laptop.  I tried to keep it lean so that the user isn't downloading 20MB of assets.  I say this but I included a CC licensed video on the home page for a background but its just under a MB.  The images used for the ordering system are using a `<picture />` element and are also pretty performant for mobile (with `.webp` and jpg fallbacks at three widths").  Theres an image pipeline I used to build the images for the picture element found [here](./scripts/resize-images.sh).

I love the aesthetics of old pizza places so chose a theme that reflects that.  I generated the pizza images using Nano Banana 3.  These were all generated at the same time but the differences between them are interesting: check out the difference between the pizza peels.

## Getting it to run

See instructions on the projects main README if you want to see the whole thing in action.  If you are doing dev work, its easier to run the front end via `npm run dev` after installing the dependencies.

Likewise, running the tests can be done by running `npm run test`

## Technologies Used
- `react`: its a library I can move fast with
- `mantine` for UI components:  I used [mantine](https://mantine.dev/) for the base components.  I've used it for some side projects and appreciate how easy it is to theme.
- `react-router` for routing: easy drop in [routing](https://reactrouter.com/)
- `fuse.js` for fuzzy search: [fuse.js](https://www.fusejs.io/) is probably a bit much for a toy app like this but it does make fuzzy search very easy.
- `oxlint` for linting: never used [it](https://oxc.rs/docs/guide/usage/linter) before but wanted to try it
- `typescript`: easy decision
- `vitest` for testing: I generally try to write pure functions that are easy to test in lieu of large complicated test cases that require a lot of building and tearing down.  Those tests have their place but for this project, I focused on testing the logic.
- `nginx` for hosting the frontend: it is also responsible for proxying to the `/api` 

## Codebase Organization

I like dividing up front end codebases with a `features` folder.  Each feature folder has its own templates, components, utils, and API functions.  Helper functions or components used across the codebase would stay in a `components` folder or `utils` folder under the `src` folder.

```mermaid
flowchart TD
    src["src/"]

    src --> shared["Shared across features"]
    src --> features["features/"]

    shared --> components["components/<br/>AppLayout, NotFoundPage"]
    shared --> utils["utils/<br/>fetchRequest, errorMessage"]

    features --> auth["auth/"]
    features --> home["home/"]
    features --> orders["orders/"]

    orders --> templates["templates/<br/>whole pages (routes)"]
    orders --> ocomponents["components/<br/>pieces of a page"]
    orders --> hooks["hooks/<br/>stateful logic"]
    orders --> outils["utils/<br/>pure functions, with tests"]
    orders --> api["api/<br/>calls to the Flask API"]

    templates -. uses .-> ocomponents
    templates -. uses .-> hooks
    ocomponents -. uses .-> outils
    hooks -. calls .-> api
    orders -. also uses .-> shared

    classDef feature fill:#fbf3e4,stroke:#2b1d16,stroke-width:2px;
    classDef shared fill:#e8d5b7,stroke:#2b1d16,stroke-width:2px;
    class auth,home,orders feature;
    class shared,components,utils shared;
```

## Trade Offs

Everything has trade offs.  Here's a few for this project.
- Fetching library: I am using a plain fetch with some defenses.  You can see it [here](src/utils/fetchRequest.ts).  There's a number of libraries that make fetching, caching, and auth very easy but I hand rolled these to avoid another dependency for this project.  If this was a fully fledged app, I'd likely reach for those solutions.
- State: I am tempted to refactor the New Order page and to better handle the order flow.  I could use a reducer to better control it.  There's also the addition of yet another library to handle form validation and input re-renders but again, overkill for this project.  Its also fairly large for a template file: normally the template file wouldn't have so much state in it but would serve as a foundation.  The imported components would either have their own state or I'd use context or a global state manager.

## AI Use

I used Claude for some of the scaffolding and [design](../docs/design.md).  For instance the checkerboard strip underneath the app header was an idea I had but claude managed to do a one liner for it using `repeating-conic-gradient`.  Its also extremely helpful remembering all the styling props for the mantine UI components. I consulted claude after I set up the foundation of the architecture or components.  Generally, I like to make the decisions and build out the features piece by piece in lieu of handing the whole thing over to an LLM.

I used Nano Banana 3 to generate the images of the pizzas.