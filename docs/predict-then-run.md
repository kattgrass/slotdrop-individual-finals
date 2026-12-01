# Predictions

Function tested: `getProducts(search)` in `src/CatalogModel.js`

# Predictions before running

1. Input: `""` (empty search)
- Prediction: The function will return all 8 workshop records because no name filter is applied.

2. Input: `"mug"`
- Prediction: The function will return only workshops whose names contain “mug”, regardless of capitalization.

3. Input: `"zzznomatch123"`
- Prediction: The function will return an empty array (`[]`) because no workshop name should contain this text.

Results after running

Input: ""
Actual output: 8 workshop records.
Workshop names: Beginner's Wheel-Throwing, Exploratory Wheel Workshop, Free Form Pottery + Paint, Hand-Building — Single Session, Mug-making + Painting, Mug-making Workshop, Open Painting Session, and Wheel-Throwing Exploratory.

Input: "mug"
Actual output: 2 workshop records.
Workshop names: Mug-making + Painting and Mug-making Workshop.

Input: "zzznomatch123"
Actual output: An empty array ([]), with 0 records.
Comparison and explanation

All three predictions matched the actual results. The empty search returned all 8 records, the search for "mug" returned the 2 matching workshop names, and the unmatched search 
returned an empty array. This confirms that getProducts(search) applies the name filter when a search term is provided and returns all workshops 
when the search is empty.