ART-IS-WORSHIP — Compact header refinement 03
Based on app(6).zip and styles(2).css supplied 17 December 2026.

INSTALL
1. Commit or stash your current changes first.
2. From the cms-main Angular project root, extract this archive over the
   existing directory (it contains src/app/... replacement files).
   Example, if the ZIP is in Downloads:
     unzip -o ~/Downloads/compact-header-patch-03.zip
3. Run npm start (or let ng serve reload).

CHANGES
- Smaller author text: Shantanu, in the logged-in gallery header only.
- Category label and current visible image count displayed together.
- Full existing category description in its own native dialog, using
  the same approach as the existing search help. Escape or Close dismisses.
- Username without Welcome; icon-only Logout retaining cmsLogout().
- Statistics before account controls; account at the far right.
- Search stays below the header and spans its width.
- On narrow screens, breadcrumbs and category line move below the
  branding, statistics and account row.
- Search results are labelled separately from the browsing category.
- CoreContentService caches the existing selected menu label; no changes
  to menu filtering, image filtering, list files, auth or search logic.

FILES
src/app/components/main-content/content-viewer/content-viewer.component.html
src/app/components/main-content/content-viewer/content-viewer.component.css
src/app/components/main-content/content-viewer/content-viewer.component.ts
src/app/services/core-content.service.ts

Global src/styles.css is unchanged; retain your current copy.

VERIFY
- At a leaf category, e.g. Shades And Shines 1, confirm the label and actual
  visible image-group count and click its question mark.
- Close the description via Close, X or Escape; navigate via breadcrumb.
- Test Home and a non-leaf grouping, search (including no results), Clear,
  opening a drawing and navigating back.
- Check desktop and mobile widths (e.g. 390px). Scroll the gallery and
  confirm header and search remain stationary.
- Check Shantanu and a non-core/default login; confirm logout.
- Run npm run build.

VALIDATION
Reviewed actual supplied sources and checked the changed-file scope.
Full Angular build not run: upload did not include project/build dependencies
or assets. Local headless browser executable was also unavailable, so
visual and runtime validation remain on your machine.
