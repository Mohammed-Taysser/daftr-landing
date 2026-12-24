# RTL and languages (always loaded)

- Arabic is the default at `/` (`<html lang="ar" dir="rtl">`); English is at `/en/` (`lang="en" dir="ltr"`). Each page has a visible switch to the other. Separate root layouts per language set `lang` and `dir`; `pnpm check` fails when a page lacks either.
- Every change lands in both languages in the same change: `src/content/ar.ts` and `en.ts` keep the same shape (the `Content` type enforces it).
- Logical CSS only: `margin-inline`, `padding-block`, `inset-inline-start`, `inline-size`, `border-inline-start`, `text-align: start`. No `left`, `right`, `margin-left`, `padding-right`, `float`.
- Latin text inside Arabic (file names, `.deb`, `AppImage`, the email address, hashes) is wrapped in `<bdi dir="ltr">` or carries `dir="ltr"`. Check the mixed lines in a screenshot.
- Versions and sizes use Latin digits; Arabic-Indic digits appear only where the design sheet has them (the receipt total, the step numbers).
- Test at 360 px and 1366 px in both languages. No horizontal scroll.
