# UrbanDiscover

A map for planning a trip. It starts from where you are, or a place you search for, and marks the sights around it.

**Live:** [urban-discover.vercel.app](https://urban-discover.vercel.app)

## Features

- **Sights on the map.** Historical monuments, tourist attractions, landmarks, museums and religious places near the chosen location, each with a marker you can open. These show on the OpenStreetMap layers.
- **Place search** with suggestions as you type.
- **Map layers.** Mappls, or OpenStreetMap in light and dark.

## Built with

Next.js 15, React 18, TypeScript, Tailwind CSS, Leaflet, the [HERE](https://www.here.com/developer) geocoding, autosuggest and discover APIs, and [Mappls](https://about.mappls.com/api/).

## Run it locally

```bash
git clone https://github.com/Ka1Thakkar/UrbanDiscover.git
cd UrbanDiscover
npm install
```

Create `.env.local`:

```bash
LOCATION_API=   # HERE key for search and places
MAP_API=        # HERE key for map tiles
MAPPLS_API=     # Mappls key
```

The browser uses these keys directly, so restrict each one to your own domain. Then run `npm run dev`, open [localhost:3000](http://localhost:3000) and allow location access.

## Where things are

| Path | What it does |
|---|---|
| `app/page.tsx` | Search, suggestions and the layer picker |
| `components/map.tsx` | Leaflet map, sights and their details |
| `components/new_map.tsx` | Mappls map |

## Contributors

[Ka1Thakkar](https://github.com/Ka1Thakkar) and [Roshan-4956](https://github.com/Roshan-4956).
