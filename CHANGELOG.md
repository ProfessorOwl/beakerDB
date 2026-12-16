## v1.2.0
---
## Features
- Add prediction of when a chemical is empty (closes [#50](https://github.com/ProfessorOwl/beakerDB/issues/50))
    - The main table contains this date as a new column to be able to sort entries
    - The date is also displayed as a datapoint in the amount history chart
- The data points in the amount history are now spaced correctly by their time difference

## Known Bugs
- The dates in the amount chart and the tooltip currently always fall back to their english default (see [#67](https://github.com/ProfessorOwl/beakerDB/issues/67))

## v1.1.8
---
## Features
- Add in-app changelog that opens after the app has been updated
    - The changelog can also be opened from the settings menu

## v1.1.7
---
## Features
- Adds better amount history management in a table beside the amount graph
  - Previously saved amounts can be edited, new amounts added and old amounts deleted
  - Saves unit, value and date
  - Only enables one amount per day
- The ReadMe now contains information about updating the app (closes [#47](https://github.com/ProfessorOwl/beakerDB/issues/47))

## Fixes
- The sparkline of the amount history was sorted from the biggest values to the smallest (closes [#51](https://github.com/ProfessorOwl/beakerDB/issues/51))
- The select components didn't keep the modified values after refreshing or re-entering the page
- Some placeholders in the translation where not replaced correctly (closes [#58](https://github.com/ProfessorOwl/beakerDB/issues/58))
- All used ActionButtons now have n_clicks=0 (closes [#55](https://github.com/ProfessorOwl/beakerDB/issues/55))
- Deselecting an entry in the masterdata table threw an error (closes [#54](https://github.com/ProfessorOwl/beakerDB/issues/54))
- The delete button in the masterdata window is now disabled when no row is selected (closes [#53](https://github.com/ProfessorOwl/beakerDB/issues/53))

## Translation
- "Check date" is now translated to "inspection date" 