npx create-nx-workspace@latest org-bion --preset=angular-monorepo --packageManager=pnpm --nx-cloud=skip

pnpm add @angular/material

nx g @angular/material:ng-add --project=admin

pnpm add -D @nx/angular

nx g @nx/angular:application --name=website --directory=apps/website --e2eTestRunner=none
nx g @nx/angular:library --name=ui --directory=packages/ui
nx g @nx/angular:library --name=core --directory=packages/core
nx g @nx/angular:component button
