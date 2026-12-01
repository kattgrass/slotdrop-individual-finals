Individual Finals Reflection

1. What does RLS do that hiding the key does not?
- RLS controls which database operations a user is allowed to perform. It does't replace databse permission. Hiding a key only prevents it from being exposed on the frontend

2. Why should a computed field live in the ViewModel instead of the database table?
- A computed field should live in the ViewModel instead of the database table because by doing so, it avoids storing duplicative information in the databse and keeps presentation logic separate from the data itself.

3. Search with no matches returns 200 and an empty array. Why is that correct?
- It is correct because the search query ran with successful requests but there are no records that matched the search. Instead of an error message, the application should display an empty result

4. Which of the four states was hardest to get right, and what did you learn?
- For me personally, the error state was the hardest to get right because when I was trying to get the correct result, I would end up with a blank screen with no output, or in my earlier test runs, the application would crash because of my error.
I learned that such errors need to be handled properly because the application needs to be able to show a clear message instead of crashing, failing, or simply not loading. Adding an error message and a retry option helped make the application more reliable and
leaves less guesswork for the user if it is an application issue or a user error.

5. Name the file in each layer and explain its function in one sentence.
- Model: CatalogModel.js communicates with Supabase and retrieves workshop records.

- ViewModel: CatalogViewModel.js manages catalog state, search behavior, and the computed stock status.

- View: Catalog.js displays the catalog according to the current state.

6. What is one specific thing that is worse about this build than the group GC2 build?
- Other than being difficult doing solo, this build is very limited in what it can do comapred to the group build. This build focuses mainly on the workshop listings and veiwing details the user can see
but the group build actually builds the booking system and allowed users to even pay, which is not available to do on this build.
