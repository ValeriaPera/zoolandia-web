APP ZOOLANDIA WEB

1. TOOLs

- Zod: Validation Schemas 
- Shadcn : Base UI components
- Vitest
- RTL


APP Structure: 
src/
    - /app : ONLY routing directory
    - /ui/ :
        -/zoo-ui: React custom shared components, every custom component (NO shadcn base components) of the app has to be here, only PURE, reusable, react components example :
        components/notification/zoo-notification.tsx
        components/notification/zoo-notification.test.tsx
        -/shadcn: all base components of shadcn shoud be installed here 
    -/lib : files for helpers, formatters, example format-date.ts here is placed shared files, 
        -/formaters/ example : format-date.ts format-cuil.ts
        -/constants/ example REST-codes.ts
        -/schemas example: dni-schema.ts mail-schema.ts 
    -/features: each use case/ feature have a folder here, where has the following structure : 
        -/my-feature/
            -components/ : page related components  , each component .tsx must be tested with RTL,
            -helpers/: page related file functions, only exclusively related to the page, NOT shared fuctions should be placed here 
            -actions/ : ONLY server action files , each function inside myfeature-action.ts must be tested in the myfeature-action.test.ts with vitest
            -dal/ : is the  data access layer it has repository.ts file, model.ts file. 
            example my-feature-repository.ts  , my-feature-model.ts and my-feature-repository.test.ts is mandatory every function in repository.ts file must be tested with vitest
        
    



Structure Rules : 
1. without exception, each zoo-ui component (.tsx) file must have its test file with RTL
2. without exception, each  function in repository, action file must have its test file with unit Vitest  tests




APP rules :
1. DRY, simple code 
2. 