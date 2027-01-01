# RasoiSutra

**An AI-Powered Personal Kitchen Intelligence Platform**

> Your Kitchen. Your Preferences. Your Intelligence.

RasoiSutra helps people understand what ingredients they have, decide
what to cook, discover recipes that match their preferences, and make
more thoughtful use of their food.

It brings together digital pantry management, personalised recipe
discovery, cuisine and taste preferences, cooking-time filters,
use-first suggestions, meal planning, shopping lists, and a
pantry-connected AI Kitchen Assistant.

------------------------------------------------------------------------

## Table of Contents

-   [Overview](#overview)
-   [The Problem](#the-problem)
-   [Key Features](#key-features)
-   [How It Works](#how-it-works)
-   [Personalisation and
    Recommendations](#personalisation-and-recommendations)
-   [Sustainability and UN SDGs](#sustainability-and-un-sdgs)
-   [Technology Stack](#technology-stack)
-   [Planned Architecture](#planned-architecture)
-   [Project Structure](#project-structure)
-   [Getting Started](#getting-started)
-   [Development Roadmap](#development-roadmap)
-   [Important Product Principles](#important-product-principles)
-   [Project Status](#project-status)
-   [Contributing](#contributing)
-   [License](#license)

------------------------------------------------------------------------

## Overview

People often have ingredients at home but are unsure what to prepare.
Existing recipe searches may not account for the ingredients currently
available, preferred cuisines, spice tolerance, dietary requirements, or
available cooking time. Ingredients can also be forgotten or left
unused.

RasoiSutra aims to connect a user's pantry and preferences to practical
cooking decisions.

### Core Product Promise

RasoiSutra understands what users have, learns what they prefer,
recommends what they can cook, and helps them make better use of their
ingredients.

## The Problem

RasoiSutra is designed to address common household cooking challenges:

-   Not knowing what to cook with ingredients already available.
-   Spending too much time searching for suitable recipes.
-   Receiving recommendations that do not match personal taste or
    cuisine preferences.
-   Finding recipes that exceed the user's available cooking time.
-   Forgetting ingredients already present in the kitchen.
-   Buying ingredients that may already be available.
-   Allowing ingredients to remain unused.

## Key Features

### 1. My Pantry

A digital inventory of ingredients available in the user's kitchen.

-   Add, edit, search, categorise, and remove ingredients.
-   Enter quantities and dates where known.
-   Upload or capture ingredient photos for possible identification.
-   Review and confirm any image-recognition results.
-   Start with an empty pantry for every new user; never populate it
    with demo ingredients as real inventory.

### 2. Personalised Recipe Discovery

Discover recipes based on the user's actual ingredients and preferences.

-   Filter by cuisine, cooking time, spice level, meal type, and dietary
    preferences.
-   See which ingredients are available and which are missing.
-   View recipe details, cooking steps, and substitutions where reliable
    information is available.
-   Understand why a recipe was recommended.

### 3. Cuisine and Taste Personalisation

Users can select and update their preferred cuisines and food
preferences.

Potential preferences include:

-   Bengali, North Indian, South Indian, Punjabi, Gujarati, and other
    regional cuisines.
-   International cuisines such as Chinese, Japanese, Italian, Mexican,
    Thai, and Mediterranean.
-   Spice tolerance.
-   Favourite and disliked ingredients.
-   Dietary preferences and exclusions.
-   Preferred meal types and cooking time.

Preferences must be selected or confirmed by users. RasoiSutra must not
infer cuisine preferences from a person's name, ethnicity, or location.

### 4. Recommendation Engine

The initial recommendation system will use transparent rules and ranking
logic. Machine-learning personalisation may be evaluated later, once
sufficient reliable interaction data is available.

### 5. Use-First Suggestions

Highlight ingredients that users have recorded as needing attention and
recommend suitable recipes that can use them.

These suggestions are planning aids, not food-safety assessments.

### 6. Sustainability Insights

Help users understand pantry utilisation, plan purchases more
thoughtfully, and avoid unnecessary duplicate shopping.

### 7. Meal Planner and Shopping List

Planned functionality includes weekly meal planning and shopping lists
generated from recipe ingredients that are not already recorded in the
pantry.

### 8. AI Kitchen Assistant

A future conversational assistant connected to the user's actual pantry,
preferences, and recipe catalogue.

Example questions:

-   "What can I cook with my available ingredients?"
-   "Suggest a mild Bengali dinner within 25 minutes."
-   "Which ingredients should I consider using first?"
-   "What can I substitute for this missing ingredient?"

------------------------------------------------------------------------

## How It Works

1.  **Add ingredients** --- Enter pantry items manually or submit a
    photo for possible ingredient identification.
2.  **Set preferences** --- Select cuisines, spice level, favourite
    ingredients, dietary preferences, and cooking-time limits.
3.  **Discover recipes** --- RasoiSutra retrieves and ranks recipes
    based on ingredient availability and user preferences.
4.  **Cook thoughtfully** --- Review instructions, identify missing
    items, and consider ingredients that may need to be used sooner.
5.  **Improve recommendations** --- User feedback and cooking activity
    can help refine future suggestions.

------------------------------------------------------------------------

## Personalisation and Recommendations

The first version will use a rule-based ranking approach. An
illustrative scoring model is:

`R = 0.40I + 0.25F + 0.15P + 0.10T + 0.10M`

Where:

-   `I` --- Ingredient availability match.
-   `F` --- Use-first priority based on user-recorded information.
-   `P` --- Personal preference match.
-   `T` --- Cooking-time suitability.
-   `M` --- Missing-ingredient suitability.

These weights are initial assumptions and must be evaluated and tuned.
Allergies and explicit dietary exclusions are hard constraints and must
be applied before ranking, not treated as optional score components.

A future hybrid approach may combine rule-based constraints, recipe
ranking, machine learning, and an LLM-powered conversational interface.

------------------------------------------------------------------------

## Sustainability and UN SDGs

Sustainability is a practical product principle in RasoiSutra, not just
a promotional label.

### Primary alignment: SDG 12 --- Responsible Consumption and Production

RasoiSutra can support more responsible household consumption through:

-   Pantry tracking that makes existing ingredients easier to remember
    and use.
-   Use-first suggestions based on user-recorded dates and inventory
    information.
-   Recipe recommendations that prioritise suitable ingredients already
    available.
-   Pantry-aware meal planning and shopping lists.
-   Ingredient-utilisation insights based on recorded activity.

### Supporting alignment: SDG 2 --- Zero Hunger

RasoiSutra may make an indirect contribution by helping households use
available food more effectively and plan meals. It is not a food
distribution or hunger-relief programme.

### Supporting alignment: SDG 13 --- Climate Action

Preventing avoidable food waste may help reduce associated environmental
impacts. Any climate-related impact claim must be based on credible data
and a transparent calculation method.

**Measurement principle:** Do not claim kilograms of food waste, carbon
emissions, water, or money saved without a defensible baseline, reliable
data, and clearly stated assumptions. Food safety must always take
priority over waste prevention.

------------------------------------------------------------------------

## Technology Stack

  -----------------------------------------------------------------------
  Layer                   Technology              Purpose
  ----------------------- ----------------------- -----------------------
  Frontend                React, TypeScript, Vite User interface and
                                                  development tooling

  Styling                 Tailwind CSS, shadcn/ui Responsive styling and
                                                  reusable UI components

  Routing                 React Router            Page navigation

  State                   Zustand                 Shared client-side
                                                  state

  Icons                   Lucide React            Interface icons

  Forms                   React Hook Form, Zod    Form handling and
                                                  validation

  Backend                 Python, FastAPI,        API and backend
                          Pydantic                services

  ORM and migrations      SQLAlchemy, Alembic     Database access and
                                                  schema migrations

  Database                PostgreSQL              Persistent application
                                                  data

  Image storage           Cloudinary or Amazon S3 Ingredient and recipe
                                                  images

  Data processing         Pandas, NumPy           Data preparation and
                                                  analysis

  Computer vision         OpenCV; evaluate YOLO   Image preprocessing and
                          or suitable             potential ingredient
                          alternatives            detection

  Machine learning        Scikit-learn            Future recommendation
                                                  experiments

  Testing                 Pytest, Vitest, React   Unit and end-to-end
                          Testing Library,        testing
                          Playwright              

  API testing             Postman                 API validation

  Version control         Git and GitHub          Source control and
                                                  collaboration
  -----------------------------------------------------------------------

The initial deliverable is a frontend prototype using mock data. Backend
services, persistent storage, real OTP delivery, image recognition, and
AI integrations should only be described as operational after they have
been implemented and tested.

The final brand colour palette is **not yet fixed**. Keep design tokens
configurable and avoid treating provisional colours as final brand
decisions.

------------------------------------------------------------------------

## Planned Architecture

``` text
User
  |
  v
React + TypeScript Frontend
  |
  | REST API
  v
Python + FastAPI Backend
  |
  +-- Authentication and User Profiles
  |
  +-- Pantry and Ingredient Management
  |
  +-- Recipe Catalogue
  |
  +-- Recommendation Engine
  |     +-- Ingredient Matching
  |     +-- Preference Ranking
  |     +-- Use-First Prioritisation
  |
  +-- AI Services
  |     +-- Image Recognition
  |     +-- Conversational Assistant
  |
  +-- Meal Planner and Shopping List
  |
  v
PostgreSQL Database

Image files --> Cloudinary / Amazon S3
```

A modular application is preferred for the initial backend.
Microservices are not required for the first version.

------------------------------------------------------------------------

## Project Structure

A suggested frontend structure:

``` text
rasoisutra/
├── public/
│   └── assets/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── pantry/
│   │   └── recipes/
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Pantry/
│   │   ├── Discover/
│   │   ├── RecipeDetails/
│   │   ├── Sustainability/
│   │   ├── MealPlanner/
│   │   └── Profile/
│   ├── data/
│   ├── services/
│   ├── store/
│   ├── types/
│   ├── hooks/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tsconfig.json
└── vite.config.ts
```

This is a suggested structure and can be adapted as the implementation
develops.

------------------------------------------------------------------------

## Getting Started

### Prerequisites

-   Node.js (current supported LTS version recommended).
-   npm.
-   Git.

### 1. Clone the repository

Replace the placeholder with the actual repository URL:

``` bash
git clone <repository-url>
cd rasoisutra
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Start the development server

``` bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

### 4. Create a production build

``` bash
npm run build
```

### 5. Preview the production build locally

``` bash
npm run preview
```

> These instructions assume the frontend has been created using Vite.
> Update this section if the repository uses a different setup or
> package manager.

------------------------------------------------------------------------

## Development Roadmap

  -----------------------------------------------------------------------
  Phase                   Focus                   Planned work
  ----------------------- ----------------------- -----------------------
  1                       Frontend foundation     React, TypeScript,
                                                  Vite, styling, design
                                                  tokens, navigation

  2                       Core frontend           Dashboard, My Pantry,
                                                  Discover Recipes,
                                                  Recipe Details,
                                                  preferences

  3                       Additional modules      Use-First Insights,
                                                  sustainability
                                                  interface, meal
                                                  planner, assistant UI

  4                       Backend and database    FastAPI,
                                                  authentication,
                                                  PostgreSQL, pantry and
                                                  recipe APIs

  5                       Initial recommendations Ingredient matching,
                                                  hard constraints,
                                                  preference and time
                                                  ranking

  6                       AI integration          Evaluate image
                                                  recognition, grounded
                                                  assistant, future ML
                                                  experiments

  7                       Testing and deployment  Quality checks, privacy
                                                  review, deployment,
                                                  feedback and evaluation
  -----------------------------------------------------------------------

### Immediate Build Priorities

1.  Set up React, TypeScript, and Vite.
2.  Establish reusable design tokens and UI components.
3.  Build navigation and the application layout.
4.  Build the Dashboard.
5.  Build My Pantry with an empty initial state for new users.
6.  Build Discover Recipes and recipe cards.
7.  Build Recipe Details.
8.  Build Preferences and Profile.
9.  Add Use-First and Sustainability Insights.
10. Add Meal Planner and AI Kitchen Assistant interfaces.

------------------------------------------------------------------------

## Important Product Principles

-   New users must start with an empty pantry. Never show sample
    ingredients as their actual inventory.
-   Users must confirm ingredients detected from images.
-   Images cannot reliably establish exact quantities, hidden
    ingredients, purchase dates, or expiry dates.
-   Do not infer food preferences from identity, ethnicity, or location.
-   Allergies and explicit dietary exclusions must be enforced as hard
    constraints.
-   Do not claim that estimated freshness or expiry information
    establishes food safety.
-   Food safety must take priority over waste prevention.
-   Do not invent recipe, nutrition, pantry, or sustainability
    information.
-   Clearly distinguish mock functionality from real AI and backend
    functionality.
-   Protect account and pantry information, and obtain appropriate
    consent for image and behavioural data processing.
-   Allow users to edit and delete pantry entries and preferences.
-   Explain recommendation reasons where practical.
-   Keep sustainability metrics clearly labelled as measured,
    user-reported, or estimated.

------------------------------------------------------------------------

## Project Status

RasoiSutra is being planned and developed incrementally.

The immediate priority is a polished, responsive frontend prototype
using mock data. Backend, database, real authentication, image
recognition, recommendation services, and conversational AI will be
integrated in later stages.

Update this section as features are implemented and verified. Do not
mark planned or simulated functionality as complete.

------------------------------------------------------------------------

## Contributing

Contributions, suggestions, and feedback are welcome.

A suggested contribution workflow:

1.  Fork the repository.
2.  Create a feature branch.
3.  Make focused changes.
4.  Run relevant tests and checks.
5.  Submit a pull request describing the change.

For significant feature changes, discuss the proposed approach with the
project maintainers before implementation.

------------------------------------------------------------------------

## License

No license has been specified yet. Add a `LICENSE` file and update this
section once the project owner selects a license.

------------------------------------------------------------------------

**RasoiSutra --- Make Every Ingredient Count.**
